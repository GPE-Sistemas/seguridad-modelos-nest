import { z } from 'zod';
import { HwSirena, HwSirenaSchema } from '../sirenas/firmware-sirena.model';
import {
  EtapaFallaFabrica,
  EtapaFallaFabricaSchema,
  TipoArchivoFabricaSchema,
} from './contrato';
import type { ISirena } from '../sirenas/sirena.model';
import type { IUsuario } from '../usuario';

/** Estado de una orden */
export const EstadoOrdenFabricacionSchema = z.enum(['abierta', 'cerrada']);
export type EstadoOrdenFabricacion = z.infer<
  typeof EstadoOrdenFabricacionSchema
>;

/** `produccion`: bootloader, tabla de particiones y app. `factory_test`: un solo .bin unificado. */
export const TipoFirmwareFabricaSchema = z.enum(['produccion', 'factory_test']);
export type TipoFirmwareFabrica = z.infer<typeof TipoFirmwareFabricaSchema>;

/**
 * - reservado: tiene (o tuvo) una reserva y todavía no llegó el informe
 * - fabricado: dado de alta en la plataforma
 * - fallado: su último informe es un FAIL y no está dado de alta
 * - pendiente: aprobado, pero sin alta (ver `altaPendiente`)
 */
export const EstadoEquipoFabricaSchema = z.enum([
  'reservado',
  'fabricado',
  'fallado',
  'pendiente',
]);
export type EstadoEquipoFabrica = z.infer<typeof EstadoEquipoFabricaSchema>;

/** Resultado de una placa */
export const ResultadoFabricaSchema = z.enum(['PASS', 'FAIL']);
export type ResultadoFabrica = z.infer<typeof ResultadoFabricaSchema>;

/** Por qué no se dio de alta una placa aprobada. Son códigos del contrato. */
export const RechazoAltaFabricaSchema = z.enum([
  'orden_sin_cupo',
  'orden_cerrada',
  'mac_registrada',
  'mac_en_otra_orden',
]);
export type RechazoAltaFabrica = z.infer<typeof RechazoAltaFabricaSchema>;

/** Qué pasó */
export const TipoEventoFabricaSchema = z.enum([
  'sesion',
  'descarga',
  'reserva',
  'token_rechazado',
  'ip_rechazada',
  'estacion_creada',
  'estacion_revocada',
  'orden_creada',
  'orden_cerrada',
  'extras_autorizados',
  'firmware_subido',
  'alta_manual',
  'pin_consultado',
]);
export type TipoEventoFabrica = z.infer<typeof TipoEventoFabricaSchema>;

export const ExtraOrdenFabricacionSchema = z.object({
  cantidad: z.number(),
  motivo: z.string(),
  idUsuario: z.string().meta({ 'x-bson': 'objectId' }),
  fecha: z.string().meta({ 'x-bson': 'date' }),
});
export type IExtraOrdenFabricacion = z.infer<
  typeof ExtraOrdenFabricacionSchema
>;

export const AvanceOrdenFabricacionSchema = z.object({
  altas: z.number(),
  /** Reservas vigentes */
  reservas: z.number(),
  /** cantidad + extras - altas - reservas, nunca menos de 0 */
  cupoLibre: z.number(),
  /** Placas con el último informe en FAIL */
  fallados: z.number(),
  /** Placas aprobadas que esperan que GPE autorice un extra */
  pendientes: z.number(),
});
export type IAvanceOrdenFabricacion = z.infer<
  typeof AvanceOrdenFabricacionSchema
>;

export const ArchivoFirmwareFabricaSchema = z.object({
  id: z.string(),
  nombre: z.string(),
  tipo: TipoArchivoFabricaSchema,
  /** Dirección de grabación */
  direccion: z.number(),
  bytes: z.number(),
  sha256: z.string(),
  /** Objeto del bucket de fábrica */
  url: z.string(),
});
export type IArchivoFirmwareFabrica = z.infer<
  typeof ArchivoFirmwareFabricaSchema
>;

