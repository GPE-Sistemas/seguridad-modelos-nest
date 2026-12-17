import { z } from 'zod';
import { CoordenadasSchema } from '../../auxiliares/coordenadas';
import { TiposCentroMonitoreoSchema } from './schema';

export const CrearCentroMonitoreoInputSchema = z.object({
  nombre: z.string(),
  ubicacion: CoordenadasSchema,
  tipo: TiposCentroMonitoreoSchema.optional(),
  geojson: z
    .object({
      type: z.literal('Point'),
      coordinates: z.tuple([z.number(), z.number()]),
    })
    .optional(),
  idCliente: z.string(),
});
export type ICrearCentroMonitoreoInput = z.infer<
  typeof CrearCentroMonitoreoInputSchema
>;

export const UpdateCentroMonitoreoInputSchema = z.object({
  nombre: z.string().optional(),
  ubicacion: CoordenadasSchema.optional(),
  tipo: TiposCentroMonitoreoSchema.optional(),
  geojson: z
    .object({
      type: z.literal('Point'),
      coordinates: z.tuple([z.number(), z.number()]),
    })
    .optional(),
});
export type IUpdateCentroMonitoreoInput = z.infer<
  typeof UpdateCentroMonitoreoInputSchema
>;

export const NuevoCentroMonitoreoInputSchema = z.object({
  nombre: z.string(),
  ubicacion: CoordenadasSchema,
  tipo: TiposCentroMonitoreoSchema.optional(),
  geojson: z
    .object({
      type: z.literal('Point'),
      coordinates: z.tuple([z.number(), z.number()]),
    })
    .optional(),
});
export type INuevoCentroMonitoreoInput = z.infer<
  typeof NuevoCentroMonitoreoInputSchema
>;
