import { z } from 'zod';
import { ICliente } from '../cliente';

export const FirmwareClienteSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),

    /** Versión para las placas v1 (todas las anteriores al NAC32 nuevo) */
    version: z.string().optional(),

    /** Versión para las placas v2 (NAC32 nuevo, ESP32-S3) */
    versionV2: z.string().optional(),
    idCliente: z.string().optional().meta({ 'x-bson': 'objectId' }),
    fecha: z.string().optional().meta({ 'x-bson': 'date' }),

    //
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
  .meta({ 'x-collection': 'firmwareclientes' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IFirmwareCliente {
  _id?: string;
  /** Versión para las placas v1 (todas las anteriores al NAC32 nuevo) */
  version?: string;
  /** Versión para las placas v2 (NAC32 nuevo, ESP32-S3) */
  versionV2?: string;
  idCliente?: string;
  fecha?: string;

  //
  cliente?: ICliente;
}
