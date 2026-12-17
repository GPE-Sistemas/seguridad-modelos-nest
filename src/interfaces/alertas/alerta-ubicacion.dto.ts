import { z } from 'zod';
import { CoordenadasSchema } from '../../auxiliares/coordenadas';

export const CrearAlertaUbicacionInputSchema = z.object({
  idAlerta: z.string(),
  idCliente: z.string().optional(),
  ubicacion: CoordenadasSchema,
  geojson: z
    .object({
      type: z.literal('Point'),
      coordinates: z.tuple([z.number(), z.number()]),
    })
    .optional(),
  direccion: z.string().optional(),
});
export type ICrearAlertaUbicacionInput = z.infer<
  typeof CrearAlertaUbicacionInputSchema
>;
