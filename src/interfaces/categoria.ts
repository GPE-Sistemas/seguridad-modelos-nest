import { z } from 'zod';
import { TipoBotonSchema } from './cliente';
import { IBoton } from './boton';
import { TipoBoton } from './cliente';

export const TipoBloquePlantillaSchema = z.enum([
  'imagen',
  'botones',
  'fila',
  'texto',
  'espacio',
]);
export type TipoBloquePlantilla = z.infer<typeof TipoBloquePlantillaSchema>;
export const ImagenBloquePlantillaSchema = z.enum(['arriba', 'abajo']);
export type ImagenBloquePlantilla = z.infer<typeof ImagenBloquePlantillaSchema>;
/**
 * Piezas fijas de una fila. Cualquier otro valor en `items` es el `_id` de un botón de la
 * categoría (los `_id` de Mongo nunca chocan con estas palabras).
 *  - 'mas': va a la pantalla siguiente (1 → 2 → 3). 'atras': vuelve a la anterior.
 *  - 'reflector' / 'sirena': solo si el cliente tiene sirenas.
 */
export const ItemFilaEspecialSchema = z.enum([
  'reflector',
  'sirena',
  'mas',
  'atras',
]);
export type ItemFilaEspecial = z.infer<typeof ItemFilaEspecialSchema>;

/**
 * Una pieza de la plantilla manual. Objeto PLANO a propósito (todos los campos opcionales, según
 * `tipo`): el nativo lo decodifica con una sola data class y un campo desconocido no rompe nada.
 */
export const BloquePlantillaSchema = z.object({
  tipo: TipoBloquePlantillaSchema,

  /**
   * Alto en dp. imagen/fila/espacio: alto del bloque. botones: alto de cada botón (vacío =
   * automático).
   */
  alto: z.number().optional(),

  // imagen
  imagen: ImagenBloquePlantillaSchema.optional(),

  /** 'ancho' = ocupa todo el ancho (FillWidth); 'contener' = entra entera, centrada (Fit). */
  ajuste: z.enum(['ancho', 'contener']).optional(),

  /**
   * Franja de color a todo el ancho detrás de la imagen. Vacío = sin fondo; `'tema'` =
   * color del tema del cliente; si no, un color hex.
   */
  colorFondo: z.string().optional(),

  // botones
  /** Botones de la categoría que van en esta pieza, en orden. */
  idsBotones: z.array(z.string()).optional(),
  columnas: z.number().optional(),

  /** Ocupa el espacio libre de la pantalla (los botones se reparten en él). */
  expandir: z.boolean().optional(),

  // fila
  /** En orden: `ItemFilaEspecial` o `_id` de un botón de la categoría. */
  items: z.array(z.string()).optional(),

  // texto
  texto: z.string().optional(),
  tamano: z.number().optional(),
  color: z.string().optional(),
  negrita: z.boolean().optional(),
});
export type IBloquePlantilla = z.infer<typeof BloquePlantillaSchema>;

/** Una de las 3 pantallas de la botonera: las piezas de arriba hacia abajo. */
export const PantallaPlantillaSchema = z.object({
  bloques: z.array(BloquePlantillaSchema).optional(),
});
export type IPantallaPlantilla = z.infer<typeof PantallaPlantillaSchema>;

/**
 * Plantilla armada a mano. `pantallas[0]` = la que se abre al entrar, `[1]` = la del botón "Más",
 * `[2]` = la del "Más" de la pantalla 2 (o destino de un botón Menu). Una pantalla sin piezas no
 * se muestra.
 */
export const PlantillaBotoneraSchema = z.object({
  version: z.number().optional(),
  pantallas: z.array(PantallaPlantillaSchema).optional(),
});
export type IPlantillaBotonera = z.infer<typeof PlantillaBotoneraSchema>;

