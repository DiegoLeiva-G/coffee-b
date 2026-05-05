import { z } from 'zod';

export const UserRoleSchema = z.enum(['Owner','Admin','Cashier','Kitchen']);

export type UserRoleType = `${z.infer<typeof UserRoleSchema>}`

export default UserRoleSchema;
