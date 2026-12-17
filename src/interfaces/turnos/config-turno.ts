import { z } from 'zod';
import { ICliente } from '../cliente';
import { IUsuario } from '../usuario';

export const TipoTurnoSchema = z.enum(['Hospital', 'Municipal', 'Automotor']);
export type TipoTurno = z.infer<typeof TipoTurnoSchema>;

export const RangoTurnoSchema = z.object({
  dia: z.number().optional(), // 0 - 6 (Domingo - Sabado) Como en el Date.getDay()
  desde: z.string().optional(),
  hasta: z.string().optional(),
  duracion: z.number().optional(), // Minutos
  cantidad: z.number().optional(), // Cantidad total de turnos en el rango
});
export type RangoTurno = z.infer<typeof RangoTurnoSchema>;

export const ConfigTurnoSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),

    // Inputs
    tipoTurno: TipoTurnoSchema.optional(),
    rangos: z.array(RangoTurnoSchema).optional().meta({ 'x-bson': 'mixed' }),
    prefijo: z.string().optional(), // Para poner el número del turno
    direccion: z.string().optional(),
    detalles: z.string().optional(),

    // Tenancy
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),
    idUsuario: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'UsuarioSchema' }),

    // Populates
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
  })
  .meta({ 'x-collection': 'configturnos' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IConfigTurno {
  _id?: string;
  // Inputs
  tipoTurno?: TipoTurno;
  rangos?: RangoTurno[];
  prefijo?: string; // Para poner el número del turno
  direccion?: string;
  detalles?: string;
  // Tenancy
  idCliente?: string;
  idUsuario?: string;
  // Populates
  cliente?: ICliente;
  usuario?: IUsuario;
}

export const CreateConfigTurnoSchema = ConfigTurnoSchema.partial().omit({
  _id: true,
  usuario: true,
  cliente: true,
});
export type ICreateConfigTurno = z.infer<typeof CreateConfigTurnoSchema>;

export const UpdateConfigTurnoSchema = ConfigTurnoSchema.partial().omit({
  _id: true,
  usuario: true,
  cliente: true,
});
export type IUpdateConfigTurno = z.infer<typeof UpdateConfigTurnoSchema>;
