import { z } from 'zod';

export const paginationSchema = z
  .object({
    page: z.number().int().min(0, { message: 'El valor debe ser mayor o igual a 0' }).optional(),
    limit: z.number().int().min(0, { message: 'El valor debe ser mayor o igual a 0' }).optional(),
  })
  .refine(
    data => {
      const hasPage = data.page !== undefined;
      const hasLimit = data.limit !== undefined;

      return (hasPage && hasLimit) || (!hasPage && !hasLimit);
    },
    {
      message: "Debe enviar 'page' y 'limit' o ninguno de los dos",
    },
  );
