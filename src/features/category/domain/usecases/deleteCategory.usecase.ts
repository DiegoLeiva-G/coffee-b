import { DeleteCategoryDto } from '../dtos';
import { CategoryRepository } from '../repositories';
import { CategoryDeleteResponseEntity } from '../../../../types/src';

export interface DeleteCategoryUseCase {
  execute: (data: DeleteCategoryDto) => Promise<CategoryDeleteResponseEntity>;
}

export class DeleteCategory implements DeleteCategoryUseCase {
  constructor(private readonly repository: CategoryRepository) {}

  async execute(data: DeleteCategoryDto): Promise<CategoryDeleteResponseEntity> {
    return await this.repository.deleteCategory(data);
  }
}
