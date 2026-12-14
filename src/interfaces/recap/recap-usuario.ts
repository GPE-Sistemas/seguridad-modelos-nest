/**
 * Recap anual de un usuario de monitoreo ("Wrapped"): lo que hizo en el año, sacado de los
 * registros que ya guardan quién hizo cada cosa (estados de alertas, mensajes, perifoneos,
 * eventos de sirenas y envíos de notificaciones).
 *
 * Lo arma seguridad-datos (GET /recap/usuario) y lo expone seguridad-monitoreo-nest
 * (GET /recap/usuario), que decide de qué usuario se puede pedir.
 */

/** Cantidad por clave (estado, mes, tipo...) */
export interface IRecapCantidad {
  clave: string;
  cantidad: number;
}

export interface IRecapCategoria {
  idCategoria?: string;
  nombre: string;
  color?: string;
  cantidad: number;
}

export interface IRecapAlertas {
  /** Alertas distintas en las que hizo algún cambio de estado */
  atendidas: number;
  /** Cambios de estado que hizo (todas las acciones sobre alertas) */
  acciones: number;
  /** Cambios de estado por estado ("Finalizada", "Derivada", "Devuelta"...) */
  porEstado: IRecapCantidad[];
  /** Alertas atendidas por mes: clave "01".."12" */
  porMes: IRecapCantidad[];
  /** Acciones por hora del día: clave "00".."23" */
  porHora: IRecapCantidad[];
  /** Día con más alertas atendidas (clave "YYYY-MM-DD") */
  diaPico?: IRecapCantidad;
  /** Las categorías de las alertas que más atendió */
  topCategorias: IRecapCategoria[];
  /** Cambios de estado con nota escrita */
  notas: number;
  /** Alertas en las que fue el primero en responder */
  primerasRespuestas: number;
  /** Tiempo de respuesta en esas alertas (ms) */
  tiempoRespuestaPromedioMs?: number;
  tiempoRespuestaMedianaMs?: number;
  /**
   * Puesto por alertas atendidas entre los usuarios del cliente que atendieron alguna en el
   * año (1 = el que más)
   */
  puesto?: number;
  /** Usuarios del cliente que atendieron alguna alerta en el año */
  usuariosConAlertas?: number;
}

export interface IRecapMensajes {
  /** Mensajes de chat que mandó a vecinos */
  enviados: number;
  /** Alertas distintas en las que chateó */
  alertas: number;
  /** Mensajes de vecinos que leyó primero */
  leidos: number;
}

export interface IRecapSirenas {
  /** Perifoneos que mandó (grabados, en vivo, re-envíos) */
  perifoneos: number;
  perifoneosPorTipo: IRecapCantidad[];
  /** Suma de la duración de sus perifoneos (ms) */
  duracionPerifoneoMs: number;
  /** Sirenas alcanzadas, sumando todos sus perifoneos */
  destinosPerifoneo: number;
  /** Sirenas o reflectores que encendió */
  activaciones: number;
  activacionesPorTipo: IRecapCantidad[];
}

export interface IRecapNotificaciones {
  /** Envíos de notificaciones push */
  envios: number;
  /** Destinatarios, sumando todos los envíos */
  destinatarios: number;
}

export interface IRecapUsuario {
  idUsuario: string;
  /** Nombre y usuario (login), para el título */
  nombre?: string;
  usuario?: string;
  anio: number;
  /** Zona horaria con la que se agrupó por mes, día y hora */
  timezone: string;
  alertas: IRecapAlertas;
  mensajes: IRecapMensajes;
  sirenas: IRecapSirenas;
  notificaciones: IRecapNotificaciones;
}

export interface IQueryRecapUsuario {
  idUsuario: string;
  idCliente: string;
  anio: number | string;
  /** Por defecto -03:00 */
  timezone?: string;
}
