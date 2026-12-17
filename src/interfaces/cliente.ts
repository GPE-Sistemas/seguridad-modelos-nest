import { z } from 'zod';
import { CoordenadasSchema } from '../auxiliares/coordenadas';
import { IBoton } from './boton';
import { ICategoria } from './categoria';
import { ICoordenadas } from '../auxiliares/coordenadas';

export const TipoClienteSchema = z.enum([
  'Barrio Privado',
  'Municipio',
  'Provincia',
  'Privado',
]);
export type TipoCliente = z.infer<typeof TipoClienteSchema>;

/**
 * Ícono de las sirenas en el mapa de Cobertura de la app nativa. 'default' (o sin valor) es el pin
 * de siempre; 'custom' usa el PNG de `IImagenesCliente.sirenaMapa`. Salvo 'custom', todos se tiñen
 * según el estado de la sirena (online/offline/sin estado).
 */
export const IconoSirenaMapaSchema = z.enum([
  'default',
  'sirena',
  'megafono',
  'antena',
  'custom',
]);
export type IconoSirenaMapa = z.infer<typeof IconoSirenaMapaSchema>;

export const TipoBotonMobileSchema = z.enum([
  'Vacio',
  'Cobertura',
  'Alertas',
  'Notificaciones',
  'Líneas de Colectivos',
  'Reclamos',
  'Contactos',
  'Eventos',
  'Perfil',
  'Ayuda',
  'Turnos',
  'Tramites',
  'Alertas Grupo',
  'Contactos',
  'Eventos Grupo',
  'Donde Voto',
  'EULA',
]);
export type TipoBotonMobile = z.infer<typeof TipoBotonMobileSchema>;

/**
 * Configuración de integración con SOFLEX
 * Contiene las credenciales y parámetros necesarios para la integración
 */
export const ConfigClienteSoflexSchema = z.object({
  url: z.string(), // URL del endpoint SOFLEX
  user: z.string(), // Usuario API asignado por SOFLEX
  password: z.string(), // Password API (se almacena encriptado)
  providerid: z.string(), // ID proveedor asignado por SOFLEX
  fleetid: z.string(), // ID flota asignada por SOFLEX
  fleetName: z.string(), // Nombre de la flota en SOFLEX
  maxReintentos: z.number().optional(), // Default: 3
  tiempoEntreReintentos: z.number().optional(), // Milisegundos, Default: 5000
});
export type IConfigClienteSoflex = z.infer<typeof ConfigClienteSoflexSchema>;

/**
 * Configuración de integración con SOFLEX
 * Contiene las credenciales y parámetros necesarios para la integración
 */
export const ConfigIrixSchema = z.object({
  apikey: z.string().optional(), // API Key para integración con Irix
  url: z.string().optional(), // URL del endpoint Irix
});
export type IConfigIrix = z.infer<typeof ConfigIrixSchema>;

/**
 * Configuración de país para el cliente
 * Define parámetros geográficos, validaciones y formatos específicos del país
 */
export const ConfigPaisSchema = z.object({
  codigo: z.string(), // Código ISO 3166-1 alpha-2: 'AR', 'PE', etc.
  codigoPais: z.string(), // Código telefónico internacional: '+54', '+51', etc.
  timezone: z.string(), // Zona horaria: '-03:00', '-05:00', etc.
  locale: z.string(), // Locale: 'es-AR', 'es-PE', etc.
  coordenadasDefault: z.object({
    lat: z.number(), // Latitud por defecto para el país
    lng: z.number(), // Longitud por defecto para el país
  }),
  validaciones: z
    .object({
      telefono: z.string().optional(), // Regex para validación de teléfono
      dni: z.string().optional(), // Regex para validación de documento
    })
    .optional(),
  estructuraAdministrativa: z
    .object({
      nivel1: z.string(), // Ej: 'Provincia' | 'Departamento'
      nivel2: z.string(), // Ej: 'Partido' | 'Provincia'
      nivel3: z.string(), // Ej: 'Localidad' | 'Distrito'
    })
    .optional(),
});
export type IConfigPais = z.infer<typeof ConfigPaisSchema>;

