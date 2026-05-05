import { getAllCategorySchema } from '../schemas';
import { BadRequestException } from '@nestjs/common';
import { CoreDto } from '../../../_global';

export interface IGetAllCategoryDto {
  search?: string;
  businessId?: string;
}

export class GetAllCategoryDto implements CoreDto<GetAllCategoryDto> {
  private constructor(public readonly data: IGetAllCategoryDto) {
    this.validate(this);
  }

  public validate(dto: GetAllCategoryDto): void {
    const validationResult = getAllCategorySchema.safeParse(dto.data);

    if (!validationResult.success) {
      throw new BadRequestException({
        message: 'Error en la validación de la categoría',
        detail: validationResult.error.issues.map(issue => ({
          field: (issue.path[0] || '').toString(),
          constraint: issue.message,
        })),
      });
    }
  }

  public static create(object: IGetAllCategoryDto): GetAllCategoryDto {
    return new GetAllCategoryDto(object);
  }
}
