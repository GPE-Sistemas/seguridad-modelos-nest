import { z } from 'zod';
import { CoordenadasSchema } from './coordenadas';

export const PoligonoSchema = z.array(CoordenadasSchema);
export type IPoligono = z.infer<typeof PoligonoSchema>;

export const PolylineSchema = z.array(CoordenadasSchema);
export type IPolyline = z.infer<typeof PolylineSchema>;

export const UbicacionSchema = z.object({
  poligono: PoligonoSchema,
  centro: CoordenadasSchema.optional(),
  superficie: z.number().optional(),
});
export type IUbicacion = z.infer<typeof UbicacionSchema>;
