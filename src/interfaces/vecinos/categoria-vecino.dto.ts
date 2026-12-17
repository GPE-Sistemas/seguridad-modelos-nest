import { z } from 'zod';
export const CrearCategoriaVecinoInputSchema = z.object({
  desde: z.string().optional(),
  hasta: z.string().optional(),
  idCategoria: z.string().optional(),

  /**
   * @deprecated se usa idConfigVecino
   */
  idVecino: z.string().optional(),
  idConfigVecino: z.string().optional(),
  idCliente: z.string().optional(),
  idUsuario: z.string().optional(),
  idsArchivosVecino: z.array(z.string()).optional(),
});
export type ICrearCategoriaVecinoInput = z.infer<
  typeof CrearCategoriaVecinoInputSchema
>;
