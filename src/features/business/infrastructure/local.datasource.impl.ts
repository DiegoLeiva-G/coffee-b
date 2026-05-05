import { HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { type PaginationDto, type PaginationResponseEntity } from '../../_global';
import {
  BusinessDatasource,
  CreateBusinessDto,
  DeleteBusinessDto,
  GetAllBusinessDto,
  GetBusinessByIdDto,
  UpdateBusinessDto,
} from '../domain';
import {
  BusinessCreateResponseEntity,
  BusinessDeleteResponseEntity,
  BusinessGetAllResponseEntity,
  BusinessGetByIdResponseEntity,
  BusinessUpdateResponseEntity,
} from '../../../types/src';
import { PrismaService } from '../../../prisma/prisma.service';
import { Prisma } from '../../../../generated/prisma/client';

@Injectable()
export class BusinessDatasourceImpl implements BusinessDatasource {
  constructor(private readonly prisma: PrismaService) {}

  public async getAllBusiness(
    pagination: PaginationDto,
    filter: GetAllBusinessDto,
  ): Promise<PaginationResponseEntity<BusinessGetAllResponseEntity[]>> {
    const { page, limit } = pagination.data;
    const { search } = filter.data;

    const where: Prisma.BusinessWhereInput = {
      deleted: false,
      ...(search
        ? {
            OR: [
              {
                name: {
                  contains: search,
                  mode: 'insensitive',
                },
              },
              {
                slug: {
                  contains: search,
                  mode: 'insensitive',
                },
              },
            ],
          }
        : {}),
    };

    const [totalBusiness, business] = await this.prisma.$transaction([
      this.prisma.business.count({ where }),
      this.prisma.business.findMany({
        select: {
          id: true,
          name: true,
          slug: true,
          address: true,
          phone: true,
        },
        where,
        orderBy: {
          createdAt: 'desc',
        },
        ...(page && limit ? { skip: (page - 1) * limit } : {}),
        ...(limit ? { take: limit } : {}),
      }),
    ]);

    const results = business.map(
      item => new BusinessGetAllResponseEntity(item.id, item.name, item.slug, item.address, item.phone),
    );

    const totalPages = page && limit ? Math.ceil(totalBusiness / limit) : 1;

    return {
      results,
      currentPage: page || 1,
      nextPage: page && page < totalPages ? page + 1 : null,
      prevPage: page && page > 1 ? page - 1 : null,
      total: totalBusiness,
      totalPages,
    };
  }

  public async getBusinessById(getByIdDto: GetBusinessByIdDto): Promise<BusinessGetByIdResponseEntity> {
    const { id } = getByIdDto.data;

    const business = await this.prisma.business.findFirst({
      select: {
        id: true,
        name: true,
        slug: true,
        address: true,
        phone: true,
      },
      where: {
        id,
        deleted: false,
      },
    });

    if (!business?.id) {
      throw new NotFoundException({
        message: `El negocio con id ${id} no existe`,
        status: HttpStatus.NOT_FOUND,
      });
    }

    return new BusinessGetByIdResponseEntity(
      business.id,
      business.name,
      business.slug,
      business.address,
      business.phone,
    );
  }

  public async createBusiness(createDto: CreateBusinessDto): Promise<BusinessCreateResponseEntity> {
    const { name, slug, address, phone } = createDto.data;

    const createdBusiness = await this.prisma.business.create({
      data: {
        name,
        slug,
        address,
        phone,
      },
    });

    return new BusinessCreateResponseEntity(createdBusiness.id, true);
  }

  public async updateBusiness(updateDto: UpdateBusinessDto): Promise<BusinessUpdateResponseEntity> {
    const { id, name, slug, address, phone } = updateDto.data;

    await this.getBusinessById(GetBusinessByIdDto.create({ id }));

    const updatedBusiness = await this.prisma.business.update({
      data: {
        name,
        slug,
        address,
        phone,
      },
      where: {
        id,
      },
    });

    return new BusinessUpdateResponseEntity(updatedBusiness.id, true);
  }

  public async deleteBusiness(deleteDto: DeleteBusinessDto): Promise<BusinessDeleteResponseEntity> {
    const { id } = deleteDto.data;

    await this.getBusinessById(GetBusinessByIdDto.create({ id }));

    const deletedBusiness = await this.prisma.business.update({
      data: {
        deleted: true,
      },
      where: {
        id,
      },
    });

    return new BusinessDeleteResponseEntity(deletedBusiness.id, true);
  }
}
