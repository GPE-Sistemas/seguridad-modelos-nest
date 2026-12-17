import { z } from 'zod';
import { ICliente } from '../cliente';
import { IConfigVecino } from '../config-vecino';
import { IConfigTurno } from './config-turno';

export const TurnoSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),

    // Autogenerados
    fechaCreacion: z.string().optional().meta({ 'x-bson': 'date' }),
    numero: z.string().optional(), // Prefijo + Posición entre los turnos del rango

    // Inputs
    fecha: z.string().optional().meta({ 'x-bson': 'date' }),
    fechaFin: z.string().optional().meta({ 'x-bson': 'date' }),
    idConfigTurno: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ConfigTurnoSchema' }),

    // Tenancy
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),
    idConfigVecino: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ConfigVecinoSchema' }),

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
    configTurno: z
      .custom<IConfigTurno>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'ConfigTurnoSchema',
          localField: 'idConfigTurno',
          foreignField: '_id',
          justOne: true,
        },
      }),
  })
  .meta({ 'x-collection': 'turnos' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface ITurno {
  _id?: string;
  // Autogenerados
  fechaCreacion?: string;
  numero?: string; // Prefijo + Posición entre los turnos del rango
  // Inputs
  fecha?: string;
  fechaFin?: string;
  idConfigTurno?: string;
  // Tenancy
  idCliente?: string;
  idConfigVecino?: string;

  // Populates
  cliente?: ICliente;
  configVecino?: IConfigVecino;
  configTurno?: IConfigTurno;
}

export const CreateTurnoSchema = TurnoSchema.partial().omit({
  _id: true,
  fechaCreacion: true,
  cliente: true,
  configVecino: true,
  configTurno: true,
});
export type ICreateTurno = z.infer<typeof CreateTurnoSchema>;

export const UpdateTurnoSchema = TurnoSchema.partial().omit({
  _id: true,
  fechaCreacion: true,
  cliente: true,
  configVecino: true,
  configTurno: true,
});
export type IUpdateTurno = z.infer<typeof UpdateTurnoSchema>;
