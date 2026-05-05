import { type PaginationDto, type PaginationResponseEntity } from '../../../_global';
import { BusinessRepository } from '../repositories';
import { BusinessGetAllResponseEntity } from '../../../../types/src';
import { GetAllBusinessDto } from '../dtos';

export interface GetAllBusinessUseCase {
  execute: (
    pagination: PaginationDto,
    filter: GetAllBusinessDto,
  ) => Promise<PaginationResponseEntity<BusinessGetAllResponseEntity[]>>;
}

export class GetAllBusiness implements GetAllBusinessUseCase {
  constructor(private readonly repository: BusinessRepository) {}

  async execute(
    pagination: PaginationDto,
    filter: GetAllBusinessDto,
  ): Promise<PaginationResponseEntity<BusinessGetAllResponseEntity[]>> {
    return await this.repository.getAllBusiness(pagination, filter);
  }
}
