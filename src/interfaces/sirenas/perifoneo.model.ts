import { z } from 'zod';
import { ModoPerifoneoSchema } from './sirena.dto';
import { IUsuario } from '../usuario';
import { ModoPerifoneo } from './sirena.dto';
import { ISirena } from './sirena.model';

/**
 * Perifoneo: voz del centro de monitoreo por la bocina de los NAC (doc "Perifoneo VoIP NAC32").
 * - grabado: fase 1. El operador graba un aviso, se sube convertido a WAV y se manda AUDIO_CLIENTE.
 * - vivo: fase 2 (P1). Sesión WebRTC/WebSocket con PERIFONEO_INICIAR / PERIFONEO_FIN.
 * - llamada: fase 3 (P3). La pide el vecino con el botón J11 (LLAMADA_SOLICITADA).
 * - escucha: fase 3 (P4). El operador escucha el micrófono del NAC.
 */
export const TipoPerifoneoSchema = z.enum([
  'grabado',
  'vivo',
  'llamada',
  'escucha',
]);
export type TipoPerifoneo = z.infer<typeof TipoPerifoneoSchema>;

/**
 * Estado de un NAC dentro del perifoneo.
 * - grabado: enviado → reproducido (AUDIO_CLIENTE_RES) | error (ERROR_AUDIO_CLIENTE / "error sonido").
 * - vivo, llamada y escucha: los de PERIFONEO_ESTADO (conectando, activo, silenciado_sirena, finalizado).
 */
export const EstadoDestinoPerifoneoSchema = z.enum([
  'enviado',
  'reproducido',
  'error',
  'conectando',
  'activo',
  'silenciado_sirena',
  'finalizado',
]);
export type EstadoDestinoPerifoneo = z.infer<
  typeof EstadoDestinoPerifoneoSchema
>;

/** Motivos de fin de una sesión en vivo (PERIFONEO_ESTADO finalizado). */
export const MotivoFinPerifoneoSchema = z.enum([
  'fin_operador',
  'duracion_max',
  'sin_audio',
  'red',
  'error_sesion',
  'ocupado',
]);
export type MotivoFinPerifoneo = z.infer<typeof MotivoFinPerifoneoSchema>;

/**
 * Micrófono del NAC en una sesión `bidireccional` (half-duplex, lo decide el NAC):
 * - abierto: publica lo que escucha.
 * - cerrado: habla el operador, o suena sirena o audio.
 * - no_disponible: la subida no conectó o se cayó; la sesión sigue con la bajada sola.
 */
export const MicrofonoPerifoneoSchema = z.enum([
  'abierto',
  'cerrado',
  'no_disponible',
]);
export type MicrofonoPerifoneo = z.infer<typeof MicrofonoPerifoneoSchema>;

/** Transporte del audio en vivo (fase 2): opción C o, si falla la prueba de concepto, la B. */
export const TransportePerifoneoSchema = z.enum(['webrtc', 'websocket']);
export type TransportePerifoneo = z.infer<typeof TransportePerifoneoSchema>;

export const DestinoPerifoneoSchema = z.object({
  chipId: z.string(),
  idSirena: z.string().optional(),
  estado: EstadoDestinoPerifoneoSchema,

  /** Lo que contestó el equipo cuando falla (ej. "Sirena sonando") */
  mensaje: z.string().optional(),
  motivo: MotivoFinPerifoneoSchema.optional(),

  /** En vivo `bidireccional`: el último que mandó el NAC en PERIFONEO_ESTADO */
  microfono: MicrofonoPerifoneoSchema.optional(),
  fechaEstado: z.string().optional().meta({ 'x-bson': 'date' }),

  // Virtuals
  sirena: z.custom<ISirena>().optional(),
});
export type IDestinoPerifoneo = z.infer<typeof DestinoPerifoneoSchema>;

