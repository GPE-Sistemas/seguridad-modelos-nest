import { z } from 'zod';
import { EnvioCodigoSchema } from './vecinos/envio-codigo.dto';
import { ConfigNotificacionSchema } from './vecinos/config-notificaciones';
import { DatosPersonalesSchema, DireccionVecinoSchema } from './config-vecino';
import { ICliente } from './cliente';
import { IDatosPersonales, IDireccionVecino } from './config-vecino';
import { IGrupo } from './grupo';
import { ICategoriaVecino, IConfigNotificacion, IEnvioCodigo } from './vecinos';

export const RegistroSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),

    // activo?: boolean;
    fechaCreacion: z.string().optional().meta({ 'x-bson': 'date' }),
    fechaValidacion: z.string().optional().meta({ 'x-bson': 'date' }),
    creadoPorAdmin: z.boolean().optional(),
    importado: z.boolean().optional(),
    dniEscaneado: z.boolean().optional(),
    ultimoAcceso: z.string().optional().meta({ 'x-bson': 'date' }),
    tokenPush: z.string().optional(),
    idSmartCity: z.string().optional(),
    appVersion: z.string().optional(),
    app: z.string().optional(),
    appType: z.string().optional(),
    envioCodigo: EnvioCodigoSchema.optional().meta({ 'x-bson': 'mixed' }),

    // Configs
    configs: ConfigNotificacionSchema.optional().meta({ 'x-bson': 'mixed' }), //Cambiar configs por notificaciones
    categoria: z
      .custom<ICategoriaVecino>()
      .optional()
      .meta({ 'x-bson': 'mixed' }),
    direccion: DireccionVecinoSchema.optional().meta({ 'x-bson': 'mixed' }),
    idGrupo: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'GrupoSchema' }),
    adminGrupo: z.boolean().optional(),

    // Datos Personales
    datosPersonales: DatosPersonalesSchema.optional().meta({
      'x-bson': 'mixed',
    }),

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
    grupo: z
      .custom<IGrupo>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'GrupoSchema',
          localField: 'idGrupo',
          foreignField: '_id',
          justOne: true,
        },
      }),
  })
  .meta({ 'x-collection': 'registros' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IRegistro {
  _id?: string;
  idCliente?: string;

  // activo?: boolean;
  fechaCreacion?: string;
  fechaValidacion?: string;
  creadoPorAdmin?: boolean;
  importado?: boolean;
  dniEscaneado?: boolean;

  ultimoAcceso?: string;
  tokenPush?: string;
  idSmartCity?: string;
  appVersion?: string;
  app?: string;
  appType?: string;

  envioCodigo?: IEnvioCodigo;

  // Configs
  configs?: IConfigNotificacion; //Cambiar configs por notificaciones

  categoria?: ICategoriaVecino;
  direccion?: IDireccionVecino;

  idGrupo?: string;
  adminGrupo?: boolean;

  // Datos Personales
  datosPersonales?: IDatosPersonales;

  // Virtuals
  cliente?: ICliente;
  grupo?: IGrupo;
}

export const CreateRegistroSchema = RegistroSchema.partial().omit({
  _id: true,
  cliente: true,
  grupo: true,
});
export type ICreateRegistro = z.infer<typeof CreateRegistroSchema>;

export const UpdateRegistroSchema = RegistroSchema.partial().omit({
  _id: true,
  idCliente: true,
  cliente: true,
  grupo: true,
});
export type IUpdateRegistro = z.infer<typeof UpdateRegistroSchema>;
