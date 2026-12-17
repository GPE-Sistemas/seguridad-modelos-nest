import { z } from 'zod';
import { DireccionV2Schema } from '../../auxiliares/direccionV2';
import {
  CoordenadasSchema,
  GeoJSONTypeSchema,
} from '../../auxiliares/coordenadas';
import { ConfigNotificacionSchema } from './config-notificaciones';

export const NuevoVecinoSchema = z.object({
  nombre: z.string().optional(),
  dni: z.string().optional(),
  sexo: z.boolean().optional(),
  fechaNacimiento: z.string().optional(),
  pais: z.string().optional(),
  telefono: z.string().optional(),
  email: z.string().optional(),
  direccion: z.string().optional(),

  // Id Cliente viene en el registro de la app barrios privados
  idCliente: z.string().optional(),

  /**
   * @deprecated Sin equivalente en ConfigVecino: cada cliente tiene su propia config
   * (`IConfigVecino.idCliente`). Usar `idCliente` (un alta por cliente).
   */
  idsCliente: z.array(z.string()).optional(),

  // Comentario proque me mershié al instante.
  direccionV2: DireccionV2Schema.optional(),
  complementoDireccion: z.string().optional(),

  /**
   * La ubicacion solo es necesaria cuando el vecino se crea desde la app de boton por la propia persona
   */
  ubicacion: CoordenadasSchema.optional(),

  // GEOJSON
  // https://www.mongodb.com/docs/manual/reference/geojson/
  // type es el tipo de objeto a guardar
  //  Point LineString  Polygon  MultiPoint  MultiLineString  MultiPolygon  GeometryCollection
  geojson: z
    .object({
      type: GeoJSONTypeSchema,
      coordinates: z.union([
        z.tuple([z.number(), z.number()]),
        z.array(z.tuple([z.number(), z.number()])),
      ]),
    })
    .optional(),
  idSmartCity: z.string().optional(),

  // Configs
  configs: ConfigNotificacionSchema.optional(),
});
export type INuevoVecino = z.infer<typeof NuevoVecinoSchema>;

/**
 * Re-exports por compatibilidad: `IUpdateDomicilioVecino` e `IResumenVecinosPorCliente`
 * viven ahora en `config-vecino.ts` (operan sobre ConfigVecino, no sobre la colección vecinos).
 */
export type {
  IUpdateDomicilioVecino,
  IResumenVecinosPorCliente,
} from '../config-vecino';
