import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString } from 'class-validator';

export class CreateCommentDto {
  @ApiProperty({ example: 'Good blog' })
  @IsString()
  message: string;

  @ApiProperty({ example: 1 })
  @IsNumber()
  blogId: number;
}
