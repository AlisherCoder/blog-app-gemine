import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoryService {
  constructor(private prisma: PrismaService) {}

  async create(createCategoryDto: CreateCategoryDto) {
    try {
      return await this.prisma.category.create({
        data: createCategoryDto,
        include: {
          blogs: true,
        },
      });
    } catch (error) {
      if (error.code === 'P2002') {
        throw new ConflictException('Category nomi yoki slug allaqachon mavjud');
      }
      throw error;
    }
  }

  async findAll() {
    return await this.prisma.category.findMany({
      include: {
        blogs: {
          select: {
            id: true,
            title: true,
          },
        },
        _count: {
          select: {
            blogs: true,
          },
        },
      },
    });
  }

  async findOne(id: number) {
    const category = await this.prisma.category.findUnique({
      where: { id },
      include: {
        blogs: {
          include: {
            Comments: {
              select: {
                id: true,
                message: true,
              },
            },
          },
        },
      },
    });

    if (!category) {
      throw new NotFoundException(`ID ${id} bilan category topilmadi`);
    }

    return category;
  }

  async findBySlug(slug: string) {
    const category = await this.prisma.category.findUnique({
      where: { slug },
      include: {
        blogs: {
          include: {
            Comments: {
              select: {
                id: true,
                message: true,
              },
            },
          },
        },
      },
    });

    if (!category) {
      throw new NotFoundException(`Slug "${slug}" bilan category topilmadi`);
    }

    return category;
  }

  async update(id: number, updateCategoryDto: UpdateCategoryDto) {
    try {
      const category = await this.prisma.category.update({
        where: { id },
        data: updateCategoryDto,
        include: {
          blogs: true,
        },
      });
      return category;
    } catch (error) {
      if (error.code === 'P2025') {
        throw new NotFoundException(`ID ${id} bilan category topilmadi`);
      }
      if (error.code === 'P2002') {
        throw new ConflictException('Category nomi yoki slug allaqachon mavjud');
      }
      throw error;
    }
  }

  async remove(id: number) {
    try {
      // Avval category ning bloglar bilan bog'lanishini tekshiramiz
      const category = await this.prisma.category.findUnique({
        where: { id },
        include: {
          _count: {
            select: {
              blogs: true,
            },
          },
        },
      });

      if (!category) {
        throw new NotFoundException(`ID ${id} bilan category topilmadi`);
      }

      if (category._count.blogs > 0) {
        throw new ConflictException('Bu category da bloglar mavjud, avval bloglarni boshqa category ga o\'tkazing');
      }

      return await this.prisma.category.delete({
        where: { id },
      });
    } catch (error) {
      if (error.code === 'P2025') {
        throw new NotFoundException(`ID ${id} bilan category topilmadi`);
      }
      throw error;
    }
  }
}
