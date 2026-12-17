import { z } from 'zod';
import { IConfigVecino } from './config-vecino';
import { IVisitante } from './visitante';

export const VehiculoSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),
    dominio: z.string().optional(),
    dnis: z.array(z.string()).optional().meta({ 'x-bson': 'mixed' }),
    marca: z.string().optional(),
    modelo: z.string().optional(),
    color: z.string().optional(),

    // Virtuals
    vecinos: z
      .array(z.custom<IConfigVecino>())
      .optional()
      .meta({
        'x-populate': {
          ref: 'ConfigVecinoSchema',
          localField: 'dnis',
          foreignField: 'datosPersonales.dni',
          justOne: false,
        },
      }),
    visitantes: z
      .array(z.custom<IVisitante>())
      .optional()
      .meta({
        'x-populate': {
          ref: 'VisitanteSchema',
          localField: 'dnis',
          foreignField: 'datosPersonales.dni',
          justOne: false,
        },
      }),
  })
  .meta({ 'x-collection': 'vehiculos' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IVehiculo {
  _id?: string;
  idCliente?: string;
  dominio?: string;
  dnis?: string[];
  marca?: string;
  modelo?: string;
  color?: string;

  // Virtuals
  vecinos?: IConfigVecino[];
  visitantes?: IVisitante[];
}

export const CreateVehiculoSchema = VehiculoSchema.partial().omit({
  _id: true,
  vecinos: true,
  visitantes: true,
});
export type ICreateVehiculo = z.infer<typeof CreateVehiculoSchema>;

export const UpdateVehiculoSchema = VehiculoSchema.partial().omit({
  _id: true,
  vecinos: true,
  visitantes: true,
});
export type IUpdateVehiculo = z.infer<typeof UpdateVehiculoSchema>;
