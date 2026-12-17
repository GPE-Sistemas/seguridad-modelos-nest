import { z } from 'zod';
import { CoordenadasSchema } from '../../auxiliares/coordenadas';
import { ICentroMonitoreo } from '../centro-monitoreo/schema';
import { ICliente } from '../cliente';
import { ICoordenadas } from '../../auxiliares/coordenadas';

export const ZonaSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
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
      .optional()
      .meta({ 'x-bson': 'mixed' }),
    superficie: z.number().optional(),
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),
    idsPrioridad: z
      .array(z.string())
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'CentroMonitoreoSchema' }),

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
    centrosMonitoreo: z
      .array(z.custom<ICentroMonitoreo>())
      .optional()
      .meta({
        'x-populate': {
          ref: 'CentroMonitoreoSchema',
          localField: 'idsPrioridad',
          foreignField: '_id',
          justOne: false,
        },
      }),
  })
  .meta({ 'x-collection': 'zonas' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IZona {
  _id?: string;
  nombre?: string;
  coordenadas?: ICoordenadas[];
  // GEOJSON
  // https://www.mongodb.com/docs/manual/reference/geojson/
  // type es el tipo de objeto a guardar
  //  Point LineString  Polygon  MultiPoint  MultiLineString  MultiPolygon  GeometryCollection
  geojson?: {
    type: 'Polygon';
    coordinates: [number, number][][];
  };
  superficie?: number;
  idCliente?: string;
  idsPrioridad?: string[];
  // Virtuals
  cliente?: ICliente;
  centrosMonitoreo?: ICentroMonitoreo[];
}
