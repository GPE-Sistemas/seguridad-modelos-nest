import { z } from 'zod';
export const CambioTelSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    idCliente: z.string().optional().meta({ 'x-bson': 'objectId' }),
    fecha: z.string().optional().meta({ 'x-bson': 'date' }),
    idConfigVecino: z.string().optional().meta({ 'x-bson': 'objectId' }),
    telefono: z.string().optional(),
    codigo: z.string().optional(),
  })
  .meta({ 'x-collection': 'cambiotels' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface ICambioTel {
  _id?: string;
  idCliente?: string;
  fecha?: string;
  idConfigVecino?: string;
  telefono?: string;
  codigo?: string;
}

export const CreateCambioTelSchema = CambioTelSchema.partial().omit({
  _id: true,
});
export type ICreateCambioTel = z.infer<typeof CreateCambioTelSchema>;

export const UpdateCambioTelSchema = CambioTelSchema.partial().omit({
  _id: true,
});
export type IUpdateCambioTel = z.infer<typeof UpdateCambioTelSchema>;
