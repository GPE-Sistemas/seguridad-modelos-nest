import { z } from 'zod';
import { CoordenadasSchema } from '../../auxiliares/coordenadas';
import { EstadosSchema } from './alerta-estado.dto';
import { IAlertaEstado } from './alerta-estado.model';
import { IAlertaMedia } from './alerta-media.model';
import { IAlertaUbicacion } from './alerta-ubicacion.model';
import { IAlerta } from './alerta.model';

// Lo que envia el frontend
export const NuevaAlertaSchema = z.object({
  ubicacion: CoordenadasSchema.optional(),
  idBoton: z.string(),
  formulario: z.record(z.string(), z.any()).optional(),
});
export type INuevaAlerta = z.infer<typeof NuevaAlertaSchema>;

export const TipoDelegacionSchema = z.enum([
  'normal',
  'visibilidad-compartida',
  'externa',
]);
export type TipoDelegacion = z.infer<typeof TipoDelegacionSchema>;

/**
 * Por dónde se generó la alerta. Lo completa el servicio que la crea; las
 * alertas anteriores al campo no lo tienen.
 * - app: el vecino apretó un botón en la app del teléfono (boton-nest).
 * - boton-ble: botón de pánico Bluetooth (NAC32 o luminaria SSL-06).
 * - control-rf: control remoto RF escuchado por una sirena.
 * - boton-sirena: botón de llamada de la propia sirena (NAC32), sin vecino.
 * - monitoreo: la cargó un operador desde monitoreo.
 * - integracion: evento externo de un integrador (apikey).
 */
export const OrigenAlertaSchema = z.enum([
  'app',
  'boton-ble',
  'control-rf',
  'boton-sirena',
  'monitoreo',
  'integracion',
]);
export type OrigenAlerta = z.infer<typeof OrigenAlertaSchema>;

// Lo que se le envia al servicio de datos
export const CrearAlertaSchema = z.object({
  counter: z.number().optional(),
  idCliente: z.string(),
  ubicacion: CoordenadasSchema,
  geojson: z
    .object({
      type: z.literal('Point'),
      coordinates: z.tuple([z.number(), z.number()]),
    })
    .optional(),
  direccion: z.string(),
  detallesDireccion: z.string().optional(),

  /**
   * @deprecated se usa idConfigVecino
   */
  idVecino: z.string().optional(),
  idConfigVecino: z.string().optional(),

  /** Botón de llamada de una sirena: la alerta es de la sirena y no tiene vecino */
  idSirena: z.string().optional(),
  idsCentrosMonitoreo: z.array(z.string()),
  idCentroDerivado: z.string().optional(),
  idZona: z.string(),
  idBoton: z.string(),
  idLocalidad: z.string().optional(),
  idBarrio: z.string().optional(),
  idPunto: z.string().optional(),
  idCategoria: z.string(),
  idOperador: z.string().optional(),
  idEventoExterno: z.string().optional(),
  idTito: z.string().optional(), // Id que devolvió Tito al crear la alerta.
  prioridad: z.number(),
  estadoActual: EstadosSchema.optional(),
  activa: z.boolean().optional(),
  tipoDelegacion: TipoDelegacionSchema.optional(),
  entidadExterna: z.string().optional(),
  creadoPorMonitoreo: z.boolean().optional(),
  origen: OrigenAlertaSchema.optional(),

  //
  tipo: z.enum(['Emergencia', 'Evento']).optional(),
  idGrupo: z.string().optional(), // Agrupacion de vecinos que la pueden ver (barrios cerrados y autogestion de alertas)

  // Para eventos
  formulario: z.record(z.string(), z.any()).optional(), // Formulario de datos del evento
});
export type ICrearAlerta = z.infer<typeof CrearAlertaSchema>;

export const CrearAlertaMonitoreoSchema = z.object({
  counter: z.number().optional(),
  direccion: z.string(),
  detallesDireccion: z.string().optional(),
  idConfigVecino: z.string().optional(),
  idBoton: z.string(),
  idCentroDerivado: z.string().optional(),
  tipoDelegacion: TipoDelegacionSchema.optional(),
  entidadExterna: z.string().optional(),
  idLocalidad: z.string().optional(),
  urlsImagenes: z.array(z.string()).optional(),

  // Vecino no creado
  vecino: z
    .object({
      nombre: z.string().optional(),
      telefono: z.string().optional(),
      dni: z.string().optional(),
      email: z.string().optional(),
      sexo: z.boolean().optional(),
      direccion: z.string().optional(),
      fechaNacimiento: z.string().optional(),
    })
    .optional(),
  creadoPorMonitoreo: z.boolean().optional(),
});
export type ICrearAlertaMonitoreo = z.infer<typeof CrearAlertaMonitoreoSchema>;

