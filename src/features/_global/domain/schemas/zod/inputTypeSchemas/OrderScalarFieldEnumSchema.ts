import { z } from 'zod';

export const OrderScalarFieldEnumSchema = z.enum(['id','orderNumber','customerName','observation','status','paymentStatus','paymentMethod','subtotal','discount','total','businessId','createdById','deleted','createdAt','updatedAt']);

export default OrderScalarFieldEnumSchema;
