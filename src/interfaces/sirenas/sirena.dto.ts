import { z } from 'zod';
import { CoordenadasSchema } from '../../auxiliares/coordenadas';
import { ConfigSirenaSchema } from './config';
import { FabricacionSirenaSchema, ModeloSirenaSchema } from './sirena.model';
import { HwSirenaSchema } from './firmware-sirena.model';

export const CrearSirenaSchema = z.object({
  fechaCreacion: z.string().optional(),
  versionFirmware: z.string().optional(),
  chipId: z.string().optional(),
  activa: z.boolean().optional(),
  online: z.boolean().optional(),
  ubicacionGps: CoordenadasSchema.optional(),
  direccionGps: z.string().optional(),

  // GEOJSON
  // https://www.mongodb.com/docs/manual/reference/geojson/
  // type es el tipo de objeto a guardar
  //  Point LineString  Polygon  MultiPoint  MultiLineString  MultiPolygon  GeometryCollection
  geojson: z
    .object({
      type: z.literal('Point'),
      coordinates: z.tuple([z.number(), z.number()]),
    })
    .optional(),
  ubicacionManual: CoordenadasSchema.optional(),
  direccionManual: z.string().optional(),
  idLocalidad: z.string().optional(),
  idBarrio: z.string().optional(),
  idCliente: z.string().optional(),
  luzEncendida: z.boolean().optional(),
  sonidoEncendido: z.boolean().optional(),
  iccidSim: z.string().optional(),
  wakeup: z.number().optional(),
  imei: z.string().optional(),
  rssi: z.number().optional(),
  ber: z.number().optional(),
  actualizando: z.boolean().optional(),
  fechaOnline: z.string().optional(),
  fechaOffline: z.string().optional(),
  acumuladoOnline: z.number().optional(),
  acumuladoOffline: z.number().optional(),
  acumuladoReflector: z.number().optional(),
  acumuladoSirena: z.number().optional(),
  tipo: z.string().optional(),
  errorSd: z.union([z.string(), z.null()]).optional(),
  errorActualizacion: z.boolean().optional(),
  datosHw: z
    .object({
      numeroNac: z.string().optional(),
      version: z.string().optional(),
      fuenteExterna: z.boolean().optional(),
      fechaDeFabricacion: z.string().optional(),
    })
    .optional(),
  configs: ConfigSirenaSchema.optional(),

  /**
   * Modelo físico de la sirena
   * NAC - Avatis - Alarcom - ETC
   */
  modeloSirena: ModeloSirenaSchema.optional(),

  /** Orden de fabricación, si la da de alta la fábrica */
  fabricacion: FabricacionSirenaSchema.optional(),
});
export type ICrearSirena = z.infer<typeof CrearSirenaSchema>;

export const UpdateSirenaSchema = z.object({
  activa: z.boolean().optional(),
  online: z.boolean().optional(),
  ubicacionGps: CoordenadasSchema.optional(),
  direccionGps: z.string().optional(),

  // GEOJSON
  // https://www.mongodb.com/docs/manual/reference/geojson/
  // type es el tipo de objeto a guardar
  //  Point LineString  Polygon  MultiPoint  MultiLineString  MultiPolygon  GeometryCollection
  geojson: z
    .object({
      type: z.literal('Point'),
      coordinates: z.tuple([z.number(), z.number()]),
    })
    .optional(),
  ubicacionManual: CoordenadasSchema.optional(),
  direccionManual: z.string().optional(),
  idLocalidad: z.string().optional(),
  idBarrio: z.string().optional(),
  idCliente: z.string().optional(),
  luzEncendida: z.boolean().optional(),
  sonidoEncendido: z.boolean().optional(),
  iccidSim: z.string().optional(),
  wakeup: z.number().optional(),
  imei: z.string().optional(),
  rssi: z.number().optional(),
  ber: z.number().optional(),
  actualizando: z.boolean().optional(),
  fechaOnline: z.string().optional(),
  fechaOffline: z.string().optional(),
  instaladaEn: z.string().optional(),
  acumuladoOnline: z.number().optional(),
  acumuladoOffline: z.number().optional(),
  acumuladoReflector: z.number().optional(),
  acumuladoSirena: z.number().optional(),
  tipo: z.string().optional(),
  errorSd: z.union([z.string(), z.null()]).optional(),
  errorActualizacion: z.boolean().optional(),
  datosHw: z
    .object({
      numeroNac: z.string().optional(),
      version: z.string().optional(),
      fuenteExterna: z.boolean().optional(),
      fechaDeFabricacion: z.string().optional(),
    })
    .optional(),

  // configs de la sirena
  configs: ConfigSirenaSchema.optional(),

  /**
   * Modelo físico de la sirena
   * NAC - Avatis - Alarcom - ETC
   */
  modeloSirena: ModeloSirenaSchema.optional(),

  /** Volúmenes confirmados por el NAC32 (VOLUMEN_CONFIGURADO / AUTH_SIRENA), 0 a 100 */
  volumenSirena: z.number().optional(),
  volumenVoz: z.number().optional(),
  fechaVolumen: z.string().optional(),

  /** Hardware y chip que informa el AUTH (NAC32 nuevo: 'v2' / 'esp32s3') */
  hw: HwSirenaSchema.optional(),
  chip: z.string().optional(),
});
export type IUpdateSirena = z.infer<typeof UpdateSirenaSchema>;

