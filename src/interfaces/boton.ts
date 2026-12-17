import { z } from 'zod';
import { TipoDePuntoSchema } from './puntos/schema';
import { TipoDePunto } from './puntos';

/**
 * Qué hace la sirena más cercana cuando un botón de alerta tiene `sirena: true`.
 * - Panico: reflector + sonido (comportamiento histórico).
 * - Reflector: solo enciende el reflector.
 * - Sirena: solo hace sonar la sirena.
 */
export const AccionSirenaBotonSchema = z.enum([
  'Panico',
  'Reflector',
  'Sirena',
]);
export type AccionSirenaBoton = z.infer<typeof AccionSirenaBotonSchema>;

export const CrearTrackeoInputSchema = z.object({
  tiempoMinutos: z.number().optional(),
  intervaloSegundos: z.number().optional(),
  gps: z.boolean().optional(),
  foto: z.boolean().optional(),
  audio: z.boolean().optional(),
  video: z.boolean().optional(),
});
export type ICrearTrackeoInput = z.infer<typeof CrearTrackeoInputSchema>;

export const TrackeoSchema = z
  .object({
    tiempoMinutos: z.number().optional(),
    intervaloSegundos: z.number().optional(),

    //
    gps: z.boolean().optional(),
    gpsTiempo: z.number().optional(),
    gpsIntervalo: z.number().optional(),
    foto: z.boolean().optional(),
    fotoCantidad: z.number().optional(),
    fotoIntervalo: z.number().optional(),
    audio: z.boolean().optional(),
    audioTiempo: z.number().optional(),
    video: z.boolean().optional(),
    videoTiempo: z.number().optional(),
  })
  .meta({ 'x-collection': 'trackeos' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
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

export const EnvioMultimediaSchema = z.object({
  gps: z.boolean(),
  foto: z.boolean(),
  audio: z.boolean(),
  video: z.boolean(),
});
export type IEnvioMultimedia = z.infer<typeof EnvioMultimediaSchema>;

export const EnvioEmailSchema = z.object({
  cliente: z.boolean().optional(),
  usuario: z.boolean().optional(),
});
export type IEnvioEmail = z.infer<typeof EnvioEmailSchema>;

export const FuncionBotonSchema = z.enum([
  'Alerta',
  'Evento',
  'Sirena',
  'Reflector',
  '911',
  'Link',
  'Alerta por Punto',
  'Telemedicina',
  'Menu',
]);
export type FuncionBoton = z.infer<typeof FuncionBotonSchema>;

// Grupo de botones de la categoría al que navega un botón con funcion="Menu".
// Espeja las tres listas existentes de ICategoria: btnsPrincipales / btnsSecundarios / otrosBotones.
export const GrupoBotonesSchema = z.enum([
  'Principales',
  'Secundarios',
  'Otros',
]);
export type GrupoBotones = z.infer<typeof GrupoBotonesSchema>;

export const tipoDatoSchema = z.enum([
  'Texto',
  'Texto Largo',
  'Numero',
  'Fecha',
  'Booleano',
  'Ubicación',
  'Foto',
  'Persona',
  'Lista de personas',
  'Dirección',
  'Texto (Requerido)',
  'Texto Largo (Requerido)',
  'Numero (Requerido)',
  'Fecha (Requerido)',
  'Booleano (Requerido)',
  'Ubicación (Requerido)',
  'Foto (Requerido)',
  'Persona (Requerido)',
  'Lista de personas (Requerido)',
  'Dirección (Requerido)',
]);
export type tipoDato = z.infer<typeof tipoDatoSchema>; // Autocomplete;

export const BotonSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    nombre: z.string().optional(),
    variante: z.string().optional(),
    funcion: FuncionBotonSchema.optional(),

    // Solo para funcion="Menu": grupo de botones de la categoría al que navega el hub.
    grupoDestino: GrupoBotonesSchema.optional(),
    tipoDePunto: z
      .array(TipoDePuntoSchema)
      .optional()
      .meta({ 'x-bson': 'mixed' }),
    color: z.string().optional(),
    texto: z.string().optional(),
    urlImagen: z.string().optional(),
    urlImagenPush: z.string().optional(),
    trackeo: z.custom<ITrackeo>().optional(),
    envioMultimedia: EnvioMultimediaSchema.optional().meta({
      'x-bson': 'mixed',
    }),
    envioEmail: EnvioEmailSchema.optional().meta({ 'x-bson': 'mixed' }),
    editable: z.boolean().optional(),
    sirena: z.boolean().optional(),

    /**
     * Solo si `sirena` es true. Sin valor = 'Panico' (botones anteriores al campo).
     */
    accionSirena: AccionSirenaBotonSchema.optional(),
    link: z.string().optional(),

    // True puede mandar alertas fuera de su zona.
    global: z.boolean().optional(),

    // Sirve para los eventos externos
    prioridad: z.number().optional(),
    codigoSmartCity: z.string().optional(),

    // Para elegir uno de tres sonidos
    notificacion: z.string().optional(),

    /**
     * El evento inicia con el estado 'Finalizada'
     */
    finalizacionAutomatica: z.boolean().optional(),

    /**
     * Define el estado con el que debe inciar el evento cuando el vecino pertenece a un grupo
     * true = Pre Aprobada
     * false = Nueva
     */
    requierePreAprobacion: z.boolean().optional(),

    // Configuración SOLO PARA EVENTOS DE EZEIZA
    reenviarATito: z.boolean().optional(),

    //
    telemedicina: z.string().optional(), // URL del servicio de telemedicina (Hay que meterle un token al final.) Se usa en el la funcion Telemedicina

    /**
     * Formulario dinamico dependiendo del tipo de evento
     */
    formulario: z
      .record(z.string(), tipoDatoSchema)
      .optional()
      .meta({ 'x-bson': 'mixed' }),
  })
  .meta({ 'x-collection': 'botons' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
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

export const CreateBotonSchema = BotonSchema.partial().omit({ _id: true });
export type ICreateBoton = z.infer<typeof CreateBotonSchema>;

export const UpdateBotonSchema = BotonSchema.partial().omit({ _id: true });
export type IUpdateBoton = z.infer<typeof UpdateBotonSchema>;
