import { z } from 'zod';

export const idSchema = z.object({
  id: z.string({ message: 'Debe ingresar el id' }),
});

export const idsSchema = z.object({
  ids: z.array(z.string()).nonempty(),
});
