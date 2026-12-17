import { z } from 'zod';
import { UbicacionSchema } from '../../auxiliares/ubicacion';
import { IUbicacion } from '../../auxiliares/ubicacion';

export const LocalidadSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    nombre: z.string().optional(),
    ubicacion: UbicacionSchema.optional().meta({ 'x-bson': 'mixed' }),

    // GEOJSON
    // https://www.mongodb.com/docs/manual/reference/geojson/
    // type es el tipo de objeto a guardar
    //  Point LineString  Polygon  MultiPoint  MultiLineString  MultiPolygon  GeometryCollection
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
  })
  .meta({ 'x-collection': 'localidads' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface ILocalidad {
  _id?: string;
  nombre?: string;
  ubicacion?: IUbicacion;
  // GEOJSON
  // https://www.mongodb.com/docs/manual/reference/geojson/
  // type es el tipo de objeto a guardar
  //  Point LineString  Polygon  MultiPoint  MultiLineString  MultiPolygon  GeometryCollection
  geojson?: {
    type: 'Polygon';
    coordinates: [number, number][][];
  };
  idCliente?: string;
}

export const CreateLocalidadSchema = z.object({
  nombre: z.string().optional(),
  ubicacion: UbicacionSchema.optional(),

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
  idCliente: z.string().optional(),
});
export type ICreateLocalidad = z.infer<typeof CreateLocalidadSchema>;

export const UpdateLocalidadSchema = z.object({
  nombre: z.string().optional(),
  ubicacion: UbicacionSchema.optional(),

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
  idCliente: z.string().optional(),
});
export type IUpdateLocalidad = z.infer<typeof UpdateLocalidadSchema>;
