import { type UpdateCategoryDto } from '../dtos';
import { CategoryRepository } from '../repositories';
import { CategoryUpdateResponseEntity } from '../../../../types/src';

export interface UpdateCategoryUseCase {
  execute: (data: UpdateCategoryDto) => Promise<CategoryUpdateResponseEntity>;
}

export class UpdateCategory implements UpdateCategoryUseCase {
  constructor(private readonly repository: CategoryRepository) {}

  async execute(data: UpdateCategoryDto): Promise<CategoryUpdateResponseEntity> {
    return await this.repository.updateCategory(data);
  }
}