export const CategoriaSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    nombre: z.string().optional(),
    variante: z.string().optional(),
    prioridad: z.number().optional(),
    color: z.string().optional(),
    editable: z.boolean().optional(),
    idsBtnsPrincipales: z
      .array(z.string())
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'BotonSchema' }),
    idsBtnsSecundarios: z
      .array(z.string())
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'BotonSchema' }),
    idsOtrosBotones: z
      .array(z.string())
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'BotonSchema' }),
    twitter: z.boolean().optional(),
    tercerBoton: z.boolean().optional(),
    nombreTemplate: z.string().optional(),

    // Plantilla de botonera del botón nativo (`seguridad-boton-nativo`), POR categoría: identifica la
    // familia de layout que rutea `InicioDispatcher` (genéricas 'grid'|'banner'|'centrado'|'hub' o
    // hand-made 'quilmes'|'hurlingham'|...). Campo nuevo y aditivo. Resolución en el nativo:
    // `categoria.inicioTemplate` > `cliente.inicioTemplate` > fallback. NO confundir con `nombreTemplate`
    // (legacy del botón web viejo / variante dentro de la familia). Ver contrato en seguridad-boton-docs.
    inicioTemplate: z.string().optional(),

    // Plantilla armada a mano en el admin. Solo se usa cuando `inicioTemplate === 'manual'`: el
    // nativo dibuja cada una de las 3 pantallas con sus piezas, de arriba hacia abajo.
    plantillaBotonera: PlantillaBotoneraSchema.optional().meta({
      'x-bson': 'mixed',
    }),
    idBotonAlertaControl: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'BotonSchema' }),

    /// Config Botones del Llavero---Control con tres botones
    boton1: TipoBotonSchema.optional(),
    boton2: TipoBotonSchema.optional(),
    boton3: TipoBotonSchema.optional(),

    /**
     * Botón de pánico Bluetooth (KKM) escuchado por el NAC32: es UN solo botón. Misma elección que los del control
     * RF: 'Reflector' | 'Sirena' | _id del IBoton (Alerta). Sin dato = Alerta con `idBotonAlertaControl`.
     */
    botonBle: TipoBotonSchema.optional(),

    // Virtuals
    btnsPrincipales: z
      .array(z.custom<IBoton>())
      .optional()
      .meta({
        'x-populate': {
          ref: 'BotonSchema',
          localField: 'idsBtnsPrincipales',
          foreignField: '_id',
          justOne: false,
        },
      }),
    btnsSecundarios: z
      .array(z.custom<IBoton>())
      .optional()
      .meta({
        'x-populate': {
          ref: 'BotonSchema',
          localField: 'idsBtnsSecundarios',
          foreignField: '_id',
          justOne: false,
        },
      }),
    otrosBotones: z
      .array(z.custom<IBoton>())
      .optional()
      .meta({
        'x-populate': {
          ref: 'BotonSchema',
          localField: 'idsOtrosBotones',
          foreignField: '_id',
          justOne: false,
        },
      }),
    botonAlertaControl: z
      .custom<IBoton>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'BotonSchema',
          localField: 'idBotonAlertaControl',
          foreignField: '_id',
          justOne: true,
        },
      }),
  })
  .meta({ 'x-collection': 'categorias' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface ICategoria {
  _id?: string;
  nombre?: string;
  variante?: string;
  prioridad?: number;
  color?: string;
  editable?: boolean;
  idsBtnsPrincipales?: string[];
  idsBtnsSecundarios?: string[];
  idsOtrosBotones?: string[];
  twitter?: boolean;
  tercerBoton?: boolean;
  nombreTemplate?: string;
  // Plantilla de botonera del botón nativo (`seguridad-boton-nativo`), POR categoría: identifica la
  // familia de layout que rutea `InicioDispatcher` (genéricas 'grid'|'banner'|'centrado'|'hub' o
  // hand-made 'quilmes'|'hurlingham'|...). Campo nuevo y aditivo. Resolución en el nativo:
  // `categoria.inicioTemplate` > `cliente.inicioTemplate` > fallback. NO confundir con `nombreTemplate`
  // (legacy del botón web viejo / variante dentro de la familia). Ver contrato en seguridad-boton-docs.
  inicioTemplate?: string;
  // Plantilla armada a mano en el admin. Solo se usa cuando `inicioTemplate === 'manual'`: el
  // nativo dibuja cada una de las 3 pantallas con sus piezas, de arriba hacia abajo.
  plantillaBotonera?: IPlantillaBotonera;
  idBotonAlertaControl?: string;
  /// Config Botones del Llavero---Control con tres botones
  boton1?: TipoBoton;
  boton2?: TipoBoton;
  boton3?: TipoBoton;
  /**
   * Botón de pánico Bluetooth (KKM) escuchado por el NAC32: es UN solo botón. Misma elección que los del control
   * RF: 'Reflector' | 'Sirena' | _id del IBoton (Alerta). Sin dato = Alerta con `idBotonAlertaControl`.
   */
  botonBle?: TipoBoton;
  // Virtuals
  btnsPrincipales?: IBoton[];
  btnsSecundarios?: IBoton[];
  otrosBotones?: IBoton[];
  botonAlertaControl?: IBoton;
}

export const CreateCategoriaSchema = CategoriaSchema.partial().omit({
  _id: true,
  btnsPrincipales: true,
  btnsSecundarios: true,
  otrosBotones: true,
  botonAlertaControl: true,
});
export type ICreateCategoria = z.infer<typeof CreateCategoriaSchema>;

export const UpdateCategoriaSchema = CategoriaSchema.partial().omit({
  _id: true,
  btnsPrincipales: true,
  btnsSecundarios: true,
  otrosBotones: true,
  botonAlertaControl: true,
});
export type IUpdateCategoria = z.infer<typeof UpdateCategoriaSchema>;
