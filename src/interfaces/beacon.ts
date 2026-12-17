import { z } from 'zod';
import { ICliente } from './cliente';
import { IConfigVecino } from './config-vecino';

export const BeaconSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    mac: z.string().optional().meta({ 'x-setter': 'uppercase' }),
    fechaCreacion: z.string().optional().meta({ 'x-bson': 'date' }),
    idConfigVecino: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ConfigVecinoSchema' }),
    baneado: z.boolean().optional(),
    etiqueta: z.string().optional(),
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),

    // Populate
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
  .meta({ 'x-collection': 'beacons' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IBeacon {
  _id?: string;
  mac?: string;
  fechaCreacion?: string;
  idConfigVecino?: string;
  baneado?: boolean;
  etiqueta?: string;
  idCliente?: string;
  // Populate
  configVecino?: IConfigVecino;
  cliente?: ICliente;
}

export const CreateBeaconSchema = BeaconSchema.partial().omit({
  _id: true,
  cliente: true,
  configVecino: true,
});
export type ICreateBeacon = z.infer<typeof CreateBeaconSchema>;

export const UpdateBeaconSchema = BeaconSchema.partial().omit({
  _id: true,
  cliente: true,
  configVecino: true,
});
export type IUpdateBeacon = z.infer<typeof UpdateBeaconSchema>;
