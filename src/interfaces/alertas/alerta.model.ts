import { z } from 'zod';
import { CoordenadasSchema } from '../../auxiliares/coordenadas';
import { EstadosSchema } from './alerta-estado.dto';
import { OrigenAlertaSchema, TipoDelegacionSchema } from './alerta.dto';
import { Estados } from './alerta-estado.dto';
import { OrigenAlerta } from './alerta.dto';
import { ICategoria } from '../categoria';
import { ICentroMonitoreo } from '../centro-monitoreo/schema';
import { ICoordenadas } from '../../auxiliares/coordenadas';
import { IUsuario } from '../usuario';
import { IZona } from '../zona/schema';
import {
  IBarrio,
  IBoton,
  ICliente,
  IConfigVecino,
  IEventoExterno,
  IGrupo,
  ILocalidad,
  IPunto,
  ISirena,
  IVecino,
  TipoDelegacion,
} from '../..';

export const TopAlertasVecinoSchema = z.object({
  idConfigVecino: z.string(),
  vecino: z.string().optional(),

  /** Foto de perfil del vecino (datosPersonales.urlFoto) */
  urlFoto: z.string().optional(),
  cantidad: z.number(),
});
export type ITopAlertasVecino = z.infer<typeof TopAlertasVecinoSchema>;

