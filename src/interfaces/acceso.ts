import { z } from 'zod';
import { IUsuario, IVehiculo, IVisitante } from '.';
import { IConfigVecino } from './config-vecino';

export const AccesoSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),

    /**
     * Es un id para vincular varios accesos
     */
    idAcceso: z.string().optional(),
    dominio: z.string().optional(),
    dni: z.string().optional(),
    fechaIngreso: z.string().optional().meta({ 'x-bson': 'date' }),
    fechaSalida: z.string().optional().meta({ 'x-bson': 'date' }),
    observaciones: z.string().optional(),

    /**
     * Vecino que aprueba el acceso
     */
    idConfigVecino: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ConfigVecinoSchema' }),

    /**
     * Usuario que crea el acceso
     */
    idUsuario: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'UsuarioSchema' }),

    // Virtuals
    vecino: z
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
    visitante: z
      .custom<IVisitante>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'VisitanteSchema',
          localField: 'dni',
          foreignField: 'datosPersonales.dni',
          justOne: true,
        },
      }),
    vehiculo: z
      .custom<IVehiculo>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'VehiculoSchema',
          localField: 'dominio',
          foreignField: 'dominio',
          justOne: true,
        },
      }),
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
  })
  .meta({ 'x-collection': 'accesos' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IAcceso {
  _id?: string;
  idCliente?: string;

  /**
   * Es un id para vincular varios accesos
   */
  idAcceso?: string;

  dominio?: string;
  dni?: string;
  fechaIngreso?: string;
  fechaSalida?: string;
  observaciones?: string;

  /**
   * Vecino que aprueba el acceso
   */
  idConfigVecino?: string;

  /**
   * Usuario que crea el acceso
   */
  idUsuario?: string;

  // Virtuals
  vecino?: IConfigVecino;
  visitante?: IVisitante;
  vehiculo?: IVehiculo;
  usuario?: IUsuario;
}

export const CreateAccesoSchema = AccesoSchema.partial().omit({
  _id: true,
  vecino: true,
  visitante: true,
  vehiculo: true,
  usuario: true,
});
export type ICreateAcceso = z.infer<typeof CreateAccesoSchema>;

export const UpdateAccesoSchema = AccesoSchema.partial().omit({
  _id: true,
  vecino: true,
  visitante: true,
  vehiculo: true,
  usuario: true,
});
export type IUpdateAcceso = z.infer<typeof UpdateAccesoSchema>;

export const NuevoAccesoSchema = z.object({
  dominio: z.string().optional(),
  dnis: z.array(z.string()).optional(),
  observaciones: z.string().optional(),
  idConfigVecino: z.string().optional(),
});
export type INuevoAcceso = z.infer<typeof NuevoAccesoSchema>;

export const AccesoGroupedSchema = z.object({
  // Datos en comun de todos los accesos agrupados
  idAcceso: z.string().optional(),
  fechaIngreso: z.string().optional(),
  observaciones: z.string().optional(),
  configVecino: z.custom<IConfigVecino>().optional(),
  usuario: z.custom<IUsuario>().optional(),

  //
  accesos: z.array(z.custom<IAcceso>()).optional(),
});
export type IAccesoGrouped = z.infer<typeof AccesoGroupedSchema>;
