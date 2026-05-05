import { CreateBusinessDto } from '../dtos';
import { BusinessRepository } from '../repositories';
import { BusinessCreateResponseEntity } from '../../../../types/src';

export interface CreateBusinessUseCase {
  execute: (data: CreateBusinessDto) => Promise<BusinessCreateResponseEntity>;
}

export class CreateBusiness implements CreateBusinessUseCase {
  constructor(private readonly repository: BusinessRepository) {}

  async execute(data: CreateBusinessDto): Promise<BusinessCreateResponseEntity> {
    return await this.repository.createBusiness(data);
  }
}
