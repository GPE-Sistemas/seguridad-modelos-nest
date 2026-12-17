import { z } from 'zod';
export const CrearActualizacionFirmwareSchema = z.object({
  chipIdSirena: z.string().optional(),
  firmwareActual: z.string().optional(),
  firmwareNuevo: z.string().optional(),
  idCliente: z.string().optional(),
  etapa: z.string().optional(),
});
export type ICrearActualizacionFirmware = z.infer<
  typeof CrearActualizacionFirmwareSchema
>;
