import { z } from 'zod';
import { ICliente } from './cliente';

export const CredencialesSchema = z.object({
  usuario: z.string(), // Usuario de las credenciales
  password: z.string(), // Password de las credenciales
  apikey: z.string().optional(), // Apikey de las credenciales
});
export type Credenciales = z.infer<typeof CredencialesSchema>;

export const LogReenvioSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    fechaCreacion: z.string().optional().meta({ 'x-bson': 'date' }), // Está al pedo (Sort con _id hace lo mismo, pero es más fácil buscar por fecha con esta propiedad)
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),
    fechaEnvio: z.string().optional().meta({ 'x-bson': 'date' }), // Fecha del envío
    urlDestino: z.string().optional(), // URL del destino
    credenciales: CredencialesSchema.optional().meta({ 'x-bson': 'mixed' }), // Credenciales de la API, si es que se usaron
    tipoEnvio: z.enum(['GET', 'POST', 'PUT', 'DELETE']).optional(),
    codigoRespuesta: z.number().optional(), // Código de respuesta HTTP
    respuesta: z
      .record(z.string(), z.any())
      .optional()
      .meta({ 'x-bson': 'mixed' }), // Seguro un json o un string
    body: z.record(z.string(), z.any()).optional().meta({ 'x-bson': 'mixed' }), // Body del envío, si es que se envió algo
    headers: z
      .record(z.string(), z.string())
      .optional()
      .meta({ 'x-bson': 'mixed' }), // Headers del envío, si es que se enviaron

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
  .meta({ 'x-collection': 'logreenvios' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface ILogReenvio {
  _id?: string;
  fechaCreacion?: string; // Está al pedo (Sort con _id hace lo mismo, pero es más fácil buscar por fecha con esta propiedad)
  idCliente?: string;
  fechaEnvio?: string; // Fecha del envío
  urlDestino?: string; // URL del destino
  credenciales?: Credenciales; // Credenciales de la API, si es que se usaron
  tipoEnvio?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  codigoRespuesta?: number; // Código de respuesta HTTP
  respuesta?: Record<string, any>; // Seguro un json o un string
  body?: Record<string, any>; // Body del envío, si es que se envió algo
  headers?: Record<string, string>; // Headers del envío, si es que se enviaron

  // Virtuals
  cliente?: ICliente;
}

export const CreateLogReenvioSchema = LogReenvioSchema.partial().omit({
  _id: true,
  fechaCreacion: true,
  cliente: true,
});
export type ICreateLogReenvio = z.infer<typeof CreateLogReenvioSchema>;
export const UpdateLogReenvioSchema = LogReenvioSchema.partial().omit({
  _id: true,
  fechaCreacion: true,
  cliente: true,
});
export type IUpdateLogReenvio = z.infer<typeof UpdateLogReenvioSchema>;
