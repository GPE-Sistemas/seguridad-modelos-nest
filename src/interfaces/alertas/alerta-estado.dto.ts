import { z } from 'zod';
import { IAlertaMedia } from './alerta-media.model';

export const EstadosSchema = z.enum([
  'Pre Aprobada',
  'Nueva',
  'Sin Tratamiento',
  'Vista',
  'Pendiente',
  'En Atención',
  'En Espera',
  'En Proceso',
  'Liberada',
  'Derivada',
  'Derivada Compartida',
  'Derivada Finalizada',
  'Derivada Compartida Finalizada',
  'Derivada Externa',
  'Derivada Externa Finalizada',
  'Devuelta',
  'Finalizada',
  'Móvil Enviado',
  'Móvil En Destino',
]);
export type Estados = z.infer<typeof EstadosSchema>;

export const CrearAlertaEstadoSchema = z.object({
  idAlerta: z.string(),
  idCliente: z.string().optional(),

  /**
   * @deprecated se usa idConfigVecino
   */
  /**
   * @deprecated se usa idConfigVecino
   */
  idVecino: z.string().optional(),
  idConfigVecino: z.string().optional(),
  idUsuario: z.string().optional(),
  estado: EstadosSchema,
  notaPredefinida: z.string().optional(),
  nota: z.string().optional(),
  multimedia: z.array(z.custom<IAlertaMedia>()).optional(),
  notaInterna: z.string().optional(),
  causante: z.string().optional(),
});
export type ICrearAlertaEstado = z.infer<typeof CrearAlertaEstadoSchema>;
