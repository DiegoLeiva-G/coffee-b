import { z } from 'zod';

export const OrderItemScalarFieldEnumSchema = z.enum(['id','productName','unitPrice','quantity','total','observation','orderId','productId','deleted','createdAt','updatedAt']);

export default OrderItemScalarFieldEnumSchema;
