import { z } from 'zod';
import { CoordenadasSchema } from '../../auxiliares/coordenadas';
import { ICoordenadas } from '../..';
import { IAlerta } from './alerta.model';

export const AlertaUbicacionSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    idAlerta: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'AlertaSchema' }),
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),
    fecha: z.string().optional().meta({ 'x-bson': 'date' }),
    ubicacion: CoordenadasSchema.optional(),

    // GEOJSON
    // https://www.mongodb.com/docs/manual/reference/geojson/
    // type es el tipo de objeto a guardar
    //  Point LineString  Polygon  MultiPoint  MultiLineString  MultiPolygon  GeometryCollection
    geojson: z
      .object({
        type: z.literal('Point'),
        coordinates: z.tuple([z.number(), z.number()]),
      })
      .optional()
      .meta({ 'x-bson': 'mixed' }),
    direccion: z.string().optional(),

    // Virtuals
    alerta: z
      .custom<IAlerta>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'AlertaSchema',
          localField: 'idAlerta',
          foreignField: '_id',
          justOne: true,
        },
      }),
  })
  .meta({ 'x-collection': 'alertaubicacions' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IAlertaUbicacion {
  _id?: string;
  idAlerta?: string;
  idCliente?: string;
  fecha?: string;
  ubicacion?: ICoordenadas;
  // GEOJSON
  // https://www.mongodb.com/docs/manual/reference/geojson/
  // type es el tipo de objeto a guardar
  //  Point LineString  Polygon  MultiPoint  MultiLineString  MultiPolygon  GeometryCollection
  geojson?: {
    type: 'Point';
    coordinates: [number, number];
  };
  direccion?: string;
  // Virtuals
  alerta?: IAlerta;
}
