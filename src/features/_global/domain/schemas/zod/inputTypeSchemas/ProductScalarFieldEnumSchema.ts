import { z } from 'zod';

export const ProductScalarFieldEnumSchema = z.enum(['id','name','description','price','imageUrl','available','businessId','categoryId','deleted','createdAt','updatedAt']);

export default ProductScalarFieldEnumSchema;
