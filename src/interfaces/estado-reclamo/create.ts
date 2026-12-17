import { z } from 'zod';
import { EstadoReclamoSchema } from './schema';

export const CreateEstadoReclamoSchema = EstadoReclamoSchema.partial().omit({
  _id: true,
});
export type ICreateEstadoReclamo = z.infer<typeof CreateEstadoReclamoSchema>;
