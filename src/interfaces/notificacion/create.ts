import { z } from 'zod';
export const CreateNotificacionSchema = z.object({
  idCliente: z.string().optional(),

  /**
   * @deprecated se usa idConfigVecino
   */
  idVecino: z.string().optional(),
  idConfigVecino: z.string().optional(),
  titulo: z.string().optional(),
  mensaje: z.string().optional(),
  data: z.record(z.string(), z.string()).optional(),
});
export type ICreateNotificacion = z.infer<typeof CreateNotificacionSchema>;
