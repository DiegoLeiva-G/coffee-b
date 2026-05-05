import { z } from 'zod';

export const BusinessScalarFieldEnumSchema = z.enum(['id','name','slug','address','phone','deleted','createdAt','updatedAt']);

export default BusinessScalarFieldEnumSchema;
