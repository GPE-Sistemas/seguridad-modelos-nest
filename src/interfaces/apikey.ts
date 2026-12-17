import { z } from 'zod';
import { RolSchema } from './usuario';
import { Rol } from './usuario';

export const ApiKeySchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    apiName: z.string().optional(),
    fechaCreacion: z.string().optional().meta({ 'x-bson': 'date' }),
    fechaExpiracion: z.string().optional().meta({ 'x-bson': 'date' }),
    key: z.string().optional(),
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),
    roles: z.array(RolSchema).optional(),
  })
  .meta({ 'x-collection': 'apikeys' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IApiKey {
  _id?: string;
  apiName?: string;
  fechaCreacion?: string;
  fechaExpiracion?: string;
  key?: string;
  idCliente?: string;
  roles?: Rol[];
}

export const CreateApiKeySchema = ApiKeySchema.partial().omit({ _id: true });
export type ICreateApiKey = z.infer<typeof CreateApiKeySchema>;

export const UpdateApiKeySchema = ApiKeySchema.partial().omit({ _id: true });
export type IUpdateApiKey = z.infer<typeof UpdateApiKeySchema>;
