import { z } from 'zod';

/////////////////////////////////////////
// CATEGORY SCHEMA
/////////////////////////////////////////

/**
 * Representa una categoría de productos (ej: cafés, pasteles)
 */
export const CategorySchema = z.object({
  id: z.cuid(),
  name: z.string(),
  sortOrder: z.number().int(),
  businessId: z.string(),
  deleted: z.boolean(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
})

export type Category = z.infer<typeof CategorySchema>

/////////////////////////////////////////
// CATEGORY PARTIAL SCHEMA
/////////////////////////////////////////

export const CategoryPartialSchema = CategorySchema.partial()

export type CategoryPartial = z.infer<typeof CategoryPartialSchema>

/////////////////////////////////////////
// CATEGORY OPTIONAL DEFAULTS SCHEMA
/////////////////////////////////////////

export const CategoryOptionalDefaultsSchema = CategorySchema.merge(z.object({
  id: z.cuid().optional(),
  sortOrder: z.number().int().optional(),
  deleted: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
}))

export type CategoryOptionalDefaults = z.infer<typeof CategoryOptionalDefaultsSchema>

export default CategorySchema;
