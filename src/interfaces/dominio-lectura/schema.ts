import { z } from 'zod';
import { CoordenadasSchema } from '../../auxiliares/coordenadas';
import { ICoordenadas } from '../../auxiliares';
import { ICliente } from '../cliente';

export const DominioLecturaSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),
    idUsuario: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'UsuarioSchema' }),
    dominio: z.string().optional(),
    fecha: z.string().optional().meta({ 'x-bson': 'date' }),
    coordeandas: CoordenadasSchema.optional().meta({ 'x-bson': 'mixed' }),
    geojson: z
      .object({
        type: z.literal('Point'),
        coordinates: z.tuple([z.number(), z.number()]),
      })
      .optional()
      .meta({ 'x-bson': 'mixed' }),

    // Virtual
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
  .meta({ 'x-collection': 'dominiolecturas' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IDominioLectura {
  _id?: string;
  idCliente?: string;
  idUsuario?: string;
  dominio?: string;
  fecha?: string;
  coordeandas?: ICoordenadas;
  geojson?: {
    type: 'Point';
    coordinates: [number, number];
  };

  // Virtual
  cliente?: ICliente;
}

export const CreateDominioLecturaSchema = DominioLecturaSchema.partial().omit({
  _id: true,
  cliente: true,
});
export type ICreateDominioLectura = z.infer<typeof CreateDominioLecturaSchema>;

export const UpdateDominioLecturaSchema = DominioLecturaSchema.partial().omit({
  _id: true,
  cliente: true,
});
export type IUpdateDominioLectura = z.infer<typeof UpdateDominioLecturaSchema>;
