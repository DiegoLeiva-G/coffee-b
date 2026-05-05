import { BadRequestException } from '@nestjs/common';
import { type CoreDto, idSchema } from '../../../_global';
import { Business } from '../../../../../generated/prisma/client';

export class DeleteBusinessDto implements CoreDto<DeleteBusinessDto> {
  private constructor(public readonly data: Pick<Business, 'id'>) {
    this.validate(this);
  }

  public validate(dto: DeleteBusinessDto): void {
    const validationResult = idSchema.safeParse(dto.data);

    if (!validationResult.success) {
      throw new BadRequestException({
        message: 'Error en la validación del negocio',
        detail: validationResult.error.issues.map(issue => ({
          field: (issue.path[0] || '').toString(),
          constraint: issue.message,
        })),
      });
    }
  }

  public static create(object: Pick<Business, 'id'>): DeleteBusinessDto {
    return new DeleteBusinessDto(object);
  }
}
