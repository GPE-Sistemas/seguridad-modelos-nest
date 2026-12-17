import { z } from 'zod';
import { CoordenadasSchema } from '../../auxiliares/coordenadas';
import { IAlerta } from '../alertas/alerta.model';
import { ICoordenadas } from '../../auxiliares/coordenadas';
import { IVecino } from '../vecinos/vecino.model';
import { IConfigVecino } from '../config-vecino';

export const EventoSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    idCliente: z.string().optional().meta({ 'x-bson': 'objectId' }),
    fecha: z.string().optional().meta({ 'x-bson': 'date' }),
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
      .optional()
      .meta({ 'x-bson': 'mixed' }),

    /**
     * @deprecated se usa idConfigVecino
     */
    idVecino: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'VecinoSchema' }),
    idConfigVecino: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ConfigVecinoSchema' }),
    idAlerta: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'AlertaSchema' }),
    observaciones: z.string().optional(),
    victima: z.string().optional(),
    causante: z.string().optional(),

    // Virtuals
    /**
     * @deprecated usar `configVecino.datosPersonales` (la colección vecinos está deprecada).
     * El virtual se mantiene solo por compatibilidad con los populate existentes.
     */
    vecino: z
      .custom<IVecino>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'VecinoSchema',
          localField: 'idVecino',
          foreignField: '_id',
          justOne: true,
        },
      }),
    configVecino: z
      .custom<IConfigVecino>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'ConfigVecinoSchema',
          localField: 'idConfigVecino',
          foreignField: '_id',
          justOne: true,
        },
      }),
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
  .meta({ 'x-collection': 'eventos' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IEvento {
  _id?: string;
  idCliente?: string;
  fecha?: string;
  emisor?: string;
  categoria?: string;
  tags?: string[];
  direccion?: string;
  coordenadas?: ICoordenadas;
  // GEOJSON
  // https://www.mongodb.com/docs/manual/reference/geojson/
  // type es el tipo de objeto a guardar
  //  Point LineString  Polygon  MultiPoint  MultiLineString  MultiPolygon  GeometryCollection
  geojson?: {
    type: 'Point';
    coordinates: [number, number];
  };
  /**
   * @deprecated se usa idConfigVecino
   */
  idVecino?: string;
  idConfigVecino?: string;
  idAlerta?: string;
  observaciones?: string;
  victima?: string;
  causante?: string;
  // Virtuals
  /**
   * @deprecated usar `configVecino.datosPersonales` (la colección vecinos está deprecada).
   * El virtual se mantiene solo por compatibilidad con los populate existentes.
   */
  vecino?: IVecino;
  configVecino?: IConfigVecino;
  alerta?: IAlerta;
}
