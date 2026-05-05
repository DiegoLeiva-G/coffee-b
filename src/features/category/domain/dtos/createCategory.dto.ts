import { createCategorySchema } from '../schemas';
import { CoreDto } from '../../../_global';
import { Category } from '../../../../../generated/prisma/client';
import { BadRequestException } from '@nestjs/common';

export type ICreateCategoryDto = Omit<Category, 'id'>;

export class CreateCategoryDto implements CoreDto<CreateCategoryDto> {
  private constructor(public readonly data: ICreateCategoryDto) {
    this.validate(this);
  }

  public validate(dto: CreateCategoryDto): void {
    const validationResult = createCategorySchema.safeParse(dto.data);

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

  public static create(object: ICreateCategoryDto): CreateCategoryDto {
    return new CreateCategoryDto(object);
  }
}