export const ResumenSirenasPorClienteSchema = z.object({
  cliente: z.string(),
  cantidad: z.number(),
});
export type IResumenSirenasPorCliente = z.infer<
  typeof ResumenSirenasPorClienteSchema
>;

// Mensajes

// No anda si exporto esto
enum ETipoEventoSirena {
  AUTH_SIRENA = 'AUTH_SIRENA',
  UBICACION_SIRENA = 'UBICACION_SIRENA',
  ENCENDER_BALIZA = 'ENCENDER_BALIZA',
  APAGAR_BALIZA = 'APAGAR_BALIZA',
  ENCENDER_SONIDO = 'ENCENDER_SONIDO',
  APAGAR_SONIDO = 'APAGAR_SONIDO',
  BALIZA_ENCENDIDA = 'BALIZA_ENCENDIDA',
  BALIZA_APAGADA = 'BALIZA_APAGADA',
  SONIDO_ENCENDIDO = 'SONIDO_ENCENDIDO',
  SONIDO_APAGADO = 'SONIDO_APAGADO',
  COMANDO_RF = 'COMANDO_RF',
  CONTROL_AGREGAR = 'CONTROL_AGREGAR',
  CONTROL_BORRAR = 'CONTROL_BORRAR',
  AUDIO_CLIENTE = 'AUDIO_CLIENTE',
  ENCENDER_PANICO = 'ENCENDER_PANICO',
  COMANDO_RESET = 'COMANDO_RESET',
  COMANDO_AUTH = 'COMANDO_AUTH',
  ERROR_SD = 'ERROR_SD',
  ENCENDER_BALIZA_OPERADOR = 'ENCENDER_BALIZA_OPERADOR',
  ENCENDER_SONIDO_OPERADOR = 'ENCENDER_SONIDO_OPERADOR',
  ENCENDER_PANICO_OPERADOR = 'ENCENDER_PANICO_OPERADOR',
  ENCENDER_BALIZA_CONTROL = 'ENCENDER_BALIZA_CONTROL',
  ENCENDER_SONIDO_CONTROL = 'ENCENDER_SONIDO_CONTROL',
  ENCENDER_PANICO_CONTROL = 'ENCENDER_PANICO_CONTROL',
}

export const TipoEventoSirenaSchema = z.enum([
  'AUTH_SIRENA',
  'UBICACION_SIRENA',
  'ENCENDER_BALIZA',
  'APAGAR_BALIZA',
  'ENCENDER_SONIDO',
  'APAGAR_SONIDO',
  'BALIZA_ENCENDIDA',
  'BALIZA_APAGADA',
  'SONIDO_ENCENDIDO',
  'SONIDO_APAGADO',
  'PERIFONEO',
  'ACTUALIZAR_FIRMWARE',
  'COMANDO_RF',
  'CONTROL_AGREGAR',
  'CONTROL_BORRAR',
  'AUDIO_CLIENTE',
  'ENCENDER_PANICO',
  'COMANDO_RESET',
  'COMANDO_AUTH',
  'ERROR_SD',
  'ENCENDER_BALIZA_OPERADOR',
  'ENCENDER_SONIDO_OPERADOR',
  'ENCENDER_PANICO_OPERADOR',
  'ENCENDER_BALIZA_CONTROL',
  'ENCENDER_SONIDO_CONTROL',
  'ENCENDER_PANICO_CONTROL',
]);
export type TipoEventoSirena = z.infer<typeof TipoEventoSirenaSchema>;

