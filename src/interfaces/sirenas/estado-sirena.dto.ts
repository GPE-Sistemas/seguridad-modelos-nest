import { z } from 'zod';
export const CrearEstadoSirenaSchema = z.object({
  chipId: z.string(),
  fechaOnline: z.string().optional(),
  fechaOffline: z.string().optional(),
  tiempoAcumuladoOnline: z.number().optional(),
  tiempoAcumuladoOffline: z.number().optional(),
  idCliente: z.string().optional(),
  rssi: z.number().optional(),
  ber: z.number().optional(),
});
export type ICrearEstadoSirena = z.infer<typeof CrearEstadoSirenaSchema>;

export const UpdateEstadoSirenaSchema = z.object({
  fechaOffline: z.string().optional(),
  tiempoAcumuladoOnline: z.number().optional(),
  tiempoAcumuladoOffline: z.number().optional(),
});
export type IUpdateEstadoSirena = z.infer<typeof UpdateEstadoSirenaSchema>;