/** Link del menú "Más" de la app nativa. Se abre en el navegador del sistema. */
export const LinkMenuMobileSchema = z.object({
  nombre: z.string(), // texto del ítem
  link: z.string(), // URL; sin esquema, la app antepone https://
  icono: z.string().optional(), // clave de la lista fija (web, whatsapp, telefono, ...); sin valor → default
  imagen: z.string().optional(), // URL pública subida desde admin; gana sobre icono
});
export type ILinkMenuMobile = z.infer<typeof LinkMenuMobileSchema>;

/// el string sería un mongoId del botón a ejecutar
export const TipoBotonSchema = z.union([
  z.literal('Reflector'),
  z.literal('Sirena'),
  z.string(),
]);
export type TipoBoton = z.infer<typeof TipoBotonSchema>;

export const ConfigClienteSchema = z.object({
  direccion: z.string().optional(),
  hostSmartCity: z.string().optional(),
  integracionSOFLEX: z.boolean().optional(),
  configSOFLEX: ConfigClienteSoflexSchema.optional(),
  integracionIRIX: z.boolean().optional(),
  configIRIX: ConfigIrixSchema.optional(),

  // Filtros de eventos
  categoriasDeEvento: z.array(z.string()).optional(),
  tagsDeEvento: z.array(z.string()).optional(),
  actualizacionesFirmware: z.boolean().optional(),
  cronLimiteSirenasPor100: z.number().optional(),
  cronLimiteSirenasMax: z.number().optional(),

  // App Monitoreo
  verActualizaciones: z.boolean().optional(),
  nombreAppMonit: z.string().optional(),
  tiposReclamos: z.array(z.string()).optional(),

  // APP Boton
  colorInstalar: z.string().optional(),
  colorMenu: z.string().optional(),
  colorMenuInferior: z.string().optional(),
  colorFondoBotonInferior: z.string().optional(),
  colorIconoBotonInferior: z.string().optional(),
  colorNavSuperior: z.string().optional(),
  colorNavInferior: z.string().optional(),
  mostrarMapa: z.boolean().optional(),
  mostrarSirenasOffline: z.boolean().optional(),
  mostrarEstadoSirenas: z.boolean().optional(),
  mostrarTodasLasSirenas: z.boolean().optional(),
  iconoSirenaMapa: IconoSirenaMapaSchema.optional(),

  // Dibuja los polígonos de las localidades del cliente en el mapa de Cobertura de la app nativa.
  mostrarLocalidadesCobertura: z.boolean().optional(),
  apikeyColectivos: z.string().optional(),

  // Sirenas
  /**
   * Cuando se superpone el poligono con otro cliente las nuevas sirenas se asignan por defecto al cliente cona la prioridad mas baja.
   */
  prioridadSirenas: z.number().optional(),
  distanciaCobertura: z.number().optional(),
  verSirenasOnline: z.boolean().optional(),
  tiposDeSirena: z.array(z.string()).optional(), // 'sirena' | 'totem' | 'sirena escolar';
  notificacionesSirenas: z.boolean().optional(), // Notificacion a los vecinos que viven cerca de la sirena cuando se activa

  // Estacionamiento Medido
  unidadFija: z.number().optional(),

  // Modulos a ver
  verContactos: z.boolean().optional(),
  verPuntos: z.boolean().optional(),
  tagsMantenimiento: z.array(z.string()).optional(),
  verReclamos: z.boolean().optional(),
  verEventos: z.boolean().optional(),
  verSucesos: z.boolean().optional(),
  verEventosExternos: z.boolean().optional(),
  verTurnos: z.boolean().optional(),
  verGrupos: z.boolean().optional(),
  verEstacionamientoMedido: z.boolean().optional(),
  verColectivos: z.boolean().optional(),
  verPadron: z.boolean().optional(),

  // Sección "Servicios o Trámites" del menú "Más" de la app nativa. Los botones a mostrar se
  // configuran en `ICliente.idsBtnsServiciosTramites`.
  mostrarServiciosTramites: z.boolean().optional(),

  // Telemedicina
  tieneTelemedicina: z.boolean().optional(),

  // Config Evento Externo
  alertaEventoExterno: z.string().optional(),
  activarSirena: z.boolean().optional(),
  pInteresEExterno: z.boolean().optional(),

  // Evento Luminaria
  alertaEventoExternoBle: z.string().optional(),
  activarSirenaBle: z.boolean().optional(),

  /// Config Botones del Llavero---Control con tres botones
  boton1: TipoBotonSchema.optional(),
  boton2: TipoBotonSchema.optional(),
  boton3: TipoBotonSchema.optional(),

  // Config de botones de menu mobile
  boton1Mobile: TipoBotonMobileSchema.optional(),
  boton2Mobile: TipoBotonMobileSchema.optional(),
  boton3Mobile: TipoBotonMobileSchema.optional(),

  // Links del menú "Más" de la app nativa, en orden.
  linksMenuMobile: z.array(LinkMenuMobileSchema).optional(),

  // Restriccion uso de sierenas por vecino
  restringirUsoSirenas: z.boolean().optional(),
  tiempoEntreUsoSirenas: z.number().optional(), // Minutos
  cantidadMaxSirenasPorDia: z.number().optional(),
  cantidadMaxSirenasPorMes: z.number().optional(),

  // Configuración SOLO PARA EVENTOS DE EZEIZA
  reenviarATito: z.boolean().optional(), // DEFAULT FALSE

  // Compartir Sirenas
  idsClientesACompartirSirenas: z.array(z.string()).optional(),
  mostrarEula: z.boolean().optional(), // DEFAULT FALSE
  textoEula: z.string().optional(), // DEFAULT ''

  // Theming de la app nativa (white-label). Color de marca → ColorScheme Material3 completo
  // (la app usa MaterialKolor). Reemplazan a los color* puntuales (que son de la web).
  colorTema: z.string().optional(), // hex "#RRGGBB" — seed primario de la marca
  colorAccent: z.string().optional(), // hex — secondary opcional (si null se deriva del primario)
  fuente: z.string().optional(), // URL a un OTF/TTF propio del cliente (null → fuente default bundleada)

  // Textos del instructivo (3 pasos; la imagen de cada paso va en imagenes.instructivoN). Si
  // faltan, la app usa los textos default. TODO futuro: reemplazar imagen+texto por una lista de
  // bloques [{imagen, texto}] para configurar el instructivo completo.
  instructivoTexto1: z.string().optional(),
  instructivoTexto2: z.string().optional(),
  instructivoTexto3: z.string().optional(),

  // Textos de la pantalla de permisos de la app nativa (la imagen de cada permiso va en
  // imagenes.permisoN). Si faltan, la app usa los textos default bundleados.
  permisoUbicacionTexto: z.string().optional(),
  permisoCamaraTexto: z.string().optional(),
  permisoMicrofonoTexto: z.string().optional(),
  permisoNotificacionesTexto: z.string().optional(),

  // Configuración de país
  pais: ConfigPaisSchema.optional(),
});
export type IConfigCliente = z.infer<typeof ConfigClienteSchema>;

