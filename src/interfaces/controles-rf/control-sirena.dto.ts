import { z } from 'zod';
export const CrearControlSirenaSchema = z.object({
  chipIdControl: z.string(),
  chipIdSirena: z.string(),
});
export type ICrearControlSirena = z.infer<typeof CrearControlSirenaSchema>;
