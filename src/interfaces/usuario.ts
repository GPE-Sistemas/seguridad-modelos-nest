import { z } from 'zod';
import { IBoton, ICentroMonitoreo, ICliente } from '..';

export const RolSchema = z.enum([
  'admin',
  'operador',
  'Operador (Sin Mensajes)',
  'Crear Controles',
  'veedor',
  'Enviar Notificaciones',
  'Administrador de sirenas',
  'Administrador de porticos',
  'Eliminar Vecinos',
  'Cambiar Categoria Vecino',
  'Consultas',
]);
export type Rol = z.infer<typeof RolSchema>;

export const ROLES: Rol[] = [
  'admin',
  'operador',
  'Operador (Sin Mensajes)',
  'Crear Controles',
  'veedor',
  'Enviar Notificaciones',
  'Administrador de sirenas',
  'Administrador de porticos',
  'Eliminar Vecinos',
  'Cambiar Categoria Vecino',
  'Consultas',
];

export const ConfigUsuarioSchema = z.object({
  // Config del dashboard
  dashboard: z
    .object({
      // Resúmenes (sección superior de tarjetas de estadísticas)
      resumenVecinos: z.boolean().optional(),
      resumenUsuarios: z.boolean().optional(),
      resumenAlertas: z.boolean().optional(),
      resumenSirenas: z.boolean().optional(),
      resumenControles: z.boolean().optional(),
      resumenTelemedicina: z.boolean().optional(),

      // Mapa de calor
      mapaDeCalor: z.boolean().optional(),

      /// Gráficos individuales
      /// Uso el título del gráfico porque no hay otra manera de relacionarlos.
      ///Top uso de sirenas
      topUsoSirenas: z.boolean().optional(),

      /// Top envio de alertas
      topEnvioAlertas: z.boolean().optional(),

      /// Vecinos Activos
      vecinosActivos: z.boolean().optional(),

      // Alertas Por Dia
      alertasPorDia: z.boolean().optional(),

      // Alertas por localidad
      alertasPorLocalidad: z.boolean().optional(),

      // Vecinos registrados por categoría
      vecinosPorCategoria: z.boolean().optional(),

      // Sirenas por localidad
      sirenasPorLocalidad: z.boolean().optional(),

      // Alertas por tipo
      alertasPorTipo: z.boolean().optional(),
      alertasPorCategoria: z.boolean().optional(),
      alertasPorEstado: z.boolean().optional(),

      // Eventos por categoria
      eventosPorCategoria: z.boolean().optional(),

      // Eventos por subcategoria
      eventosPorSubcategoria: z.boolean().optional(),

      // Eventos de sirena
      eventosDeSirena: z.boolean().optional(),

      // Eventos de reflector
      eventosDeReflector: z.boolean().optional(),

      // Telemedicina
      telemedicina: z.boolean().optional(),
    })
    .optional(),
});
export type IConfigUsuario = z.infer<typeof ConfigUsuarioSchema>;

export const OperadorSchema = z
  .object({
    idCentroMonitoreo: z
      .string()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'CentroMonitoreoSchema' }),
    idsBotones: z
      .array(z.string())
      .meta({ 'x-bson': 'objectId', 'x-ref': 'BotonSchema' }),

    // Virtuals
    centroMonitoreo: z
      .custom<ICentroMonitoreo>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'CentroMonitoreoSchema',
          localField: 'idCentroMonitoreo',
          foreignField: '_id',
          justOne: true,
        },
      }),
    botones: z
      .array(z.custom<IBoton>())
      .optional()
      .meta({
        'x-populate': {
          ref: 'BotonSchema',
          localField: 'idsBotones',
          foreignField: '_id',
          justOne: false,
        },
      }),
  })
  .meta({ 'x-collection': 'operadors' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IOperador {
  idCentroMonitoreo: string;
  idsBotones: string[];
  // Virtuals
  centroMonitoreo?: ICentroMonitoreo;
  botones?: IBoton[];
}

export const UsuarioSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    activo: z.boolean().optional(),
    fechaCreacion: z.string().optional().meta({ 'x-bson': 'date' }),
    nombre: z.string().optional(),
    dni: z.string().optional(),
    sexo: z.boolean().optional(),
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),
    email: z.string().optional(),
    direccion: z.string().optional(),
    pais: z.string().optional(),
    telefono: z.string().optional(),
    fechaNacimiento: z.string().optional().meta({ 'x-bson': 'date' }),
    roles: z.array(RolSchema).optional(),
    usuario: z.string().optional().meta({ 'x-setter': 'lowercase' }),
    clave: z.string().optional(),
    operador: z.custom<IOperador>().optional(),
    sirenasOnline: z.boolean().optional(),
    config: ConfigUsuarioSchema.optional().meta({ 'x-bson': 'mixed' }),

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
  })
  .meta({ 'x-collection': 'usuarios' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IUsuario {
  _id?: string;
  activo?: boolean;
  fechaCreacion?: string;
  nombre?: string;
  dni?: string;
  sexo?: boolean;
  idCliente?: string;
  email?: string;
  direccion?: string;
  pais?: string;
  telefono?: string;
  fechaNacimiento?: string;
  roles?: Rol[];
  usuario?: string;
  clave?: string;
  operador?: IOperador;
  sirenasOnline?: boolean;
  config?: IConfigUsuario;
  // Virtuals
  cliente?: ICliente;
}

export const ResumenUsuariosPorClienteSchema = z.object({
  cliente: z.string(),
  cantidad: z.number(),
});
export type IResumenUsuariosPorCliente = z.infer<
  typeof ResumenUsuariosPorClienteSchema
>;

export const CreateUsuarioSchema = UsuarioSchema.partial().omit({ _id: true });
export type ICreateUsuario = z.infer<typeof CreateUsuarioSchema>;

export const UpdateUsuarioSchema = UsuarioSchema.partial().omit({ _id: true });
export type IUpdateUsuario = z.infer<typeof UpdateUsuarioSchema>;
