import { z } from 'zod';
import { IConfigVecino } from '../config-vecino';

export const DominioSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    idConfigVecino: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ConfigVecinoSchema' }),
    dominio: z.string().optional(),

    // Virtuals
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
  .meta({ 'x-collection': 'dominios' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IDominio {
  _id?: string;
  idConfigVecino?: string;

  dominio?: string;

  // Virtuals
  configVecino?: IConfigVecino;
}

export const CreateDominioSchema = DominioSchema.partial().omit({
  _id: true,
  configVecino: true,
});
export type ICreateDominio = z.infer<typeof CreateDominioSchema>;

export const UpdateDominioSchema = DominioSchema.partial().omit({
  _id: true,
  configVecino: true,
});
export type IUpdateDominio = z.infer<typeof UpdateDominioSchema>;
