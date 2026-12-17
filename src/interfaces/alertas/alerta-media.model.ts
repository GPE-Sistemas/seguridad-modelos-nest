import { z } from 'zod';
import { IAlerta } from './alerta.model';

export const AlertaMediaSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),
    idAlerta: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'AlertaSchema' }),
    idCliente: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),
    fecha: z.string().optional().meta({ 'x-bson': 'date' }),
    tipo: z.string().optional(),
    mime: z.string().optional(),
    url: z.string().optional(),

    /** Segundos exactos del segmento (float). Lo calcula la app contando frames ADTS; alimenta el #EXTINF del m3u8. */
    duracion: z.number().optional(),

    /** Índice de orden del segmento dentro de la alerta. El manifiesto ordena por acá y no por `fecha`. */
    seq: z.number().optional(),

    /** Envolvente de amplitud del segmento: un valor 0-100 cada 100ms, para dibujar el waveform. Lo mide el teléfono al grabar. */
    picos: z.array(z.number()).optional(),

    // Virtuals
    alerta: z
      .custom<IAlerta>()
      .optional()
      .meta({
        'x-populate': {
          ref: 'AlertaSchema',
          localField: 'idAlerta',
          foreignField: '_id',
          justOne: true,
        },
      }),
  })
  .meta({ 'x-collection': 'alertamedias' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IAlertaMedia {
  _id?: string;
  idAlerta?: string;
  idCliente?: string;
  fecha?: string;
  tipo?: string;
  mime?: string;
  url?: string;
  /** Segundos exactos del segmento (float). Lo calcula la app contando frames ADTS; alimenta el #EXTINF del m3u8. */
  duracion?: number;
  /** Índice de orden del segmento dentro de la alerta. El manifiesto ordena por acá y no por `fecha`. */
  seq?: number;
  /** Envolvente de amplitud del segmento: un valor 0-100 cada 100ms, para dibujar el waveform. Lo mide el teléfono al grabar. */
  picos?: number[];
  // Virtuals
  alerta?: IAlerta;
}
