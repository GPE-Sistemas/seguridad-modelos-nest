import { z } from 'zod';
import { ICliente } from './cliente';
import { IConfigVecino } from './config-vecino';

export const TokenVecinoSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    token: z.string().optional(),
    idConfigVecino: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ConfigVecinoSchema' }),
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),
    fechaCreacion: z.string().optional().meta({ 'x-bson': 'date' }),
    fechaVencimiento: z.string().optional().meta({ 'x-bson': 'date' }),
    fechaUso: z.string().optional().meta({ 'x-bson': 'date' }),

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
  .meta({ 'x-collection': 'tokenvecinos' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface ITokenVecino {
  _id?: string;
  token?: string;
  idConfigVecino?: string;
  idCliente?: string;
  fechaCreacion?: string;
  fechaVencimiento?: string;
  fechaUso?: string;

  // Virtuals
  configVecino?: IConfigVecino;
  cliente?: ICliente;
}

export const ResumenTokensPorFechaSchema = z.object({
  fecha: z.string(),
  cantidad: z.number(),
});
export type IResumenTokensPorFecha = z.infer<
  typeof ResumenTokensPorFechaSchema
>;

export const CreateTokenVecinoSchema = TokenVecinoSchema.partial().omit({
  _id: true,
  cliente: true,
  configVecino: true,
});
export type ICreateTokenVecino = z.infer<typeof CreateTokenVecinoSchema>;

export const UpdateTokenVecinoSchema = TokenVecinoSchema.partial().omit({
  _id: true,
  cliente: true,
  configVecino: true,
});
export type IUpdateTokenVecino = z.infer<typeof UpdateTokenVecinoSchema>;
