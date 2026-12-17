import { z } from 'zod';
import { DatosPersonalesSchema } from './config-vecino';
import { IDatosPersonales } from './config-vecino';

export const VisitanteSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),
    fechaCreacion: z.string().optional(),
    datosPersonales: DatosPersonalesSchema.optional().meta({
      'x-bson': 'mixed',
    }),
  })
  .meta({ 'x-collection': 'visitantes' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IVisitante {
  _id?: string;
  idCliente?: string;
  fechaCreacion?: string;
  datosPersonales?: IDatosPersonales;
}

export const CreateVisitanteSchema = VisitanteSchema.partial().omit({
  _id: true,
});
export type ICreateVisitante = z.infer<typeof CreateVisitanteSchema>;

export const UpdateVisitanteSchema = VisitanteSchema.partial().omit({
  _id: true,
});
export type IUpdateVisitante = z.infer<typeof UpdateVisitanteSchema>;
