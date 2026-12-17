import { z } from 'zod';
import { ICategoria } from '../categoria';
import { ICliente } from '../cliente';
import { ILocalidad } from '../localidades/schema';
import { IUsuario } from '../usuario';

export const ConfiguracionLocalidadCategoriaSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),
    idLocalidad: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'LocalidadSchema' }),
    idCategoria: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'CategoriaSchema' }),
    activo: z.boolean().optional(),
    fechaCreacion: z.string().optional(),
    fechaActualizacion: z.string().optional(),
    idUsuarioCreacion: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'UsuarioSchema' }),
    idUsuarioActualizacion: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'UsuarioSchema' }),

    // Virtuals
    cliente: z.custom<ICliente>().optional().meta({ 'x-computed': true }),
    localidad: z.custom<ILocalidad>().optional().meta({ 'x-computed': true }),
    categoria: z.custom<ICategoria>().optional().meta({ 'x-computed': true }),
    usuarioCreacion: z
      .custom<IUsuario>()
      .optional()
      .meta({ 'x-computed': true }),
    usuarioActualizacion: z
      .custom<IUsuario>()
      .optional()
      .meta({ 'x-computed': true }),
  })
  .meta({ 'x-collection': 'configuracionlocalidadcategorias' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IConfiguracionLocalidadCategoria {
  _id?: string;
  idCliente?: string;
  idLocalidad?: string;
  idCategoria?: string;
  activo?: boolean;
  fechaCreacion?: string;
  fechaActualizacion?: string;
  idUsuarioCreacion?: string;
  idUsuarioActualizacion?: string;

  // Virtuals
  cliente?: ICliente;
  localidad?: ILocalidad;
  categoria?: ICategoria;
  usuarioCreacion?: IUsuario;
  usuarioActualizacion?: IUsuario;
}

export const CreateConfiguracionLocalidadCategoriaSchema =
  ConfiguracionLocalidadCategoriaSchema.partial().omit({
    _id: true,
    fechaCreacion: true,
    cliente: true,
    localidad: true,
    categoria: true,
    fechaActualizacion: true,
    usuarioCreacion: true,
    usuarioActualizacion: true,
  });
export type ICreateConfiguracionLocalidadCategoria = z.infer<
  typeof CreateConfiguracionLocalidadCategoriaSchema
>;

export const UpdateConfiguracionLocalidadCategoriaSchema =
  ConfiguracionLocalidadCategoriaSchema.partial().omit({
    _id: true,
    idCliente: true,
    fechaCreacion: true,
    cliente: true,
    idLocalidad: true,
    localidad: true,
    categoria: true,
    idUsuarioCreacion: true,
    usuarioCreacion: true,
    usuarioActualizacion: true,
  });
export type IUpdateConfiguracionLocalidadCategoria = z.infer<
  typeof UpdateConfiguracionLocalidadCategoriaSchema
>;
