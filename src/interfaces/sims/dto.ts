import { z } from 'zod';
export const CrearSimSchema = z.object({
  iccid: z.string().optional(),
  operador: z.string().optional(),
  apn: z.string().optional(),
  numero: z.string().optional(),
  imsi: z.string().optional(),
});
export type ICrearSim = z.infer<typeof CrearSimSchema>;

export const UpdateSimSchema = z.object({
  numero: z.string().optional(),
});
export type IUpdateSim = z.infer<typeof UpdateSimSchema>;
