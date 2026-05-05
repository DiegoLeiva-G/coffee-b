import { type UpdateBusinessDto } from '../dtos';
import { BusinessRepository } from '../repositories';
import { BusinessUpdateResponseEntity } from '../../../../types/src';

export interface UpdateBusinessUseCase {
  execute: (data: UpdateBusinessDto) => Promise<BusinessUpdateResponseEntity>;
}

export class UpdateBusiness implements UpdateBusinessUseCase {
  constructor(private readonly repository: BusinessRepository) {}

  async execute(data: UpdateBusinessDto): Promise<BusinessUpdateResponseEntity> {
    return await this.repository.updateBusiness(data);
  }
}
