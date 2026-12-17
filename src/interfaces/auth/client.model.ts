import { z } from 'zod';
export const ClientSchema = z
  .object({
    id: z.string().optional(),
    clientSecret: z.string().optional(),
    grants: z.array(z.string()).optional(),
    redirectUris: z.array(z.string()).optional(),
    accessTokenLifetime: z.number().optional(),
    refreshTokenLifetime: z.number().optional(),
  })
  .meta({ 'x-collection': 'clients' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IClient {
  id?: string;
  clientSecret?: string;
  grants?: string[];
  redirectUris?: string[];
  accessTokenLifetime?: number;
  refreshTokenLifetime?: number;
}
