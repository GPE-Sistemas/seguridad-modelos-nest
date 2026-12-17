import { z } from 'zod';
import { CoordenadasSchema } from '../../auxiliares/coordenadas';
import { ICoordenadas } from '../../auxiliares';
import { ICliente } from '../cliente';

export const GrupoSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),
    nombre: z.string().optional(),

    // Solo para grupos geograficos
    coordenadas: z
      .array(CoordenadasSchema)
      .optional()
      .meta({ 'x-bson': 'mixed' }),
    geojson: z
      .object({
        type: z.literal('Polygon'),
        coordinates: z.array(z.array(z.tuple([z.number(), z.number()]))),
      })
      .optional()
      .meta({ 'x-bson': 'mixed' }),

    // Virtuals
    cliente: z
      .custom<ICliente>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'ClienteSchema',
          localField: 'idCliente',
          foreignField: '_id',
          justOne: true,
        },
      }),
  })
  .meta({ 'x-collection': 'grupos' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IGrupo {
  _id?: string;
  idCliente?: string;

  nombre?: string;

  // Solo para grupos geograficos
  coordenadas?: ICoordenadas[];
  geojson?: {
    type: 'Polygon';
    coordinates: [number, number][][];
  };

  // Virtuals
  cliente?: ICliente;
}

export const CreateGrupoSchema = GrupoSchema.partial()
  .omit({ _id: true, cliente: true })
  .extend({
    /** @deprecated usar `idsConfigVecinos` (`_id` de ConfigVecino). Ids de la colección vecinos. */
    idsVecinos: z.array(z.string()).optional(),

    /** @deprecated usar `idsConfigVecinosAdministradores` (`_id` de ConfigVecino). */
    idsAdministradores: z.array(z.string()).optional(),

    /** `_id` de los ConfigVecino que integran el grupo. */
    idsConfigVecinos: z.array(z.string()).optional(),

    /** `_id` de los ConfigVecino administradores del grupo. */
    idsConfigVecinosAdministradores: z.array(z.string()).optional(),
  });
export type ICreateGrupo = z.infer<typeof CreateGrupoSchema>;

export const UpdateGrupoSchema = GrupoSchema.partial()
  .omit({ _id: true, idCliente: true, cliente: true })
  .extend({
    /** @deprecated usar `idsConfigVecinos` (`_id` de ConfigVecino). Ids de la colección vecinos. */
    idsVecinos: z.array(z.string()).optional(),

    /** @deprecated usar `idsConfigVecinosAdministradores` (`_id` de ConfigVecino). */
    idsAdministradores: z.array(z.string()).optional(),

    /** `_id` de los ConfigVecino que integran el grupo. */
    idsConfigVecinos: z.array(z.string()).optional(),

    /** `_id` de los ConfigVecino administradores del grupo. */
    idsConfigVecinosAdministradores: z.array(z.string()).optional(),
  });
export type IUpdateGrupo = z.infer<typeof UpdateGrupoSchema>;
