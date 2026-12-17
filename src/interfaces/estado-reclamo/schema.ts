import { z } from 'zod';
import { EstadoReclamoEnumSchema } from '../reclamos/schema';
import { EstadoReclamo } from '../reclamos';

export const EstadoReclamoSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    idReclamo: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ReclamoSchema' }),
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
    estado: EstadoReclamoEnumSchema.optional(),
    nota: z.string().optional(),
    notaInterna: z.string().optional(),
  })
  .meta({ 'x-collection': 'estadoreclamos' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IEstadoReclamo {
  _id?: string;
  idReclamo?: string;
  idCliente?: string;
  /**
   * @deprecated se usa idConfigVecino
   */
  idVecino?: string;
  idConfigVecino?: string;
  idUsuario?: string;
  fecha?: string;
  estado?: EstadoReclamo;
  nota?: string;
  notaInterna?: string;
}