export const TipoEventoMensajeSirenaSchema = z.enum([
  'AUTH_SIRENA',
  'UBICACION_SIRENA',
  'SONIDO_ENCENDIDO',
  'SONIDO_ENCENDIDO_OPERADOR',
  'SONIDO_APAGADO',
  'SONIDO_APAGADO_OPERADOR',
  'BALIZA_ENCENDIDA',
  'BALIZA_ENCENDIDA_OPERADOR',
  'BALIZA_APAGADA',
  'BALIZA_APAGADA_OPERADOR',
  'PANICO_ENCENDIDO',
  'PANICO_ENCENDIDO_OPERADOR',
  'PANICO_APAGADO',
  'PANICO_APAGADO_OPERADOR',
  'CONTROL_NO_CONOCIDO',
  'ERROR_SD',
  'CONTROL_PANICO',
  'AUDIO_CLIENTE_RES',
  'error',
  'PERIFONEO_ESTADO',
  'LLAMADA_SOLICITADA',
  'LLAMADA_CANCELADA',
  'BOTON_LLAMADA',
  'VOLUMEN_CONFIGURADO',
  'BOTON_BLE_PANICO',
]);
export type TipoEventoMensajeSirena = z.infer<
  typeof TipoEventoMensajeSirenaSchema
>;

export const TipoEventoComandoSirenaSchema = z.enum([
  'ENCENDER_PANICO',
  'ENCENDER_PANICO_OPERADOR',
  'ENCENDER_PANICO_CONTROL',
  'ENCENDER_BALIZA',
  'ENCENDER_BALIZA_OPERADOR',
  'ENCENDER_BALIZA_CONTROL',
  'ENCENDER_SONIDO',
  'ENCENDER_SONIDO_OPERADOR',
  'ENCENDER_SONIDO_CONTROL',
  'COMANDO_RF',
  'CONTROL_BORRAR',
  'CONTROL_AGREGAR',
  'AUDIO_CLIENTE',
  'COMANDO_RESET',
  'ACTUALIZAR_FIRMWARE',
  'PERIFONEO_INICIAR',
  'PERIFONEO_FIN',
  'PERIFONEO_TURNO',
  'CONFIGURAR_VOLUMEN',
]);
export type TipoEventoComandoSirena = z.infer<
  typeof TipoEventoComandoSirenaSchema
>;

export const DataAuthSirenaSchema = z.object({
  chipId: z.string(),
  chipKey: z.string(),
  firmware: z.string(),
  operador: z.string().optional(),
  apn: z.string().optional(),
  iccid: z.string().optional(),
  wakeup: z.number().optional(),
  imei: z.string().optional(),
  rssi: z.number().optional(),
  ber: z.number().optional(),
  imsi: z.string().optional(),

  /** NAC32 nuevo: hardware ('v2'), chip ('esp32s3') y módulo celular */
  hw: HwSirenaSchema.optional(),
  chip: z.string().optional(),
  modulo: z.string().optional(),

  /** NAC32 con volumen configurable: lo que tiene guardado la placa */
  volumenSirena: z.number().optional(),
  volumenVoz: z.number().optional(),
});
export type IDataAuthSirena = z.infer<typeof DataAuthSirenaSchema>;

export const DataUbicacionSirenaSchema = z.object({
  chipId: z.string(),
  lat: z.number(),
  lng: z.number(),
});
export type IDataUbicacionSirena = z.infer<typeof DataUbicacionSirenaSchema>;

export const DataBalizaSirenaSchema = z.object({
  id: z.string().optional(),
  chipId: z.string().optional(),
  duracion: z.number().optional(),

  /**
   * @deprecated usar `idConfigVecino`. Id de la colección vecinos, solo compat.
   */
  idVecino: z.string().optional(),

  /** `_id` del ConfigVecino que dispara el comando (identidad actual del vecino). */
  idConfigVecino: z.string().optional(),
  idCliente: z.string().optional(),
  chipIdControl: z.string().optional(),
  origen: z.string().optional(),
  motivo: z.string().optional(),
});
export type IDataBalizaSirena = z.infer<typeof DataBalizaSirenaSchema>;

export const DataBalizaSirenaOperadorSchema = z.object({
  id: z.string().optional(),
  chipId: z.string().optional(),
  duracion: z.number().optional(),
  idOperador: z.string().optional(),
  idCliente: z.string().optional(),
  chipIdControl: z.string().optional(),
});
export type IDataBalizaSirenaOperador = z.infer<
  typeof DataBalizaSirenaOperadorSchema
