import { z } from 'zod';
export const AlertaMensajeSchema = z
  .object({
    id: z.string().optional().meta({ 'x-computed': true }),
    idAlerta: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'AlertaSchema' }),
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),

    /**
     * @deprecated se usa idConfigVecino
     */
    idVecino: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'VecinoSchema' }),
    idConfigVecino: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ConfigVecinoSchema' }),
    idUsuario: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'UsuarioSchema' }),
    fecha: z.string().optional().meta({ 'x-bson': 'date' }),
    mensaje: z.string().optional(),
    remitente: z.string().optional(),

    /**
     * Lectura por monitoreo de los mensajes del vecino: cuándo y qué operador
     * abrió el chat por primera vez después de recibirlo.
     */
    fechaLectura: z.string().optional().meta({ 'x-bson': 'date' }),
    idUsuarioLectura: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'UsuarioSchema' }),
  })
  .meta({ 'x-collection': 'alertamensajes' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IAlertaMensaje {
  id?: string;
  idAlerta?: string;
  idCliente?: string;
  /**
   * @deprecated se usa idConfigVecino
   */
  idVecino?: string;
  idConfigVecino?: string;
  idUsuario?: string;
  fecha?: string;
  mensaje?: string;
  remitente?: string;
  /**
   * Lectura por monitoreo de los mensajes del vecino: cuándo y qué operador
   * abrió el chat por primera vez después de recibirlo.
   */
  fechaLectura?: string;
  idUsuarioLectura?: string;
}
