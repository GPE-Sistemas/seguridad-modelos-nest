import { z } from 'zod';
/**
 * Admision gradual de sirenas nuevas (seguridad-api-sirenas-mqtt).
 * Cuando se conectan muchas sirenas nuevas solo se admite un porcentaje; el
 * resto queda registrado aca como `ignorada` hasta que se habilita a mano.
 * - ignorada: no se crea como dispositivo ni se le responde.
 * - habilitada: se habilito manualmente; al reconectar entra por el flujo normal.
 */
export const EstadoSirenaIgnoradaSchema = z.enum(['ignorada', 'habilitada']);
export type EstadoSirenaIgnorada = z.infer<typeof EstadoSirenaIgnoradaSchema>;

export const SirenaIgnoradaSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    chipId: z.string(),
    estado: EstadoSirenaIgnoradaSchema,
    fechaIgnorada: z.string().meta({ 'x-bson': 'date' }),
    fechaHabilitada: z.string().optional().meta({ 'x-bson': 'date' }),
  })
  .meta({ 'x-collection': 'sirenas_ignoradas' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface ISirenaIgnorada {
  _id?: string;
  chipId: string;
  estado: EstadoSirenaIgnorada;
  fechaIgnorada: string;
  fechaHabilitada?: string;
}

export const CrearSirenaIgnoradaSchema = SirenaIgnoradaSchema.partial().omit({
  _id: true,
});
export type ICrearSirenaIgnorada = z.infer<typeof CrearSirenaIgnoradaSchema>;

export const UpdateSirenaIgnoradaSchema = SirenaIgnoradaSchema.partial().omit({
  _id: true,
  chipId: true,
  fechaIgnorada: true,
});
export type IUpdateSirenaIgnorada = z.infer<typeof UpdateSirenaIgnoradaSchema>;
