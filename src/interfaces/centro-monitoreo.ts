import { z } from 'zod';
import { CoordenadasSchema } from '../auxiliares/coordenadas';
import { ICoordenadas } from '../auxiliares';
import { ICliente } from './cliente';

export const TiposCentroMonitoreoSchema = z.enum(['Normal', 'Derivado']);
export type TiposCentroMonitoreo = z.infer<typeof TiposCentroMonitoreoSchema>;

export const CentroMonitoreoSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    nombre: z.string().optional(),
    tipo: TiposCentroMonitoreoSchema.optional(),
    ubicacion: CoordenadasSchema.optional(),
    geojson: z
      .object({
        type: z.literal('Point'),
        coordinates: z.tuple([z.number(), z.number()]),
      })
      .optional()
      .meta({ 'x-bson': 'mixed' }),
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),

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
  })
  .meta({ 'x-collection': 'centromonitoreos' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface ICentroMonitoreo {
  _id?: string;
  nombre?: string;
  tipo?: TiposCentroMonitoreo;
  ubicacion?: ICoordenadas;
  geojson?: {
    type: 'Point';
    coordinates: [number, number];
  };
  idCliente?: string;
  // Virtuals
  cliente?: ICliente;
}

export const CreateCentroMonitoreoSchema = CentroMonitoreoSchema.partial().omit(
  { _id: true },
);
export type ICreateCentroMonitoreo = z.infer<
  typeof CreateCentroMonitoreoSchema
>;

export const UpdateCentroMonitoreoSchema = CentroMonitoreoSchema.partial().omit(
  { _id: true },
);
export type IUpdateCentroMonitoreo = z.infer<
  typeof UpdateCentroMonitoreoSchema
>;
