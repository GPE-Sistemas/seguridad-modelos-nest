import { z } from 'zod';
export const FirmwareVersionSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    versionActual: z.string().optional(),
    versionNueva: z.string().optional(),
    fecha: z.string().optional().meta({ 'x-bson': 'date' }),
  })
  .meta({ 'x-collection': 'firmwareversions' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IFirmwareVersion {
  _id?: string;
  versionActual?: string;
  versionNueva?: string;
  fecha?: string;
}
