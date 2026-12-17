import { z } from 'zod';
import { TokenUserSchema } from './token-user';
import { IClient } from './client.model';
import { ITokenUser } from './token-user';

export const TokenSchema = z
  .object({
    accessToken: z.string().optional(),
    accessTokenExpiresAt: z.string().optional().meta({ 'x-bson': 'date' }),
    refreshToken: z.string().optional(),
    refreshTokenExpiresAt: z.string().optional().meta({ 'x-bson': 'date' }),
    scope: z.union([z.string(), z.array(z.string())]).optional(),
    client: z.custom<IClient>().optional(),

    /** Ver `ITokenUser` y los helpers `esTokenUsuario` / `esTokenConfigVecino` / `esTokenVecinoLegacy`. */
    user: TokenUserSchema.optional().meta({ 'x-bson': 'mixed' }),
  })
  .meta({ 'x-collection': 'tokens' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IToken {
  accessToken?: string;
  accessTokenExpiresAt?: string;
  refreshToken?: string;
  refreshTokenExpiresAt?: string;
  scope?: string | string[];
  client?: IClient;
  /** Ver `ITokenUser` y los helpers `esTokenUsuario` / `esTokenConfigVecino` / `esTokenVecinoLegacy`. */
  user?: ITokenUser;
}
