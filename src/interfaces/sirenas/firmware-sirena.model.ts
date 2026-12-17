import { z } from 'zod';
/**
 * Hardware de la placa, para elegir el binario del firmware:
 * - v1: ESP32, todas las sirenas anteriores (no informan `hw`)
 * - v2: NAC32 nuevo, ESP32-S3 (manda `hw: 'v2'` en el AUTH y `?hw=v2` al descargar)
 */
export const HwSirenaSchema = z.enum(['v1', 'v2']);
export type HwSirena = z.infer<typeof HwSirenaSchema>;

export const FirmwareSirenaSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    version: z.string().optional(),
    url: z.string().optional(),

    /** Hardware al que corresponde el binario. Sin dato = v1. */
    hw: HwSirenaSchema.optional(),
  })
  .meta({ 'x-collection': 'firmwaresirenas' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IFirmwareSirena {
  _id?: string;
  version?: string;
  url?: string;
  /** Hardware al que corresponde el binario. Sin dato = v1. */
  hw?: HwSirena;
}
