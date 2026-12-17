import { z } from 'zod';
/**
 * Recap anual de un usuario de monitoreo ("Wrapped"): lo que hizo en el año, sacado de los
 * registros que ya guardan quién hizo cada cosa (estados de alertas, mensajes, perifoneos,
 * eventos de sirenas y envíos de notificaciones).
 *
 * Lo arma seguridad-datos (GET /recap/usuario) y lo expone seguridad-monitoreo-nest
 * (GET /recap/usuario), que decide de qué usuario se puede pedir.
 */

/** Cantidad por clave (estado, mes, tipo...) */
export const RecapCantidadSchema = z.object({
  clave: z.string(),
  cantidad: z.number(),
});
export type IRecapCantidad = z.infer<typeof RecapCantidadSchema>;

export const RecapCategoriaSchema = z.object({
  idCategoria: z.string().optional(),
  nombre: z.string(),
  color: z.string().optional(),
  cantidad: z.number(),
});
export type IRecapCategoria = z.infer<typeof RecapCategoriaSchema>;

export const RecapAlertasSchema = z.object({
  /** Alertas distintas en las que hizo algún cambio de estado */
  atendidas: z.number(),

  /** Cambios de estado que hizo (todas las acciones sobre alertas) */
  acciones: z.number(),

  /** Cambios de estado por estado ("Finalizada", "Derivada", "Devuelta"...) */
  porEstado: z.array(RecapCantidadSchema),

  /** Alertas atendidas por mes: clave "01".."12" */
  porMes: z.array(RecapCantidadSchema),

  /** Acciones por hora del día: clave "00".."23" */
  porHora: z.array(RecapCantidadSchema),

  /** Día con más alertas atendidas (clave "YYYY-MM-DD") */
  diaPico: RecapCantidadSchema.optional(),

  /** Las categorías de las alertas que más atendió */
  topCategorias: z.array(RecapCategoriaSchema),

  /** Cambios de estado con nota escrita */
  notas: z.number(),

  /** Alertas en las que fue el primero en responder */
  primerasRespuestas: z.number(),

  /** Tiempo de respuesta en esas alertas (ms) */
  tiempoRespuestaPromedioMs: z.number().optional(),
  tiempoRespuestaMedianaMs: z.number().optional(),

  /**
   * Puesto por alertas atendidas entre los usuarios del cliente que atendieron alguna en el
   * año (1 = el que más)
   */
  puesto: z.number().optional(),

  /** Usuarios del cliente que atendieron alguna alerta en el año */
  usuariosConAlertas: z.number().optional(),
});
export type IRecapAlertas = z.infer<typeof RecapAlertasSchema>;

export const RecapMensajesSchema = z.object({
  /** Mensajes de chat que mandó a vecinos */
  enviados: z.number(),

  /** Alertas distintas en las que chateó */
  alertas: z.number(),

  /** Mensajes de vecinos que leyó primero */
  leidos: z.number(),
});
export type IRecapMensajes = z.infer<typeof RecapMensajesSchema>;

export const RecapSirenasSchema = z.object({
  /** Perifoneos que mandó (grabados, en vivo, re-envíos) */
  perifoneos: z.number(),
  perifoneosPorTipo: z.array(RecapCantidadSchema),

  /** Suma de la duración de sus perifoneos (ms) */
  duracionPerifoneoMs: z.number(),

  /** Sirenas alcanzadas, sumando todos sus perifoneos */
  destinosPerifoneo: z.number(),

  /** Sirenas o reflectores que encendió */
  activaciones: z.number(),
  activacionesPorTipo: z.array(RecapCantidadSchema),
});
export type IRecapSirenas = z.infer<typeof RecapSirenasSchema>;

export const RecapNotificacionesSchema = z.object({
  /** Envíos de notificaciones push */
  envios: z.number(),

  /** Destinatarios, sumando todos los envíos */
  destinatarios: z.number(),
});
export type IRecapNotificaciones = z.infer<typeof RecapNotificacionesSchema>;

export const RecapUsuarioSchema = z.object({
  idUsuario: z.string(),

  /** Nombre y usuario (login), para el título */
  nombre: z.string().optional(),
  usuario: z.string().optional(),
  anio: z.number(),

  /** Zona horaria con la que se agrupó por mes, día y hora */
  timezone: z.string(),
  alertas: RecapAlertasSchema,
  mensajes: RecapMensajesSchema,
  sirenas: RecapSirenasSchema,
  notificaciones: RecapNotificacionesSchema,
});
export type IRecapUsuario = z.infer<typeof RecapUsuarioSchema>;

export const QueryRecapUsuarioSchema = z.object({
  idUsuario: z.string(),
  idCliente: z.string(),
  anio: z.union([z.number(), z.string()]),

  /** Por defecto -03:00 */
  timezone: z.string().optional(),
});
export type IQueryRecapUsuario = z.infer<typeof QueryRecapUsuarioSchema>;
