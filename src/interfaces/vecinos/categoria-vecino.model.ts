import { z } from 'zod';
import { ICategoria } from '../categoria';
import { IConfigVecino } from '../config-vecino';
import { IUsuario } from '../usuario';
import { IArchivoVecino } from './archivo-vecino.dto';
import { IVecino } from './vecino.model';

export const CategoriaVecinoSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    fechaCreacion: z.string().optional().meta({ 'x-bson': 'date' }),
    desde: z.string().optional().meta({ 'x-bson': 'date' }),
    hasta: z.string().optional().meta({ 'x-bson': 'date' }),
    idCategoria: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'CategoriaSchema' }),

    /**
     * @deprecated se usa idConfigVecino
     */
    idVecino: z.string().optional().meta({ 'x-bson': 'objectId' }),
    idConfigVecino: z.string().optional().meta({ 'x-bson': 'objectId' }),
    idCliente: z.string().optional().meta({ 'x-bson': 'objectId' }),
    idUsuario: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'UsuarioSchema' }),
    idsArchivosVecino: z
      .array(z.string())
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ArchivoVecinoSchema' }),

    // Virtuals
    categoria: z
      .custom<ICategoria>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'CategoriaSchema',
          localField: 'idCategoria',
          foreignField: '_id',
          justOne: true,
        },
      }),

    /**
     * @deprecated usar `configVecino.datosPersonales` (la colección vecinos está deprecada).
     * El virtual se mantiene solo por compatibilidad con los populate existentes.
     */
    vecino: z
      .custom<IVecino>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'VecinoSchema',
          localField: 'idVecino',
          foreignField: '_id',
          justOne: true,
        },
      }),
    configVecino: z
      .custom<IConfigVecino>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'ConfigVecinoSchema',
          localField: 'idConfigVecino',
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
    archivosVecinos: z
      .array(z.custom<IArchivoVecino>())
      .optional()
      .meta({
        'x-populate': {
          ref: 'ArchivoVecinoSchema',
          localField: 'idsArchivosVecino',
          foreignField: '_id',
          justOne: false,
        },
      }),
  })
  .meta({ 'x-collection': 'categoriavecinos' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface ICategoriaVecino {
  _id?: string;
  fechaCreacion?: string;
  desde?: string;
  hasta?: string;
  idCategoria?: string;
  /**
   * @deprecated se usa idConfigVecino
   */
  idVecino?: string;
  idConfigVecino?: string;
  idCliente?: string;
  idUsuario?: string;
  idsArchivosVecino?: string[];
  // Virtuals
  categoria?: ICategoria;
  /**
   * @deprecated usar `configVecino.datosPersonales` (la colección vecinos está deprecada).
   * El virtual se mantiene solo por compatibilidad con los populate existentes.
   */
  vecino?: IVecino;
  configVecino?: IConfigVecino;
  usuario?: IUsuario;
  archivosVecinos?: IArchivoVecino[];
}
