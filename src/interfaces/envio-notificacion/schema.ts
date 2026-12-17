import { z } from 'zod';
import { IBarrio } from '../barrio';
import { ICliente } from '../cliente';
import { IListaDifusion } from '../lista-difusion';
import { ILocalidad } from '../localidades/schema';
import { IUsuario } from '../usuario';

/**
 * Registro de un envío de notificaciones: **una fila por disparo**, no por destinatario.
 *
 * Qué se mandó, quién lo mandó y a quiénes. Lo llena `POST /notificaciones/send` de
 * monitoreo-nest, que es el único embudo de los envíos manuales.
 *
 * ## Por qué no alcanzaba lo que ya existía
 *
 * - `INotificacion` es la **bandeja del vecino**: una fila por destinatario, sin `idUsuario` ni
 *   el criterio usado. Además la lee la app del vecino, así que no es lugar para la identidad
 *   del operador. Es la razón de que la pantalla de Mensajes Push muestre hoy una fila repetida
 *   por cada vecino alcanzado.
 * - `IAuditoria` sí registra quién (el interceptor de la API de datos audita cada POST con el
 *   `idUsuario` del header), pero deja **una auditoría por destinatario** y nunca ve el
 *   criterio: para cuando llega ahí, el envío ya se resolvió a un `idVecino` concreto.
 */
export const EnvioNotificacionSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),
    fecha: z.string().optional(),

    /** Quién lo mandó. Los envíos manuales siempre salen de un usuario de monitoreo. */
    idUsuario: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'UsuarioSchema' }),
    titulo: z.string().optional(),
    mensaje: z.string().optional(),

    // ─── A quiénes ────────────────────────────────────────────────────────────────

    /** Espeja `ISendNotificacion.enviarA`. */
    enviarA: z
      .union([
        z.literal('Todos'),
        z.literal('Vecinos'),
        z.literal('Localidades'),
        z.literal('Barrios'),
        z.literal('Listas'),
        z.string(),
      ])
      .optional(),
    idsListasDifusion: z
      .array(z.string())
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ListaDifusionSchema' }),
    idsLocalidades: z
      .array(z.string())
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'LocalidadSchema' }),
    idsBarrios: z
      .array(z.string())
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'BarrioSchema' }),

    /**
     * @deprecated usar `idsConfigVecinos`. Ids de la colección vecinos (no de configvecino),
     * igual que `ISendNotificacion.idsVecinos`; se conservan por compatibilidad hasta la fase C.
     */
    idsVecinos: z
      .array(z.string())
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'VecinoSchema' }),

    /** `_id` de los ConfigVecino destinatarios, igual que `ISendNotificacion.idsConfigVecinos`. */
    idsConfigVecinos: z
      .array(z.string())
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ConfigVecinoSchema' }),

    /**
     * A cuántos vecinos se resolvió el criterio **en el momento del envío**.
     *
     * Es un snapshot, no una garantía de entrega: no dice cuántos tenían `tokenPush` ni cuántos
     * aceptó FCM. Guardarlo igual importa porque los criterios geográficos cambian con el tiempo
     * — la misma lista, dentro de un mes, resuelve a otra gente.
     */
    cantidadDestinatarios: z.number().optional(),

    // ─── Virtuals ─────────────────────────────────────────────────────────────────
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
    listasDifusion: z
      .array(z.custom<IListaDifusion>())
      .optional()
      .meta({
        'x-populate': {
          ref: 'ListaDifusionSchema',
          localField: 'idsListasDifusion',
          foreignField: '_id',
          justOne: false,
        },
      }),
    localidades: z
      .array(z.custom<ILocalidad>())
      .optional()
      .meta({
        'x-populate': {
          ref: 'LocalidadSchema',
          localField: 'idsLocalidades',
          foreignField: '_id',
          justOne: false,
        },
      }),
    barrios: z
      .array(z.custom<IBarrio>())
      .optional()
      .meta({
        'x-populate': {
          ref: 'BarrioSchema',
          localField: 'idsBarrios',
          foreignField: '_id',
          justOne: false,
        },
      }),
  })
  .meta({ 'x-collection': 'envionotificacions' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IEnvioNotificacion {
  _id?: string;
  idCliente?: string;

  fecha?: string;

  /** Quién lo mandó. Los envíos manuales siempre salen de un usuario de monitoreo. */
  idUsuario?: string;

  titulo?: string;
  mensaje?: string;

  // ─── A quiénes ────────────────────────────────────────────────────────────────

  /** Espeja `ISendNotificacion.enviarA`. */
  enviarA?: 'Todos' | 'Vecinos' | 'Localidades' | 'Barrios' | 'Listas' | string;

  idsListasDifusion?: string[];
  idsLocalidades?: string[];
  idsBarrios?: string[];
  /**
   * @deprecated usar `idsConfigVecinos`. Ids de la colección vecinos (no de configvecino),
   * igual que `ISendNotificacion.idsVecinos`; se conservan por compatibilidad hasta la fase C.
   */
  idsVecinos?: string[];
  /** `_id` de los ConfigVecino destinatarios, igual que `ISendNotificacion.idsConfigVecinos`. */
  idsConfigVecinos?: string[];

  /**
   * A cuántos vecinos se resolvió el criterio **en el momento del envío**.
   *
   * Es un snapshot, no una garantía de entrega: no dice cuántos tenían `tokenPush` ni cuántos
   * aceptó FCM. Guardarlo igual importa porque los criterios geográficos cambian con el tiempo
   * — la misma lista, dentro de un mes, resuelve a otra gente.
   */
  cantidadDestinatarios?: number;

  // ─── Virtuals ─────────────────────────────────────────────────────────────────

  cliente?: ICliente;
  usuario?: IUsuario;
  listasDifusion?: IListaDifusion[];
  localidades?: ILocalidad[];
  barrios?: IBarrio[];
}

export const CreateEnvioNotificacionSchema =
  EnvioNotificacionSchema.partial().omit({
    _id: true,
    usuario: true,
    cliente: true,
    listasDifusion: true,
    localidades: true,
    barrios: true,
  });
export type ICreateEnvioNotificacion = z.infer<
  typeof CreateEnvioNotificacionSchema
>;
