import { z } from 'zod';

/**
 * Contrato HTTP `/fabrica/v1` entre el programa de fábrica del NAC32-P y seguridad-sirenas-fabrica.
 *
 * PROVISORIO: es el `fabrica-openapi.yaml` 1.0.0 de firmware más cuatro ajustes sin confirmar (marcados "Ajuste").
 * Todo lo que viaja por esa API está sólo en este archivo, para que un cambio del contrato se haga en un lugar.
 * Los nombres van en snake_case porque son los del contrato.
 *
 * Los dos enums con schema los comparten las entidades. Las API Nest importan de acá sólo tipos, nunca valores
 * (docs/REGLAS.md §1).
 *
 * Ajustes al OpenAPI:
 * 1. Un FAIL se guarda siempre: nunca recibe 409.
 * 2. `POST /equipos` puede responder `mac_registrada`: la MAC ya está en la base y no la dio de alta la fábrica.
 * 3. Ante un 5xx, o un cuerpo que no se entiende, el programa conserva el informe y reintenta.
 * 4. El tope de 1 MB del log se mide en bytes UTF-8.
 */

/** Código de error. El programa decide por este valor, nunca por el texto. */
export type CodigoErrorFabrica =
  | 'token_invalido' // 401
  | 'programa_desactualizado' // 426
  | 'datos_invalidos' // 422
  | 'orden_no_encontrada' // 404
  | 'archivo_no_encontrado' // 404
  | 'orden_cerrada' // 409
  | 'orden_sin_cupo' // 409
  | 'mac_registrada' // 409
  | 'mac_en_otra_orden' // 409
  | 'log_muy_grande'; // 413

/** Cuerpo de todos los errores */
export interface IErrorFabrica {
  error: CodigoErrorFabrica;
  /** Detalle para el log */
  mensaje: string;
}

export interface IReferenciaFabrica {
  id: string;
  nombre: string;
}

export const TipoArchivoFabricaSchema = z.enum([
  'bootloader',
  'tabla_particiones',
  'app',
  'factory_test',
]);
export type TipoArchivoFabrica = z.infer<typeof TipoArchivoFabricaSchema>;

export interface IArchivoFabrica {
  id: string;
  nombre: string;
  tipo: TipoArchivoFabrica;
  /** Dirección de grabación: 0 (bootloader y factory test), 61440 (tabla) y 131072 (app) */
  direccion: number;
  bytes: number;
  /** 64 caracteres hex en minúscula */
  sha256: string;
}

export interface IOrdenSesionFabrica {
  id: string;
  /** El número que ve el operador, por ejemplo OF-2027-001 */
  numero: string;
  /** Por ejemplo NAC32-Pv1.2 */
  hardware: string;
  cantidad: number;
  extras: number;
  altas: number;
  /** Reservas vigentes */
  reservas: number;
  /** cantidad + extras - altas - reservas */
  cupo_libre: number;
  /** Si alcanza un factory test con WARN o SKIP y sin ningún FAIL */
  acepta_avisos: boolean;
  firmware: {
    version: string;
    /** secure_version del descriptor de la app (anti-rollback) */
    version_segura: number;
    /** bootloader, tabla_particiones y app */
    archivos: IArchivoFabrica[];
  };
  factory_test: {
    version: string;
    /** El .bin unificado: uno solo */
    archivos: IArchivoFabrica[];
  };
}

/** POST /fabrica/v1/sesion */
export interface IPedidoSesionFabrica {
  /** Versión del programa de fábrica */
  programa: string;
}

export interface ISesionFabrica {
  sesion: { id: string; inicio: string };
  estacion: IReferenciaFabrica;
  fabricante: IReferenciaFabrica;
  /** Hora del servidor */
  ahora: string;
  /** Sólo las abiertas */
  ordenes: IOrdenSesionFabrica[];
}

/** POST /fabrica/v1/reservas */
export interface IPedidoReservaFabrica {
  /** El id de la orden */
  orden: string;
  /** chipId: 12 caracteres hex en minúscula */
  mac: string;
}

/** 201 si es nueva, 200 si es la que ya tenía con el vencimiento renovado */
export interface IReservaFabrica {
  id: string;
  orden: string;
  mac: string;
  vence: string;
  /** Cupo libre de la orden después de reservar */
  cupo_libre: number;
}

/** Dónde falló una placa */
export const EtapaFallaFabricaSchema = z.enum([
  'lectura',
  'factory_test',
  'firmware_seguro',
  'primer_arranque',
]);
export type EtapaFallaFabrica = z.infer<typeof EtapaFallaFabricaSchema>;

interface IPedidoInformeComunFabrica {
  /** El id de la orden */
  orden: string;
  mac: string;
  /** Cuándo terminó la placa, con el reloj de la PC */
  fecha: string;
  /** Hasta 1 MB, en bytes UTF-8 (Ajuste 4) */
  log?: string;
}

export interface IPedidoInformePassFabrica extends IPedidoInformeComunFabrica {
  resultado: 'PASS';
  /** La versión que mostró la placa al arrancar */
  firmware: string;
  /** La línea SUMMARY del factory test */
  resumen_test: string;
  /** Los controles del primer arranque que dieron bien */
  chequeo_seguridad: string[];
}

export interface IPedidoInformeFailFabrica extends IPedidoInformeComunFabrica {
  resultado: 'FAIL';
  etapa: EtapaFallaFabrica;
  motivo: string;
  /** Falta si la placa no llegó a terminar el factory test */
  resumen_test?: string;
}

/** POST /fabrica/v1/equipos */
export type IPedidoInformeFabrica =
  | IPedidoInformePassFabrica
  | IPedidoInformeFailFabrica;

/** Respuesta de POST /fabrica/v1/equipos (201 si es un alta nueva) y de GET /fabrica/v1/equipos/{mac} */
export interface IRespuestaEquipoFabrica {
  mac: string;
  registrado: boolean;
  /** null si no está dado de alta o si la orden es de otro fabricante */
  orden: string | null;
  fecha_alta: string | null;
  /** La reserva vigente en una orden del fabricante de la estación, si tiene */
  reserva: { id: string; orden: string; vence: string } | null;
}
