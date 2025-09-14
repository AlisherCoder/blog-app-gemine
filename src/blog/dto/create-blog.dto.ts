import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class CreateBlogDto {
  @ApiProperty({ example: 'IT' })
  @IsString()
  title: string;

  @ApiProperty({ example: 'Bla bla bla bla' })
  @IsString()
  content: string;
}
