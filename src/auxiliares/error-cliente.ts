import { z } from 'zod';
export const ErrorClienteSchema = z
  .object({
    fecha: z.string().optional().meta({ 'x-bson': 'date' }),
    error: z.string(),
    userAgent: z.string().optional(),
    app: z.string().optional(),
    versionApp: z.string().optional(),
  })
  .meta({ 'x-collection': 'errorclientes' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IErrorCliente {
  fecha?: string;
  error: string;
  userAgent?: string;
  app?: string;
  versionApp?: string;
}

export const CrearErrorClienteSchema = z.object({
  fecha: z.string().optional(),
  error: z.string(),
  userAgent: z.string().optional(),
  app: z.string().optional(),
  versionApp: z.string().optional(),
});
export type ICrearErrorCliente = z.infer<typeof CrearErrorClienteSchema>;
