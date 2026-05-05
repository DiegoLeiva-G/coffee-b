import { type CoreDto } from '../../../_global';
import { updateCategorySchema } from '../schemas';
import { BadRequestException } from '@nestjs/common';
import { Category } from '../../../../../generated/prisma/client';

export interface IUpdateCategoryDto extends Omit<Category, 'id'> {
  id: Category['id'];
}

export class UpdateCategoryDto implements CoreDto<UpdateCategoryDto> {
  private constructor(public readonly data: IUpdateCategoryDto) {
    this.validate(this);
  }

  public validate(dto: UpdateCategoryDto): void {
    const validationResult = updateCategorySchema.safeParse(dto.data);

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

  public static create(object: IUpdateCategoryDto): UpdateCategoryDto {
    return new UpdateCategoryDto(object);
  }
}
