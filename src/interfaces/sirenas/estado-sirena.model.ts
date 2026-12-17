import { z } from 'zod';
import { ICliente } from '../cliente';
import { ISirena } from './sirena.model';

export const EstadoSirenaSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    chipId: z.string().optional(),
    fechaOnline: z.string().optional().meta({ 'x-bson': 'date' }),
    fechaOffline: z.string().optional().meta({ 'x-bson': 'date' }),
    tiempoAcumuladoOnline: z.number().optional(),
    tiempoAcumuladoOffline: z.number().optional(),
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),
    rssi: z.number().optional(),
    ber: z.number().optional(),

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
    sirena: z
      .custom<ISirena>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'SirenaSchema',
          localField: 'chipId',
          foreignField: 'chipId',
          justOne: true,
        },
      }),
  })
  .meta({ 'x-collection': 'estadosirenas' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IEstadoSirena {
  _id?: string;
  chipId?: string;
  fechaOnline?: string;
  fechaOffline?: string;
  tiempoAcumuladoOnline?: number;
  tiempoAcumuladoOffline?: number;
  idCliente?: string;
  rssi?: number;
  ber?: number;

  // Virtuals
  cliente?: ICliente;
  sirena?: ISirena;
}
