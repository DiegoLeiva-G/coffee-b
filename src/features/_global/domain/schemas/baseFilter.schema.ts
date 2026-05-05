import { z } from 'zod';

export const baseFilterSchema = z.object({
  search: z.string().optional(),
});