>;

export const DataSonidoSirenaSchema = z.object({
  id: z.string().optional(),
  chipId: z.string().optional(),
  sonido: z.string().optional(),
  duracion: z.number().optional(),

  /**
   * @deprecated usar `idConfigVecino`. Id de la colección vecinos, solo compat.
   */
  idVecino: z.string().optional(),

  /** `_id` del ConfigVecino que dispara el comando (identidad actual del vecino). */
  idConfigVecino: z.string().optional(),
  idCliente: z.string().optional(),
  chipIdControl: z.string().optional(),
  origen: z.string().optional(),
  motivo: z.string().optional(),
});
export type IDataSonidoSirena = z.infer<typeof DataSonidoSirenaSchema>;

export const DataSonidoSirenaOperadorSchema = z.object({
  id: z.string().optional(),
  chipId: z.string().optional(),
  sonido: z.string().optional(),
  duracion: z.number().optional(),
  idOperador: z.string().optional(),
  idCliente: z.string().optional(),
  chipIdControl: z.string().optional(),
});
export type IDataSonidoSirenaOperador = z.infer<
  typeof DataSonidoSirenaOperadorSchema
>;

export const DataActualizarFirmwareSirenaSchema = z.object({
  url: z.string().optional(),
  chipId: z.string().optional(),
});
export type IDataActualizarFirmwareSirena = z.infer<
  typeof DataActualizarFirmwareSirenaSchema
>;

export const DataPerifoneoSirenaSchema = z.object({
  posicion: z.number().optional(),
  url: z.string().optional(),
  chipId: z.string().optional(),
});
export type IDataPerifoneoSirena = z.infer<typeof DataPerifoneoSirenaSchema>;

export const DataControlSirenaSchema = z.object({
  controles: z.array(z.string()).optional(),
  chipId: z.string().optional(),
  inicial: z.boolean().optional(),
});
export type IDataControlSirena = z.infer<typeof DataControlSirenaSchema>;

/**
 * El equipo arma la URL: GET /sirenas/sirena-wav/audio/{chipId}/{chipKey}/{idAudio}, y v2 le agrega
 * `?hw=v2&chip=esp32s3`. idAudio: letras, números, '-' y '_', hasta 64 (lo valida el firmware v2).
 * También es la forma de AUDIO_CLIENTE_RES.
 */
export const DataAudioClienteSirenaSchema = z.object({
  chipId: z.string().optional(),
  idAudio: z.string().optional(),
});
export type IDataAudioClienteSirena = z.infer<
  typeof DataAudioClienteSirenaSchema
>;

/** Evento `error` del equipo (los dos firmwares usan la misma forma) */
export const DataErrorSirenaSchema = z.object({
  chipId: z.string().optional(),

  /** ej. 'ERROR_AUDIO_CLIENTE', 'error sonido', 'error-formato', 'error-evento' */
  error: z.string().optional(),
  mensaje: z.string().optional(),

  /** El id del comando que falló (idAudio en AUDIO_CLIENTE) o "null" */
  comando_id: z.string().optional(),
});
export type IDataErrorSirena = z.infer<typeof DataErrorSirenaSchema>;

/**
 * - escucha_bocina: el NAC solo reproduce la voz del operador.
 * - bidireccional: además publica su micrófono cuando el operador no habla (half-duplex).
 * - llamada: fase 3.
 * - microfono: lo abre el botón de llamada del NAC (BOTON_LLAMADA). Solo la subida del micrófono, siempre abierto y
 *   sin bajada; mediaMTX lo graba y cada trozo se guarda como audio de la alerta de la sirena.
 */
export const ModoPerifoneoSchema = z.enum([
  'escucha_bocina',
  'bidireccional',
  'llamada',
  'microfono',
]);
export type ModoPerifoneo = z.infer<typeof ModoPerifoneoSchema>;

/** Fase 2: backend → NAC. El NAC después pide las credenciales por HTTPS (ISesionPerifoneoNac). */
export const DataPerifoneoIniciarSchema = z.object({
  chipId: z.string().optional(),
  idSesion: z.string(),
  modo: ModoPerifoneoSchema,

  /** Por defecto 600 */
  duracionMaxS: z.number().optional(),
  volumenPct: z.number().optional(),
});
export type IDataPerifoneoIniciar = z.infer<typeof DataPerifoneoIniciarSchema>;

