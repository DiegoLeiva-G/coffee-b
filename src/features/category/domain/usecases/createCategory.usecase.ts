import { CreateCategoryDto } from '../dtos';
import { CategoryRepository } from '../repositories';
import { CategoryCreateResponseEntity } from '../../../../types/src';

export interface CreateCategoryUseCase {
  execute: (data: CreateCategoryDto) => Promise<CategoryCreateResponseEntity>;
}

export class CreateCategory implements CreateCategoryUseCase {
  constructor(private readonly repository: CategoryRepository) {}

  async execute(data: CreateCategoryDto): Promise<CategoryCreateResponseEntity> {
    return await this.repository.createCategory(data);
  }
}
