import { z } from 'zod';
import { IUsuario } from '../usuario';
import { IVecino } from '../vecinos/vecino.model';

/** Identidad de vecino que viaja en el token (forma nueva). Nunca es el documento completo. */
export const TokenUserVecinoSchema = z.object({
  /** `_id` del ConfigVecino en tokens nuevos; `_id` de la colección vecinos en tokens legacy */
  _id: z.string(),
  tipo: z.literal('configvecino').optional(),
  idConfigVecino: z.string().optional(),
  idCliente: z.string().optional(),

  /** @deprecated FK a la colección vecinos, solo compat */
  idVecino: z.string().optional(),
});
export type ITokenUserVecino = z.infer<typeof TokenUserVecinoSchema>;

/**
 * Formas posibles de `IToken.user`:
 * - `IUsuario` (operadores): tiene `usuario`, `roles`, `idCliente`...
 * - `ITokenUserVecino` (vecinos, token nuevo): `{ _id: config._id, tipo: 'configvecino', idConfigVecino, idCliente, idVecino? }`
 * - `IVecino` (vecinos, token legacy ya emitido): `{ _id: vecino._id }` sin `tipo` ni `idConfigVecino`
 */
export const TokenUserSchema = z.union([
  z.custom<IUsuario>(),
  z.custom<IVecino>(),
  TokenUserVecinoSchema,
]);
export type ITokenUser = z.infer<typeof TokenUserSchema>;

export function esTokenUsuario(user: any): user is IUsuario {
  return !!user?.usuario;
}

export function esTokenConfigVecino(user: any): user is ITokenUserVecino {
  return user?.tipo === 'configvecino' || !!user?.idConfigVecino;
}

export function esTokenVecinoLegacy(user: any): boolean {
  return !!user?._id && !esTokenUsuario(user) && !esTokenConfigVecino(user);
}
