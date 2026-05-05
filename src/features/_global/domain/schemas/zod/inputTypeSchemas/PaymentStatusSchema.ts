import { z } from 'zod';

export const PaymentStatusSchema = z.enum(['Pending','Paid','Cancelled']);

export type PaymentStatusType = `${z.infer<typeof PaymentStatusSchema>}`

export default PaymentStatusSchema;
