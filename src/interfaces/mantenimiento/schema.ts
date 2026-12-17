import { z } from 'zod';
import { ICliente } from '../cliente';
import { ISirena } from '../sirenas/sirena.model';
import { IUsuario } from '../usuario';

export const MantenimientoSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),

    //
    fecha: z.string().optional().meta({ 'x-bson': 'date' }),
    tags: z.array(z.string()).optional(),
    descripcion: z.string().optional(),
    urlFoto: z.string().optional(),

    //
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),
    idUsuario: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'UsuarioSchema' }),
    chipId: z.string().optional(),

    // Populate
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
  .meta({ 'x-collection': 'mantenimientos' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IMantenimiento {
  _id?: string;
  //
  fecha?: string;
  tags?: string[];
  descripcion?: string;
  urlFoto?: string;
  //
  idCliente?: string;
  idUsuario?: string;
  chipId?: string;
  // Populate
  cliente?: ICliente;
  usuario?: IUsuario;
  sirena?: ISirena;
}

export const CreateMantenimientoSchema = z.object({
  //
  fecha: z.string().optional(),
  tags: z.array(z.string()).optional(),
  descripcion: z.string().optional(),
  urlFoto: z.string().optional(),

  //
  idCliente: z.string().optional(),
  idUsuario: z.string().optional(),
  chipId: z.string().optional(),
});
export type ICreateMantenimiento = z.infer<typeof CreateMantenimientoSchema>;

export const UpdateMantenimientoSchema = z.object({
  //
  fecha: z.string().optional(),
  tags: z.array(z.string()).optional(),
  descripcion: z.string().optional(),
  urlFoto: z.string().optional(),

  //
  idCliente: z.string().optional(),
  idUsuario: z.string().optional(),
  chipId: z.string().optional(),
});
export type IUpdateMantenimiento = z.infer<typeof UpdateMantenimientoSchema>;
