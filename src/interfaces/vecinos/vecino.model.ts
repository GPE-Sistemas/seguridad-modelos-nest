import { z } from 'zod';
/**
 * @deprecated La colección `vecinos` está deprecada: la identidad del vecino es `IConfigVecino`
 * (una config por persona y cliente). No crear ni actualizar vecinos; leer de
 * `configVecino.datosPersonales`. La FK `idVecino` sobrevive solo por compatibilidad
 * (tokens legacy y datos históricos).
 *
 * Mapeo campo a campo hacia `IConfigVecino`:
 * - `_id`             → `IConfigVecino._id` (identidad en tokens nuevos); en datos viejos
 *                       queda como `IConfigVecino.idVecino` (FK legacy, solo compat)
 * - `nombre`          → `datosPersonales.nombre`
 * - `dni`             → `datosPersonales.dni`
 * - `sexo`            → `datosPersonales.sexo`
 * - `email`           → `datosPersonales.email`
 * - `pais`            → `datosPersonales.pais`
 * - `telefono`        → `datosPersonales.telefono`
 * - `fechaNacimiento` → `datosPersonales.fechaNacimiento`
 * - `idsCliente`      → sin equivalente: cada cliente tiene su propia config
 *                       (`IConfigVecino.idCliente`); las configs "hermanas" de una persona se
 *                       buscan por `datosPersonales.telefono` (+ `datosPersonales.dni`)
 * - `activo`          → `IConfigVecino.activo`
 * - `fechaCreacion`   → `IConfigVecino.fechaCreacion`
 * - `creadoPorAdmin`  → `IConfigVecino.creadoPorAdmin`
 * - `importado`       → `IConfigVecino.importado`
 * - `dniEscaneado`    → `IConfigVecino.dniEscaneado`
 */
export const VecinoSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),

    // IVECINO DE VERDAD
    nombre: z.string().optional(),
    dni: z.string().optional(),
    sexo: z.union([z.boolean(), z.null()]).optional(),
    email: z.string().optional(),
    pais: z.string().optional(),
    telefono: z.string().optional(),
    fechaNacimiento: z.string().optional().meta({ 'x-bson': 'date' }),
    idsCliente: z
      .array(z.string())
      .optional()
      .meta({ 'x-bson': 'objectId', 'x-ref': 'ClienteSchema' }),

    // Quizás
    activo: z.boolean().optional(),
    fechaCreacion: z.string().optional().meta({ 'x-bson': 'date' }),
    creadoPorAdmin: z.boolean().optional(),
    importado: z.boolean().optional(),
    dniEscaneado: z.boolean().optional(),
  })
  .meta({ 'x-collection': 'vecinos' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IVecino {
  _id?: string;
  // IVECINO DE VERDAD
  nombre?: string;
  dni?: string;
  sexo?: boolean | null;
  email?: string;
  pais?: string;
  telefono?: string;
  fechaNacimiento?: string;
  idsCliente?: string[];
  // Quizás
  activo?: boolean;
  fechaCreacion?: string;
  creadoPorAdmin?: boolean;
  importado?: boolean;
  dniEscaneado?: boolean;
}

/**
 * @deprecated usar `ICreateConfigVecino` (la colección vecinos no se escribe más).
 */
export const CrearVecinoSchema = VecinoSchema.partial().omit({ _id: true });
export type ICrearVecino = z.infer<typeof CrearVecinoSchema>;

/**
 * @deprecated usar `IUpdateConfigVecino` (la colección vecinos no se escribe más).
 */
export const UpdateVecinoSchema = VecinoSchema.partial().omit({ _id: true });
export type IUpdateVecino = z.infer<typeof UpdateVecinoSchema>;

/**
 * Re-export por compatibilidad: `GeoJSONType` vive ahora en `auxiliares/coordenadas`.
 * Importarlo desde ahí (o desde la raíz de `modelos/src`).
 */
export type { GeoJSONType } from '../../auxiliares/coordenadas';
