import { type PaginationDto, type PaginationResponseEntity } from '../../_global';
import {
  BusinessCreateResponseEntity,
  BusinessDeleteResponseEntity,
  BusinessGetAllResponseEntity,
  BusinessGetByIdResponseEntity,
  BusinessUpdateResponseEntity,
} from '../../../types/src';
import {
  BusinessDatasource,
  BusinessRepository,
  CreateBusinessDto,
  DeleteBusinessDto,
  GetAllBusinessDto,
  GetBusinessByIdDto,
  UpdateBusinessDto,
} from '../domain';

export class BusinessRepositoryImpl implements BusinessRepository {
  constructor(private readonly datasource: BusinessDatasource) {}

  async getAllBusiness(
    pagination: PaginationDto,
    filter: GetAllBusinessDto,
  ): Promise<PaginationResponseEntity<BusinessGetAllResponseEntity[]>> {
    return await this.datasource.getAllBusiness(pagination, filter);
  }

  async getBusinessById(getByIdDto: GetBusinessByIdDto): Promise<BusinessGetByIdResponseEntity> {
    return await this.datasource.getBusinessById(getByIdDto);
  }

  async createBusiness(createDto: CreateBusinessDto): Promise<BusinessCreateResponseEntity> {
    return await this.datasource.createBusiness(createDto);
  }

  async updateBusiness(updateDto: UpdateBusinessDto): Promise<BusinessUpdateResponseEntity> {
    return await this.datasource.updateBusiness(updateDto);
  }

  async deleteBusiness(deleteDto: DeleteBusinessDto): Promise<BusinessDeleteResponseEntity> {
    return await this.datasource.deleteBusiness(deleteDto);
  }
}
