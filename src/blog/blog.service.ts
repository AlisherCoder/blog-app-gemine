import { Injectable } from '@nestjs/common';
import { CreateBlogDto } from './dto/create-blog.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';
import { Blog } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class BlogService {
  constructor(private readonly prisma: PrismaService) { }

  async create(createBlogDto: CreateBlogDto): Promise<Blog> {
    return this.prisma.blog.create({
      data: {
        title: createBlogDto.title,
        content: createBlogDto.content,
      },
    });
  }

  async findAll(): Promise<Blog[]> {
    return this.prisma.blog.findMany();
  }

  async findOne(id: number): Promise<Blog | null> {
    return this.prisma.blog.findUnique({
      where: { id },
      include: { Comments: true },
    });
  }

  async update(id: number, updateBlogDto: UpdateBlogDto): Promise<Blog> {
    return this.prisma.blog.update({
      where: { id },
      data: {
        title: updateBlogDto.title,
        content: updateBlogDto.content,
      },
    });
  }

  async remove(id: number): Promise<Blog> {
    return this.prisma.blog.delete({
      where: { id },
    });
  }
}
