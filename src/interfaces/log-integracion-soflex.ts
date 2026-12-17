import { z } from 'zod';
/**
 * Tipos de operaciones que se integran con SOFLEX
 */
export const TipoOperacionSoflexSchema = z.enum(['alta_vecino', 'alerta']);
export type TipoOperacionSoflex = z.infer<typeof TipoOperacionSoflexSchema>;

/**
 * Estados posibles de un envío a SOFLEX
 */
export const EstadoEnvioSoflexSchema = z.enum([
  'pendiente',
  'programado',
  'enviando',
  'exitoso',
  'error',
  'error_maximo_reintentos',
]);
export type EstadoEnvioSoflex = z.infer<typeof EstadoEnvioSoflexSchema>; // Error después de agotar reintentos

/**
 * Log de integración con SOFLEX
 * Registra todos los intentos de envío de datos a SOFLEX
 * tanto para altas de vecinos como para alertas
 */
export const LogIntegracionSoflexSchema = z
  .object({
    _id: z.string().optional().meta({ 'x-bson': 'objectId' }),

    // Referencias
    idCliente: z.string(), // Cliente que tiene configurada la integración
    idConfigVecino: z.string().optional(), // ID del vecino (para altas y alertas)
    idAlerta: z.string().optional(), // ID de la alerta (solo para alertas)

    // Operación
    tipoOperacion: TipoOperacionSoflexSchema,
    metodoAPI: z.enum(['sendGenericPanicFleet', 'sendPositions']),

    // Estado
    estado: EstadoEnvioSoflexSchema,
    intentos: z.number(), // Cantidad de intentos realizados

    // Datos enviados y respuesta
    requestBody: z.any().meta({ 'x-bson': 'mixed' }), // Datos de entrada con los que se armó el envío (DTO interno, NO es el body HTTP)
    responseBody: z.any().optional().meta({ 'x-bson': 'mixed' }), // Body de la respuesta de SOFLEX
    responseStatus: z.number().optional(), // HTTP status code real devuelto por SOFLEX

    // Crudo del request/response HTTP.
    // `requestBody` es el DTO interno previo al armado del payload, así que por sí
    // solo no permite reconstruir qué se envió: el body real lo arma
    // SoflexClientService sumando constantes del protocolo y datos de configSOFLEX.
    // Estos campos guardan el intercambio tal cual viajó, para poder auditarlo ante
    // un reclamo sin depender del código vigente.
    requestUrl: z.string().optional(), // URL completa del endpoint invocado
    requestMetodo: z.string().optional(), // Verbo HTTP (siempre POST hoy)
    requestHeaders: z
      .record(z.string(), z.any())
      .optional()
      .meta({ 'x-bson': 'mixed' }), // Headers enviados, con credenciales redactadas
    requestBodyHttp: z.any().optional().meta({ 'x-bson': 'mixed' }), // Body HTTP real enviado a SOFLEX
    responseHeaders: z
      .record(z.string(), z.any())
      .optional()
      .meta({ 'x-bson': 'mixed' }), // Headers de la respuesta
    duracionMs: z.number().optional(), // Duración del request, en milisegundos

    // Errores
    mensajeError: z.string().optional(), // Mensaje de error si falló
    stackTrace: z.string().optional(), // Stack trace completo del error

    // Fechas
    fechaCreacion: z.string().meta({ 'x-bson': 'date' }), // Fecha de creación del log (ISO 8601)
    fechaUltimoIntento: z.string().optional().meta({ 'x-bson': 'date' }), // Fecha del último intento (ISO 8601)
    fechaExito: z.string().optional().meta({ 'x-bson': 'date' }), // Fecha de envío exitoso (ISO 8601)
    fechaProgramada: z.string().optional().meta({ 'x-bson': 'date' }), // Solo estado 'programado': desde cuándo se puede enviar (ISO 8601)
  })
  .meta({ 'x-collection': 'log_integracion_soflex' });

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface ILogIntegracionSoflex {
  _id?: string;

  // Referencias
  idCliente: string; // Cliente que tiene configurada la integración
  idConfigVecino?: string; // ID del vecino (para altas y alertas)
  idAlerta?: string; // ID de la alerta (solo para alertas)

  // Operación
  tipoOperacion: TipoOperacionSoflex;
  metodoAPI: 'sendGenericPanicFleet' | 'sendPositions';

  // Estado
  estado: EstadoEnvioSoflex;
  intentos: number; // Cantidad de intentos realizados

  // Datos enviados y respuesta
  requestBody: any; // Datos de entrada con los que se armó el envío (DTO interno, NO es el body HTTP)
  responseBody?: any; // Body de la respuesta de SOFLEX
  responseStatus?: number; // HTTP status code real devuelto por SOFLEX

  // Crudo del request/response HTTP.
  // `requestBody` es el DTO interno previo al armado del payload, así que por sí
  // solo no permite reconstruir qué se envió: el body real lo arma
  // SoflexClientService sumando constantes del protocolo y datos de configSOFLEX.
  // Estos campos guardan el intercambio tal cual viajó, para poder auditarlo ante
  // un reclamo sin depender del código vigente.
  requestUrl?: string; // URL completa del endpoint invocado
  requestMetodo?: string; // Verbo HTTP (siempre POST hoy)
  requestHeaders?: Record<string, any>; // Headers enviados, con credenciales redactadas
  requestBodyHttp?: any; // Body HTTP real enviado a SOFLEX
  responseHeaders?: Record<string, any>; // Headers de la respuesta
  duracionMs?: number; // Duración del request, en milisegundos

  // Errores
  mensajeError?: string; // Mensaje de error si falló
  stackTrace?: string; // Stack trace completo del error

  // Fechas
  fechaCreacion: string; // Fecha de creación del log (ISO 8601)
  fechaUltimoIntento?: string; // Fecha del último intento (ISO 8601)
  fechaExito?: string; // Fecha de envío exitoso (ISO 8601)
  fechaProgramada?: string; // Solo estado 'programado': desde cuándo se puede enviar (ISO 8601)
}

export const CreateLogIntegracionSoflexSchema =
  LogIntegracionSoflexSchema.partial().omit({ _id: true });
export type ICreateLogIntegracionSoflex = z.infer<
  typeof CreateLogIntegracionSoflexSchema
>;

export const UpdateLogIntegracionSoflexSchema =
  LogIntegracionSoflexSchema.partial().omit({
    _id: true,
    idCliente: true,
    idConfigVecino: true,
    fechaCreacion: true,
    idAlerta: true,
    tipoOperacion: true,
  });
export type IUpdateLogIntegracionSoflex = z.infer<
  typeof UpdateLogIntegracionSoflexSchema
>;
