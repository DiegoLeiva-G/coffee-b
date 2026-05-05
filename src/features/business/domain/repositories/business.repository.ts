import { type PaginationDto, type PaginationResponseEntity } from '../../../_global';
import {
  CreateBusinessDto,
  DeleteBusinessDto,
  GetAllBusinessDto,
  GetBusinessByIdDto,
  UpdateBusinessDto,
} from '../dtos';
import {
  BusinessCreateResponseEntity,
  BusinessDeleteResponseEntity,
  BusinessGetAllResponseEntity,
  BusinessGetByIdResponseEntity,
  BusinessUpdateResponseEntity,
} from '../../../../types/src';

export abstract class BusinessRepository {
  abstract getAllBusiness(
    pagination: PaginationDto,
    filter: GetAllBusinessDto,
  ): Promise<PaginationResponseEntity<BusinessGetAllResponseEntity[]>>;

  abstract getBusinessById(getByIdDto: GetBusinessByIdDto): Promise<BusinessGetByIdResponseEntity>;

  abstract createBusiness(createDto: CreateBusinessDto): Promise<BusinessCreateResponseEntity>;

  abstract updateBusiness(updateDto: UpdateBusinessDto): Promise<BusinessUpdateResponseEntity>;

  abstract deleteBusiness(deleteDto: DeleteBusinessDto): Promise<BusinessDeleteResponseEntity>;
}
