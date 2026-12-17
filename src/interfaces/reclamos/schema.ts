import { z } from 'zod';
import { ICliente } from '../cliente';
import { IConfigVecino } from '../config-vecino';
import { IVecino } from '../vecinos/vecino.model';

export const EstadoReclamoEnumSchema = z.enum([
  'Nuevo',
  'En Proceso',
  'Finalizado',
]);
export type EstadoReclamo = z.infer<typeof EstadoReclamoEnumSchema>;

export const ReclamoSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),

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
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),
    fechaCreacion: z.string().optional().meta({ 'x-bson': 'date' }),
    fechaHecho: z.string().optional().meta({ 'x-bson': 'date' }),
    denunciaPrevia: z.boolean().optional(),
    documentoDenunciaPrevia: z.string().optional(),
    anonimo: z.boolean().optional(),
    titulo: z.string().optional(),
    datos: z.string().optional(),
    direccion: z.string().optional(),
    observaciones: z.string().optional(),
    documentos: z.array(z.string()).optional().meta({ 'x-bson': 'mixed' }),
    requiereContacto: z.boolean().optional(),

    // Estado
    estado: EstadoReclamoEnumSchema.optional(),

    // Virtuals
    cliente: z
      .custom<ICliente>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'ClienteSchema',
          localField: 'idCliente',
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
  })
  .meta({ 'x-collection': 'reclamos' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IReclamo {
  _id?: string;
  /**
   * @deprecated se usa idConfigVecino
   */
  idVecino?: string;
  idConfigVecino?: string;
  idCliente?: string;
  fechaCreacion?: string;
  fechaHecho?: string;
  denunciaPrevia?: boolean;
  documentoDenunciaPrevia?: string;
  anonimo?: boolean;
  titulo?: string;
  datos?: string;
  direccion?: string;
  observaciones?: string;
  documentos?: string[];
  requiereContacto?: boolean;

  // Estado
  estado?: EstadoReclamo;

  // Virtuals
  cliente?: ICliente;
  /**
   * @deprecated usar `configVecino.datosPersonales` (la colección vecinos está deprecada).
   * El virtual se mantiene solo por compatibilidad con los populate existentes.
   */
  vecino?: IVecino;
  configVecino?: IConfigVecino;
}
