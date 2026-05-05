import { type GetBusinessByIdDto } from '../dtos';
import { BusinessRepository } from '../repositories';
import { BusinessGetByIdResponseEntity } from '../../../../types/src';

export interface GetBusinessByIdUseCase {
  execute: (getByIdDto: GetBusinessByIdDto) => Promise<BusinessGetByIdResponseEntity>;
}

export class GetBusinessById implements GetBusinessByIdUseCase {
  constructor(private readonly repository: BusinessRepository) {}

  async execute(getByIdDto: GetBusinessByIdDto): Promise<BusinessGetByIdResponseEntity> {
    return await this.repository.getBusinessById(getByIdDto);
  }
}