export const CategoriaClienteSchema = z.object({
  imagenArriba: z.string().optional(),
  imagenAbajo: z.string().optional(),
  idCategoria: z.string().optional(),
  imagenSirena: z.string().optional(),
  imagenReflector: z.string().optional(),
  imagenAdelante: z.string().optional(),
  imagenAtras: z.string().optional(),
  imagenSirenaPush: z.string().optional(),
  imagenReflectorPush: z.string().optional(),
  imagenAdelantePush: z.string().optional(),
  imagenAtrasPush: z.string().optional(),
  imagenFondo: z.string().optional(),

  // virtual
  categoria: z
    .custom<ICategoria>()
    .optional()
    .meta({
      'x-populate': {
        ref: 'CategoriaSchema',
        localField: 'categorias.idCategoria',
        foreignField: '_id',
        justOne: true,
      },
    }),
});
export type ICategoriaCliente = z.infer<typeof CategoriaClienteSchema>;

export const ImagenesClienteSchema = z.object({
  icono: z.string().optional(),
  lateral: z.string().optional(),
  arriba: z.string().optional(),
  abajo: z.string().optional(),
  fondo: z.string().optional(),
  sirena: z.string().optional(),
  reflector: z.string().optional(),
  adelante: z.string().optional(),
  atras: z.string().optional(),
  sirenaPush: z.string().optional(),
  reflectorPush: z.string().optional(),
  adelantePush: z.string().optional(),
  atrasPush: z.string().optional(),

  // Imágenes del instructivo (3 pasos: botón / atención / sirena). Config-driven; si faltan, la app
  // usa las bundleadas por defecto.
  instructivo1: z.string().optional(),
  instructivo2: z.string().optional(),
  instructivo3: z.string().optional(),

  // Imagen del header de login/registro (app nativa). Si falta, la app cae a icono/lateral.
  login: z.string().optional(),

  // Imágenes de la pantalla de permisos de la app nativa (el texto de cada permiso va en
  // configuracion.permisoNTexto). Si faltan, la app usa las bundleadas por defecto.
  permisoUbicacion: z.string().optional(),
  permisoCamara: z.string().optional(),
  permisoMicrofono: z.string().optional(),
  permisoNotificaciones: z.string().optional(),

  // Ícono de las sirenas en el mapa de Cobertura (app nativa) cuando
  // `configuracion.iconoSirenaMapa === 'custom'`. Solo PNG.
  sirenaMapa: z.string().optional(),
});
export type IImagenesCliente = z.infer<typeof ImagenesClienteSchema>;

