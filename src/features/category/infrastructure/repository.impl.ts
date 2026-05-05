import { type PaginationDto, type PaginationResponseEntity } from '../../_global';
import {
  CategoryCreateResponseEntity,
  CategoryDeleteResponseEntity,
  CategoryGetAllResponseEntity,
  CategoryGetByIdResponseEntity,
  CategoryUpdateResponseEntity,
} from '../../../types/src';
import {
  CategoryDatasource,
  CategoryRepository,
  CreateCategoryDto,
  DeleteCategoryDto,
  GetAllCategoryDto,
  GetCategoryByIdDto,
  UpdateCategoryDto,
} from '../domain';

export class CategoryRepositoryImpl implements CategoryRepository {
  constructor(private readonly datasource: CategoryDatasource) {}

  async getAllCategory(
    pagination: PaginationDto,
    filter: GetAllCategoryDto,
  ): Promise<PaginationResponseEntity<CategoryGetAllResponseEntity[]>> {
    return await this.datasource.getAllCategory(pagination, filter);
  }

  async getCategoryById(getByIdDto: GetCategoryByIdDto): Promise<CategoryGetByIdResponseEntity> {
    return await this.datasource.getCategoryById(getByIdDto);
  }

  async createCategory(createDto: CreateCategoryDto): Promise<CategoryCreateResponseEntity> {
    return await this.datasource.createCategory(createDto);
  }

  async updateCategory(updateDto: UpdateCategoryDto): Promise<CategoryUpdateResponseEntity> {
    return await this.datasource.updateCategory(updateDto);
  }

  async deleteCategory(deleteDto: DeleteCategoryDto): Promise<CategoryDeleteResponseEntity> {
    return await this.datasource.deleteCategory(deleteDto);
  }
}
