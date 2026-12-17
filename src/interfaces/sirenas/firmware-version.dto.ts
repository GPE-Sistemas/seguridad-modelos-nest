import { z } from 'zod';
export const CrearFirmwareVersionSchema = z.object({
  versionActual: z.string(),
  versionNueva: z.string(),
  fecha: z.string().optional(),
});
export type ICrearFirmwareVersion = z.infer<typeof CrearFirmwareVersionSchema>;
