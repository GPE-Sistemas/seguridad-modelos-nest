import { z } from 'zod';
export const SendNotificacionSchema = z.object({
  enviarA: z.union([
    z.literal('Todos'),
    z.literal('Vecinos'),
    z.literal('Localidades'),
    z.literal('Barrios'),
    z.literal('Listas'),
    z.string(),
  ]),

  /**
   * @deprecated usar `idsConfigVecinos` (`_id` de ConfigVecino). Son ids de la colección
   * vecinos; se siguen aceptando por compatibilidad hasta la fase C.
   */
  idsVecinos: z.array(z.string()).optional(),

  /** Con `enviarA: "Vecinos"`: `_id` de los ConfigVecino destinatarios. */
  idsConfigVecinos: z.array(z.string()).optional(),
  idCliente: z.string().optional(),
  idsLocalidades: z.array(z.string()).optional(),
  idsBarrios: z.array(z.string()).optional(),

  /** Con `enviarA: "Listas"`: listas de difusión destinatarias. Ver `IListaDifusion`. */
  idsListasDifusion: z.array(z.string()).optional(),

  //
  titulo: z.string().optional(),
  mensaje: z.string().optional(),
  data: z.record(z.string(), z.string()).optional(),
});
export type ISendNotificacion = z.infer<typeof SendNotificacionSchema>;
