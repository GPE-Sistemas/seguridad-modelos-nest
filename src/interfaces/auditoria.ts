import { z } from 'zod';
import { ICliente } from './cliente';
import { IUsuario } from './usuario';
import { IVecino } from './vecinos';

export const AuditoriaSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    entidad: z.string().optional(),
    metodo: z.string().optional(),
    dato: z.custom<Object>().optional().meta({ 'x-bson': 'mixed' }),
    idUsuario: z.string().optional().meta({ 'x-bson': 'objectId' }),
    idCliente: z.string().optional().meta({ 'x-bson': 'objectId' }),
    fechaCreacion: z.string().optional().meta({ 'x-bson': 'date' }),

    // Populate
    usuario: z
      .custom<IUsuario>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'UsuarioSchema',
          localField: 'idUsuario',
          foreignField: '_id',
          justOne: true,
        },
      }),

    /**
     * @deprecated la colección vecinos está deprecada. `idUsuario` en tokens nuevos es el `_id`
     * del ConfigVecino: resolver la config por ese id y leer `datosPersonales`.
     */
    vecino: z
      .custom<IVecino>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'VecinoSchema',
          localField: 'idUsuario',
          foreignField: '_id',
          justOne: true,
        },
      }),
    cliente: z
      .custom<ICliente>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'ClienteSchema',
          localField: 'idCliente',
          foreignField: 'id',
          justOne: true,
        },
      }),
  })
  .meta({ 'x-collection': 'auditorias' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IAuditoria {
  _id?: string;
  entidad?: string;
  metodo?: string;
  dato?: Object;
  idUsuario?: string;
  idCliente?: string;
  fechaCreacion?: string;
  // Populate
  usuario?: IUsuario;
  /**
   * @deprecated la colección vecinos está deprecada. `idUsuario` en tokens nuevos es el `_id`
   * del ConfigVecino: resolver la config por ese id y leer `datosPersonales`.
   */
  vecino?: IVecino;
  cliente?: ICliente;
}

export const CreateAuditoriaSchema = AuditoriaSchema.partial().omit({
  _id: true,
  vecino: true,
  usuario: true,
  fechaCreacion: true,
  cliente: true,
});
export type ICreateAuditoria = z.infer<typeof CreateAuditoriaSchema>;
