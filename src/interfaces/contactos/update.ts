import { z } from 'zod';
import { ConfigContactoSchema } from './config';

export const UpdateContactoSchema = z.object({
  /**
   * @deprecated usar `idConfigVecino` (`_id` del ConfigVecino dueño del contacto). Id de la colección vecinos.
   */
  idVecino: z.string().optional(), // VOS
  idConfigVecino: z.string().optional(),

  /**
   * @deprecated usar `idConfigVecinoContacto` (`_id` del ConfigVecino del contacto). Id de la colección vecinos.
   */
  idContacto: z.string().optional(), // EL OTRO
  idConfigVecinoContacto: z.string().optional(),
  idCliente: z.string().optional(),
  aprobado: z.boolean().optional(),

  // Datos del Contacto
  nombre: z.string().optional(),
  nombreParaMostrar: z.string().optional(),
  telefono: z.string().optional(),

  // Datos del Vecino
  nombreVecino: z.string().optional(),
  nombreParaMostrarVecino: z.string().optional(),
  telefonoVecino: z.string().optional(),

  //Configs
  configs: ConfigContactoSchema.optional(),
});
export type IUpdateContacto = z.infer<typeof UpdateContactoSchema>;
