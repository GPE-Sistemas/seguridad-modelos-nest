import { z } from 'zod';
export const CrearAlertaMensajeSchema = z.object({
  idAlerta: z.string().optional(),
  idCliente: z.string().optional(),

  /**
   * @deprecated se usa idConfigVecino
   */
  idVecino: z.string().optional(),
  idConfigVecino: z.string().optional(),
  idUsuario: z.string().optional(),
  mensaje: z.string().optional(),
  remitente: z.string().optional(),
});
export type ICrearAlertaMensaje = z.infer<typeof CrearAlertaMensajeSchema>;

export const UpdateAlertaMensajeSchema = z.object({
  mensaje: z.string().optional(),
});
export type IUpdateAlertaMensaje = z.infer<typeof UpdateAlertaMensajeSchema>;

/** Marca leídos los mensajes del vecino de la alerta (PUT alertaMensajes/leidos) */
export const MarcarLeidosAlertaMensajesSchema = z.object({
  idAlerta: z.string(),
  idUsuarioLectura: z.string(),
});
export type IMarcarLeidosAlertaMensajes = z.infer<
  typeof MarcarLeidosAlertaMensajesSchema
>;
