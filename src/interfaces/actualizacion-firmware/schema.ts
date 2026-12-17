import { z } from 'zod';
import { ICliente } from '../cliente';
import { ISirena } from '../sirenas/sirena.model';

export const ActualizacionFirmwareSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    fecha: z.string().optional().meta({ 'x-bson': 'date' }),
    chipIdSirena: z.string().optional(),
    firmwareActual: z.string().optional(),
    firmwareNuevo: z.string().optional(),
    idCliente: z.string().optional().meta({ 'x-bson': 'objectId' }),
    etapa: z.string().optional(),

    // Virtuals
    sirena: z
      .custom<ISirena>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'SirenaSchema',
          localField: 'chipIdSirena',
          foreignField: '_id',
          justOne: true,
        },
      }),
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
  .meta({ 'x-collection': 'actualizacionfirmwares' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IActualizacionFirmware {
  _id?: string;
  fecha?: string;
  chipIdSirena?: string;
  firmwareActual?: string;
  firmwareNuevo?: string;
  idCliente?: string;
  etapa?: string;

  // Virtuals

  sirena?: ISirena;
  cliente?: ICliente;
}
