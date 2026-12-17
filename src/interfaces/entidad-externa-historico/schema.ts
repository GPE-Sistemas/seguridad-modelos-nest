import { z } from 'zod';
import { ICliente } from '../cliente';
import { ICentroMonitoreo } from '../centro-monitoreo';

export const EntidadExternaHistoricoSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    nombre: z.string(), // Normalizado (lowercase, trimmed)
    idCliente: z
      .string()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),
    idCentroMonitoreo: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'CentroMonitoreoSchema' }), // Opcional para scope futuro
    frecuenciaUso: z.number(),
    fechaUltimoUso: z.string().meta({ 'x-bson': 'date' }),
    fechaCreacion: z.string().meta({ 'x-bson': 'date' }),
    activo: z.boolean(),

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
    centroMonitoreo: z
      .custom<ICentroMonitoreo>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'CentroMonitoreoSchema',
          localField: 'idCentroMonitoreo',
          foreignField: '_id',
          justOne: true,
        },
      }),
  })
  .meta({ 'x-collection': 'entidadexternahistoricos' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IEntidadExternaHistorico {
  _id?: string;
  nombre: string; // Normalizado (lowercase, trimmed)
  idCliente: string;
  idCentroMonitoreo?: string; // Opcional para scope futuro
  frecuenciaUso: number;
  fechaUltimoUso: string;
  fechaCreacion: string;
  activo: boolean;

  // Virtuals
  cliente?: ICliente;
  centroMonitoreo?: ICentroMonitoreo;
}

export const CreateEntidadExternaHistoricoSchema =
  EntidadExternaHistoricoSchema.partial()
    .omit({ _id: true, cliente: true, centroMonitoreo: true })
    .extend({
      nombre: z.string(), // Requerido
      idCliente: z.string(), // Requerido
    });
export type ICreateEntidadExternaHistorico = z.infer<
  typeof CreateEntidadExternaHistoricoSchema
>;

export const UpdateEntidadExternaHistoricoSchema =
  EntidadExternaHistoricoSchema.partial().omit({
    _id: true,
    cliente: true,
    centroMonitoreo: true,
  });
export type IUpdateEntidadExternaHistorico = z.infer<
  typeof UpdateEntidadExternaHistoricoSchema
>;
