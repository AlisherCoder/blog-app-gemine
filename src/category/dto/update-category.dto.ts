import { PartialType } from '@nestjs/mapped-types';
import { CreateCategoryDto } from './create-category.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateCategoryDto extends PartialType(CreateCategoryDto) {
  @ApiPropertyOptional({ description: 'Category nomi', example: 'Yangilangan Texnologiya' })
  name?: string;

  @ApiPropertyOptional({ description: 'Category slug', example: 'yangilangan-texnologiya' })
  slug?: string;
}
