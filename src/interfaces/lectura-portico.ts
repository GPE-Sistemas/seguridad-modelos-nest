import { z } from 'zod';
import { ICliente } from './cliente';
import { IPortico } from './portico';

export const LecturaPorticoSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    patente: z.string().optional(),
    velocidad: z.number().optional(),
    fechaCreacion: z.string().optional().meta({ 'x-bson': 'date' }),
    fechaLectura: z.string().optional(),
    idPortico: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'PorticoSchema' }),
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),

    //Populate
    portico: z
      .custom<IPortico>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'PorticoSchema',
          localField: 'idPortico',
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
  .meta({ 'x-collection': 'lecturaporticos' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface ILecturaPortico {
  _id?: string;
  patente?: string;
  velocidad?: number;
  fechaCreacion?: string;
  fechaLectura?: string;
  idPortico?: string;
  idCliente?: string;
  //Populate
  portico?: IPortico;
  cliente?: ICliente;
}

export const CreateLecturaPorticoSchema = LecturaPorticoSchema.partial().omit({
  _id: true,
  cliente: true,
  portico: true,
});
export type ICreateLecturaPortico = z.infer<typeof CreateLecturaPorticoSchema>;

export const UpdateLecturaPorticoSchema = LecturaPorticoSchema.partial().omit({
  _id: true,
  cliente: true,
  portico: true,
});
export type IUpdateLecturaPortico = z.infer<typeof UpdateLecturaPorticoSchema>;
