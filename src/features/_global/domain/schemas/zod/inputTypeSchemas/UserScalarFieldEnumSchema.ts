import { z } from 'zod';

export const UserScalarFieldEnumSchema = z.enum(['id','name','email','password','role','businessId','deleted','createdAt','updatedAt']);

export default UserScalarFieldEnumSchema;
