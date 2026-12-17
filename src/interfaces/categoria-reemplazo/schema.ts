import { z } from 'zod';
import { UpdateClienteSchema } from '../cliente';

/**
 * Contratos para **consultar el uso de una categoría y reemplazarla** antes de sacarla de
 * circulación (borrarla, o quitarla de un cliente).
 *
 * ## Por qué hace falta un reemplazo POR CLIENTE
 *
 * `ICategoria` es global: no tiene `idCliente`. Un cliente la usa enlazándola desde
 * `ICliente.categorias[]`, así que **la misma categoría puede estar en uso por varios clientes
 * a la vez**. Cuando se la quiere dar de baja, cada cliente necesita su propia categoría de
 * reemplazo, porque la de reemplazo tiene que ser una de las que ESE cliente ya tiene
 * asignadas — no hay una respuesta única para todos.
 *
 * De ahí que {@link IEliminarCategoriaInput} lleve una lista `{ idCliente, reemplazo }` y no un
 * solo id.
 *
 * ## Qué se reasigna y qué no
 *
 * Se reasigna la asignación **vigente** del vecino (`IConfigVecino.categoria`) y se actualizan
 * las referencias del cliente (`categorias[]`, `idCategoriaDefault`, `categoriasDefault[]`) y
 * las `IConfiguracionLocalidadCategoria`.
 *
 * NO se tocan los registros históricos, que deben seguir apuntando a la categoría que
 * efectivamente estuvo vigente en su momento:
 *
 * - `ICategoriaVecino` (historial de asignaciones): además se le **agrega** una fila por cada
 *   vecino reasignado, para dejar asentado quién hizo el cambio y cuándo.
 * - `IAlerta.idCategoria` y `IRegistro.categoria.idCategoria`.
 *
 * ## Estados de vigencia
 *
 * Los tres consumidores de runtime aplican la misma regla:
 *
 * ```ts
 * vigente <=> config.categoria.categoria && config.categoria.hasta && ahora < hasta
 * ```
 *
 * Es decir que una asignación **sin `hasta` nunca se aplica**: el vecino usa la
 * `categoriaDefault` del cliente igual que si estuviera vencida. Por eso sólo
 * {@link EstadoCategoriaVecino.vigente} exige reemplazo; los otros dos estados se limpian
 * (`categoria` pasa a vacío) sin preguntar, porque el comportamiento visible no cambia.
 */

/**
 * Estado de la categoría asignada a un vecino en `IConfigVecino.categoria`.
 *
 * - `vigente`: `hasta` presente y futuro. Es la única que se aplica en runtime, y la única que
 *   exige elegir un reemplazo.
 * - `vencida`: `hasta` presente y pasado. El vecino ya está usando la default del cliente.
 * - `sinVencimiento`: `hasta` ausente (o no convertible a fecha). Tampoco se aplica en runtime,
 *   pero la referencia existe en el documento y hay que limpiarla para no dejar huérfanos.
 */
export const EstadoCategoriaVecinoSchema = z.enum([
  'vigente',
  'vencida',
  'sinVencimiento',
]);
export type EstadoCategoriaVecino = z.infer<typeof EstadoCategoriaVecinoSchema>;

/** Categoría ofrecible como reemplazo, con lo mínimo para mostrarla en un `select`. */
export const OpcionReemplazoSchema = z.object({
  idCategoria: z.string(),
  nombre: z.string().optional(),
  variante: z.string().optional(),
});
export type IOpcionReemplazo = z.infer<typeof OpcionReemplazoSchema>;

/** Conteo de vecinos de un cliente, abierto por estado de vigencia. */
export const VecinosPorEstadoSchema = z.object({
  /** Exigen reemplazo. */
  vigentes: z.number(),

  /** Se limpian. */
  vencidos: z.number(),

  /** Se limpian. */
  sinVencimiento: z.number(),
});
export type IVecinosPorEstado = z.infer<typeof VecinosPorEstadoSchema>;

/** Uso de UNA categoría dentro de UN cliente. */
export const UsoCategoriaPorClienteSchema = z.object({
  idCliente: z.string(),
  nombreCliente: z.string().optional(),

  /** La categoría figura en `ICliente.categorias[]` de este cliente. */
  asignadaAlCliente: z.boolean(),
  vecinos: VecinosPorEstadoSchema,

  /** Es la `ICliente.idCategoriaDefault` de este cliente. */
  esDefault: z.boolean(),

  /** Cuántos rangos de `ICliente.categoriasDefault[]` (por edad) la referencian. */
  rangosPorEdad: z.number(),

  /** Cuántas `IConfiguracionLocalidadCategoria` activas de este cliente la referencian. */
  localidades: z.number(),

  /**
   * Categorías de ESTE cliente que pueden reemplazarla. Excluye la categoría en cuestión.
   * Vacío significa que el cliente no tiene alternativa: hay que asignarle otra antes de poder
   * dar de baja ésta.
   */
  reemplazosPosibles: z.array(OpcionReemplazoSchema),
});
export type IUsoCategoriaPorCliente = z.infer<
  typeof UsoCategoriaPorClienteSchema
