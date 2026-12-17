import { z } from 'zod';
import { ICliente } from '../cliente';
import { IConfigVecino } from '../config-vecino';
import { IEstacionamiento } from '../estacionamiento';

export const TransaccionSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    idConfigVecino: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ConfigVecinoSchema' }),
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),
    idComprobante: z.string().optional(), // id provisto por el medio de pago (Mercado Pago)
    idEstacionamiento: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'EstacionamientoSchema' }), // Id del estacionamiento al que pertenece la transacción
    fecha: z.string().optional().meta({ 'x-bson': 'date' }),
    saldoActual: z.number().optional(),
    saldoAnterior: z.number().optional(),
    monto: z.number().optional(),
    motivo: z.string().optional(),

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
    estacionamiento: z
      .custom<IEstacionamiento>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'EstacionamientoSchema',
          localField: 'idEstacionamiento',
          foreignField: '_id',
          justOne: true,
        },
      }),
  })
  .meta({ 'x-collection': 'transaccions' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface ITransaccion {
  _id?: string;
  idConfigVecino?: string;
  idCliente?: string;
  idComprobante?: string; // id provisto por el medio de pago (Mercado Pago)
  idEstacionamiento?: string; // Id del estacionamiento al que pertenece la transacción

  fecha?: string;
  saldoActual?: number;
  saldoAnterior?: number;
  monto?: number;
  motivo?: string;

  // Virtuals
  cliente?: ICliente;
  configVecino?: IConfigVecino;
  estacionamiento?: IEstacionamiento;
}

export const CreateTransaccionSchema = TransaccionSchema.partial().omit({
  _id: true,
  cliente: true,
  configVecino: true,
  estacionamiento: true,
});
export type ICreateTransaccion = z.infer<typeof CreateTransaccionSchema>;

export const UpdateTransaccionSchema = TransaccionSchema.partial().omit({
  _id: true,
  idCliente: true,
  idConfigVecino: true,
  cliente: true,
  configVecino: true,
  estacionamiento: true,
});
export type IUpdateTransaccion = z.infer<typeof UpdateTransaccionSchema>;