export const AlertaSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    tipo: z.enum(['Emergencia', 'Evento']).optional(),
    counter: z.number().optional(),
    activa: z.boolean().optional(),
    ubicacion: CoordenadasSchema.optional(),
    geojson: z
      .object({
        type: z.literal('Point'),
        coordinates: z.tuple([z.number(), z.number()]),
      })
      .optional()
      .meta({ 'x-bson': 'mixed' }),
    direccion: z.string().optional(),
    detallesDireccion: z.string().optional(), // Piso, depto, entrecalles, referencias
    prioridad: z.number().optional(),
    estadoActual: EstadosSchema.optional(),
    fechaCreacion: z.string().optional().meta({ 'x-bson': 'date' }),
    tiempoRespuesta: z.number().optional(),
    tiempoResolucion: z.number().optional(),
    creadoPorMonitoreo: z.boolean().optional(), // Indica si la alerta fue creada por un centro de monitoreo default false

    /** Por dónde se generó (app, botón BLE, control RF...). Ver OrigenAlerta. */
    origen: OrigenAlertaSchema.optional(),

    //
    idBoton: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'BotonSchema' }),
    idCategoria: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'CategoriaSchema' }),

    /**
     * Recategorización desde monitoreo. `idCategoria`/`idBoton` guardan lo que
     * apretó el vecino y no se pisan; si monitoreo elige otra categoría o tipo
     * (botón) queda acá. Los `*Original` NO están en la base: los arma
     * monitoreo-nest al leer, cuando hay recategorización, y en ese caso
     * `idCategoria`/`categoria` e `idBoton`/`boton` salen con el valor de
     * monitoreo para que listados, export, informe y dashboard lo vean igual.
     */
    idCategoriaMonitoreo: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'CategoriaSchema' }),
    idBotonMonitoreo: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'BotonSchema' }),
    idCategoriaOriginal: z.string().optional().meta({ 'x-computed': true }),
    idBotonOriginal: z.string().optional().meta({ 'x-computed': true }),
    idsCentrosMonitoreo: z
      .array(z.string())
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'CentroMonitoreoSchema' }),
    idCentroDerivado: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'CentroMonitoreoSchema' }), // Este centro de monitoreo solo la ve cuando el centro principal le deriva la alerta

    /**
     * Centros que derivaron con visibilidad compartida y siguen viendo y
     * gestionando la alerta. Se acumulan en cada derivación compartida de la
     * cadena (A deriva a B, B deriva a C => [A, B]) y se limpian cuando alguien
     * deriva de forma normal o se devuelve la alerta.
     */
    idsCentrosCompartidos: z
      .array(z.string())
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'CentroMonitoreoSchema' }),
    tipoDelegacion: TipoDelegacionSchema.optional(),
    entidadExterna: z.string().optional(),
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),
    idUsuario: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'UsuarioSchema' }),
    idOperador: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'UsuarioSchema' }), // Este ID es para identificar si la alerta la creó un operador
    idEventoExterno: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'EventoExternoSchema' }),
    idTito: z.string().optional(), // Id que devolvió Tito al crear la alerta.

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

    /** Alerta creada por el botón de llamada de una sirena (NAC32): no tiene vecino */
    idSirena: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'SirenaSchema' }),
    idZona: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ZonaSchema' }),
    idLocalidad: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'LocalidadSchema' }),
    idBarrio: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'BarrioSchema' }),
    idPunto: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'PuntoSchema' }),
    idGrupo: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'GrupoSchema' }), // Agrupacion de vecinos que la pueden ver (barrios cerrados y autogestion de alertas)

    // Para eventos
    formulario: z
      .record(z.string(), z.any())
      .optional()
      .meta({ 'x-bson': 'mixed' }), // Formulario de datos del evento

    // Virtuals
    boton: z
      .custom<IBoton>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'BotonSchema',
          localField: 'idBoton',
          foreignField: '_id',
          justOne: true,
        },
      }),
    categoria: z
      .custom<ICategoria>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'CategoriaSchema',
          localField: 'idCategoria',
          foreignField: '_id',
          justOne: true,
        },
      }),
    categoriaMonitoreo: z
      .custom<ICategoria>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'CategoriaSchema',
          localField: 'idCategoriaMonitoreo',
          foreignField: '_id',
          justOne: true,
        },
      }),
    botonMonitoreo: z
      .custom<IBoton>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'BotonSchema',
          localField: 'idBotonMonitoreo',
          foreignField: '_id',
          justOne: true,
        },
      }),
    categoriaOriginal: z
      .custom<ICategoria>()
      .optional()
      .meta({ 'x-computed': true }),
    botonOriginal: z.custom<IBoton>().optional().meta({ 'x-computed': true }),
    centrosMonitoreo: z
      .array(z.custom<ICentroMonitoreo>())
      .optional()
      .meta({
        'x-populate': {
          ref: 'CentroMonitoreoSchema',
          localField: 'idsCentrosMonitoreo',
          foreignField: '_id',
          justOne: false,
        },
      }),
    centroDerivado: z
      .custom<ICentroMonitoreo>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'CentroMonitoreoSchema',
          localField: 'idCentroDerivado',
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
    zona: z
      .custom<IZona>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'ZonaSchema',
          localField: 'idZona',
          foreignField: '_id',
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
    punto: z
      .custom<IPunto>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'PuntoSchema',
          localField: 'idPunto',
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
    operador: z
      .custom<IUsuario>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'UsuarioSchema',
          localField: 'idOperador',
          foreignField: '_id',
          justOne: true,
        },
      }),
    eventoExterno: z
      .custom<IEventoExterno>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'EventoExternoSchema',
          localField: 'idEventoExterno',
          foreignField: '_id',
          justOne: true,
        },
      }),
  })
  .meta({ 'x-collection': 'alertas' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IAlerta {
  _id?: string;
  tipo?: 'Emergencia' | 'Evento';

  counter?: number;
  activa?: boolean;
  ubicacion?: ICoordenadas;
  geojson?: {
    type: 'Point';
    coordinates: [number, number];
  };
  direccion?: string;
  detallesDireccion?: string; // Piso, depto, entrecalles, referencias
  prioridad?: number;
  estadoActual?: Estados;
  fechaCreacion?: string;
  tiempoRespuesta?: number;
  tiempoResolucion?: number;
  creadoPorMonitoreo?: boolean; // Indica si la alerta fue creada por un centro de monitoreo default false
  /** Por dónde se generó (app, botón BLE, control RF...). Ver OrigenAlerta. */
  origen?: OrigenAlerta;
  //
  idBoton?: string;
  idCategoria?: string;
  /**
   * Recategorización desde monitoreo. `idCategoria`/`idBoton` guardan lo que
   * apretó el vecino y no se pisan; si monitoreo elige otra categoría o tipo
   * (botón) queda acá. Los `*Original` NO están en la base: los arma
   * monitoreo-nest al leer, cuando hay recategorización, y en ese caso
   * `idCategoria`/`categoria` e `idBoton`/`boton` salen con el valor de
   * monitoreo para que listados, export, informe y dashboard lo vean igual.
   */
  idCategoriaMonitoreo?: string;
  idBotonMonitoreo?: string;
  idCategoriaOriginal?: string;
  idBotonOriginal?: string;
  idsCentrosMonitoreo?: string[];
  idCentroDerivado?: string; // Este centro de monitoreo solo la ve cuando el centro principal le deriva la alerta
  /**
   * Centros que derivaron con visibilidad compartida y siguen viendo y
   * gestionando la alerta. Se acumulan en cada derivación compartida de la
   * cadena (A deriva a B, B deriva a C => [A, B]) y se limpian cuando alguien
   * deriva de forma normal o se devuelve la alerta.
   */
  idsCentrosCompartidos?: string[];
  tipoDelegacion?: TipoDelegacion;
  entidadExterna?: string;
  idCliente?: string;
  idUsuario?: string;
  idOperador?: string; // Este ID es para identificar si la alerta la creó un operador
  idEventoExterno?: string;
  idTito?: string; // Id que devolvió Tito al crear la alerta.
  /**
   * @deprecated se usa idConfigVecino
   */
  idVecino?: string;
  idConfigVecino?: string;
  /** Alerta creada por el botón de llamada de una sirena (NAC32): no tiene vecino */
  idSirena?: string;
  idZona?: string;
  idLocalidad?: string;
  idBarrio?: string;
  idPunto?: string;
  idGrupo?: string; // Agrupacion de vecinos que la pueden ver (barrios cerrados y autogestion de alertas)

  // Para eventos
  formulario?: Record<string, any>; // Formulario de datos del evento

  // Virtuals
  boton?: IBoton;
  categoria?: ICategoria;
  categoriaMonitoreo?: ICategoria;
  botonMonitoreo?: IBoton;
  categoriaOriginal?: ICategoria;
  botonOriginal?: IBoton;
  centrosMonitoreo?: ICentroMonitoreo[];
  centroDerivado?: ICentroMonitoreo;
  cliente?: ICliente;
  usuario?: IUsuario;
  /**
   * @deprecated usar `configVecino.datosPersonales` (la colección vecinos está deprecada).
   * El virtual se mantiene solo por compatibilidad con los populate existentes.
   */
  vecino?: IVecino;
  configVecino?: IConfigVecino;
  sirena?: ISirena;
  zona?: IZona;
  localidad?: ILocalidad;
  barrio?: IBarrio;
  punto?: IPunto;
  grupo?: IGrupo;
  operador?: IUsuario;
  eventoExterno?: IEventoExterno;
}
