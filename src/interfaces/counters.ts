import { z } from 'zod';
export const CounterSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    colection: z.string().optional(),
    seq: z.number().optional(),
  })
  .meta({ 'x-collection': 'counters' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface ICounter {
  _id?: string;
  colection?: string;
  seq?: number;
}

export const CreateCounterSchema = CounterSchema.partial().omit({ _id: true });
export type ICreateCounter = z.infer<typeof CreateCounterSchema>;

export const UpdateCounterSchema = CounterSchema.partial().omit({ _id: true });
export type IUpdateCounter = z.infer<typeof UpdateCounterSchema>;
