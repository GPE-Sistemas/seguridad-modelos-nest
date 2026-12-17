import { z } from 'zod';
export const CrearClientInputSchema = z.object({
  id: z.string(),
  clientSecret: z.string().optional(),
  grants: z.array(z.string()),
  redirectUris: z.array(z.string()),
  accessTokenLifetime: z.number(),
  refreshTokenLifetime: z.number(),
});
export type ICrearClientInput = z.infer<typeof CrearClientInputSchema>;
