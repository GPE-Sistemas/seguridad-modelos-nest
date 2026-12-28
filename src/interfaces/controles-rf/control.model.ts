import { z } from 'zod';
import { ICliente, IConfigVecino, IVecino } from '../..';

export const ControlSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    chipId: z.string().optional(),
    etiqueta: z.string().optional(),
    fechaCreacion: z.string().optional().meta({ 'x-bson': 'date' }),
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),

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
    baneado: z.boolean().optional(),
    /**
     * Cuándo se vinculó el control a su vecino actual. Se escribe al asignar, se limpia al
     * desasignar y falta en los controles vinculados antes de que existiera el dato.
     */
    fechaVinculacion: z.string().optional().meta({ 'x-bson': 'date' }),

    // Virtuals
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
  })
  .meta({ 'x-collection': 'controls' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IControl {
  _id?: string;
  chipId?: string;
  etiqueta?: string;
  fechaCreacion?: string;
  idCliente?: string;
  /**
   * @deprecated se usa idConfigVecino
   */
  idVecino?: string;
  idConfigVecino?: string;
  baneado?: boolean;
  /**
   * Cuándo se vinculó el control a su vecino actual. Se escribe al asignar, se limpia al
   * desasignar y falta en los controles vinculados antes de que existiera el dato.
   */
  fechaVinculacion?: string;

  // Virtuals
  cliente?: ICliente;
  /**
   * @deprecated usar `configVecino.datosPersonales` (la colección vecinos está deprecada).
   * El virtual se mantiene solo por compatibilidad con los populate existentes.
   */
  vecino?: IVecino;
  configVecino?: IConfigVecino;
}