export const ResumenClientesSchema = z.object({
  cliente: z.string(),
  cantidadUsuarios: z.number(),
  cantidadVecinos: z.number(),
  cantidadAlertas: z.number(),
  cantidadSirenas: z.number(),
  cantidadPorticos: z.number(),
  cantidadControles: z.number(),
});
export type IResumenClientes = z.infer<typeof ResumenClientesSchema>;

//

export const ClienteSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    activo: z.boolean().optional(),
    tipo: TipoClienteSchema.optional(),
    pais: z.string().optional(), // Código ISO 3166-1 alpha-2: 'AR', 'PE', etc.
    admin: z.boolean().optional(),
    coordenadas: z.array(z.array(CoordenadasSchema)).optional(),
    geojson: z
      .object({
        type: z.literal('MultiPolygon'),
        coordinates: z.array(
          z.array(z.array(z.tuple([z.number(), z.number()]))),
        ),
      })
      .optional()
      .meta({ 'x-bson': 'mixed' }),
    centro: CoordenadasSchema.optional().meta({ 'x-computed': true }),
    superficie: z.number().optional(),
    fechaCreacion: z.string().optional().meta({ 'x-bson': 'date' }),
    nombre: z.string().optional(),
    nombreAppMobile: z.string().optional(),
    edadMinima: z.number().optional(),
    twitter: z.string().optional(),
    instagram: z.string().optional(),
    email: z.string().optional(),
    sirenas: z.boolean().optional(),
    porticos: z.boolean().optional(),
    categorias: z
      .array(CategoriaClienteSchema)
      .optional()
      .meta({ 'x-bson': 'mixed' }),
    imagenes: ImagenesClienteSchema.optional().meta({ 'x-bson': 'mixed' }),
    idCategoriaDefault: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'CategoriaSchema' }),
    categoriasDefault: z
      .array(
        z.object({
          desde: z.number(),
          hasta: z.number(),
          idCategoria: z.string(),
        }),
      )
      .optional()
      .meta({ 'x-bson': 'mixed' }),
    configuracion: ConfigClienteSchema.optional().meta({ 'x-bson': 'mixed' }),

    // Identidad de la app nativa (white-label). Inmutable por build → la app móvil se resuelve por
    // estos en vez del nombre (`nombreAppMobile`), que falla por tildes/typos.
    bundleIdAndroid: z.string().optional(), // applicationId Android (ej. com.gpesistemas.mialertaquilmes)
    bundleIdIOS: z.string().optional(), // CFBundleIdentifier iOS (ej. ar.gpesistemas.mialertaquilmes)

    // Plantillas de la app nativa (white-label) elegidas al provisionar el cliente. Identifican el
    // layout que renderiza el botón nativo (`seguridad-boton-nativo`). Campos nuevos y additivos: NO
    // reutilizar `ICategoria.nombreTemplate` (lo consume el botón viejo `seguridad-boton-web`).
    // El nativo cae a un fallback si el id es desconocido o falta. Ver contrato en seguridad-boton-docs.
    inicioTemplate: z.string().optional(), // familia de botonera: 'grid' | 'banner' | 'centrado' | 'hub'
    loginTemplate: z.string().optional(), // layout de login: 'default' | 'logo-centrado' | 'hero'

    // Botones de la sección "Servicios o Trámites" del menú "Más" de la app nativa (ver
    // `configuracion.mostrarServiciosTramites`). Orden = orden de aparición. A diferencia de los
    // botones de categoría (`ICategoria.idsBtnsPrincipales/...`), estos cuelgan directo del cliente.
    idsBtnsServiciosTramites: z
      .array(z.string())
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'BotonSchema' }),

    // Virtuals
    categoriaDefault: z
      .custom<ICategoria>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'CategoriaSchema',
          localField: 'idCategoriaDefault',
          foreignField: '_id',
          justOne: true,
        },
      }),
    botonesServiciosTramites: z
      .array(z.custom<IBoton>())
      .optional()
      .meta({
        'x-populate': {
          ref: 'BotonSchema',
          localField: 'idsBtnsServiciosTramites',
          foreignField: '_id',
          justOne: false,
        },
      }),
  })
  .meta({ 'x-collection': 'clientes' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface ICliente {
  _id?: string;
  activo?: boolean;
  tipo?: TipoCliente;
  pais?: string; // Código ISO 3166-1 alpha-2: 'AR', 'PE', etc.
  admin?: boolean;
  coordenadas?: ICoordenadas[][];
  geojson?: {
    type: 'MultiPolygon';
    coordinates: [number, number][][][];
  };
  centro?: ICoordenadas;
  superficie?: number;
  fechaCreacion?: string;
  nombre?: string;
  nombreAppMobile?: string;
  edadMinima?: number;
  twitter?: string;
  instagram?: string;
  email?: string;
  sirenas?: boolean;
  porticos?: boolean;
  categorias?: ICategoriaCliente[];
  imagenes?: IImagenesCliente;
  idCategoriaDefault?: string;
  categoriasDefault?: { desde: number; hasta: number; idCategoria: string }[];
  configuracion?: IConfigCliente;
  // Identidad de la app nativa (white-label). Inmutable por build → la app móvil se resuelve por
  // estos en vez del nombre (`nombreAppMobile`), que falla por tildes/typos.
  bundleIdAndroid?: string; // applicationId Android (ej. com.gpesistemas.mialertaquilmes)
  bundleIdIOS?: string; // CFBundleIdentifier iOS (ej. ar.gpesistemas.mialertaquilmes)
  // Plantillas de la app nativa (white-label) elegidas al provisionar el cliente. Identifican el
  // layout que renderiza el botón nativo (`seguridad-boton-nativo`). Campos nuevos y additivos: NO
  // reutilizar `ICategoria.nombreTemplate` (lo consume el botón viejo `seguridad-boton-web`).
  // El nativo cae a un fallback si el id es desconocido o falta. Ver contrato en seguridad-boton-docs.
  inicioTemplate?: string; // familia de botonera: 'grid' | 'banner' | 'centrado' | 'hub'
  loginTemplate?: string; // layout de login: 'default' | 'logo-centrado' | 'hero'
  // Botones de la sección "Servicios o Trámites" del menú "Más" de la app nativa (ver
  // `configuracion.mostrarServiciosTramites`). Orden = orden de aparición. A diferencia de los
  // botones de categoría (`ICategoria.idsBtnsPrincipales/...`), estos cuelgan directo del cliente.
  idsBtnsServiciosTramites?: string[];
  // Virtuals
  categoriaDefault?: ICategoria;
  botonesServiciosTramites?: IBoton[];
}

export const CreateClienteSchema = ClienteSchema.partial().omit({ _id: true });
export type ICreateCliente = z.infer<typeof CreateClienteSchema>;

export const UpdateClienteSchema = ClienteSchema.partial().omit({ _id: true });
export type IUpdateCliente = z.infer<typeof UpdateClienteSchema>;
