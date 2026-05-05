import { DeleteBusinessDto } from '../dtos';
import { BusinessRepository } from '../repositories';
import { BusinessDeleteResponseEntity } from '../../../../types/src';

export interface DeleteBusinessUseCase {
  execute: (data: DeleteBusinessDto) => Promise<BusinessDeleteResponseEntity>;
}

export class DeleteBusiness implements DeleteBusinessUseCase {
  constructor(private readonly repository: BusinessRepository) {}

  async execute(data: DeleteBusinessDto): Promise<BusinessDeleteResponseEntity> {
    return await this.repository.deleteBusiness(data);
  }
}
