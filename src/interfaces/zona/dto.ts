import { z } from 'zod';
import { CoordenadasSchema } from '../../auxiliares/coordenadas';

export const CrearZonaInputSchema = z.object({
  nombre: z.string(),
  coordenadas: z.array(CoordenadasSchema),

  // GEOJSON
  // https://www.mongodb.com/docs/manual/reference/geojson/
  // type es el tipo de objeto a guardar
  //  Point LineString  Polygon  MultiPoint  MultiLineString  MultiPolygon  GeometryCollection
  geojson: z
    .object({
      type: z.literal('Polygon'),
      coordinates: z.array(z.array(z.tuple([z.number(), z.number()]))),
    })
    .optional(),
  superficie: z.number().optional(),
  idCliente: z.string(),
  idsPrioridad: z.array(z.string()),
});
export type ICrearZonaInput = z.infer<typeof CrearZonaInputSchema>;

export const UpdateZonaInputSchema = z.object({
  nombre: z.string().optional(),
  coordenadas: z.array(CoordenadasSchema).optional(),

  // GEOJSON
  // https://www.mongodb.com/docs/manual/reference/geojson/
  // type es el tipo de objeto a guardar
  //  Point LineString  Polygon  MultiPoint  MultiLineString  MultiPolygon  GeometryCollection
  geojson: z
    .object({
      type: z.literal('Polygon'),
      coordinates: z.array(z.array(z.tuple([z.number(), z.number()]))),
    })
    .optional(),
  superficie: z.number().optional(),
  idsPrioridad: z.array(z.string()).optional(),
});
export type IUpdateZonaInput = z.infer<typeof UpdateZonaInputSchema>;

export const NuevaZonaInputSchema = z.object({
  nombre: z.string(),
  coordenadas: z.array(CoordenadasSchema),

  // GEOJSON
  // https://www.mongodb.com/docs/manual/reference/geojson/
  // type es el tipo de objeto a guardar
  //  Point LineString  Polygon  MultiPoint  MultiLineString  MultiPolygon  GeometryCollection
  geojson: z
    .object({
      type: z.literal('Polygon'),
      coordinates: z.array(z.array(z.tuple([z.number(), z.number()]))),
    })
    .optional(),
  superficie: z.number().optional(),
  idsPrioridad: z.array(z.string()),
});
export type INuevaZonaInput = z.infer<typeof NuevaZonaInputSchema>;
