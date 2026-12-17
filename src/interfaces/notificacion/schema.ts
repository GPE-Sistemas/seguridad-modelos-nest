import { z } from 'zod';
import { IConfigVecino } from '../config-vecino';
import { IVecino } from '../vecinos/vecino.model';

export const NotificacionSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    fechaCreacion: z.date().optional().meta({ 'x-bson': 'date' }),
    leido: z.boolean().optional(),
    fechaLeido: z.string().optional().meta({ 'x-bson': 'date' }),
    idCliente: z.string().optional().meta({ 'x-bson': 'objectId' }),

    /**
     * @deprecated se usa idConfigVecino
     */
    idVecino: z.string().optional().meta({ 'x-bson': 'objectId' }),
    idConfigVecino: z.string().optional().meta({ 'x-bson': 'objectId' }),
    titulo: z.string().optional(),
    mensaje: z.string().optional(),
    data: z
      .record(z.string(), z.string())
      .optional()
      .meta({ 'x-bson': 'mixed' }),

    // Virtuals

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
  .meta({ 'x-collection': 'notificacions' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface INotificacion {
  _id?: string;
  fechaCreacion?: Date;
  leido?: boolean;
  fechaLeido?: string;
  idCliente?: string;

  /**
   * @deprecated se usa idConfigVecino
   */
  idVecino?: string;
  idConfigVecino?: string;
  titulo?: string;
  mensaje?: string;
  data?: { [key: string]: string };

  // Virtuals

  /**
   * @deprecated usar `configVecino.datosPersonales` (la colección vecinos está deprecada).
   * El virtual se mantiene solo por compatibilidad con los populate existentes.
   */
  vecino?: IVecino;
  configVecino?: IConfigVecino;
}
