import { BadRequestException } from '@nestjs/common';
import { type CoreDto } from './core.dto';
import { paginationSchema } from '../schemas';

export interface IPaginationDto {
  page?: number;
  limit?: number;
}

export class PaginationDto implements CoreDto<PaginationDto> {
  private constructor(public readonly data: IPaginationDto) {
    this.validate(this);
  }

  public validate(dto: PaginationDto): void {
    const validationResult = paginationSchema.safeParse(dto.data);

    if (!validationResult.success) {
      throw new BadRequestException({
        message: 'Error en la validación de la paginación',
        detail: validationResult.error.issues.map(issue => ({
          field: (issue.path[0] || 0).toString(),
          constraint: issue.message,
        })),
      });
    }
  }

  public static create(data: IPaginationDto): PaginationDto {
    return new PaginationDto(data);
  }
}
