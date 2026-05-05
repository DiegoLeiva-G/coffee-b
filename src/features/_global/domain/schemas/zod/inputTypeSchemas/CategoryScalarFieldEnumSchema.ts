import { z } from 'zod';

export const CategoryScalarFieldEnumSchema = z.enum(['id','name','sortOrder','businessId','deleted','createdAt','updatedAt']);

export default CategoryScalarFieldEnumSchema;
