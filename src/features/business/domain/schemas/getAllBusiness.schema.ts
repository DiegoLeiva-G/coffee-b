import { z } from 'zod';

export const getAllBusinessSchema = z.object({
  search: z.string().optional(),
});
