import { z } from 'zod';
export const DniSchema = z.object({
  nombre: z.string().optional(),
  dni: z.string().optional(),
  sexo: z.boolean().optional(),
  fechaNacimiento: z.string().optional(),
});
export type IDni = z.infer<typeof DniSchema>;
