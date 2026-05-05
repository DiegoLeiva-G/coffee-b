import { createBusinessSchema } from '../schemas';
import { CoreDto } from '../../../_global';
import { Business } from '../../../../../generated/prisma/client';
import { BadRequestException } from '@nestjs/common';

export type ICreateBusinessDto = Omit<Business, 'id'>;

export class CreateBusinessDto implements CoreDto<CreateBusinessDto> {
  private constructor(public readonly data: ICreateBusinessDto) {
    this.validate(this);
  }

  public validate(dto: CreateBusinessDto): void {
    const validationResult = createBusinessSchema.safeParse(dto.data);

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

  public static create(object: ICreateBusinessDto): CreateBusinessDto {
    return new CreateBusinessDto(object);
  }
}
