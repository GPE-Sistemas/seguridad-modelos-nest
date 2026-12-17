import { z } from 'zod';
import { CoordenadasSchema } from '../../auxiliares/coordenadas';
import { ICoordenadas } from '../../auxiliares/coordenadas';
import { IBarrio } from '../barrio';
import { ICliente } from '../cliente';
import { IConfigVecino } from '../config-vecino';
import { ILocalidad } from '../localidades/schema';

/**
 * Lista de difusión: destinatarios de notificaciones, definidos por **criterios** que se
 * resuelven en el momento del envío.
 *
 * ## Por qué no es un `IGrupo`
 *
 * Pertenecer a un `IGrupo` cambia el comportamiento de las alertas de pánico:
 *
 * - `IAlerta.idGrupo` se llena con el grupo del vecino al crear la alerta, y los miembros del
 *   grupo ven las alertas de los demás (autogestión / barrio cerrado).
 * - Con un botón `requierePreAprobacion`, las alertas de un miembro no-administrador quedan en
 *   `Pre Aprobada` hasta que un administrador las apruebe. Sin administradores quedan
 *   retenidas y monitoreo nunca las ve.
 * - `IConfigVecino.idGrupo` es uno solo: sumar a alguien a otro grupo lo saca del anterior.
 * - Los grupos geográficos no pueden solaparse entre sí.
 *
 * Una lista no tiene ninguno de esos efectos: no toca alertas, no tiene administradores, un
 * vecino puede estar en varias y dos listas pueden cubrir la misma zona.
 *
 * ## Criterios (se combinan con OR)
 *
 * Los presentes se suman: una lista puede ser "estos tres barrios **más** este polígono
 * **más** estos vecinos elegidos a mano". Todos se resuelven contra `configvecinos`:
 *
 * | Criterio | Se resuelve con |
 * |---|---|
 * | [idsConfigVecinos] | `_id: { $in }` |
 * | [idsLocalidades] | `direccion.idLocalidad: { $in }` |
 * | [idsBarrios] | `direccion.idBarrio: { $in }` |
 * | [geojson] | `$geoWithin` sobre `direccion.geojson` |
 *
 * Los tres primeros no necesitan consulta geográfica: el configvecino ya tiene barrio y
 * localidad resueltos. El polígono propio es para zonas que no coinciden con ninguna división
 * existente.
 *
 * ## Membresía dinámica, a propósito
 *
 * No se materializa la membresía en el configvecino. Si se guardara, un vecino nuevo dentro
 * del polígono no recibiría hasta que alguien recalcule, y uno que se mudó seguiría
 * recibiendo. Resolver al enviar mantiene la lista siempre al día; el costo es una query por
 * envío, que es lo mismo que ya hacen los envíos por Localidades y Barrios.
 */
