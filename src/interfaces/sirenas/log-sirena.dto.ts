import { z } from 'zod';
export const CrearLogSirenaSchema = z.object({
  chipId: z.string(),
  evento: z.string().optional(),
  mensaje: z.string().optional(),
  origen: z.string().optional(),
});
export type ICrearLogSirena = z.infer<typeof CrearLogSirenaSchema>;