export const DerivarAlertaSchema = z.object({
  idCentroMonitoreo: z.string().optional(),
  tipo: TipoDelegacionSchema,
  entidadExterna: z.string().optional(),
});
export type IDerivarAlerta = z.infer<typeof DerivarAlertaSchema>;

/**
 * Recategorizar desde monitoreo: `null` vuelve al valor original del vecino.
 * Un campo ausente no se toca.
 */
export const RecategorizarAlertaSchema = z.object({
  idCategoria: z.union([z.string(), z.null()]).optional(),
  idBoton: z.union([z.string(), z.null()]).optional(),
});
export type IRecategorizarAlerta = z.infer<typeof RecategorizarAlertaSchema>;

export const UpdateAlertaSchema = z.object({
  activa: z.boolean().optional(),
  idCategoriaMonitoreo: z.union([z.string(), z.null()]).optional(),
  idBotonMonitoreo: z.union([z.string(), z.null()]).optional(),
  estadoActual: EstadosSchema.optional(),
  idUsuario: z.string().optional(),
  tiempoRespuesta: z.number().optional(),
  tiempoResolucion: z.number().optional(),
  idCentroDerivado: z.string().optional(),
  idsCentrosCompartidos: z.array(z.string()).optional(),
  tipoDelegacion: TipoDelegacionSchema.optional(),
  entidadExterna: z.string().optional(),
});
export type IUpdateAlerta = z.infer<typeof UpdateAlertaSchema>;

export const DetalleAlertaSchema = z.object({
  alerta: z.custom<IAlerta>(),
  estados: z.array(z.custom<IAlertaEstado>()).optional(),
  multimedia: z.array(z.custom<IAlertaMedia>()).optional(),
  ubicaciones: z.array(z.custom<IAlertaUbicacion>()).optional(),
});
export type IDetalleAlerta = z.infer<typeof DetalleAlertaSchema>;

// Resumenes

export const ResumenAlertasPorFechaSchema = z.object({
  fecha: z.string(),
  cantidad: z.number(),
});
export type IResumenAlertasPorFecha = z.infer<
  typeof ResumenAlertasPorFechaSchema
>;

export const ResumenAlertasPorClienteSchema = z.object({
  cliente: z.string(),
  cantidad: z.number(),
});
export type IResumenAlertasPorCliente = z.infer<
  typeof ResumenAlertasPorClienteSchema
>;

export const ResumenAlertasPorVecinoSchema = z.object({
  /** `_id` del ConfigVecino al que se agrupa el resumen. */
  idConfigVecino: z.string().optional(),
  vecino: z.string(),
  sexo: z.boolean(),
  edad: z.number(),
  cantidad: z.number(),
});
export type IResumenAlertasPorVecino = z.infer<
  typeof ResumenAlertasPorVecinoSchema
>;

export const ResumenAlertasPorUsuarioSchema = z.object({
  usuario: z.string(),
  tiempoRespuesta: z.number(),
  cantidad: z.number(),
});
export type IResumenAlertasPorUsuario = z.infer<
  typeof ResumenAlertasPorUsuarioSchema
>;

export const ResumenAlertasPorCentroMonitoreoSchema = z.object({
  centroMonitoreo: z.string(),
  tiempoRespuesta: z.number(),
  cantidad: z.number(),
});
export type IResumenAlertasPorCentroMonitoreo = z.infer<
  typeof ResumenAlertasPorCentroMonitoreoSchema
>;

export const ResumenAlertasPorZonaSchema = z.object({
  zona: z.string(),
  cantidad: z.number(),
});
export type IResumenAlertasPorZona = z.infer<
  typeof ResumenAlertasPorZonaSchema
>;

export const ResumenAlertasPorBotonSchema = z.object({
  boton: z.string(),
  cantidad: z.number(),
});
export type IResumenAlertasPorBoton = z.infer<
  typeof ResumenAlertasPorBotonSchema
>;

export const ResumenAlertasPorCategoriaSchema = z.object({
  categoria: z.string(),
  cantidad: z.number(),
});
export type IResumenAlertasPorCategoria = z.infer<
  typeof ResumenAlertasPorCategoriaSchema
>;
