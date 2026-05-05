import { type GetCategoryByIdDto } from '../dtos';
import { CategoryRepository } from '../repositories';
import { CategoryGetByIdResponseEntity } from '../../../../types/src';

export interface GetCategoryByIdUseCase {
  execute: (getByIdDto: GetCategoryByIdDto) => Promise<CategoryGetByIdResponseEntity>;
}

export class GetCategoryById implements GetCategoryByIdUseCase {
  constructor(private readonly repository: CategoryRepository) {}

  async execute(getByIdDto: GetCategoryByIdDto): Promise<CategoryGetByIdResponseEntity> {
    return await this.repository.getCategoryById(getByIdDto);
  }
}