export const DataPerifoneoFinSchema = z.object({
  chipId: z.string().optional(),
  idSesion: z.string(),
});
export type IDataPerifoneoFin = z.infer<typeof DataPerifoneoFinSchema>;

/**
 * Fase 2, solo `bidireccional`: el operador apretó (`hablaOperador: true`) o soltó el botón de hablar. El NAC cierra
 * el micrófono al instante sin esperar a detectar la voz, y lo vuelve a abrir al soltarlo.
 */
export const DataPerifoneoTurnoSchema = z.object({
  chipId: z.string().optional(),
  idSesion: z.string(),
  hablaOperador: z.boolean(),
});
export type IDataPerifoneoTurno = z.infer<typeof DataPerifoneoTurnoSchema>;

/** Fase 2: NAC → backend */
export const DataPerifoneoEstadoSchema = z.object({
  chipId: z.string().optional(),
  idSesion: z.string(),
  estado: z.enum(['conectando', 'activo', 'silenciado_sirena', 'finalizado']),
  motivo: z
    .enum([
      'fin_operador',
      'duracion_max',
      'sin_audio',
      'red',
      'error_sesion',
      'ocupado',
    ])
    .optional(),

  /** Solo en sesiones `bidireccional` */
  microfono: z.enum(['abierto', 'cerrado', 'no_disponible']).optional(),
});
export type IDataPerifoneoEstado = z.infer<typeof DataPerifoneoEstadoSchema>;

/** Fase 3: botón J11 del NAC. El operador atiende con PERIFONEO_INICIAR modo 'llamada' e idSesion = idLlamada. */
export const DataLlamadaSirenaSchema = z.object({
  chipId: z.string().optional(),
  idLlamada: z.string(),

  /** Solo en LLAMADA_CANCELADA: 'sin_respuesta' (60 s) o el vecino volvió a apretar */
  motivo: z.string().optional(),
});
export type IDataLlamadaSirena = z.infer<typeof DataLlamadaSirenaSchema>;

/**
 * NAC → backend al apretar el botón de llamada. El backend crea la alerta de la sirena (o sigue con la que tiene
 * activa) y contesta con PERIFONEO_INICIAR modo `microfono`.
 */
export const DataBotonLlamadaSchema = z.object({
  chipId: z.string().optional(),
});
export type IDataBotonLlamada = z.infer<typeof DataBotonLlamadaSchema>;

/**
 * Plataforma → NAC32. Los dos campos son opcionales (el que no viene queda como estaba), pero tiene que venir al
 * menos uno. Enteros 0 a 100 (%). Se guarda en la placa y rige desde el próximo sonido.
 * - volumenSirena: sirenas, pánico y audios grabados
 * - volumenVoz: perifoneo, salvo que PERIFONEO_INICIAR traiga su propio volumen
 */
export const DataConfigurarVolumenSchema = z.object({
  chipId: z.string().optional(),
  volumenSirena: z.number().optional(),
  volumenVoz: z.number().optional(),
});
export type IDataConfigurarVolumen = z.infer<
  typeof DataConfigurarVolumenSchema
>;

/**
 * NAC32 → plataforma (trama TCP 0x15): pulsación de un botón de pánico Bluetooth (KKM, los de `beacons`). Uno por
 * pulsación (la placa ignora la misma MAC 60 s); si lo escuchan varias sirenas llega uno de cada una. La plataforma
 * contesta con los comandos de control (ENCENDER_*_CONTROL) con chipIdControl = mac.
 */
export const DataBotonBlePanicoSchema = z.object({
  chipId: z.string().optional(),

  /** 12 hex en mayúsculas, sin separadores */
  mac: z.string(),

  /** dBm: qué tan cerca de la sirena está el botón */
  rssi: z.number().optional(),
});
export type IDataBotonBlePanico = z.infer<typeof DataBotonBlePanicoSchema>;

/** NAC32 → plataforma (trama TCP 0x14): siempre con los dos valores que quedaron guardados (ya recortados a 0–100) */
export const DataVolumenConfiguradoSchema = z.object({
  chipId: z.string().optional(),
  volumenSirena: z.number(),
  volumenVoz: z.number(),
});
export type IDataVolumenConfigurado = z.infer<
  typeof DataVolumenConfiguradoSchema