>;

/**
 * Respuesta de `GET /categorias/:id/uso`. Alimenta el diálogo de borrado: una fila por cliente,
 * cada una con su propio `select` de reemplazo.
 */
export const UsoCategoriaSchema = z.object({
  idCategoria: z.string(),
  nombre: z.string().optional(),
  variante: z.string().optional(),

  /** No la usa ningún cliente ni ningún vecino: se puede borrar sin reemplazos. */
  sinUso: z.boolean(),

  /** Suma de `vecinos.vigentes` de todos los clientes. */
  totalVecinosVigentes: z.number(),
  clientes: z.array(UsoCategoriaPorClienteSchema),
});
export type IUsoCategoria = z.infer<typeof UsoCategoriaSchema>;

/** Uso de UNA categoría del cliente que se está editando. */
export const UsoCategoriaEnClienteSchema = z.object({
  idCategoria: z.string(),
  nombre: z.string().optional(),
  variante: z.string().optional(),
  vecinos: VecinosPorEstadoSchema,
  esDefault: z.boolean(),
  rangosPorEdad: z.number(),
  localidades: z.number(),
});
export type IUsoCategoriaEnCliente = z.infer<
  typeof UsoCategoriaEnClienteSchema
>;

/**
 * Respuesta de `GET /clientes/:id/uso-categorias`. Una sola llamada devuelve el uso de TODAS las
 * categorías del cliente, para mostrar el contador al lado de cada una en la pestaña Categorías
 * y para armar el diálogo de "quitar" sin pedir un request por categoría.
 */
export const UsoCategoriasClienteSchema = z.object({
  idCliente: z.string(),

  /** Total de `IConfigVecino` del cliente, tengan o no categoría. */
  totalVecinos: z.number(),
  categorias: z.array(UsoCategoriaEnClienteSchema),
});
export type IUsoCategoriasCliente = z.infer<typeof UsoCategoriasClienteSchema>;

/**
 * Reemplazo elegido para los vecinos de UN cliente, al **borrar** una categoría.
 *
 * `idCategoriaReemplazo` en `null` es una opción válida y explícita: los vecinos quedan sin
 * categoría y pasan a usar la `categoriaDefault` del cliente.
 */
export const ReemplazoCategoriaSchema = z.object({
  idCliente: z.string(),
  idCategoriaReemplazo: z.union([z.string(), z.null()]),
});
export type IReemplazoCategoria = z.infer<typeof ReemplazoCategoriaSchema>;

/**
 * Body de `POST /categorias/:id/eliminar`.
 *
 * Va por POST y no por `DELETE` con body porque `AxiosService.DELETE` necesitaría `{ data }` y
 * hay proxies que descartan el cuerpo de un DELETE.
 *
 * `reemplazos` debe cubrir **todos** los clientes que {@link IUsoCategoria} reporte con uso. Si
 * falta alguno, o si un `idCategoriaReemplazo` no pertenece a `cliente.categorias[]` de su
 * propio cliente, la operación se rechaza entera.
 */
export const EliminarCategoriaInputSchema = z.object({
  reemplazos: z.array(ReemplazoCategoriaSchema),
});
export type IEliminarCategoriaInput = z.infer<
  typeof EliminarCategoriaInputSchema
>;

/**
 * Reemplazo elegido al **quitar** una categoría de un cliente (sin borrarla: la categoría sigue
 * existiendo y otros clientes la pueden seguir usando).
 *
 * A diferencia de {@link IReemplazoCategoria}, acá el cliente ya está fijado por la ruta, y lo
 * que varía es qué categoría se saca.
 */
export const ReemplazoCategoriaClienteSchema = z.object({
  /** La categoría que se saca de `cliente.categorias[]`. */
  idCategoria: z.string(),

  /** `null` = los vecinos pasan a usar la `categoriaDefault` del cliente. */
  idCategoriaReemplazo: z.union([z.string(), z.null()]),
});
export type IReemplazoCategoriaCliente = z.infer<
  typeof ReemplazoCategoriaClienteSchema
