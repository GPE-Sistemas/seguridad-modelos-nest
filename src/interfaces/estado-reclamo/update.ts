import { z } from 'zod';
import { EstadoReclamoSchema } from './schema';

export const UpdateEstadoReclamoSchema = EstadoReclamoSchema.partial().omit({
  _id: true,
});
export type IUpdateEstadoReclamo = z.infer<typeof UpdateEstadoReclamoSchema>;
