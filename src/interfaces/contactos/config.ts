import { z } from 'zod';
export const ConfigContactoSchema = z.object({
  enviarAlertas: z.boolean().optional(),
  recibirAlertas: z.boolean().optional(),
});
export type IConfigContacto = z.infer<typeof ConfigContactoSchema>;
