import { z } from 'zod';
import { ISirena } from '../..';
import { IControl } from './control.model';

export const ControlSirenaSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    chipIdControl: z.string().optional(),
    chipIdSirena: z.string().optional(),

    // Virtuals
    control: z
      .custom<IControl>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'ControlSchema',
          localField: 'chipIdControl',
          foreignField: 'chipId',
          justOne: true,
        },
      }),
    sirena: z
      .custom<ISirena>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'SirenaSchema',
          localField: 'chipIdSirena',
          foreignField: 'chipId',
          justOne: true,
        },
      }),
  })
  .meta({ 'x-collection': 'controlsirenas' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IControlSirena {
  _id?: string;
  chipIdControl?: string;
  chipIdSirena?: string;

  // Virtuals
  control?: IControl;
  sirena?: ISirena;
}
