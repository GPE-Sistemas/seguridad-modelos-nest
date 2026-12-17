import { z } from 'zod';
import { ReclamoSchema } from './schema';

export const UpdateReclamoSchema = ReclamoSchema.partial().omit({
  _id: true,
  vecino: true,
  fechaCreacion: true,
  cliente: true,
});
export type IUpdateReclamo = z.infer<typeof UpdateReclamoSchema>;
