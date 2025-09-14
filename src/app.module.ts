import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BlogModule } from './blog/blog.module';
import { CommentModule } from './comment/comment.module';
import { CategoryModule } from './category/category.module';
import { PrismaModule } from './prisma/prisma.module';
import { GeminiService } from './gemini/gemini.service';

@Module({
  imports: [BlogModule, CommentModule, CategoryModule, PrismaModule],
  controllers: [AppController],
  providers: [AppService, GeminiService],
})
export class AppModule {}