export const ListaDifusionSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),
    nombre: z.string().optional(),
    descripcion: z.string().optional(),

    /** Una lista inactiva no se ofrece al enviar, pero conserva sus criterios. */
    activa: z.boolean().optional(),
    fechaCreacion: z.string().optional(),

    // ─── Criterios ────────────────────────────────────────────────────────────────

    /** Vecinos elegidos a mano, por `_id` de configvecino. */
    idsConfigVecinos: z
      .array(z.string())
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ConfigVecinoSchema' }),
    idsLocalidades: z
      .array(z.string())
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'LocalidadSchema' }),
    idsBarrios: z
      .array(z.string())
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'BarrioSchema' }),

    /**
     * Polígono propio dibujado en el mapa, para zonas que no coinciden con ninguna localidad ni
     * barrio. Misma forma que `IZona` / `IGrupo`, así el editor de polígonos del front sirve tal
     * cual: `coordenadas` es lo que edita la UI y `geojson` lo que consulta Mongo.
     *
     * A diferencia de los grupos geográficos, **puede solaparse** con otras listas y con
     * cualquier otra superficie: un vecino alcanzado por dos listas recibe una sola
     * notificación, porque el envío deduplica por configvecino.
     */
    coordenadas: z
      .array(CoordenadasSchema)
      .optional()
      .meta({ 'x-bson': 'mixed' }),
    geojson: z
      .object({
        type: z.literal('Polygon'),
        coordinates: z.array(z.array(z.tuple([z.number(), z.number()]))),
      })
      .optional()
      .meta({ 'x-bson': 'mixed' }),

    /**
     * Excluidos explícitos, por `_id` de configvecino. Se aplican **después** de los criterios:
     * sirven para "todo el barrio menos estos".
     */
    idsConfigVecinosExcluidos: z
      .array(z.string())
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ConfigVecinoSchema' }),

    // ─── Virtuals ─────────────────────────────────────────────────────────────────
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
    localidades: z
      .array(z.custom<ILocalidad>())
      .optional()
      .meta({
        'x-populate': {
          ref: 'LocalidadSchema',
          localField: 'idsLocalidades',
          foreignField: '_id',
          justOne: false,
        },
      }),
    barrios: z
      .array(z.custom<IBarrio>())
      .optional()
      .meta({
        'x-populate': {
          ref: 'BarrioSchema',
          localField: 'idsBarrios',
          foreignField: '_id',
          justOne: false,
        },
      }),
    configVecinos: z
      .array(z.custom<IConfigVecino>())
      .optional()
      .meta({
        'x-populate': {
          ref: 'ConfigVecinoSchema',
          localField: 'idsConfigVecinos',
          foreignField: '_id',
          justOne: false,
        },
      }),
  })
  .meta({ 'x-collection': 'listadifusions' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IListaDifusion {
  _id?: string;
  idCliente?: string;

  nombre?: string;
  descripcion?: string;

  /** Una lista inactiva no se ofrece al enviar, pero conserva sus criterios. */
  activa?: boolean;
  fechaCreacion?: string;

  // ─── Criterios ────────────────────────────────────────────────────────────────

  /** Vecinos elegidos a mano, por `_id` de configvecino. */
  idsConfigVecinos?: string[];

  idsLocalidades?: string[];
  idsBarrios?: string[];

  /**
   * Polígono propio dibujado en el mapa, para zonas que no coinciden con ninguna localidad ni
   * barrio. Misma forma que `IZona` / `IGrupo`, así el editor de polígonos del front sirve tal
   * cual: `coordenadas` es lo que edita la UI y `geojson` lo que consulta Mongo.
   *
   * A diferencia de los grupos geográficos, **puede solaparse** con otras listas y con
   * cualquier otra superficie: un vecino alcanzado por dos listas recibe una sola
   * notificación, porque el envío deduplica por configvecino.
   */
  coordenadas?: ICoordenadas[];
  geojson?: {
    type: 'Polygon';
    coordinates: [number, number][][];
  };

  /**
   * Excluidos explícitos, por `_id` de configvecino. Se aplican **después** de los criterios:
   * sirven para "todo el barrio menos estos".
   */
  idsConfigVecinosExcluidos?: string[];

  // ─── Virtuals ─────────────────────────────────────────────────────────────────

  cliente?: ICliente;
  localidades?: ILocalidad[];
  barrios?: IBarrio[];
  configVecinos?: IConfigVecino[];
}

export const CreateListaDifusionSchema = ListaDifusionSchema.partial().omit({
  _id: true,
  fechaCreacion: true,
  cliente: true,
  localidades: true,
  barrios: true,
  configVecinos: true,
});
export type ICreateListaDifusion = z.infer<typeof CreateListaDifusionSchema>;

export const UpdateListaDifusionSchema = ListaDifusionSchema.partial().omit({
  _id: true,
  idCliente: true,
  fechaCreacion: true,
  cliente: true,
  localidades: true,
  barrios: true,
  configVecinos: true,
});
export type IUpdateListaDifusion = z.infer<typeof UpdateListaDifusionSchema>;
