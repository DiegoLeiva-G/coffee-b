import { type CoreDto } from '../../../_global';
import { updateBusinessSchema } from '../schemas';
import { BadRequestException } from '@nestjs/common';
import { Business } from '../../../../../generated/prisma/client';

export interface IUpdateBusinessDto extends Omit<Business, 'id'> {
  id: Business['id'];
}

export class UpdateBusinessDto implements CoreDto<UpdateBusinessDto> {
  private constructor(public readonly data: IUpdateBusinessDto) {
    this.validate(this);
  }

  public validate(dto: UpdateBusinessDto): void {
    const validationResult = updateBusinessSchema.safeParse(dto.data);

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

  public static create(object: IUpdateBusinessDto): UpdateBusinessDto {
    return new UpdateBusinessDto(object);
  }
}
