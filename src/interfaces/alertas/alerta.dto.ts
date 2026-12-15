import { ICoordenadas } from '../..';
import { Estados } from './alerta-estado.dto';
import { IAlertaEstado } from './alerta-estado.model';
import { IAlertaMedia } from './alerta-media.model';
import { IAlertaUbicacion } from './alerta-ubicacion.model';
import { IAlerta } from './alerta.model';

// Lo que envia el frontend
export interface INuevaAlerta {
  ubicacion?: ICoordenadas;
  idBoton: string;
  formulario?: { [label: string]: any };
}

// Lo que se le envia al servicio de datos
export interface ICrearAlerta {
  counter?: number;
  idCliente: string;
  ubicacion: ICoordenadas;
  geojson?: {
    type: 'Point';
    coordinates: [number, number];
  };
  direccion: string;
  detallesDireccion?: string;
  /**
   * @deprecated se usa idConfigVecino
   */
  idVecino?: string;
  idConfigVecino?: string;
  /** Botón de llamada de una sirena: la alerta es de la sirena y no tiene vecino */
  idSirena?: string;
  idsCentrosMonitoreo: string[];
  idCentroDerivado?: string;
  idZona: string;
  idBoton: string;
  idLocalidad?: string;
  idBarrio?: string;
  idPunto?: string;
  idCategoria: string;
  idOperador?: string;
  idEventoExterno?: string;
  idTito?: string; // Id que devolvió Tito al crear la alerta.
  prioridad: number;
  estadoActual?: Estados;
  activa?: boolean;
  tipoDelegacion?: TipoDelegacion;
  entidadExterna?: string;
  creadoPorMonitoreo?: boolean;
  origen?: OrigenAlerta;

  //
  tipo?: 'Emergencia' | 'Evento';
  idGrupo?: string; // Agrupacion de vecinos que la pueden ver (barrios cerrados y autogestion de alertas)
  // Para eventos
  formulario?: Record<string, any>; // Formulario de datos del evento
}

export type TipoDelegacion = 'normal' | 'visibilidad-compartida' | 'externa';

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
export type OrigenAlerta =
  | 'app'
  | 'boton-ble'
  | 'control-rf'
  | 'boton-sirena'
  | 'monitoreo'
  | 'integracion';

export interface ICrearAlertaMonitoreo {
  counter?: number;
  direccion: string;
  detallesDireccion?: string;
  idConfigVecino?: string;
  idBoton: string;
  idCentroDerivado?: string;
  tipoDelegacion?: TipoDelegacion;
  entidadExterna?: string;
  idLocalidad?: string;
  urlsImagenes?: string[];
  // Vecino no creado
  vecino?: {
    nombre?: string;
    telefono?: string;
    dni?: string;
    email?: string;
    sexo?: boolean;
    direccion?: string;
    fechaNacimiento?: string;
  };
  creadoPorMonitoreo?: boolean;
}

export interface IDerivarAlerta {
  idCentroMonitoreo?: string;
  tipo: TipoDelegacion;
  entidadExterna?: string;
}

/**
 * Recategorizar desde monitoreo: `null` vuelve al valor original del vecino.
 * Un campo ausente no se toca.
 */
export interface IRecategorizarAlerta {
  idCategoria?: string | null;
  idBoton?: string | null;
}

export interface IUpdateAlerta {
  activa?: boolean;
  idCategoriaMonitoreo?: string | null;
  idBotonMonitoreo?: string | null;
  estadoActual?: Estados;
  idUsuario?: string;
  tiempoRespuesta?: number;
  tiempoResolucion?: number;
  idCentroDerivado?: string;
  idsCentrosCompartidos?: string[];
  tipoDelegacion?: TipoDelegacion;
  entidadExterna?: string;
}

export interface IDetalleAlerta {
  alerta: IAlerta;
  estados?: IAlertaEstado[];
  multimedia?: IAlertaMedia[];
  ubicaciones?: IAlertaUbicacion[];
}

// Resumenes

export interface IResumenAlertasPorFecha {
  fecha: string;
  cantidad: number;
}

export interface IResumenAlertasPorCliente {
  cliente: string;
  cantidad: number;
}

export interface IResumenAlertasPorVecino {
  /** `_id` del ConfigVecino al que se agrupa el resumen. */
  idConfigVecino?: string;
  vecino: string;
  sexo: boolean;
  edad: number;
  cantidad: number;
}

export interface IResumenAlertasPorUsuario {
  usuario: string;
  tiempoRespuesta: number;
  cantidad: number;
}

export interface IResumenAlertasPorCentroMonitoreo {
  centroMonitoreo: string;
  tiempoRespuesta: number;
  cantidad: number;
}

export interface IResumenAlertasPorZona {
  zona: string;
  cantidad: number;
}

export interface IResumenAlertasPorBoton {
  boton: string;
  cantidad: number;
}

export interface IResumenAlertasPorCategoria {
  categoria: string;
  cantidad: number;
}
