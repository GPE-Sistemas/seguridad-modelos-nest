import { z } from 'zod';
export const ConfigNotificacionSchema = z.object({
  // Permisos
  notiMonitoreo: z.boolean().optional(),
  notiSistema: z.boolean().optional(),
  notiSirenas: z.boolean().optional(),
  notiContactos: z.boolean().optional(),
});
export type IConfigNotificacion = z.infer<typeof ConfigNotificacionSchema>;
