import { z } from 'zod';
export const VersionSchema = z.object({
  nombre: z.string(),
  version: z.string(),
});
export type IVersion = z.infer<typeof VersionSchema>;