>;

export const MensajeAuthSirenaSchema = z.object({
  event: z.literal(ETipoEventoSirena.AUTH_SIRENA),
  data: DataAuthSirenaSchema,
});
export type IMensajeAuthSirena = z.infer<typeof MensajeAuthSirenaSchema>;

export const MensajeUbicacionSirenaSchema = z.object({
  event: z.literal(ETipoEventoSirena.UBICACION_SIRENA),
  data: DataUbicacionSirenaSchema,
});
export type IMensajeUbicacionSirena = z.infer<
  typeof MensajeUbicacionSirenaSchema
>;

export const MensajeBalizaSirenaSchema = z.object({
  event: z.union([
    z.literal(ETipoEventoSirena.ENCENDER_BALIZA),
    z.literal(ETipoEventoSirena.APAGAR_BALIZA),
  ]),
  data: DataBalizaSirenaSchema,
});
export type IMensajeBalizaSirena = z.infer<typeof MensajeBalizaSirenaSchema>;

export const MensajeSonidoSirenaSchema = z.object({
  event: z.union([
    z.literal(ETipoEventoSirena.ENCENDER_SONIDO),
    z.literal(ETipoEventoSirena.APAGAR_SONIDO),
  ]),
  data: DataSonidoSirenaSchema,
});
export type IMensajeSonidoSirena = z.infer<typeof MensajeSonidoSirenaSchema>;

export const MensajeBalizaSirenaOperadorSchema = z.object({
  event: z.union([
    z.literal(ETipoEventoSirena.ENCENDER_BALIZA_OPERADOR),
    z.literal(ETipoEventoSirena.APAGAR_BALIZA),
  ]),
  data: DataBalizaSirenaOperadorSchema,
});
export type IMensajeBalizaSirenaOperador = z.infer<
  typeof MensajeBalizaSirenaOperadorSchema
>;

export const MensajeSonidoSirenaOperadorSchema = z.object({
  event: z.union([
    z.literal(ETipoEventoSirena.ENCENDER_SONIDO_OPERADOR),
    z.literal(ETipoEventoSirena.APAGAR_SONIDO),
  ]),
  data: DataSonidoSirenaOperadorSchema,
});
export type IMensajeSonidoSirenaOperador = z.infer<
  typeof MensajeSonidoSirenaOperadorSchema
>;

export const MensajeAudioClienteSirenaSchema = z.object({
  event: z.literal(ETipoEventoSirena.AUDIO_CLIENTE),
  data: DataAudioClienteSirenaSchema,
});
export type IMensajeAudioClienteSirena = z.infer<
  typeof MensajeAudioClienteSirenaSchema
>;

export const MensajeSirenaSchema = z.object({
  event: TipoEventoMensajeSirenaSchema,
  data: z.union([
    DataBalizaSirenaSchema,
    DataSonidoSirenaSchema,
    DataActualizarFirmwareSirenaSchema,
    DataPerifoneoSirenaSchema,
    DataControlSirenaSchema,
    DataAudioClienteSirenaSchema,
    DataErrorSirenaSchema,
    DataPerifoneoEstadoSchema,
    DataLlamadaSirenaSchema,
    DataBotonLlamadaSchema,
    DataVolumenConfiguradoSchema,
    DataBotonBlePanicoSchema,
    DataBalizaSirenaOperadorSchema,
    DataSonidoSirenaOperadorSchema,
  ]),
});
export type IMensajeSirena = z.infer<typeof MensajeSirenaSchema>;

export const ComandoSirenaSchema = z.object({
  event: TipoEventoComandoSirenaSchema,
  data: z.union([
    DataBalizaSirenaSchema,
    DataSonidoSirenaSchema,
    DataActualizarFirmwareSirenaSchema,
    DataPerifoneoSirenaSchema,
    DataControlSirenaSchema,
    DataAudioClienteSirenaSchema,
    DataPerifoneoIniciarSchema,
    DataPerifoneoFinSchema,
    DataPerifoneoTurnoSchema,
    DataConfigurarVolumenSchema,
    DataBalizaSirenaOperadorSchema,
    DataSonidoSirenaOperadorSchema,
  ]),
});
export type IComandoSirena = z.infer<typeof ComandoSirenaSchema>;

export const TipoSirenaSchema = z.enum(['sirena', 'totem', 'sirena escolar']);
export type TipoSirena = z.infer<typeof TipoSirenaSchema>;
