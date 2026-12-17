import { z } from 'zod';
import { CoordenadasSchema } from '../auxiliares/coordenadas';
import { ICoordenadas } from '../auxiliares';
import { ICliente } from './cliente';

export const ConexionPorticoSchema = z.object({
  ip: z.string().optional(),
  mask: z.number().optional(),
  gateway: z.string().optional(),
  dns: z.string().optional(),
  static: z.boolean().optional(),
});
export type IConexionPortico = z.infer<typeof ConexionPorticoSchema>;

export const ConfigPorticoSchema = z.object({
  numeroCamara: z.string().optional(),
  disSupP: z.number().optional(),
  disIzqP: z.number().optional(),
  tamP: z.number().optional(),
});
export type IConfigPortico = z.infer<typeof ConfigPorticoSchema>;

export const PorticoSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    nombre: z.string().optional(),
    ubicacionManual: CoordenadasSchema.optional().meta({ 'x-bson': 'mixed' }),
    geojson: z
      .object({
        type: z.literal('Point'),
        coordinates: z.tuple([z.number(), z.number()]),
      })
      .optional()
      .meta({ 'x-bson': 'mixed' }),
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),
    macAddress: z.string().optional(),
    marcaCamara: z.string().optional(),
    modeloCamara: z.string().optional(),
    fechaCreacion: z.string().optional().meta({ 'x-bson': 'date' }),
    fechaColocacion: z.string().optional(),
    online: z.boolean().optional(),
    imgFondo: z.string().optional(),
    tamFondo: z.number().optional(),
    configuraciones: z
      .array(ConfigPorticoSchema)
      .optional()
      .meta({ 'x-bson': 'mixed' }),
    cantCamaras: z.number().optional(),
    conexion: ConexionPorticoSchema.optional().meta({ 'x-bson': 'mixed' }),

    //Populate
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
  .meta({ 'x-collection': 'porticos' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IPortico {
  _id?: string;
  nombre?: string;
  ubicacionManual?: ICoordenadas;
  geojson?: {
    type: 'Point';
    coordinates: [number, number];
  };
  idCliente?: string;
  macAddress?: string;
  marcaCamara?: string;
  modeloCamara?: string;
  fechaCreacion?: string;
  fechaColocacion?: string;
  online?: boolean;
  imgFondo?: string;
  tamFondo?: number;
  configuraciones?: IConfigPortico[];
  cantCamaras?: number;
  conexion?: IConexionPortico;
  //Populate
  cliente?: ICliente;
}

export const ResumenPorticosPorClienteSchema = z.object({
  cliente: z.string(),
  cantidad: z.number(),
});
export type IResumenPorticosPorCliente = z.infer<
  typeof ResumenPorticosPorClienteSchema
>;

export const CreatePorticoSchema = PorticoSchema.partial().omit({
  _id: true,
  cliente: true,
});
export type ICreatePortico = z.infer<typeof CreatePorticoSchema>;

export const UpdatePorticoSchema = PorticoSchema.partial().omit({
  _id: true,
  cliente: true,
});
export type IUpdatePortico = z.infer<typeof UpdatePorticoSchema>;
