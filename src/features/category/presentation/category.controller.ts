import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { IPaginationDto, PaginationDto, type PaginationResponseEntity } from '../../_global';
import {
  CreateCategory,
  CreateCategoryDto,
  DeleteCategory,
  DeleteCategoryDto,
  GetAllCategory,
  GetAllCategoryDto,
  GetCategoryById,
  GetCategoryByIdDto,
  type ICreateCategoryDto,
  type IGetAllCategoryDto,
  type IUpdateCategoryDto,
  UpdateCategory,
  UpdateCategoryDto,
} from '../domain';
import {
  CategoryCreateResponseEntity,
  CategoryDeleteResponseEntity,
  CategoryGetAllResponseEntity,
  CategoryGetByIdResponseEntity,
  CategoryUpdateResponseEntity,
} from '../../../types/src';
import { CategoryRepositoryImpl } from '../infrastructure';

@Controller('categories')
export class CategoryController {
  constructor(private readonly repository: CategoryRepositoryImpl) {}

  @Get()
  async getAllCategory(
    @Query() query: IPaginationDto & IGetAllCategoryDto,
  ): Promise<PaginationResponseEntity<CategoryGetAllResponseEntity[]>> {
    const paginationDto = PaginationDto.create({
      page: query.page ? Number(query.page) : undefined,
      limit: query.limit ? Number(query.limit) : undefined,
    });

    const filterDto = GetAllCategoryDto.create({
      search: query.search,
      businessId: query.businessId,
    });

    return await new GetAllCategory(this.repository).execute(paginationDto, filterDto);
  }

  @Get(':id')
  getCategoryById(@Param('id') id: string): Promise<CategoryGetByIdResponseEntity> {
    const dto = GetCategoryByIdDto.create({ id });

    return new GetCategoryById(this.repository).execute(dto);
  }

  @Post()
  createCategory(@Body() payload: ICreateCategoryDto): Promise<CategoryCreateResponseEntity> {
    const dto = CreateCategoryDto.create(payload);

    return new CreateCategory(this.repository).execute(dto);
  }

  @Put(':id')
  updateCategory(
    @Param('id') id: string,
    @Body() payload: Omit<IUpdateCategoryDto, 'id'>,
  ): Promise<CategoryUpdateResponseEntity> {
    const dto = UpdateCategoryDto.create({
      ...payload,
      id,
    });

    return new UpdateCategory(this.repository).execute(dto);
  }

  @Delete(':id')
  deleteCategory(@Param('id') id: string): Promise<CategoryDeleteResponseEntity> {
    const dto = DeleteCategoryDto.create({ id });

    return new DeleteCategory(this.repository).execute(dto);
  }
}
