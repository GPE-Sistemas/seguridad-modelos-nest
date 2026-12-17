import { z } from 'zod';
import { UbicacionSchema } from '../auxiliares/ubicacion';
import { IUbicacion } from '../auxiliares/ubicacion';
import { ILocalidad } from './localidades/schema';

export const BarrioSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    nombre: z.string().optional(),
    ubicacion: UbicacionSchema.optional().meta({ 'x-bson': 'mixed' }),
    geojson: z
      .object({
        type: z.literal('Polygon'),
        coordinates: z.array(z.array(z.tuple([z.number(), z.number()]))),
      })
      .optional()
      .meta({ 'x-bson': 'mixed' }),
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),
    idLocalidad: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'LocalidadSchema' }),

    // Populate
    localidad: z
      .custom<ILocalidad>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'LocalidadSchema',
          localField: 'idLocalidad',
          foreignField: '_id',
          justOne: true,
        },
      }),
  })
  .meta({ 'x-collection': 'barrios' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IBarrio {
  _id?: string;
  nombre?: string;
  ubicacion?: IUbicacion;
  geojson?: {
    type: 'Polygon';
    coordinates: [number, number][][];
  };
  idCliente?: string;
  idLocalidad?: string;
  // Populate
  localidad?: ILocalidad;
}

export const CreateBarrioSchema = BarrioSchema.partial().omit({
  _id: true,
  localidad: true,
});
export type ICreateBarrio = z.infer<typeof CreateBarrioSchema>;

export const UpdateBarrioSchema = BarrioSchema.partial().omit({
  _id: true,
  localidad: true,
});
export type IUpdateBarrio = z.infer<typeof UpdateBarrioSchema>;