export const PerifoneoSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),

    /** Operador que lo mandó */
    idUsuario: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'UsuarioSchema' }),
    tipo: TipoPerifoneoSchema.optional(),

    /**
     * Grabado: id del audio en el bucket (`sirena-wav/<idAudio>` para v1 y `sirena-wav/v2/<idAudio>` para v2).
     * Es lo que viaja en AUDIO_CLIENTE y lo que el equipo devuelve en AUDIO_CLIENTE_RES.
     * Un reenvío crea otro perifoneo con el mismo idAudio.
     */
    idAudio: z.string().optional(),

    /** Duración del audio en milisegundos */
    duracionMs: z.number().optional(),

    /** Perifoneo del que se reenvió el audio */
    idPerifoneoOrigen: z.string().optional().meta({ 'x-bson': 'objectId' }),

    /** En vivo (fase 2): id de la sala/sesión que viaja en PERIFONEO_INICIAR */
    idSesion: z.string().optional(),
    transporte: TransportePerifoneoSchema.optional(),

    /**
     * En vivo: `escucha_bocina` (solo la bajada), `bidireccional` (el operador también escucha el micrófono) o
     * `microfono` (la abrió el botón de llamada del NAC: solo el micrófono, que se graba en la alerta `idAlerta`)
     */
    modo: ModoPerifoneoSchema.optional(),

    /** Solo `microfono`: la alerta de la sirena a la que van los trozos grabados */
    idAlerta: z.string().optional().meta({ 'x-bson': 'objectId' }),

    /** En vivo (fase 2): tope de la sesión (PERIFONEO_INICIAR.duracionMaxS) */
    duracionMaxS: z.number().optional(),

    /** Grabación de la sesión en vivo, si se habilita (decisión abierta 5) */
    urlGrabacion: z.string().optional(),
    destinos: z.array(DestinoPerifoneoSchema).optional(),
    fechaCreacion: z.string().optional().meta({ 'x-bson': 'date' }),
    fechaFin: z.string().optional().meta({ 'x-bson': 'date' }),

    // Virtuals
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
  })
  .meta({ 'x-collection': 'perifoneos' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IPerifoneo {
  _id?: string;
  idCliente?: string;
  /** Operador que lo mandó */
  idUsuario?: string;
  tipo?: TipoPerifoneo;
  /**
   * Grabado: id del audio en el bucket (`sirena-wav/<idAudio>` para v1 y `sirena-wav/v2/<idAudio>` para v2).
   * Es lo que viaja en AUDIO_CLIENTE y lo que el equipo devuelve en AUDIO_CLIENTE_RES.
   * Un reenvío crea otro perifoneo con el mismo idAudio.
   */
  idAudio?: string;
  /** Duración del audio en milisegundos */
  duracionMs?: number;
  /** Perifoneo del que se reenvió el audio */
  idPerifoneoOrigen?: string;
  /** En vivo (fase 2): id de la sala/sesión que viaja en PERIFONEO_INICIAR */
  idSesion?: string;
  transporte?: TransportePerifoneo;
  /**
   * En vivo: `escucha_bocina` (solo la bajada), `bidireccional` (el operador también escucha el micrófono) o
   * `microfono` (la abrió el botón de llamada del NAC: solo el micrófono, que se graba en la alerta `idAlerta`)
   */
  modo?: ModoPerifoneo;
  /** Solo `microfono`: la alerta de la sirena a la que van los trozos grabados */
  idAlerta?: string;
  /** En vivo (fase 2): tope de la sesión (PERIFONEO_INICIAR.duracionMaxS) */
  duracionMaxS?: number;
  /** Grabación de la sesión en vivo, si se habilita (decisión abierta 5) */
  urlGrabacion?: string;
  destinos?: IDestinoPerifoneo[];
  fechaCreacion?: string;
  fechaFin?: string;
  // Virtuals
  usuario?: IUsuario;
}

export const CreatePerifoneoSchema = PerifoneoSchema.partial().omit({
  _id: true,
  usuario: true,
});
export type ICreatePerifoneo = z.infer<typeof CreatePerifoneoSchema>;

export const UpdatePerifoneoSchema = PerifoneoSchema.partial().omit({
  _id: true,
  idCliente: true,
  idUsuario: true,
  usuario: true,
  fechaCreacion: true,
  tipo: true,
});
export type IUpdatePerifoneo = z.infer<typeof UpdatePerifoneoSchema>;

/** Cambio de estado de un NAC: lo usa sirenas-mqtt al recibir la respuesta del equipo. */
export const UpdateDestinoPerifoneoSchema = z.object({
  estado: EstadoDestinoPerifoneoSchema,
  mensaje: z.string().optional(),
  motivo: MotivoFinPerifoneoSchema.optional(),
  microfono: MicrofonoPerifoneoSchema.optional(),
});
export type IUpdateDestinoPerifoneo = z.infer<
  typeof UpdateDestinoPerifoneoSchema
>;

export const CodecPerifoneoSchema = z.object({
  nombre: z.literal('opus'),
  fs: z.number(),
  canales: z.number(),
  tramaMs: z.number(),
  kbps: z.number(),
});
export type ICodecPerifoneo = z.infer<typeof CodecPerifoneoSchema>;

/**
 * Fase 2 (§7.3): respuesta de POST /sirenas/perifoneo/sesion, que el NAC pide por HTTPS con su chipKey para que el
 * token del audio nunca pase por el TCP sin cifrar.
 */
export const SesionPerifoneoNacSchema = z.object({
  transporte: TransportePerifoneoSchema,

  /** WHEP del canal de la sesión (`<servidor>/nac-<idSesion>/whep`). No viene en `microfono`: no hay bajada */
  url: z.string().optional(),

  /** Va en `Authorization: Bearer <token>`. Atado a chipId + idSesion: hay que conectarse antes de los 60 s */
  token: z.string().optional(),
  iceServers: z
    .array(
      z.object({
        urls: z.string(),
        username: z.string().optional(),
        credential: z.string().optional(),
      }),
    )
    .optional(),
  codec: CodecPerifoneoSchema,

  /**
   * En sesiones `bidireccional`: WHIP del micrófono de este NAC (`<servidor>/nac-<idSesion>-mic-<chipId>/whip`) con su
   * token de publicación. Sin `subida` el NAC hace solo la bajada.
   * En `microfono` es lo único que viene (`<servidor>/nac-<idSesion>-alerta-<chipId>/whip`, el canal que se graba).
   */
  subida: z
    .object({
      url: z.string(),
      token: z.string(),
      codec: CodecPerifoneoSchema,
    })
    .optional(),
});
export type ISesionPerifoneoNac = z.infer<typeof SesionPerifoneoNacSchema>;

/** Fase 2: lo que manda el NAC en POST /sirenas/perifoneo/sesion */
export const PedidoSesionPerifoneoNacSchema = z.object({
  chipId: z.string(),
  chipKey: z.string(),
  idSesion: z.string(),
});
export type IPedidoSesionPerifoneoNac = z.infer<
  typeof PedidoSesionPerifoneoNacSchema
>;

/**
 * Fase 2: respuesta de POST /perifoneos/vivo de monitoreo. La consola publica el micrófono por WHIP en `url` con
 * `Authorization: Bearer <token>`. El token vale hasta `duracionMaxS` del perifoneo.
 */
export const SesionPerifoneoOperadorSchema = z.object({
  perifoneo: z.custom<IPerifoneo>(),
  url: z.string(),
  token: z.string(),

  /**
   * Solo en sesiones `bidireccional`: el WHEP del micrófono de cada NAC, todos con el mismo `token` de lectura. Cada
   * uno existe recién cuando ese NAC empieza a publicar (destino.microfono `abierto`).
   */
  escucha: z
    .object({
      token: z.string(),
      microfonos: z.array(
        z.object({
          chipId: z.string(),
          url: z.string(),
        }),
      ),
    })
    .optional(),
});
export type ISesionPerifoneoOperador = z.infer<
  typeof SesionPerifoneoOperadorSchema
>;
