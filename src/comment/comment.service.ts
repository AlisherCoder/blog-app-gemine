import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { PrismaService } from '../prisma/prisma.service';
import { Comment } from '@prisma/client';

@Injectable()
export class CommentService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createCommentDto: CreateCommentDto): Promise<Comment> {
    const blog = await this.prisma.blog.findUnique({
      where: { id: createCommentDto.blogId },
    });

    if (!blog) {
      throw new NotFoundException();
    }

    return this.prisma.comment.create({
      data: { ...createCommentDto },
    });
  }

  async findByBlogId(blogId: number): Promise<Comment[]> {
    return this.prisma.comment.findMany({
      where: { blogId },
    });
  }

  async findAll(): Promise<Comment[]> {
    return this.prisma.comment.findMany();
  }

  async findOne(id: number): Promise<Comment | null> {
    return this.prisma.comment.findUnique({
      where: { id },
    });
  }

  async update(id: number, updateCommentDto: UpdateCommentDto): Promise<Comment> {
    return this.prisma.comment.update({
      where: { id },
      data: { ...updateCommentDto },
    });
  }

  async remove(id: number): Promise<Comment> {
    return this.prisma.comment.delete({
      where: { id },
    });
  }
}
