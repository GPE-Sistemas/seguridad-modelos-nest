import { z } from 'zod';
export const CrearEventoSirenaSchema = z.object({
  chipId: z.string(),

  /**
   * @deprecated se usa idConfigVecino
   */
  idVecino: z.string().optional(),
  idUsuario: z.string().optional(),
  idConfigVecino: z.string().optional(),
  idCliente: z.string().optional(),
  chipIdControl: z.string().optional(),
  idApikey: z.string().optional(),
  fechaEncendido: z.string().optional(),
  fechaApagado: z.string().optional(),
  tiempoAcumuladoEncendido: z.number().optional(),
  tiempoAcumuladoApagado: z.number().optional(),
  tipo: z.string().optional(), // reflector | sirena
  origen: z.string().optional(), // app | control
  motivo: z.string().optional(), // alerta | sirena
});
export type ICrearEventoSirena = z.infer<typeof CrearEventoSirenaSchema>;

export const UpdateEventoSirenaSchema = z.object({
  fechaApagado: z.string().optional(),
  tiempoAcumuladoEncendido: z.number().optional(),
  tiempoAcumuladoApagado: z.number().optional(),
});
export type IUpdateEventoSirena = z.infer<typeof UpdateEventoSirenaSchema>;

export const ResumenEventoSirenaPorFechaSchema = z.object({
  fecha: z.string(),
  cantidad: z.number(),
});
export type IResumenEventoSirenaPorFecha = z.infer<
  typeof ResumenEventoSirenaPorFechaSchema
>;
