import { z } from 'zod';
export const CrearMensajeSchema = z.object({
  texto: z.string(),
  idCliente: z.string().optional(),
});
export type ICrearMensaje = z.infer<typeof CrearMensajeSchema>;

export const UpdateMensajeSchema = z.object({
  texto: z.string().optional(),
});
export type IUpdateMensaje = z.infer<typeof UpdateMensajeSchema>;
