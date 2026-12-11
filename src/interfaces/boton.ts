import { TipoDePunto } from './puntos';

/**
 * Qué hace la sirena más cercana cuando un botón de alerta tiene `sirena: true`.
 * - Panico: reflector + sonido (comportamiento histórico).
 * - Reflector: solo enciende el reflector.
 * - Sirena: solo hace sonar la sirena.
 */
export type AccionSirenaBoton = 'Panico' | 'Reflector' | 'Sirena';

export interface ICrearTrackeoInput {
  tiempoMinutos?: number;
  intervaloSegundos?: number;
  gps?: boolean;
  foto?: boolean;
  audio?: boolean;
  video?: boolean;
}

export interface ITrackeo {
  tiempoMinutos?: number;
  intervaloSegundos?: number;
  //
  gps?: boolean;
  gpsTiempo?: number;
  gpsIntervalo?: number;
  foto?: boolean;
  fotoCantidad?: number;
  fotoIntervalo?: number;
  audio?: boolean;
  audioTiempo?: number;
  video?: boolean;
  videoTiempo?: number;
}

export interface IEnvioMultimedia {
  gps: boolean;
  foto: boolean;
  audio: boolean;
  video: boolean;
}

export interface IEnvioEmail {
  cliente?: boolean;
  usuario?: boolean;
}

export type FuncionBoton =
  | 'Alerta'
  | 'Evento'
  | 'Sirena'
  | 'Reflector'
  | '911'
  | 'Link'
  | 'Alerta por Punto'
  | 'Telemedicina'
  // Menu/Hub: no dispara alerta, navega al grupo de botones `grupoDestino` (templates multipágina).
  | 'Menu';

// Grupo de botones de la categoría al que navega un botón con funcion="Menu".
// Espeja las tres listas existentes de ICategoria: btnsPrincipales / btnsSecundarios / otrosBotones.
export type GrupoBotones = 'Principales' | 'Secundarios' | 'Otros';

export type tipoDato =
  | 'Texto'
  | 'Texto Largo'
  | 'Numero'
  | 'Fecha'
  | 'Booleano'
  | 'Ubicación'
  | 'Foto'
  | 'Persona'
  | 'Lista de personas'
  | 'Dirección' // Autocomplete
  | 'Texto (Requerido)'
  | 'Texto Largo (Requerido)'
  | 'Numero (Requerido)'
  | 'Fecha (Requerido)'
  | 'Booleano (Requerido)'
  | 'Ubicación (Requerido)'
  | 'Foto (Requerido)'
  | 'Persona (Requerido)'
  | 'Lista de personas (Requerido)'
  | 'Dirección (Requerido)'; // Autocomplete;

export interface IBoton {
  _id?: string;
  nombre?: string;
  variante?: string;
  funcion?: FuncionBoton;
  // Solo para funcion="Menu": grupo de botones de la categoría al que navega el hub.
  grupoDestino?: GrupoBotones;
  tipoDePunto?: TipoDePunto[];
  color?: string;
  texto?: string;
  urlImagen?: string;
  urlImagenPush?: string;
  trackeo?: ITrackeo;
  envioMultimedia?: IEnvioMultimedia;
  envioEmail?: IEnvioEmail;
  editable?: boolean;
  sirena?: boolean;
  /**
   * Solo si `sirena` es true. Sin valor = 'Panico' (botones anteriores al campo).
   */
  accionSirena?: AccionSirenaBoton;
  link?: string;
  // True puede mandar alertas fuera de su zona.
  global?: boolean;
  // Sirve para los eventos externos
  prioridad?: number;
  codigoSmartCity?: string;
  // Para elegir uno de tres sonidos
  notificacion?: string;
  /**
   * El evento inicia con el estado 'Finalizada'
   */
  finalizacionAutomatica?: boolean;
  /**
   * Define el estado con el que debe inciar el evento cuando el vecino pertenece a un grupo
   * true = Pre Aprobada
   * false = Nueva
   */
  requierePreAprobacion?: boolean;
  // Configuración SOLO PARA EVENTOS DE EZEIZA
  reenviarATito?: boolean;
  //
  telemedicina?: string; // URL del servicio de telemedicina (Hay que meterle un token al final.) Se usa en el la funcion Telemedicina
  /**
   * Formulario dinamico dependiendo del tipo de evento
   */
  formulario?: { [label: string]: tipoDato };
}

type OmitirCreate = '_id';
export interface ICreateBoton extends Omit<Partial<IBoton>, OmitirCreate> {}

type OmitirUpdate = '_id';
export interface IUpdateBoton extends Omit<Partial<IBoton>, OmitirUpdate> {}