export const AltaPendienteFabricaSchema = z.object({
  /** La orden del informe rechazado, que puede no ser la del equipo. Por ésta se cuentan los pendientes. */
  idOrden: z
    .string()
    .meta({ 'x-bson': 'objectId', 'x-ref': 'OrdenFabricacionSchema' }),
  motivo: RechazoAltaFabricaSchema,
  /** Primera vez que se rechazó */
  desde: z.string().meta({ 'x-bson': 'date' }),
  /** Último reintento del programa de fábrica */
  ultimoIntento: z.string().meta({ 'x-bson': 'date' }),
});
export type IAltaPendienteFabrica = z.infer<typeof AltaPendienteFabricaSchema>;

/** Empresa que fabrica equipos para GPE */
export const FabricanteSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    nombre: z.string().optional(),
    /** Inactivo: sus estaciones no pueden abrir sesión */
    activo: z.boolean().optional(),
    fechaCreacion: z.string().optional().meta({ 'x-bson': 'date' }),
  })
  .meta({ 'x-collection': 'fabricantes' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IFabricante {
  _id?: string;
  nombre?: string;
  /** Inactivo: sus estaciones no pueden abrir sesión */
  activo?: boolean;
  fechaCreacion?: string;
}

export const CrearFabricanteSchema = FabricanteSchema.partial().omit({
  _id: true,
});
export type ICrearFabricante = z.infer<typeof CrearFabricanteSchema>;

export const UpdateFabricanteSchema = FabricanteSchema.partial().omit({
  _id: true,
  fechaCreacion: true,
});
export type IUpdateFabricante = z.infer<typeof UpdateFabricanteSchema>;

/** PC de un fabricante que graba equipos, con su propio token */
export const EstacionFabricaSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    nombre: z.string().optional(),
    idFabricante: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'FabricanteSchema' }),
    /** sha256 del token. El token se muestra una sola vez y no se guarda. No sale de las APIs internas. */
    hashToken: z.string().optional(),
    /** Cuándo deja de servir el token */
    vencimiento: z.string().optional().meta({ 'x-bson': 'date' }),
    /** Si tiene fecha, el token está revocado */
    fechaRevocacion: z.string().optional().meta({ 'x-bson': 'date' }),
    fechaUltimaSesion: z.string().optional().meta({ 'x-bson': 'date' }),
    ipUltimaSesion: z.string().optional(),
    /** Versión del programa de fábrica */
    programaUltimaSesion: z.string().optional(),
    /** Usuario de GPE que la creó */
    idUsuario: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'UsuarioSchema' }),
    fechaCreacion: z.string().optional().meta({ 'x-bson': 'date' }),

    // Virtuals
    fabricante: z
      .custom<IFabricante>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'FabricanteSchema',
          localField: 'idFabricante',
          foreignField: '_id',
          justOne: true,
        },
      }),
  })
  .meta({ 'x-collection': 'estacionesfabrica' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IEstacionFabrica {
  _id?: string;
  nombre?: string;
  idFabricante?: string;
  /** sha256 del token. El token se muestra una sola vez y no se guarda. No sale de las APIs internas. */
  hashToken?: string;
  /** Cuándo deja de servir el token */
  vencimiento?: string;
  /** Si tiene fecha, el token está revocado */
  fechaRevocacion?: string;
  fechaUltimaSesion?: string;
  ipUltimaSesion?: string;
  /** Versión del programa de fábrica */
  programaUltimaSesion?: string;
  /** Usuario de GPE que la creó */
  idUsuario?: string;
  fechaCreacion?: string;

  // Virtuals
  fabricante?: IFabricante;
}

export const CrearEstacionFabricaSchema = EstacionFabricaSchema.partial().omit({
  _id: true,
  fabricante: true,
});
export type ICrearEstacionFabrica = z.infer<typeof CrearEstacionFabricaSchema>;

export const UpdateEstacionFabricaSchema = EstacionFabricaSchema.partial().omit(
  { _id: true, fabricante: true, fechaCreacion: true },
);
export type IUpdateEstacionFabrica = z.infer<
  typeof UpdateEstacionFabricaSchema
>;

/** Orden de fabricación. El cupo es cantidad + extras. */
export const OrdenFabricacionSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    /** El que ve el operador, por ejemplo OF-2027-001. Único. */
    numero: z.string().optional(),
    idFabricante: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'FabricanteSchema' }),
    /** Cerrada no acepta placas nuevas, pero las reservas vigentes pueden terminar */
    estado: EstadoOrdenFabricacionSchema.optional(),
    /** El que ve la fábrica, por ejemplo NAC32-Pv1.2 */
    hardware: z.string().optional(),
    /** Hardware de la plataforma que se le pone a la sirena */
    hw: HwSirenaSchema.optional(),
    cantidad: z.number().optional(),
    /** Total de placas de más autorizadas: la suma de `autorizacionesExtras` */
    extras: z.number().optional(),
    autorizacionesExtras: z.array(ExtraOrdenFabricacionSchema).optional(),
    /** Si alcanza un factory test con WARN o SKIP y sin ningún FAIL */
    aceptaAvisos: z.boolean().optional(),
    /** Firmware de producción */
    idFirmware: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'FirmwareFabricaSchema' }),
    idFactoryTest: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'FirmwareFabricaSchema' }),
    /** Sube con cada reserva o alta: hace chocar las transacciones simultáneas sobre la misma orden */
    revision: z.number().optional(),
    fechaCierre: z.string().optional().meta({ 'x-bson': 'date' }),
    /** Usuario de GPE que la creó */
    idUsuario: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'UsuarioSchema' }),
    fechaCreacion: z.string().optional().meta({ 'x-bson': 'date' }),
    /** Lo calcula seguridad-datos */
    avance: AvanceOrdenFabricacionSchema.optional().meta({
      'x-computed': true,
    }),

    // Virtuals
    fabricante: z
      .custom<IFabricante>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'FabricanteSchema',
          localField: 'idFabricante',
          foreignField: '_id',
          justOne: true,
        },
      }),
    firmware: z
      .custom<IFirmwareFabrica>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'FirmwareFabricaSchema',
          localField: 'idFirmware',
          foreignField: '_id',
          justOne: true,
        },
      }),
    factoryTest: z
      .custom<IFirmwareFabrica>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'FirmwareFabricaSchema',
          localField: 'idFactoryTest',
          foreignField: '_id',
          justOne: true,
        },
      }),
  })
  .meta({ 'x-collection': 'ordenesfabricacion' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IOrdenFabricacion {
  _id?: string;
  /** El que ve el operador, por ejemplo OF-2027-001. Único. */
  numero?: string;
  idFabricante?: string;
  /** Cerrada no acepta placas nuevas, pero las reservas vigentes pueden terminar */
  estado?: EstadoOrdenFabricacion;
  /** El que ve la fábrica, por ejemplo NAC32-Pv1.2 */
  hardware?: string;
  /** Hardware de la plataforma que se le pone a la sirena */
  hw?: HwSirena;
  cantidad?: number;
  /** Total de placas de más autorizadas: la suma de `autorizacionesExtras` */
  extras?: number;
  autorizacionesExtras?: IExtraOrdenFabricacion[];
  /** Si alcanza un factory test con WARN o SKIP y sin ningún FAIL */
  aceptaAvisos?: boolean;
  /** Firmware de producción */
  idFirmware?: string;
  idFactoryTest?: string;
  /** Sube con cada reserva o alta: hace chocar las transacciones simultáneas sobre la misma orden */
  revision?: number;
  fechaCierre?: string;
  /** Usuario de GPE que la creó */
  idUsuario?: string;
  fechaCreacion?: string;
  /** Lo calcula seguridad-datos */
  avance?: IAvanceOrdenFabricacion;

  // Virtuals
  fabricante?: IFabricante;
  firmware?: IFirmwareFabrica;
  factoryTest?: IFirmwareFabrica;
}

export const CrearOrdenFabricacionSchema =
  OrdenFabricacionSchema.partial().omit({
    _id: true,
    fabricante: true,
    firmware: true,
    factoryTest: true,
    avance: true,
  });
export type ICrearOrdenFabricacion = z.infer<
  typeof CrearOrdenFabricacionSchema
>;

export const UpdateOrdenFabricacionSchema =
  OrdenFabricacionSchema.partial().omit({
    _id: true,
    fabricante: true,
    firmware: true,
    factoryTest: true,
    avance: true,
    fechaCreacion: true,
  });
export type IUpdateOrdenFabricacion = z.infer<
  typeof UpdateOrdenFabricacionSchema
>;

/** Juego de archivos que se graba en fábrica. No es el FOTA: ese sale de `firmwaresirenas`. */
export const FirmwareFabricaSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    tipo: TipoFirmwareFabricaSchema.optional(),
    version: z.string().optional(),
    /** secure_version del descriptor de la app (anti-rollback). Sólo en producción. */
    versionSegura: z.number().optional(),
    /** El que ve la fábrica, por ejemplo NAC32-Pv1.2 */
    hardware: z.string().optional(),
    /** Si ya se subieron todos los archivos del tipo. Incompleto no se puede usar en una orden. */
    completo: z.boolean().optional(),
    archivos: z.array(ArchivoFirmwareFabricaSchema).optional(),
    /** Usuario de GPE que la creó */
    idUsuario: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'UsuarioSchema' }),
    fechaCreacion: z.string().optional().meta({ 'x-bson': 'date' }),
  })
  .meta({ 'x-collection': 'firmwaresfabrica' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IFirmwareFabrica {
  _id?: string;
  tipo?: TipoFirmwareFabrica;
  version?: string;
  /** secure_version del descriptor de la app (anti-rollback). Sólo en producción. */
  versionSegura?: number;
  /** El que ve la fábrica, por ejemplo NAC32-Pv1.2 */
  hardware?: string;
  /** Si ya se subieron todos los archivos del tipo. Incompleto no se puede usar en una orden. */
  completo?: boolean;
  archivos?: IArchivoFirmwareFabrica[];
  /** Usuario de GPE que la creó */
  idUsuario?: string;
  fechaCreacion?: string;
}

export const CrearFirmwareFabricaSchema = FirmwareFabricaSchema.partial().omit({
  _id: true,
});
export type ICrearFirmwareFabrica = z.infer<typeof CrearFirmwareFabricaSchema>;

export const UpdateFirmwareFabricaSchema = FirmwareFabricaSchema.partial().omit(
  { _id: true, fechaCreacion: true },
);
export type IUpdateFirmwareFabrica = z.infer<
  typeof UpdateFirmwareFabricaSchema
>;

/** Una placa que pasó por la fábrica: su reserva, su alta y su último resultado. Un documento por MAC. */
export const EquipoFabricaSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    /** chipId de la plataforma. Único. */
    mac: z.string().optional().meta({ 'x-setter': 'lowercase' }),
    estado: EstadoEquipoFabricaSchema.optional(),
    /**
     * La orden cuyo cupo ocupa: la del alta o la de la reserva vigente. Mientras tenga una de las dos, un informe de
     * otra orden no la cambia, y tampoco cambia `estado`: queda en `informesfabrica` y, si es un PASS rechazado, en
     * `altaPendiente`. Sin ninguna, es la del último informe.
     */
    idOrden: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'OrdenFabricacionSchema' }),
    idFabricante: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'FabricanteSchema' }),
    idReserva: z.string().optional(),
    /** La reserva ocupa cupo sólo hasta esta fecha */
    venceReserva: z.string().optional().meta({ 'x-bson': 'date' }),
    fechaAlta: z.string().optional().meta({ 'x-bson': 'date' }),
    idSirena: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'SirenaSchema' }),
    /** Versión que mostró la placa al arrancar */
    firmware: z.string().optional(),
    /** PASS que no se pudo dar de alta. Se muestra en el admin hasta que GPE autorice un extra y se borra con el alta. */
    altaPendiente: AltaPendienteFabricaSchema.optional(),
    ultimoResultado: ResultadoFabricaSchema.optional(),
    /** Etapa del último FAIL */
    ultimaEtapa: EtapaFallaFabricaSchema.optional(),
    /** Motivo del último FAIL */
    ultimoMotivo: z.string().optional(),
    fechaUltimoInforme: z.string().optional().meta({ 'x-bson': 'date' }),
    fechaCreacion: z.string().optional().meta({ 'x-bson': 'date' }),

    // Virtuals
    orden: z
      .custom<IOrdenFabricacion>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'OrdenFabricacionSchema',
          localField: 'idOrden',
          foreignField: '_id',
          justOne: true,
        },
      }),
    fabricante: z
      .custom<IFabricante>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'FabricanteSchema',
          localField: 'idFabricante',
          foreignField: '_id',
          justOne: true,
        },
      }),
    sirena: z
      .custom<ISirena>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'SirenaSchema',
          localField: 'idSirena',
          foreignField: '_id',
          justOne: true,
        },
      }),
  })
  .meta({ 'x-collection': 'equiposfabrica' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IEquipoFabrica {
  _id?: string;
  /** chipId de la plataforma. Único. */
  mac?: string;
  estado?: EstadoEquipoFabrica;
  /**
   * La orden cuyo cupo ocupa: la del alta o la de la reserva vigente. Mientras tenga una de las dos, un informe de
   * otra orden no la cambia, y tampoco cambia `estado`: queda en `informesfabrica` y, si es un PASS rechazado, en
   * `altaPendiente`. Sin ninguna, es la del último informe.
   */
  idOrden?: string;
  idFabricante?: string;
  idReserva?: string;
  /** La reserva ocupa cupo sólo hasta esta fecha */
  venceReserva?: string;
  fechaAlta?: string;
  idSirena?: string;
  /** Versión que mostró la placa al arrancar */
  firmware?: string;
  /** PASS que no se pudo dar de alta. Se muestra en el admin hasta que GPE autorice un extra y se borra con el alta. */
  altaPendiente?: IAltaPendienteFabrica;
  ultimoResultado?: ResultadoFabrica;
  /** Etapa del último FAIL */
  ultimaEtapa?: EtapaFallaFabrica;
  /** Motivo del último FAIL */
  ultimoMotivo?: string;
  fechaUltimoInforme?: string;
  fechaCreacion?: string;

  // Virtuals
  orden?: IOrdenFabricacion;
  fabricante?: IFabricante;
  sirena?: ISirena;
}

export const CrearEquipoFabricaSchema = EquipoFabricaSchema.partial().omit({
  _id: true,
  orden: true,
  fabricante: true,
  sirena: true,
});
export type ICrearEquipoFabrica = z.infer<typeof CrearEquipoFabricaSchema>;

export const UpdateEquipoFabricaSchema = EquipoFabricaSchema.partial().omit({
  _id: true,
  orden: true,
  fabricante: true,
  sirena: true,
  fechaCreacion: true,
  mac: true,
});
export type IUpdateEquipoFabrica = z.infer<typeof UpdateEquipoFabricaSchema>;

/** Cada informe de una placa, aprobada o no, para su historial */
export const InformeFabricaSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    mac: z.string().optional().meta({ 'x-setter': 'lowercase' }),
    idOrden: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'OrdenFabricacionSchema' }),
    idFabricante: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'FabricanteSchema' }),
    idEstacion: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'EstacionFabricaSchema' }),
    ip: z.string().optional(),
    resultado: ResultadoFabricaSchema.optional(),
    /** Sólo en un FAIL */
    etapa: EtapaFallaFabricaSchema.optional(),
    /** Sólo en un FAIL */
    motivo: z.string().optional(),
    /** Sólo en un PASS */
    firmware: z.string().optional(),
    /** La línea SUMMARY del factory test */
    resumenTest: z.string().optional(),
    /** Sólo en un PASS */
    chequeoSeguridad: z.array(z.string()).optional(),
    /** Cuándo terminó la placa, con el reloj de la PC */
    fecha: z.string().optional().meta({ 'x-bson': 'date' }),
    /** Identifica un informe reintentado, para no guardarlo dos veces */
    huella: z.string().optional(),
    /** Por qué un PASS no dio de alta el equipo */
    rechazo: RechazoAltaFabricaSchema.optional(),
    /** Objeto del bucket de fábrica con el log completo */
    archivoLog: z.string().optional(),
    bytesLog: z.number().optional(),
    /** Cuándo llegó */
    fechaCreacion: z.string().optional().meta({ 'x-bson': 'date' }),

    // Virtuals
    orden: z
      .custom<IOrdenFabricacion>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'OrdenFabricacionSchema',
          localField: 'idOrden',
          foreignField: '_id',
          justOne: true,
        },
      }),
    estacion: z
      .custom<IEstacionFabrica>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'EstacionFabricaSchema',
          localField: 'idEstacion',
          foreignField: '_id',
          justOne: true,
        },
      }),
  })
  .meta({ 'x-collection': 'informesfabrica' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IInformeFabrica {
  _id?: string;
  mac?: string;
  idOrden?: string;
  idFabricante?: string;
  idEstacion?: string;
  ip?: string;
  resultado?: ResultadoFabrica;
  /** Sólo en un FAIL */
  etapa?: EtapaFallaFabrica;
  /** Sólo en un FAIL */
  motivo?: string;
  /** Sólo en un PASS */
  firmware?: string;
  /** La línea SUMMARY del factory test */
  resumenTest?: string;
  /** Sólo en un PASS */
  chequeoSeguridad?: string[];
  /** Cuándo terminó la placa, con el reloj de la PC */
  fecha?: string;
  /** Identifica un informe reintentado, para no guardarlo dos veces */
  huella?: string;
  /** Por qué un PASS no dio de alta el equipo */
  rechazo?: RechazoAltaFabrica;
  /** Objeto del bucket de fábrica con el log completo */
  archivoLog?: string;
  bytesLog?: number;
  /** Cuándo llegó */
  fechaCreacion?: string;

  // Virtuals
  orden?: IOrdenFabricacion;
  estacion?: IEstacionFabrica;
}

export const CrearInformeFabricaSchema = InformeFabricaSchema.partial().omit({
  _id: true,
  orden: true,
  estacion: true,
});
export type ICrearInformeFabrica = z.infer<typeof CrearInformeFabricaSchema>;

/** Auditoría de fábrica: accesos de las estaciones y acciones de los usuarios de GPE. No lleva tokens, chipKey ni PIN. */
export const EventoFabricaSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    tipo: TipoEventoFabricaSchema.optional(),
    idFabricante: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'FabricanteSchema' }),
    idEstacion: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'EstacionFabricaSchema' }),
    idOrden: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'OrdenFabricacionSchema' }),
    mac: z.string().optional().meta({ 'x-setter': 'lowercase' }),
    /** Usuario de GPE, si lo hizo una persona */
    idUsuario: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'UsuarioSchema' }),
    ip: z.string().optional(),
    /** Versión del programa de fábrica */
    programa: z.string().optional(),
    /** Archivo descargado */
    idArchivo: z.string().optional(),
    detalle: z.string().optional(),
    fechaCreacion: z.string().optional().meta({ 'x-bson': 'date' }),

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
    estacion: z
      .custom<IEstacionFabrica>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'EstacionFabricaSchema',
          localField: 'idEstacion',
          foreignField: '_id',
          justOne: true,
        },
      }),
  })
  .meta({ 'x-collection': 'eventosfabrica' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IEventoFabrica {
  _id?: string;
  tipo?: TipoEventoFabrica;
  idFabricante?: string;
  idEstacion?: string;
  idOrden?: string;
  mac?: string;
  /** Usuario de GPE, si lo hizo una persona */
  idUsuario?: string;
  ip?: string;
  /** Versión del programa de fábrica */
  programa?: string;
  /** Archivo descargado */
  idArchivo?: string;
  detalle?: string;
  fechaCreacion?: string;

  // Virtuals
  usuario?: IUsuario;
  estacion?: IEstacionFabrica;
}

export const CrearEventoFabricaSchema = EventoFabricaSchema.partial().omit({
  _id: true,
  usuario: true,
  estacion: true,
});
export type ICrearEventoFabrica = z.infer<typeof CrearEventoFabricaSchema>;