>;

/**
 * Body de `PUT /clientes/:id` cuando el update saca categorías del cliente.
 *
 * `reemplazosCategorias` NO se persiste: es una instrucción para el propio update. El backend
 * diffea `cliente.categorias[]` contra lo que hay en base, exige un reemplazo por cada categoría
 * quitada que tenga vecinos vigentes, reasigna, y recién entonces guarda el cliente.
 *
 * Cada `idCategoriaReemplazo` tiene que pertenecer al array `categorias` **nuevo** (el que viene
 * en este mismo body), no al viejo: si no, el reemplazo quedaría apuntando a una categoría que
 * el cliente tampoco va a tener.
 */
export const UpdateClienteConReemplazosSchema = UpdateClienteSchema.extend({
  reemplazosCategorias: z.array(ReemplazoCategoriaClienteSchema).optional(),
});
export type IUpdateClienteConReemplazos = z.infer<
  typeof UpdateClienteConReemplazosSchema
>;

/**
 * Body de `PUT /configvecinos/reasignar-categoria` (API de datos).
 *
 * Endpoint propio en vez del `updateMany` genérico, porque ése hace `{ $set: dato }` con el
 * objeto entero y pisaría `desde`, `hasta` e `idsArchivosVecino`. Acá el `$set` es de claves
 * anidadas puntuales, así que el vencimiento del vecino se conserva.
 */
export const ReasignarCategoriaInputSchema = z.object({
  idCliente: z.string(),

  /** Categoría que se está sacando de circulación. */
  idCategoriaVieja: z.string(),

  /**
   * Categoría destino. En `null` se hace `$unset` de `configVecino.categoria` completo, y el
   * vecino pasa a la `categoriaDefault` del cliente.
   */
  idCategoriaNueva: z.union([z.string(), z.null()]),

  /** Queda en `categoria.idUsuario`: deja registrado quién ejecutó la reasignación. */
  idUsuario: z.string(),

  /**
   * `true`  → sólo las asignaciones vigentes (`hasta` futuro): es la reasignación propiamente
   *           dicha, y preserva `desde` / `hasta`.
   * `false` → las vencidas y las que no tienen `hasta`: es la limpieza, y va siempre con
   *           `idCategoriaNueva: null`.
   */
  soloVigentes: z.boolean(),
});
export type IReasignarCategoriaInput = z.infer<
  typeof ReasignarCategoriaInputSchema
>;

/** Resultado de {@link IReasignarCategoriaInput}, para poder verificar que no faltó ninguno. */
export const ResultadoReasignacionSchema = z.object({
  /** Documentos que matchearon el filtro. */
  coincidencias: z.number(),

  /** Documentos efectivamente modificados. */
  modificados: z.number(),
});
export type IResultadoReasignacion = z.infer<
  typeof ResultadoReasignacionSchema
>;

/**
 * Un motivo concreto por el que una categoría no se puede dar de baja todavía. El front lo usa
 * para armar el diálogo de reemplazo directamente desde el error, sin volver a consultar.
 */
export const ConflictoReemplazoCategoriaSchema = z.object({
  idCategoria: z.string(),
  nombre: z.string().optional(),
  variante: z.string().optional(),
  idCliente: z.string(),
  nombreCliente: z.string().optional(),
  vecinosVigentes: z.number(),
  reemplazosPosibles: z.array(OpcionReemplazoSchema),
});
export type IConflictoReemplazoCategoria = z.infer<
  typeof ConflictoReemplazoCategoriaSchema
>;

/**
 * Cuerpo del `409 Conflict` que devuelven tanto `POST /categorias/:id/eliminar` como
 * `PUT /clientes/:id`, cuando falta resolver algún reemplazo.
 */
export const ErrorCategoriaEnUsoSchema = z.object({
  mensaje: z.string(),
  conflictos: z.array(ConflictoReemplazoCategoriaSchema),

  /**
   * `true` cuando el problema es que el cliente se quedaría sin ninguna categoría: en ese caso
   * no alcanza con elegir un reemplazo, hay que asignarle otra categoría antes.
   *
   * Importa porque un cliente sin categorías rompe el botón: `getCategoria()` de
   * `seguridad-boton-nest` agota sus tres fallbacks y tira `NotAcceptableException`, así que los
   * vecinos de ese cliente no pueden emitir alertas.
   */
  clienteQuedariaSinCategorias: z.boolean().optional(),
});
export type IErrorCategoriaEnUso = z.infer<typeof ErrorCategoriaEnUsoSchema>;
