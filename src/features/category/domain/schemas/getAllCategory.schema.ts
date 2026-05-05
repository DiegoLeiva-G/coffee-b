import { z } from 'zod';

export const getAllCategorySchema = z.object({
  search: z.string().optional(),
  businessId: z.string().optional(),
});
