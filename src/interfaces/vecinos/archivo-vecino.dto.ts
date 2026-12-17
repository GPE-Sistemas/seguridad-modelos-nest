import { z } from 'zod';
export const ArchivoVecinoSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    url: z.string().optional(),
    nombre: z.string().optional(),
    descripcion: z.string().optional(),
    fechaCreacion: z.string().optional().meta({ 'x-bson': 'date' }),

    /**
     * @deprecated se usa idConfigVecino
     */
    idVecino: z.string().optional().meta({ 'x-bson': 'objectId' }),
    idConfigVecino: z.string().optional().meta({ 'x-bson': 'objectId' }),
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),
  })
  .meta({ 'x-collection': 'archivovecinos' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IArchivoVecino {
  _id?: string;
  url?: string;
  nombre?: string;
  descripcion?: string;
  fechaCreacion?: string;
  /**
   * @deprecated se usa idConfigVecino
   */
  idVecino?: string;
  idConfigVecino?: string;
  idCliente?: string;
}

export const CreateArchivoVecinoSchema = z.object({
  url: z.string().optional(),
  nombre: z.string().optional(),
  descripcion: z.string().optional(),

  /**
   * @deprecated se usa idConfigVecino
   */
  idVecino: z.string().optional(),
  idConfigVecino: z.string().optional(),
  idCliente: z.string().optional(),
});
export type ICreateArchivoVecino = z.infer<typeof CreateArchivoVecinoSchema>;

export const UpdateArchivoVecinoSchema = z.object({
  url: z.string().optional(),
  nombre: z.string().optional(),
  descripcion: z.string().optional(),
});
export type IUpdateArchivoVecino = z.infer<typeof UpdateArchivoVecinoSchema>;
