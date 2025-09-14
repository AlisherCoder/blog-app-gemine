import { IsNotEmpty, IsString, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCategoryDto {
  @ApiProperty({ description: 'Category nomi', example: 'Texnologiya' })
  @IsNotEmpty({ message: 'Category nomi bo\'sh bo\'lmasligi kerak' })
  @IsString({ message: 'Category nomi string bo\'lishi kerak' })
  name: string;

  @ApiProperty({ description: 'Category slug', example: 'texnologiya' })
  @IsNotEmpty({ message: 'Slug bo\'sh bo\'lmasligi kerak' })
  @IsString({ message: 'Slug string bo\'lishi kerak' })
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    message: 'Slug faqat kichik harflar, raqamlar va tire (-) dan iborat bo\'lishi kerak'
  })
  slug: string;
}
