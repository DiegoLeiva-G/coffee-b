import { z } from 'zod';

export const PaymentMethodSchema = z.enum(['Cash','Card','Transfer','Other']);

export type PaymentMethodType = `${z.infer<typeof PaymentMethodSchema>}`

export default PaymentMethodSchema;
