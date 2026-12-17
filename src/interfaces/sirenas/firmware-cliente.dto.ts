import { z } from 'zod';
export const CrearFirmwareClienteSchema = z.object({
  version: z.string(),
  idCliente: z.string(),

  /** Versión para las placas v2 (NAC32 nuevo). Si no viene, se mantiene la que tenía el cliente. */
  versionV2: z.string().optional(),
  fecha: z.string().optional(),
});
export type ICrearFirmwareCliente = z.infer<typeof CrearFirmwareClienteSchema>;
