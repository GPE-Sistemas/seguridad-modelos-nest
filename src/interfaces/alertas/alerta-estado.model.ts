import { z } from 'zod';
import { EstadosSchema } from './alerta-estado.dto';
import { Estados } from './alerta-estado.dto';
import { IAlertaMedia } from './alerta-media.model';
import { IAlerta } from './alerta.model';
import { IUsuario } from '../usuario';

export const AlertaEstadoSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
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
    estado: EstadosSchema.optional(),
    nota: z.string().optional(),
    notaPredefinida: z.string().optional(),
    multimedia: z
      .array(z.custom<IAlertaMedia>())
      .optional()
      .meta({ 'x-bson': 'mixed' }),
    notaInterna: z.string().optional(),

    // Virtuals
    alerta: z
      .custom<IAlerta>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'AlertaSchema',
          localField: 'idAlerta',
          foreignField: '_id',
          justOne: true,
        },
      }),
    usuario: z
      .custom<IUsuario>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'UsuarioSchema',
          localField: 'idUsuario',
          foreignField: '_id',
          justOne: true,
        },
      }),
  })
  .meta({ 'x-collection': 'alertaestados' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IAlertaEstado {
  _id?: string;
  idAlerta?: string;
  idCliente?: string;
  /**
   * @deprecated se usa idConfigVecino
   */
  idVecino?: string;
  idConfigVecino?: string;
  idUsuario?: string;
  fecha?: string;
  estado?: Estados;
  nota?: string;
  notaPredefinida?: string;
  multimedia?: IAlertaMedia[];
  notaInterna?: string;
  // Virtuals
  alerta?: IAlerta;
  usuario?: IUsuario;
}
