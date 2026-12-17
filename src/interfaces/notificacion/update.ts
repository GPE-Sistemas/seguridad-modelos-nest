import { z } from 'zod';
export const UpdateNotificacionSchema = z.object({
  leido: z.boolean().optional(),
  fechaLeido: z.string().optional(),
});
export type IUpdateNotificacion = z.infer<typeof UpdateNotificacionSchema>;
