import { z } from 'zod';
import { CoordenadasSchema } from '../../auxiliares/coordenadas';
import { ICliente } from '../cliente';
import { ICoordenadas } from '../../auxiliares/coordenadas';

export const TipoDePuntoSchema = z.enum([
  'Escuela',
  'Hospital',
  'Comisaría',
  'Bomberos',
  'Municipalidad',
  'Otros',
]);
export type TipoDePunto = z.infer<typeof TipoDePuntoSchema>;

export const PuntoSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),

    // Datos
    tipo: TipoDePuntoSchema.optional(), // 'Escuela'
    nombre: z.string().optional(),
    descripcion: z.string().optional(),
    areaDeCobertura: z.number().optional(), // En metros
    geojson: z
      .object({
        type: z.literal('Point'), //  Point LineString  Polygon  MultiPoint  MultiLineString  MultiPolygon  GeometryCollection
        coordinates: z.tuple([z.number(), z.number()]),
      })
      .optional()
      .meta({ 'x-bson': 'mixed' }),
    coordenadas: CoordenadasSchema.optional().meta({ 'x-bson': 'mixed' }),
    urlIcono: z.string().optional(),

    // Tenant
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),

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
  })
  .meta({ 'x-collection': 'puntos' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IPunto {
  _id?: string;
  // Datos
  tipo?: TipoDePunto; // 'Escuela'
  nombre?: string;
  descripcion?: string;
  areaDeCobertura?: number; // En metros
  geojson?: {
    type: 'Point'; //  Point LineString  Polygon  MultiPoint  MultiLineString  MultiPolygon  GeometryCollection
    coordinates: [number, number];
  };
  coordenadas?: ICoordenadas;
  urlIcono?: string;
  // Tenant
  idCliente?: string;

  // Virtuals
  cliente?: ICliente;
}
