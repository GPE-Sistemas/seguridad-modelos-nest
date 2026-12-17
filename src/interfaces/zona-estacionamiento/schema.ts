import { z } from 'zod';
import { CoordenadasSchema } from '../../auxiliares/coordenadas';
import { ICoordenadas } from '../../auxiliares';
import { ICliente } from '../cliente';

export const RangoEstacionamientoSchema = z.object({
  dia: z.number().optional(), // 0 - 6 (Domingo - Sabado) Como en el Date.getDay()
  desde: z.string().optional(),
  hasta: z.string().optional(),
  costoFraccion: z.number().optional(), // Cantidades de unidad fija
  costoHora: z.number().optional(), // Cantidades de unidad fija
  fraccion: z.number().optional(), // Tiempo en minutos
  fraccionMinima: z.number().optional(), // Tiempo en minutos
  tiempoDeGracia: z.number().optional(), // MINUTOS
  costoInfraccion: z.number().optional(), // Cantidades de unidad fija
});
export type RangoEstacionamiento = z.infer<typeof RangoEstacionamientoSchema>;

export const AbonoSchema = z.object({
  cantidadDias: z.number().optional(),
  costo: z.number().optional(), // Cantidades de unidad fija
});
export type IAbono = z.infer<typeof AbonoSchema>;

export const ZonaEstacionamientoSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),
    nombre: z.string().optional(),
    rangos: z
      .array(RangoEstacionamientoSchema)
      .optional()
      .meta({ 'x-bson': 'mixed' }),
    abonos: z.array(AbonoSchema).optional().meta({ 'x-bson': 'mixed' }),
    coordenadas: z
      .array(CoordenadasSchema)
      .optional()
      .meta({ 'x-bson': 'mixed' }),
    strokeColor: z.string().optional(),
    fillColor: z.string().optional(),
    geojson: z
      .object({
        type: z.literal('Polygon'),
        coordinates: z.array(z.array(z.tuple([z.number(), z.number()]))),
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
  })
  .meta({ 'x-collection': 'zonaestacionamientos' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IZonaEstacionamiento {
  _id?: string;
  idCliente?: string;
  nombre?: string;
  rangos?: RangoEstacionamiento[];
  abonos?: IAbono[];
  coordenadas?: ICoordenadas[];
  strokeColor?: string;
  fillColor?: string;
  geojson?: {
    type: 'Polygon';
    coordinates: [number, number][][];
  };

  // Virtuals
  cliente?: ICliente;
}

export const CreateZonaEstacionamientoSchema =
  ZonaEstacionamientoSchema.partial().omit({ _id: true, cliente: true });
export type ICreateZonaEstacionamiento = z.infer<
  typeof CreateZonaEstacionamientoSchema
>;

export const UpdateZonaEstacionamientoSchema =
  ZonaEstacionamientoSchema.partial().omit({ _id: true, cliente: true });
export type IUpdateZonaEstacionamiento = z.infer<
  typeof UpdateZonaEstacionamientoSchema
>;
