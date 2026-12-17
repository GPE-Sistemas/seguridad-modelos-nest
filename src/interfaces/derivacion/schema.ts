import { z } from 'zod';
import { IBoton } from '../boton';
import { ICentroMonitoreo } from '../centro-monitoreo';
import { ICliente } from '../cliente';

export const DerivacionSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),
    idBoton: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'BotonSchema' }),
    idCentroMonitoreo: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'CentroMonitoreoSchema' }),
    desde: z.string().optional().meta({ 'x-bson': 'date' }),
    hasta: z.string().optional().meta({ 'x-bson': 'date' }),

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
    boton: z
      .custom<IBoton>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'BotonSchema',
          localField: 'idBoton',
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
  .meta({ 'x-collection': 'derivacions' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IDerivacion {
  _id?: string;
  idCliente?: string;
  idBoton?: string;
  idCentroMonitoreo?: string;
  desde?: string;
  hasta?: string;

  // Virtuals
  cliente?: ICliente;
  boton?: IBoton;
  centroMonitoreo?: ICentroMonitoreo;
}

export const CreateDerivacionSchema = DerivacionSchema.partial().omit({
  _id: true,
  cliente: true,
  boton: true,
  centroMonitoreo: true,
});
export type ICreateDerivacion = z.infer<typeof CreateDerivacionSchema>;

export const UpdateDerivacionSchema = DerivacionSchema.partial().omit({
  _id: true,
  cliente: true,
  boton: true,
  centroMonitoreo: true,
});
export type IUpdateDerivacion = z.infer<typeof UpdateDerivacionSchema>;
