import { z } from 'zod';

export const OrderStatusSchema = z.enum(['Pending','InPreparation','Ready','Delivered','Cancelled']);

export type OrderStatusType = `${z.infer<typeof OrderStatusSchema>}`

export default OrderStatusSchema;
