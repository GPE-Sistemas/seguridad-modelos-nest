import { z } from 'zod';
export const SimSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    iccid: z.string().optional(),
    operador: z.string().optional(),
    apn: z.string().optional(),
    numero: z.string().optional(),
    imsi: z.string().optional(),
  })
  .meta({ 'x-collection': 'sims' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface ISim {
  _id?: string;
  iccid?: string;
  operador?: string;
  apn?: string;
  numero?: string;
  imsi?: string;
}
