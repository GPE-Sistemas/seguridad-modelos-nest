import { z } from 'zod';
import { CoordenadasSchema } from '../../auxiliares/coordenadas';

export const CrearEventoSchema = z.object({
  idCliente: z.string().optional(),
  observaciones: z.string().optional(),
  fecha: z.string(),
  emisor: z.string().optional(),
  categoria: z.string(),
  tags: z.array(z.string()),
  direccion: z.string().optional(),
  coordenadas: CoordenadasSchema.optional(),

  // GEOJSON
  // https://www.mongodb.com/docs/manual/reference/geojson/
  // type es el tipo de objeto a guardar
  //  Point LineString  Polygon  MultiPoint  MultiLineString  MultiPolygon  GeometryCollection
  geojson: z
    .object({
      type: z.literal('Point'),
      coordinates: z.tuple([z.number(), z.number()]),
    })
    .optional(),
  victima: z.string().optional(),
  causante: z.string().optional(),

  /**
   * @deprecated se usa idConfigVecino
   */
  idVecino: z.string().optional(),
  idConfigVecino: z.string().optional(),
  idAlerta: z.string().optional(),
});
export type ICrearEvento = z.infer<typeof CrearEventoSchema>;

export const UpdateEventoSchema = z.object({
  observaciones: z.string().optional(),
  fecha: z.string().optional(),
  emisor: z.string().optional(),
  categoria: z.string().optional(),
  tags: z.array(z.string()).optional(),
  direccion: z.string().optional(),
  coordenadas: CoordenadasSchema.optional(),

  // GEOJSON
  // https://www.mongodb.com/docs/manual/reference/geojson/
  // type es el tipo de objeto a guardar
  //  Point LineString  Polygon  MultiPoint  MultiLineString  MultiPolygon  GeometryCollection
  geojson: z
    .object({
      type: z.literal('Point'),
      coordinates: z.tuple([z.number(), z.number()]),
    })
    .optional(),
  victima: z.string().optional(),
  causante: z.string().optional(),

  /**
   * @deprecated se usa idConfigVecino
   */
  idVecino: z.string().optional(),
  idConfigVecino: z.string().optional(),
  idAlerta: z.string().optional(),
});
export type IUpdateEvento = z.infer<typeof UpdateEventoSchema>;
