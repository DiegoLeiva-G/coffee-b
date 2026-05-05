import { z } from 'zod';

/////////////////////////////////////////
// BUSINESS SCHEMA
/////////////////////////////////////////

/**
 * Representa una cafetería o negocio (cliente del sistema)
 */
export const BusinessSchema = z.object({
  id: z.cuid(),
  name: z.string(),
  slug: z.string(),
  address: z.string().nullish(),
  phone: z.string().nullish(),
  deleted: z.boolean(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
})

export type Business = z.infer<typeof BusinessSchema>

/////////////////////////////////////////
// BUSINESS PARTIAL SCHEMA
/////////////////////////////////////////

export const BusinessPartialSchema = BusinessSchema.partial()

export type BusinessPartial = z.infer<typeof BusinessPartialSchema>

/////////////////////////////////////////
// BUSINESS OPTIONAL DEFAULTS SCHEMA
/////////////////////////////////////////

export const BusinessOptionalDefaultsSchema = BusinessSchema.merge(z.object({
  id: z.cuid().optional(),
  deleted: z.boolean().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
}))

export type BusinessOptionalDefaults = z.infer<typeof BusinessOptionalDefaultsSchema>

export default BusinessSchema;
