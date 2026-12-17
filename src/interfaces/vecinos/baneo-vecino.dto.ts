import { z } from 'zod';
export const CrearBaneoVecinoSchema = z.object({
  desde: z.string().optional(),
  hasta: z.string(),

  /**
   * @deprecated se usa idConfigVecino
   */
  idVecino: z.string().optional(),
  idConfigVecino: z.string().optional(),
  idCliente: z.string().optional(),
  tipo: z.string(), // 'sirenas' | 'control' | 'alertas'
  idUsuario: z.string().optional(),
});
export type ICrearBaneoVecino = z.infer<typeof CrearBaneoVecinoSchema>;
