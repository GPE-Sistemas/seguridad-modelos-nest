import { z } from 'zod';
import { CoordenadasSchema } from '../auxiliares/coordenadas';
import { ICoordenadas } from '../auxiliares';
import { IBarrio } from './barrio';
import { ICliente } from './cliente';
import { ILocalidad } from './localidades';

/**
 * Quién generó el evento externo, informado por el integrador.
 * La apikey identifica al cliente, pero varias entidades del origen pueden
 * compartir la misma (ej. todas las alarmas de un municipio).
 */
export const OrigenEventoExternoSchema = z.object({
  /** Sistema que envía el evento, ej. 'gestion-alarmas' */
  sistema: z.string().optional(),

  /** Id de la entidad que generó el evento en el sistema de origen (ej. id de la alarma) */
  idExterno: z.string().optional(),

  /** Nombre legible de la entidad, ej. el nombre de la alarma */
  nombre: z.string().optional(),

  /** Id del evento en el sistema de origen */
  idEvento: z.string().optional(),

  /** Detalle libre, ej. partición y zona que detonó */
  detalle: z.string().optional(),
});
export type IOrigenEventoExterno = z.infer<typeof OrigenEventoExternoSchema>;

export const EventoExternoSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    fecha: z.string().optional().meta({ 'x-bson': 'date' }),
    descripcion: z.string().optional(),
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),
    idLocalidad: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'LocalidadSchema' }),
    idBarrio: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'BarrioSchema' }),
    origen: OrigenEventoExternoSchema.optional().meta({ 'x-bson': 'mixed' }),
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
    barrio: z
      .custom<IBarrio>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'BarrioSchema',
          localField: 'idBarrio',
          foreignField: '_id',
          justOne: true,
        },
      }),
  })
  .meta({ 'x-collection': 'eventoexternos' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IEventoExterno {
  _id?: string;
  fecha?: string;
  descripcion?: string;
  idCliente?: string;
  idLocalidad?: string;
  idBarrio?: string;
  origen?: IOrigenEventoExterno;

  coordenadas?: ICoordenadas;
  // GEOJSON
  // https://www.mongodb.com/docs/manual/reference/geojson/
  // type es el tipo de objeto a guardar
  //  Point LineString  Polygon  MultiPoint  MultiLineString  MultiPolygon  GeometryCollection
  geojson?: {
    type: 'Point';
    coordinates: [number, number];
  };

  // Virtuals
  cliente?: ICliente;
  localidad?: ILocalidad;
  barrio?: IBarrio;
}

export const CreateEventoExternoSchema = EventoExternoSchema.partial().omit({
  _id: true,
  cliente: true,
  localidad: true,
  barrio: true,
});
export type ICreateEventoExterno = z.infer<typeof CreateEventoExternoSchema>;

export const UpdateEventoExternoSchema = EventoExternoSchema.partial().omit({
  _id: true,
  cliente: true,
  localidad: true,
  barrio: true,
});
export type IUpdateEventoExterno = z.infer<typeof UpdateEventoExternoSchema>;
