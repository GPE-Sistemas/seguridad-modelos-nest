import { z } from 'zod';
import { CrearClientInputSchema } from './client.dto';
import { TokenUserSchema } from './token-user';

export const CrearTokenInputSchema = z.object({
  accessToken: z.string(),
  accessTokenExpiresAt: z.string().optional(),
  refreshToken: z.string().optional(),
  refreshTokenExpiresAt: z.string().optional(),
  scope: z.union([z.string(), z.array(z.string())]).optional(),
  client: CrearClientInputSchema,

  /** Ver `ITokenUser`. Para vecinos usar la forma `ITokenUserVecino` (nunca el documento completo). */
  user: TokenUserSchema,
});
export type ICrearTokenInput = z.infer<typeof CrearTokenInputSchema>;
