import { z } from 'zod';
import { ConfigContactoSchema } from './config';
import { IConfigContacto } from './config';

export const ContactoSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),

    //
    /**
     * @deprecated usar `idConfigVecino` (`_id` del ConfigVecino dueño del contacto). Id de la colección vecinos.
     */
    idVecino: z.string().optional().meta({ 'x-bson': 'objectId' }), // VOS
    idConfigVecino: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ConfigVecinoSchema' }),

    /**
     * @deprecated usar `idConfigVecinoContacto` (`_id` del ConfigVecino del contacto). Id de la colección vecinos.
     */
    idContacto: z.string().optional().meta({ 'x-bson': 'objectId' }), // EL OTRO
    idConfigVecinoContacto: z
      .string()
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ConfigVecinoSchema' }),
    idCliente: z.string().optional().meta({ 'x-bson': 'objectId' }),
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
    configs: ConfigContactoSchema.optional().meta({ 'x-bson': 'mixed' }),
  })
  .meta({ 'x-collection': 'contactos' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IContacto {
  _id?: string;
  //
  /**
   * @deprecated usar `idConfigVecino` (`_id` del ConfigVecino dueño del contacto). Id de la colección vecinos.
   */
  idVecino?: string; // VOS
  idConfigVecino?: string;
  /**
   * @deprecated usar `idConfigVecinoContacto` (`_id` del ConfigVecino del contacto). Id de la colección vecinos.
   */
  idContacto?: string; // EL OTRO
  idConfigVecinoContacto?: string;
  idCliente?: string;
  aprobado?: boolean;
  // Datos del Contacto
  nombre?: string;
  nombreParaMostrar?: string;
  telefono?: string;
  // Datos del Vecino
  nombreVecino?: string;
  nombreParaMostrarVecino?: string;
  telefonoVecino?: string;
  //Configs
  configs?: IConfigContacto;
}
