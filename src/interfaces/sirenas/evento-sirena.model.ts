import { z } from 'zod';
import {
  IApiKey,
  ICliente,
  IConfigVecino,
  IControl,
  IUsuario,
  IVecino,
} from '../..';
import { ISirena } from './sirena.model';

export const TopEventosSirenaVecinoSchema = z.object({
  idConfigVecino: z.string(),
  vecino: z.string().optional(),

  /** Foto de perfil del vecino (datosPersonales.urlFoto) */
  urlFoto: z.string().optional(),
  cantidad: z.number(),
});
export type ITopEventosSirenaVecino = z.infer<
  typeof TopEventosSirenaVecinoSchema
>;

export const EventoSirenaSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    chipId: z.string().optional(),

    /**
     * @deprecated se usa idConfigVecino
     */
    idVecino: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'VecinoSchema' }),
    idConfigVecino: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ConfigVecinoSchema' }),
    idUsuario: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'UsuarioSchema' }),
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),
    chipIdControl: z.string().optional(),
    idApikey: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ApiKeySchema' }),
    fechaEncendido: z.string().optional().meta({ 'x-bson': 'date' }),
    fechaApagado: z.string().optional().meta({ 'x-bson': 'date' }),
    tiempoAcumuladoEncendido: z.number().optional(),
    tiempoAcumuladoApagado: z.number().optional(),
    tipo: z.enum(['Reflector', 'Sirena']).optional(),
    origen: z.string().optional(), // app | control
    motivo: z.string().optional(), // alerta | sirena

    // Virtuals
    /**
     * @deprecated usar `configVecino.datosPersonales` (la colección vecinos está deprecada).
     * El virtual se mantiene solo por compatibilidad con los populate existentes.
     */
    vecino: z
      .custom<IVecino>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'VecinoSchema',
          localField: 'idVecino',
          foreignField: '_id',
          justOne: true,
        },
      }),
    configVecino: z
      .custom<IConfigVecino>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'ConfigVecinoSchema',
          localField: 'idConfigVecino',
          foreignField: '_id',
          justOne: true,
        },
      }),
    cliente: z
      .custom<ICliente>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'ClienteSchema',
          localField: 'idCliente',
          foreignField: '_id',
          justOne: true,
        },
      }),
    control: z
      .custom<IControl>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'ControlSchema',
          localField: 'chipIdControl',
          foreignField: 'chipId',
          justOne: true,
        },
      }),
    sirena: z
      .custom<ISirena>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'SirenaSchema',
          localField: 'chipId',
          foreignField: 'chipId',
          justOne: true,
        },
      }),
    usuario: z
      .custom<IUsuario>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'UsuarioSchema',
          localField: 'idUsuario',
          foreignField: '_id',
          justOne: true,
        },
      }),
    idApiKey: z.custom<IApiKey>().optional().meta({ 'x-computed': true }),
  })
  .meta({ 'x-collection': 'eventosirenas' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IEventoSirena {
  _id?: string;
  chipId?: string;
  /**
   * @deprecated se usa idConfigVecino
   */
  idVecino?: string;
  idConfigVecino?: string;
  idUsuario?: string;
  idCliente?: string;
  chipIdControl?: string;
  idApikey?: string;
  fechaEncendido?: string;
  fechaApagado?: string;
  tiempoAcumuladoEncendido?: number;
  tiempoAcumuladoApagado?: number;
  tipo?: 'Reflector' | 'Sirena';
  origen?: string; // app | control
  motivo?: string; // alerta | sirena

  // Virtuals
  /**
   * @deprecated usar `configVecino.datosPersonales` (la colección vecinos está deprecada).
   * El virtual se mantiene solo por compatibilidad con los populate existentes.
   */
  vecino?: IVecino;
  configVecino?: IConfigVecino;
  cliente?: ICliente;
  control?: IControl;
  sirena?: ISirena;
  usuario?: IUsuario;
  idApiKey?: IApiKey;
}
