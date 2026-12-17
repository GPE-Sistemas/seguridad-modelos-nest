import { z } from 'zod';
export const ConfigSirenaSchema = z.object({
  distanciaCobertura: z.number().optional(),
  puedeEnviarControlesDesconocidos: z.boolean().optional(),
});
export type IConfigSirena = z.infer<typeof ConfigSirenaSchema>;
