import { type PaginationDto, type PaginationResponseEntity } from '../../../_global';
import {
  CreateCategoryDto,
  DeleteCategoryDto,
  GetAllCategoryDto,
  GetCategoryByIdDto,
  UpdateCategoryDto,
} from '../dtos';
import {
  CategoryCreateResponseEntity,
  CategoryDeleteResponseEntity,
  CategoryGetAllResponseEntity,
  CategoryGetByIdResponseEntity,
  CategoryUpdateResponseEntity,
} from '../../../../types/src';

export abstract class CategoryRepository {
  abstract getAllCategory(
    pagination: PaginationDto,
    filter: GetAllCategoryDto,
  ): Promise<PaginationResponseEntity<CategoryGetAllResponseEntity[]>>;

  abstract getCategoryById(getByIdDto: GetCategoryByIdDto): Promise<CategoryGetByIdResponseEntity>;

  abstract createCategory(createDto: CreateCategoryDto): Promise<CategoryCreateResponseEntity>;

  abstract updateCategory(updateDto: UpdateCategoryDto): Promise<CategoryUpdateResponseEntity>;

  abstract deleteCategory(deleteDto: DeleteCategoryDto): Promise<CategoryDeleteResponseEntity>;
}
