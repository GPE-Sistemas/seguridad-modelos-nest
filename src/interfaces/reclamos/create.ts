import { z } from 'zod';
import { ReclamoSchema } from './schema';

export const CreateReclamoSchema = ReclamoSchema.partial().omit({
  _id: true,
  vecino: true,
  fechaCreacion: true,
  cliente: true,
});
export type ICreateReclamo = z.infer<typeof CreateReclamoSchema>;
