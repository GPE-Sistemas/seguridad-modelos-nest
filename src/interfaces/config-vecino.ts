import { z } from 'zod';
import {
  CoordenadasSchema,
  GeoJSONTypeSchema,
} from '../auxiliares/coordenadas';
import { EnvioCodigoSchema } from './vecinos/envio-codigo.dto';
import { ConfigNotificacionSchema } from './vecinos/config-notificaciones';
import { DireccionV2Schema } from '../auxiliares/direccionV2';
import { IBarrio } from './barrio';
import { ICliente } from './cliente';
import type { IControl } from './controles-rf/control.model';
import { IGrupo } from './grupo';
import { ILocalidad } from './localidades/schema';
import { ICategoriaVecino } from './vecinos/categoria-vecino.model';
import { IConfigNotificacion } from './vecinos/config-notificaciones';
import { IEnvioCodigo } from './vecinos/envio-codigo.dto';
import { IVecino } from './vecinos/vecino.model';

export const DireccionVecinoSchema = z.object({
  direccion: z.string().optional(),
  complementoDireccion: z.string().optional(),
  idLocalidad: z.string().optional(),
  idBarrio: z.string().optional(),
  ubicacionDireccion: CoordenadasSchema.optional(),
  geojson: z
    .object({
      type: z.literal('Point'),
      coordinates: z.tuple([z.number(), z.number()]),
    })
    .optional(),

  // Populate
  localidad: z
    .custom<ILocalidad>()
    .optional()
    .meta({
      'x-populate': {
        ref: 'LocalidadSchema',
        localField: 'direccion.idLocalidad',
        foreignField: '_id',
        justOne: true,
      },
    }),
  barrio: z
    .custom<IBarrio>()
    .optional()
    .meta({
      'x-populate': {
        ref: 'BarrioSchema',
        localField: 'direccion.idBarrio',
        foreignField: '_id',
        justOne: true,
      },
    }),
});
export type IDireccionVecino = z.infer<typeof DireccionVecinoSchema>;

export const DatosPersonalesSchema = z.object({
  nombre: z.string().optional(),
  dni: z.string().optional(),
  sexo: z.union([z.boolean(), z.null()]).optional(),
  email: z.string().optional(),
  pais: z.string().optional(),
  telefono: z.string().optional(),
  fechaNacimiento: z.string().optional(),

  /** URL pública (GCS) de la foto de perfil del vecino */
  urlFoto: z.string().optional(),
});
export type IDatosPersonales = z.infer<typeof DatosPersonalesSchema>;

/**
 * Identidad del vecino en el sistema: una config por persona y cliente.
 * Reemplaza a la colección `vecinos` (`IVecino`, deprecada). Los datos de la persona
 * viven en `datosPersonales`; las FKs nuevas son `idConfigVecino`.
 */
