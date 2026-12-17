import { z } from 'zod';
export const CoordenadasSchema = z.object({
  lat: z.number(),
  lng: z.number(),
});
export type ICoordenadas = z.infer<typeof CoordenadasSchema>;

/**
 * Tipos de geometría GeoJSON que acepta Mongo.
 * https://www.mongodb.com/docs/manual/reference/geojson/
 */
export const GeoJSONTypeSchema = z.enum([
  'Point',
  'LineString',
  'Polygon',
  'MultiPoint',
  'MultiLineString',
  'MultiPolygon',
  'GeometryCollection',
]);
export type GeoJSONType = z.infer<typeof GeoJSONTypeSchema>;
