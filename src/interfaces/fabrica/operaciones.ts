import type { CodigoErrorFabrica } from './contrato';
import type {
  ICrearInformeFabrica,
  IEquipoFabrica,
  IOrdenFabricacion,
} from './entidades';

/**
 * Operaciones atómicas de seguridad-datos que usa seguridad-sirenas-fabrica. Van en una transacción que toca primero la
 * orden, para que dos pedidos simultáneos no superen el cupo. Sólo tipos.
 */

/** La estación ya se autenticó: la orden tiene que ser de este fabricante */
export interface IReservarEquipoFabrica {
  idOrden: string;
  idFabricante: string;
  mac: string;
  /** Para el evento `reserva`, que se guarda en la misma transacción */
  idEstacion: string;
  ip?: string;
  /** Cuánto dura la reserva */
  duracionS: number;
}

export type RechazoFabrica = Extract<
  CodigoErrorFabrica,
  | 'orden_no_encontrada'
  | 'orden_cerrada'
  | 'orden_sin_cupo'
  | 'mac_registrada'
  | 'mac_en_otra_orden'
>;

export type IResultadoReservaFabrica =
  | {
      resultado: 'nueva' | 'renovada';
      equipo: IEquipoFabrica;
      /** Con `avance` ya actualizado */
      orden: IOrdenFabricacion;
    }
  | { resultado: 'rechazada'; error: RechazoFabrica };

/** `rechazo` lo decide seguridad-datos */
export type IInformarEquipoFabrica = Omit<ICrearInformeFabrica, 'rechazo'>;

/**
 * - alta: PASS que dio de alta el equipo
 * - repetido: PASS de una MAC ya dada de alta en la orden; no consume cupo
 * - guardado: FAIL
 * - rechazado: PASS que no se pudo dar de alta. Un FAIL sólo se rechaza por `orden_no_encontrada`.
 */
export type IResultadoInformeFabrica =
  | { resultado: 'alta' | 'repetido' | 'guardado'; equipo: IEquipoFabrica }
  | { resultado: 'rechazado'; error: RechazoFabrica };
