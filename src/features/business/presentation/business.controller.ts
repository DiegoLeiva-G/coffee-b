import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { IPaginationDto, PaginationDto, type PaginationResponseEntity } from '../../_global';
import {
  CreateBusiness,
  CreateBusinessDto,
  DeleteBusiness,
  DeleteBusinessDto,
  GetAllBusiness,
  GetAllBusinessDto,
  GetBusinessById,
  GetBusinessByIdDto,
  type ICreateBusinessDto,
  type IGetAllBusinessDto,
  type IUpdateBusinessDto,
  UpdateBusiness,
  UpdateBusinessDto,
} from '../domain';
import {
  BusinessCreateResponseEntity,
  BusinessDeleteResponseEntity,
  BusinessGetAllResponseEntity,
  BusinessGetByIdResponseEntity,
  BusinessUpdateResponseEntity,
} from '../../../types/src';
import { BusinessRepositoryImpl } from '../infrastructure';

@Controller('business')
export class BusinessController {
  constructor(private readonly repository: BusinessRepositoryImpl) {}

  @Get()
  async getAllBusiness(
    @Query() query: IPaginationDto & IGetAllBusinessDto,
  ): Promise<PaginationResponseEntity<BusinessGetAllResponseEntity[]>> {
    const paginationDto = PaginationDto.create({
      page: query.page ? Number(query.page) : undefined,
      limit: query.limit ? Number(query.limit) : undefined,
    });

    const filterDto = GetAllBusinessDto.create({
      search: query.search,
    });

    return await new GetAllBusiness(this.repository).execute(paginationDto, filterDto);
  }

  @Get(':id')
  getBusinessById(@Param('id') id: string): Promise<BusinessGetByIdResponseEntity> {
    const dto = GetBusinessByIdDto.create({ id });

    return new GetBusinessById(this.repository).execute(dto);
  }

  @Post()
  createBusiness(@Body() payload: ICreateBusinessDto): Promise<BusinessCreateResponseEntity> {
    const dto = CreateBusinessDto.create(payload);

    return new CreateBusiness(this.repository).execute(dto);
  }

  @Put(':id')
  updateBusiness(
    @Param('id') id: string,
    @Body() payload: Omit<IUpdateBusinessDto, 'id'>,
  ): Promise<BusinessUpdateResponseEntity> {
    const dto = UpdateBusinessDto.create({
      ...payload,
      id,
    });

    return new UpdateBusiness(this.repository).execute(dto);
  }

  @Delete(':id')
  deleteBusiness(@Param('id') id: string): Promise<BusinessDeleteResponseEntity> {
    const dto = DeleteBusinessDto.create({ id });

    return new DeleteBusiness(this.repository).execute(dto);
  }
}
