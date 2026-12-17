import { z } from 'zod';
import { CoordenadasSchema } from '../../auxiliares/coordenadas';
import { ICoordenadas } from '../../auxiliares';
import { ICliente } from '../cliente';
import { IConfigVecino } from '../config-vecino';
import { IUsuario } from '../usuario';
import { IZonaEstacionamiento } from '../zona-estacionamiento';

export const InfraccionSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    idConfigVecino: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ConfigVecinoSchema' }),
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),
    idUsuario: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'UsuarioSchema' }),
    idZonaEstacionamiento: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ZonaEstacionamientoSchema' }),
    tipo: z.enum(['Estacionamiento', 'Velocidad']).optional(),
    fecha: z.string().optional().meta({ 'x-bson': 'date' }),
    coordenada: CoordenadasSchema.optional().meta({ 'x-bson': 'mixed' }),
    geojson: z
      .object({
        type: z.literal('Point'),
        coordinates: z.tuple([z.number(), z.number()]),
      })
      .optional()
      .meta({ 'x-bson': 'mixed' }),
    monto: z.number().optional(), // unidadFija (En el cliente) * costoInfraccion
    paga: z.boolean().optional(),
    idComprobante: z.string().optional(), // Externo al sistema (Una factura o un comprobante de pago de pago fácil)
    fechaPago: z.string().optional(),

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
    usuario: z
      .custom<IUsuario>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'UsuarioSchema',
          localField: 'idUsuario',
          foreignField: '_id',
          justOne: true,
        },
      }),
    zonaEstacionamiento: z
      .custom<IZonaEstacionamiento>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'UsuarioSchema',
          localField: 'idZonaEstacionamiento',
          foreignField: '_id',
          justOne: true,
        },
      }),
  })
  .meta({ 'x-collection': 'infraccions' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IInfraccion {
  _id?: string;
  idConfigVecino?: string;
  idCliente?: string;
  idUsuario?: string;
  idZonaEstacionamiento?: string;
  tipo?: 'Estacionamiento' | 'Velocidad';
  fecha?: string;
  coordenada?: ICoordenadas;
  geojson?: {
    type: 'Point';
    coordinates: [number, number];
  };

  monto?: number; // unidadFija (En el cliente) * costoInfraccion
  paga?: boolean;

  idComprobante?: string; // Externo al sistema (Una factura o un comprobante de pago de pago fácil)
  fechaPago?: string;

  // Virtuals
  cliente?: ICliente;
  configVecino?: IConfigVecino;
  usuario?: IUsuario;
  zonaEstacionamiento?: IZonaEstacionamiento;
}

export const CreateInfraccionSchema = InfraccionSchema.partial().omit({
  _id: true,
  usuario: true,
  cliente: true,
  configVecino: true,
  zonaEstacionamiento: true,
});
export type ICreateInfraccion = z.infer<typeof CreateInfraccionSchema>;

export const UpdateInfraccionSchema = InfraccionSchema.partial().omit({
  _id: true,
  usuario: true,
  cliente: true,
  configVecino: true,
  zonaEstacionamiento: true,
});
export type IUpdateInfraccion = z.infer<typeof UpdateInfraccionSchema>;
