import { HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { type PaginationDto, type PaginationResponseEntity } from '../../_global';
import {
  CategoryDatasource,
  CreateCategoryDto,
  DeleteCategoryDto,
  GetAllCategoryDto,
  GetCategoryByIdDto,
  UpdateCategoryDto,
} from '../domain';
import {
  CategoryCreateResponseEntity,
  CategoryDeleteResponseEntity,
  CategoryGetAllResponseEntity,
  CategoryGetByIdResponseEntity,
  CategoryUpdateResponseEntity,
} from '../../../types/src';
import { PrismaService } from '../../../prisma/prisma.service';
import { Prisma } from '../../../../generated/prisma/client';

@Injectable()
export class CategoryDatasourceImpl implements CategoryDatasource {
  constructor(private readonly prisma: PrismaService) {}

  public async getAllCategory(
    pagination: PaginationDto,
    filter: GetAllCategoryDto,
  ): Promise<PaginationResponseEntity<CategoryGetAllResponseEntity[]>> {
    const { page, limit } = pagination.data;
    const { search, businessId } = filter.data;

    const where: Prisma.CategoryWhereInput = {
      deleted: false,
      ...(businessId ? { businessId } : {}),
      ...(search
        ? {
            name: {
              contains: search,
              mode: 'insensitive',
            },
          }
        : {}),
    };

    const [totalCategory, categories] = await this.prisma.$transaction([
      this.prisma.category.count({ where }),
      this.prisma.category.findMany({
        select: {
          id: true,
          name: true,
          sortOrder: true,
          business: {
            select: {
              id: true,
              name: true,
            },
          },
        },
        where,
        orderBy: {
          sortOrder: 'asc',
        },
        ...(page && limit ? { skip: (page - 1) * limit } : {}),
        ...(limit ? { take: limit } : {}),
      }),
    ]);

    const results = categories.map(
      item =>
        new CategoryGetAllResponseEntity(item.id, item.name, item.sortOrder, {
          id: item.business.id,
          name: item.business.name,
        }),
    );

    const totalPages = page && limit ? Math.ceil(totalCategory / limit) : 1;

    return {
      results,
      currentPage: page || 1,
      nextPage: page && page < totalPages ? page + 1 : null,
      prevPage: page && page > 1 ? page - 1 : null,
      total: totalCategory,
      totalPages,
    };
  }

  public async getCategoryById(getByIdDto: GetCategoryByIdDto): Promise<CategoryGetByIdResponseEntity> {
    const { id } = getByIdDto.data;

    const category = await this.prisma.category.findFirst({
      select: {
        id: true,
        name: true,
        sortOrder: true,
        business: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      where: {
        id,
        deleted: false,
      },
    });

    if (!category?.id) {
      throw new NotFoundException({
        message: `La categoría con id ${id} no existe`,
        status: HttpStatus.NOT_FOUND,
      });
    }

    return new CategoryGetByIdResponseEntity(category.id, category.name, category.sortOrder, {
      id: category.business.id,
      name: category.business.name,
    });
  }

  public async createCategory(createDto: CreateCategoryDto): Promise<CategoryCreateResponseEntity> {
    const { name, sortOrder, businessId } = createDto.data;

    const createdCategory = await this.prisma.category.create({
      data: {
        name,
        sortOrder,
        businessId,
      },
    });

    return new CategoryCreateResponseEntity(createdCategory.id, true);
  }

  public async updateCategory(updateDto: UpdateCategoryDto): Promise<CategoryUpdateResponseEntity> {
    const { id, name, sortOrder, businessId } = updateDto.data;

    await this.getCategoryById(GetCategoryByIdDto.create({ id }));

    const updatedCategory = await this.prisma.category.update({
      data: {
        name,
        sortOrder,
        businessId,
      },
      where: {
        id,
      },
    });

    return new CategoryUpdateResponseEntity(updatedCategory.id, true);
  }

  public async deleteCategory(deleteDto: DeleteCategoryDto): Promise<CategoryDeleteResponseEntity> {
    const { id } = deleteDto.data;

    await this.getCategoryById(GetCategoryByIdDto.create({ id }));

    const deletedCategory = await this.prisma.category.update({
      data: {
        deleted: true,
      },
      where: {
        id,
      },
    });

    return new CategoryDeleteResponseEntity(deletedCategory.id, true);
  }
}
