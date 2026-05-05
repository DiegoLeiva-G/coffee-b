import { BadRequestException } from '@nestjs/common';
import { type CoreDto, idSchema } from '../../../_global';
import { Category } from '../../../../../generated/prisma/client';

export class GetCategoryByIdDto implements CoreDto<GetCategoryByIdDto> {
  private constructor(public readonly data: Pick<Category, 'id'>) {
    this.validate(this);
  }

  public validate(dto: GetCategoryByIdDto): void {
    const validationResult = idSchema.safeParse(dto.data);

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

  public static create(object: Pick<Category, 'id'>): GetCategoryByIdDto {
    return new GetCategoryByIdDto(object);
  }
}
