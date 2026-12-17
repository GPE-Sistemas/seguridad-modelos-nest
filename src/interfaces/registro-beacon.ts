import { z } from 'zod';
import { IConfigVecino } from './config-vecino';

export const RegistroBeaconSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    mac: z.string().optional(),
    fechaCreacion: z.string().optional().meta({ 'x-bson': 'date' }),
    idConfigVecino: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ConfigVecinoSchema' }),
    geojson: z
      .object({
        type: z.literal('Point'),
        coordinates: z.tuple([z.number(), z.number()]),
      })
      .optional()
      .meta({ 'x-bson': 'mixed' }),
    imei: z.string().optional(),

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
  })
  .meta({ 'x-collection': 'registrobeacons' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IRegistroBeacon {
  _id?: string;
  mac?: string;
  fechaCreacion?: string;
  idConfigVecino?: string;
  geojson?: {
    type: 'Point';
    coordinates: [number, number];
  };
  imei?: string;
  // Populate
  configVecino?: IConfigVecino;
}

export const CreateRegistroBeaconSchema = RegistroBeaconSchema.partial().omit({
  _id: true,
  configVecino: true,
});
export type ICreateRegistroBeacon = z.infer<typeof CreateRegistroBeaconSchema>;

export const UpdateRegistroBeaconSchema = RegistroBeaconSchema.partial().omit({
  _id: true,
  configVecino: true,
});
export type IUpdateRegistroBeacon = z.infer<typeof UpdateRegistroBeaconSchema>;
