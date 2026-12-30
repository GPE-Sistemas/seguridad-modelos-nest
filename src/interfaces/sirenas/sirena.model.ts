import { z } from 'zod';
import { CoordenadasSchema } from '../../auxiliares/coordenadas';
import { ConfigSirenaSchema } from './config';
import { HwSirenaSchema } from './firmware-sirena.model';
import {
  IBarrio,
  ICliente,
  IConfigSirena,
  ICoordenadas,
  ILocalidad,
  ISim,
} from '../..';
import { HwSirena } from './firmware-sirena.model';

export const ModeloSirenaSchema = z.enum(['NAC', 'Avatis', 'Alarcom']);
export type ModeloSirena = z.infer<typeof ModeloSirenaSchema>;

export const FabricacionSirenaSchema = z.object({
  idOrden: z.string().meta({ 'x-bson': 'objectId' }),
  numeroOrden: z.string(),
  fecha: z.string().meta({ 'x-bson': 'date' }),
});
export type IFabricacionSirena = z.infer<typeof FabricacionSirenaSchema>;

export const SirenaSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    fechaCreacion: z.string().optional().meta({ 'x-bson': 'date' }),
    versionFirmware: z.string().optional(),
    chipId: z.string().optional().meta({ 'x-setter': 'lowercase' }),

    /**
     * Si la sirena se puede usar
     */
    activa: z.boolean().optional(),

    /**
     * Si la sirena esta conectada al websocket
     */
    online: z.boolean().optional(),

    /**
     * Ubicacion reportada por la sirena y direccion calculada
     */
    ubicacionGps: CoordenadasSchema.optional().meta({ 'x-bson': 'mixed' }),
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
      .optional()
      .meta({ 'x-bson': 'mixed' }),

    /**
     * Ubicacion cargada manualmente y direccion calculada
     */
    ubicacionManual: CoordenadasSchema.optional().meta({ 'x-bson': 'mixed' }),
    direccionManual: z.string().optional(),
    idLocalidad: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'LocalidadSchema' }),
    idBarrio: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'BarrioSchema' }),

    /**
     * Cliente determinado por la ubicacion
     */
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),

    /**
     * Si tiene la luz encendida
     */
    luzEncendida: z.boolean().optional(),

    /**
     * Si está sonando
     */
    sonidoEncendido: z.boolean().optional(),
    iccidSim: z.string().optional(),

    /**
     * Tiempo desde que se energizó hasta que se registró en el sistema
     */
    wakeup: z.number().optional(),
    imei: z.string().optional(),
    rssi: z.number().optional(),
    ber: z.number().optional(),
    actualizando: z.boolean().optional(),
    fechaOnline: z.string().optional().meta({ 'x-bson': 'date' }),
    fechaOffline: z.string().optional().meta({ 'x-bson': 'date' }),
    instaladaEn: z.string().optional().meta({ 'x-computed': true }),
    acumuladoOnline: z.number().optional(),
    acumuladoOffline: z.number().optional(),
    acumuladoReflector: z.number().optional(),
    acumuladoSirena: z.number().optional(),
    errorSd: z
      .union([z.string(), z.null()])
      .optional()
      .meta({ 'x-bson': 'date' }),
    errorActualizacion: z.boolean().optional(),

    /**
     * Tipo de dispositivo para el frontend, solo puede ser Sirena o Tótem.
     */
    tipo: z.string().optional(),

    /**
     * Datos varios de hw
     */
    datosHw: z
      .object({
        numeroNac: z.string().optional(),
        version: z.string().optional(),
        fuenteExterna: z.boolean().optional(),
        fechaDeFabricacion: z.string().optional(),
      })
      .optional()
      .meta({ 'x-bson': 'mixed' }),

    /**
     * Modelo físico de la sirena
     * NAC - Avatis - Alarcom - ETC
     */
    modeloSirena: ModeloSirenaSchema.optional(),

    // configs de la sirena
    configs: ConfigSirenaSchema.optional().meta({ 'x-bson': 'mixed' }),

    /**
     * Volumen de sirenas, pánico y audios grabados del NAC32, 0 a 100 (%). Es el que confirmó la placa
     * (VOLUMEN_CONFIGURADO o AUTH_SIRENA), no el pedido.
     */
    volumenSirena: z.number().optional(),

    /** Volumen del perifoneo del NAC32, 0 a 100 (%). Confirmado por la placa. */
    volumenVoz: z.number().optional(),

    /** Cuándo llegó el último VOLUMEN_CONFIGURADO */
    fechaVolumen: z.string().optional().meta({ 'x-bson': 'date' }),

    /** Hardware de la placa que informa el AUTH (NAC32 nuevo: 'v2'). Sin dato = v1. Define qué firmware se le manda. */
    hw: HwSirenaSchema.optional(),

    /** Chip que informa el AUTH (NAC32 nuevo: 'esp32s3') */
    chip: z.string().optional(),

    /** Orden de fabricación con la que se dio de alta. Sin dato: no la dio de alta la fábrica. */
    fabricacion: FabricacionSirenaSchema.optional(),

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
    sim: z
      .custom<ISim>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'SimSchema',
          localField: 'iccidSim',
          foreignField: 'iccid',
          justOne: true,
        },
      }),
    localidad: z
      .custom<ILocalidad>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'LocalidadSchema',
          localField: 'idLocalidad',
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
          localField: 'idBarrio',
          foreignField: '_id',
          justOne: true,
        },
      }),
  })
  .meta({ 'x-collection': 'sirenas' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface ISirena {
  _id?: string;
  fechaCreacion?: string;
  versionFirmware?: string;
  chipId?: string;
  /**
   * Si la sirena se puede usar
   */
  activa?: boolean;
  /**
   * Si la sirena esta conectada al websocket
   */
  online?: boolean;
  /**
   * Ubicacion reportada por la sirena y direccion calculada
   */
  ubicacionGps?: ICoordenadas;
  direccionGps?: string;
  // GEOJSON
  // https://www.mongodb.com/docs/manual/reference/geojson/
  // type es el tipo de objeto a guardar
  //  Point LineString  Polygon  MultiPoint  MultiLineString  MultiPolygon  GeometryCollection
  geojson?: {
    type: 'Point';
    coordinates: [number, number];
  };
  /**
   * Ubicacion cargada manualmente y direccion calculada
   */
  ubicacionManual?: ICoordenadas;
  direccionManual?: string;
  idLocalidad?: string;
  idBarrio?: string;
  /**
   * Cliente determinado por la ubicacion
   */
  idCliente?: string;
  /**
   * Si tiene la luz encendida
   */
  luzEncendida?: boolean;
  /**
   * Si está sonando
   */
  sonidoEncendido?: boolean;

  iccidSim?: string;

  /**
   * Tiempo desde que se energizó hasta que se registró en el sistema
   */
  wakeup?: number;

  imei?: string;

  rssi?: number;

  ber?: number;

  actualizando?: boolean;

  fechaOnline?: string;

  fechaOffline?: string;

  instaladaEn?: string;

  acumuladoOnline?: number;

  acumuladoOffline?: number;

  acumuladoReflector?: number;

  acumuladoSirena?: number;

  errorSd?: string | null;

  errorActualizacion?: boolean;

  /**
   * Tipo de dispositivo para el frontend, solo puede ser Sirena o Tótem.
   */
  tipo?: string;

  /**
   * Datos varios de hw
   */

  datosHw?: {
    numeroNac?: string;
    version?: string;
    fuenteExterna?: boolean;
    fechaDeFabricacion?: string;
  };

  /**
   * Modelo físico de la sirena
   * NAC - Avatis - Alarcom - ETC
   */
  modeloSirena?: ModeloSirena;

  // configs de la sirena
  configs?: IConfigSirena;

  /**
   * Volumen de sirenas, pánico y audios grabados del NAC32, 0 a 100 (%). Es el que confirmó la placa
   * (VOLUMEN_CONFIGURADO o AUTH_SIRENA), no el pedido.
   */
  volumenSirena?: number;
  /** Volumen del perifoneo del NAC32, 0 a 100 (%). Confirmado por la placa. */
  volumenVoz?: number;
  /** Cuándo llegó el último VOLUMEN_CONFIGURADO */
  fechaVolumen?: string;

  /** Hardware de la placa que informa el AUTH (NAC32 nuevo: 'v2'). Sin dato = v1. Define qué firmware se le manda. */
  hw?: HwSirena;
  /** Chip que informa el AUTH (NAC32 nuevo: 'esp32s3') */
  chip?: string;

  /** Orden de fabricación con la que se dio de alta. Sin dato: no la dio de alta la fábrica. */
  fabricacion?: IFabricacionSirena;

  // Virtuals
  cliente?: ICliente;

  sim?: ISim;

  localidad?: ILocalidad;

  barrio?: IBarrio;
}
