import { getAllBusinessSchema } from '../schemas';
import { BadRequestException } from '@nestjs/common';
import { CoreDto } from '../../../_global';

export interface IGetAllBusinessDto {
  search?: string;
}

export class GetAllBusinessDto implements CoreDto<GetAllBusinessDto> {
  private constructor(public readonly data: IGetAllBusinessDto) {
    this.validate(this);
  }

  public validate(dto: GetAllBusinessDto): void {
    const validationResult = getAllBusinessSchema.safeParse(dto.data);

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

  public static create(object: IGetAllBusinessDto): GetAllBusinessDto {
    return new GetAllBusinessDto(object);
  }
}
