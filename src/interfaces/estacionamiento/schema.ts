import { z } from 'zod';
import { CoordenadasSchema } from '../../auxiliares/coordenadas';
import { ICoordenadas } from '../../auxiliares';
import { ICliente } from '../cliente';
import { IConfigVecino } from '../config-vecino';
import { IZonaEstacionamiento } from '../zona-estacionamiento';

export const EstacionamientoSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    idConfigVecino: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ConfigVecinoSchema' }),
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),
    idZonaEstacionamiento: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ZonaEstacionamientoSchema' }),
    coordenadas: CoordenadasSchema.optional().meta({ 'x-bson': 'mixed' }),
    geojson: z
      .object({
        type: z.literal('Point'),
        coordinates: z.tuple([z.number(), z.number()]),
      })
      .optional()
      .meta({ 'x-bson': 'mixed' }),
    tipo: z.enum(['Abono', 'Temporal']).optional(),
    fechaInicio: z.string().optional(),
    fechaFinalizacionAutomatica: z
      .string()
      .optional()
      .meta({ 'x-computed': true }),
    dominio: z.string().optional(),

    // Datos que se cargan al finalizar el estacionamiento
    monto: z.number().optional().meta({ 'x-computed': true }),
    fechaFin: z.string().optional(),

    // Virtuals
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
    zonaEstacionamiento: z
      .custom<IZonaEstacionamiento>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'ZonaEstacionamientoSchema',
          localField: 'idZonaEstacionamiento',
          foreignField: '_id',
          justOne: true,
        },
      }),
  })
  .meta({ 'x-collection': 'estacionamientos' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IEstacionamiento {
  _id?: string;
  idConfigVecino?: string;
  idCliente?: string;
  idZonaEstacionamiento?: string;
  coordenadas?: ICoordenadas;
  geojson?: {
    type: 'Point';
    coordinates: [number, number];
  };
  tipo?: 'Abono' | 'Temporal';
  fechaInicio?: string;
  fechaFinalizacionAutomatica?: string;
  dominio?: string;

  // Datos que se cargan al finalizar el estacionamiento
  monto?: number;
  fechaFin?: string;

  // Virtuals
  configVecino?: IConfigVecino;
  cliente?: ICliente;
  zonaEstacionamiento?: IZonaEstacionamiento;
}

export const CreateEstacionamientoSchema = EstacionamientoSchema.partial().omit(
  { _id: true, cliente: true, configVecino: true, zonaEstacionamiento: true },
);
export type ICreateEstacionamiento = z.infer<
  typeof CreateEstacionamientoSchema
>;

export const UpdateEstacionamientoSchema = EstacionamientoSchema.partial().omit(
  { _id: true, cliente: true, configVecino: true, zonaEstacionamiento: true },
);
export type IUpdateEstacionamiento = z.infer<
  typeof UpdateEstacionamientoSchema
>;
