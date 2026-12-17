import { z } from 'zod';
export const CrearAlertaMediaSchema = z.object({
  idAlerta: z.string(),
  idCliente: z.string().optional(),
  tipo: z.string(),
  mime: z.string(),
  url: z.string(),
  duracion: z.number().optional(),
  seq: z.number().optional(),
  picos: z.array(z.number()).optional(),
});
export type ICrearAlertaMedia = z.infer<typeof CrearAlertaMediaSchema>;

export const NuevaAlertaMediaSchema = z.object({
  idAlerta: z.string(),
  tipo: z.string(),
  mime: z.string(),
});
export type INuevaAlertaMedia = z.infer<typeof NuevaAlertaMediaSchema>;
