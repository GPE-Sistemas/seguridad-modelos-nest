import { z } from 'zod';
import { HwSirenaSchema } from './firmware-sirena.model';

export const NuevoFirmwareSirenaSchema = z.object({
  version: z.string(),
  file: z.custom<File>(),

  /** Sin dato = v1 */
  hw: HwSirenaSchema.optional(),
});
export type INuevoFirmwareSirena = z.infer<typeof NuevoFirmwareSirenaSchema>;

export const CrearFirmwareSirenaSchema = z.object({
  version: z.string(),
  url: z.string(),
  hw: HwSirenaSchema.optional(),
});
export type ICrearFirmwareSirena = z.infer<typeof CrearFirmwareSirenaSchema>;
