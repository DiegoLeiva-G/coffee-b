import { type PaginationDto, type PaginationResponseEntity } from '../../../_global';
import { CategoryRepository } from '../repositories';
import { CategoryGetAllResponseEntity } from '../../../../types/src';
import { GetAllCategoryDto } from '../dtos';

export interface GetAllCategoryUseCase {
  execute: (
    pagination: PaginationDto,
    filter: GetAllCategoryDto,
  ) => Promise<PaginationResponseEntity<CategoryGetAllResponseEntity[]>>;
}

export class GetAllCategory implements GetAllCategoryUseCase {
  constructor(private readonly repository: CategoryRepository) {}

  async execute(
    pagination: PaginationDto,
    filter: GetAllCategoryDto,
  ): Promise<PaginationResponseEntity<CategoryGetAllResponseEntity[]>> {
    return await this.repository.getAllCategory(pagination, filter);
  }
}