export const ConfigVecinoSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),

    /**
     * @deprecated FK obsoleta a la colección `vecinos`; solo para tokens legacy y datos
     * históricos. La identidad del vecino es `_id` (ConfigVecino). Las configs dadas de alta
     * sin Vecino no tienen `idVecino`.
     */
    idVecino: z.string().optional().meta({ 'x-bson': 'objectId' }),
    activo: z.boolean().optional(),
    fechaCreacion: z.string().optional().meta({ 'x-bson': 'date' }),

    /**
     * Fecha en que se validó el teléfono/identidad en el alta
     * (se copia desde `IRegistro.fechaValidacion`).
     */
    fechaValidacion: z.string().optional().meta({ 'x-bson': 'date' }),
    creadoPorAdmin: z.boolean().optional(),
    importado: z.boolean().optional(),
    dniEscaneado: z.boolean().optional(),
    ultimoAcceso: z.string().optional().meta({ 'x-bson': 'date' }),
    tokenPush: z.string().optional(),
    appVersion: z.string().optional(),
    app: z.string().optional(),
    appType: z.string().optional(),
    nota: z.string().optional(),
    envioCodigo: EnvioCodigoSchema.optional().meta({ 'x-bson': 'mixed' }),

    // Configs
    configs: ConfigNotificacionSchema.optional().meta({ 'x-bson': 'mixed' }), //Cambiar configs por notificaciones
    categoria: z
      .custom<ICategoriaVecino>()
      .optional()
      .meta({ 'x-bson': 'mixed' }),
    direccion: DireccionVecinoSchema.optional().meta({ 'x-bson': 'mixed' }),
    idGrupo: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'GrupoSchema' }),
    adminGrupo: z.boolean().optional(),

    // Datos Personales
    datosPersonales: DatosPersonalesSchema.optional().meta({
      'x-bson': 'mixed',
    }),

    // Integraciones externas
    idSmartCity: z.string().optional(),
    idUma: z.string().optional(),

    // === Integración SOFLEX ===
    enviadoSOFLEX: z.boolean().optional(), // Indica si el vecino fue sincronizado con SOFLEX
    fechaEnvioSOFLEX: z.string().optional(), // Fecha del último envío exitoso a SOFLEX (ISO 8601)
    fechaUltimoIntentoSOFLEX: z.string().optional(), // Último intento de alta, exitoso o no (ISO 8601). Lo usa el cron de altas para no reintentar en cada tanda

    // Virtuals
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

    /**
     * @deprecated usar `datosPersonales` (la colección vecinos está deprecada). El virtual se
     * mantiene solo por compatibilidad con los populate existentes.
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
    grupo: z
      .custom<IGrupo>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'GrupoSchema',
          localField: 'idGrupo',
          foreignField: '_id',
          justOne: true,
        },
      }),
    controles: z
      .array(z.custom<IControl>())
      .optional()
      .meta({
        'x-populate': {
          ref: 'ControlSchema',
          localField: '_id',
          foreignField: 'idConfigVecino',
          justOne: false,
        },
      }),
  })
  .meta({ 'x-collection': 'configvecinos' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IConfigVecino {
  _id?: string;
  idCliente?: string;
  /**
   * @deprecated FK obsoleta a la colección `vecinos`; solo para tokens legacy y datos
   * históricos. La identidad del vecino es `_id` (ConfigVecino). Las configs dadas de alta
   * sin Vecino no tienen `idVecino`.
   */
  idVecino?: string;

  activo?: boolean;
  fechaCreacion?: string;
  /**
   * Fecha en que se validó el teléfono/identidad en el alta
   * (se copia desde `IRegistro.fechaValidacion`).
   */
  fechaValidacion?: string;
  creadoPorAdmin?: boolean;
  importado?: boolean;
  dniEscaneado?: boolean;

  ultimoAcceso?: string;
  tokenPush?: string;
  appVersion?: string;
  app?: string;
  appType?: string;
  nota?: string;

  envioCodigo?: IEnvioCodigo;

  // Configs
  configs?: IConfigNotificacion; //Cambiar configs por notificaciones

  categoria?: ICategoriaVecino;
  direccion?: IDireccionVecino;

  idGrupo?: string;
  adminGrupo?: boolean;

  // Datos Personales
  datosPersonales?: IDatosPersonales;

  // Integraciones externas
  idSmartCity?: string;
  idUma?: string;

  // === Integración SOFLEX ===
  enviadoSOFLEX?: boolean; // Indica si el vecino fue sincronizado con SOFLEX
  fechaEnvioSOFLEX?: string; // Fecha del último envío exitoso a SOFLEX (ISO 8601)
  fechaUltimoIntentoSOFLEX?: string; // Último intento de alta, exitoso o no (ISO 8601). Lo usa el cron de altas para no reintentar en cada tanda

  // Virtuals
  cliente?: ICliente;
  /**
   * @deprecated usar `datosPersonales` (la colección vecinos está deprecada). El virtual se
   * mantiene solo por compatibilidad con los populate existentes.
   */
  vecino?: IVecino;
  grupo?: IGrupo;
  controles?: IControl[];
}

export const CreateConfigVecinoSchema = ConfigVecinoSchema.partial().omit({
  _id: true,
  vecino: true,
  cliente: true,
  grupo: true,
  controles: true,
});
export type ICreateConfigVecino = z.infer<typeof CreateConfigVecinoSchema>;

export const UpdateConfigVecinoSchema = ConfigVecinoSchema.partial().omit({
  _id: true,
  idCliente: true,
  vecino: true,
  cliente: true,
  idVecino: true,
  grupo: true,
  controles: true,
});
export type IUpdateConfigVecino = z.infer<typeof UpdateConfigVecinoSchema>;

/**
 * Cambio de domicilio del vecino (`PUT /configvecinos/direccion` en boton-nest).
 * Movido desde `vecinos/vecino.dto.ts`; ese archivo lo re-exporta por compatibilidad.
 */
export const UpdateDomicilioVecinoSchema = z.object({
  direccion: z.string().optional(),
  direccionV2: DireccionV2Schema.optional(),
  complementoDireccion: z.string().optional(),
  ubicacion: CoordenadasSchema.optional(),

  // GEOJSON
  // https://www.mongodb.com/docs/manual/reference/geojson/
  // type es el tipo de objeto a guardar
  //  Point LineString  Polygon  MultiPoint  MultiLineString  MultiPolygon  GeometryCollection
  geojson: z
    .object({
      type: GeoJSONTypeSchema,
      coordinates: z.union([
        z.tuple([z.number(), z.number()]),
        z.array(z.tuple([z.number(), z.number()])),
      ]),
    })
    .optional(),
});
export type IUpdateDomicilioVecino = z.infer<
  typeof UpdateDomicilioVecinoSchema
>;

/**
 * Resumen de vecinos (configs) por cliente: `{ cliente: nombre, cantidad }`.
 * Lo devuelve `GET /configvecinos/resumenPorCliente` en seguridad-datos.
 * Movido desde `vecinos/vecino.dto.ts`; ese archivo lo re-exporta por compatibilidad.
 */
export const ResumenVecinosPorClienteSchema = z.object({
  cliente: z.string(),
  cantidad: z.number(),
});
export type IResumenVecinosPorCliente = z.infer<
  typeof ResumenVecinosPorClienteSchema
>;
