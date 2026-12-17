import { z } from 'zod';
export const EnvioCodigoSchema = z.object({
  codigo: z.string().optional(),
  cantidad: z.number().optional(),
  cantidadTotal: z.number().optional(),
  fechaUltimoEnvio: z.string().optional(),
});
export type IEnvioCodigo = z.infer<typeof EnvioCodigoSchema>;
