import { z } from 'zod';
export const CrearControlSchema = z.object({
  chipId: z.string(),
  etiqueta: z.string().optional(),
  fechaCreacion: z.string().optional(),
  idCliente: z.string().optional(),

  /**
   * @deprecated se usa idConfigVecino
   */
  idVecino: z.string().optional(),
  idConfigVecino: z.string().optional(),
  baneado: z.boolean().optional(),
  fechaVinculacion: z.string().optional(),
});
export type ICrearControl = z.infer<typeof CrearControlSchema>;

export const UpdateControlSchema = z.object({
  chipId: z.string().optional(),
  etiqueta: z.string().optional(),
  idCliente: z.string().optional(),

  /**
   * @deprecated se usa idConfigVecino
   */
  idVecino: z.string().optional(),
  idConfigVecino: z.string().optional(),
  baneado: z.boolean().optional(),
  fechaVinculacion: z.string().optional(),
});
export type IUpdateControl = z.infer<typeof UpdateControlSchema>;

export const ResumenControlesPorClienteSchema = z.object({
  cliente: z.string(),
  cantidad: z.number(),
});
export type IResumenControlesPorCliente = z.infer<
  typeof ResumenControlesPorClienteSchema
>;

export const ResumenControlesVinculadosSchema = z.object({
  cantidad: z.number(),
});
export type IResumenControlesVinculados = z.infer<
  typeof ResumenControlesVinculadosSchema
>;
