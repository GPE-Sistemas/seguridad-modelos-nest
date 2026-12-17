import { z } from 'zod';
import { TipoDePuntoSchema } from './schema';
import { CoordenadasSchema } from '../../auxiliares/coordenadas';

export const CreatePuntoSchema = z.object({
  tipo: TipoDePuntoSchema.optional(), // 'Escuela'
  nombre: z.string().optional(),
  descripcion: z.string().optional(),
  areaDeCobertura: z.number().optional(), // En metros
  geojson: z
    .object({
      type: z.literal('Point'), //  Point LineString  Polygon  MultiPoint  MultiLineString  MultiPolygon  GeometryCollection
      coordinates: z.tuple([z.number(), z.number()]),
    })
    .optional(),
  coordenadas: CoordenadasSchema.optional(),
  urlIcono: z.string().optional(),

  // Tenant
  idCliente: z.string().optional(),
});
export type ICreatePunto = z.infer<typeof CreatePuntoSchema>;
