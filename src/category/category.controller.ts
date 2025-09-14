import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@ApiTags('Categories')
@Controller('categories')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Post()
  @ApiOperation({ summary: 'Yangi category yaratish' })
  @ApiResponse({ status: 201, description: 'Category muvaffaqiyatli yaratildi' })
  @ApiResponse({ status: 409, description: 'Category nomi yoki slug allaqachon mavjud' })
  create(@Body() createCategoryDto: CreateCategoryDto) {
    return this.categoryService.create(createCategoryDto);
  }

  @Get()
  @ApiOperation({ summary: 'Barcha categorylarni olish' })
  @ApiResponse({ status: 200, description: 'Categorylar ro\'yxati' })
  findAll() {
    return this.categoryService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'ID bo\'yicha category olish' })
  @ApiParam({ name: 'id', description: 'Category ID', type: 'number' })
  @ApiResponse({ status: 200, description: 'Category topildi' })
  @ApiResponse({ status: 404, description: 'Category topilmadi' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.categoryService.findOne(id);
  }

  @Get('slug/:slug')
  @ApiOperation({ summary: 'Slug bo\'yicha category olish' })
  @ApiParam({ name: 'slug', description: 'Category slug', type: 'string' })
  @ApiResponse({ status: 200, description: 'Category topildi' })
  @ApiResponse({ status: 404, description: 'Category topilmadi' })
  findBySlug(@Param('slug') slug: string) {
    return this.categoryService.findBySlug(slug);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Category yangilash' })
  @ApiParam({ name: 'id', description: 'Category ID', type: 'number' })
  @ApiResponse({ status: 200, description: 'Category muvaffaqiyatli yangilandi' })
  @ApiResponse({ status: 404, description: 'Category topilmadi' })
  @ApiResponse({ status: 409, description: 'Category nomi yoki slug allaqachon mavjud' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCategoryDto: UpdateCategoryDto,
  ) {
    return this.categoryService.update(id, updateCategoryDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Category o\'chirish' })
  @ApiParam({ name: 'id', description: 'Category ID', type: 'number' })
  @ApiResponse({ status: 200, description: 'Category muvaffaqiyatli o\'chirildi' })
  @ApiResponse({ status: 404, description: 'Category topilmadi' })
  @ApiResponse({ status: 409, description: 'Bu category da bloglar mavjud' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.categoryService.remove(id);
  }
}
