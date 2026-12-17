import { z } from 'zod';
import { ISirena } from './sirena.model';

export const LogSirenaSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    chipId: z.string().optional(),
    fecha: z.string().optional().meta({ 'x-bson': 'date' }),
    evento: z.string().optional(),
    mensaje: z.string().optional(),
    origen: z.string().optional(),

    //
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
  .meta({ 'x-collection': 'logsirenas' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface ILogSirena {
  _id?: string;
  chipId?: string;
  fecha?: string;
  evento?: string;
  mensaje?: string;
  origen?: string;
  //
  sirena?: ISirena;
}
