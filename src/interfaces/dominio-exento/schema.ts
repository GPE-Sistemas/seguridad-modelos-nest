import { z } from 'zod';
import { CoordenadasSchema } from '../../auxiliares/coordenadas';
import { ICoordenadas } from '../../auxiliares';
import { ICliente } from '../cliente';
import { IZonaEstacionamiento } from '../zona-estacionamiento';

export const DominioExcentoSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    dominio: z.string().optional(),
    categoria: z.enum(['Global', 'Zona', 'Dirección']).optional(),
    idCliente: z.string().optional().meta({ 'x-computed': true }),

    //Zona
    idZonaEstacionamiento: z
      .custom<IZonaEstacionamiento>()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ZonaEstacionamientoSchema' }),

    // Dirección
    direccion: z.string().optional(),
    coordeandas: CoordenadasSchema.optional().meta({ 'x-bson': 'mixed' }),
    geojson: z
      .object({
        type: z.literal('Point'),
        coordinates: z.tuple([z.number(), z.number()]),
      })
      .optional()
      .meta({ 'x-bson': 'mixed' }),

    // Virtuals
    cliente: z.custom<ICliente>().optional().meta({ 'x-computed': true }),
    zonaEstacionamiento: z
      .custom<IZonaEstacionamiento>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'ZonaEstacionamientoSchema',
          localField: 'idZonaEstacionamiento',
          foreignField: '_id',
          justOne: true,
        },
      }),
  })
  .meta({ 'x-collection': 'dominioexcentos' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IDominioExcento {
  _id?: string;
  dominio?: string;
  categoria?: 'Global' | 'Zona' | 'Dirección';
  idCliente?: string;
  //Zona
  idZonaEstacionamiento?: IZonaEstacionamiento;
  // Dirección
  direccion?: string;
  coordeandas?: ICoordenadas;
  geojson?: {
    type: 'Point';
    coordinates: [number, number];
  };

  // Virtuals
  cliente?: ICliente;
  zonaEstacionamiento?: IZonaEstacionamiento;
}

export const CreateDominioExcentoSchema = DominioExcentoSchema.partial().omit({
  _id: true,
  cliente: true,
  zonaEstacionamiento: true,
});
export type ICreateDominioExcento = z.infer<typeof CreateDominioExcentoSchema>;

export const UpdateDominioExcentoSchema = DominioExcentoSchema.partial().omit({
  _id: true,
  idCliente: true,
  cliente: true,
  zonaEstacionamiento: true,
});
export type IUpdateDominioExcento = z.infer<typeof UpdateDominioExcentoSchema>;
