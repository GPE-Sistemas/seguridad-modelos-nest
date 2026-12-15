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

export interface ITopAlertasVecino {
  idConfigVecino: string;
  vecino?: string;
  /** Foto de perfil del vecino (datosPersonales.urlFoto) */
  urlFoto?: string;
  cantidad: number;
}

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
