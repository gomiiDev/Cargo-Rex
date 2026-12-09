import { HttpErrorResponse } from '@angular/common/http';
import { components } from '../../api/tipos';

type Problema = components['schemas']['Problema'];

/** Los seis casos de error que distingue la aplicación (specs/007-base-angular/data-model.md). */
export type ErrorApi =
  | {
      readonly tipo: 'campos';
      readonly mensaje: string;
      readonly campos: Readonly<Record<string, string[]>>;
    }
  | {
      readonly tipo: 'general' | 'no-encontrado' | 'conflicto' | 'no-procesable' | 'sin-conexion';
      readonly mensaje: string;
    };

export type TipoErrorApi = ErrorApi['tipo'];

const SIN_CONEXION =
  'No hay conexión con el servidor. Compruebe que el backend está en marcha y vuelva a intentarlo.';
const RESPUESTA_INESPERADA = 'La respuesta del servidor no es la esperada. Vuelva a intentarlo.';

/** Único punto que traduce un error de la API. Los mensajes de la API se muestran sin reescribirlos. */
export function traducirError(error: unknown): ErrorApi {
  if (!(error instanceof HttpErrorResponse)) {
    return { tipo: 'general', mensaje: RESPUESTA_INESPERADA };
  }
  const problema = esProblema(error.error) ? error.error : null;
  if (!problema) {
    // Sin respuesta (0) o el proxy de desarrollo sin backend (502-504).
    return [0, 502, 503, 504].includes(error.status)
      ? { tipo: 'sin-conexion', mensaje: SIN_CONEXION }
      : { tipo: 'general', mensaje: RESPUESTA_INESPERADA };
  }
  const mensaje = problema.detail;
  switch (error.status) {
    case 400:
      return problema.errores?.length
        ? { tipo: 'campos', mensaje, campos: agruparPorCampo(problema.errores) }
        : { tipo: 'general', mensaje };
    case 404:
      return { tipo: 'no-encontrado', mensaje };
    case 409:
      return { tipo: 'conflicto', mensaje };
    case 422:
      return { tipo: 'no-procesable', mensaje };
    default:
      return { tipo: 'general', mensaje };
  }
}

/** Mensajes de la API para un campo del formulario; vacío si el campo no tiene errores. */
export function mensajesDeCampo(error: ErrorApi | null, campo: string): string[] {
  return error?.tipo === 'campos' ? (error.campos[campo] ?? []) : [];
}

function esProblema(cuerpo: unknown): cuerpo is Problema {
  return (
    typeof cuerpo === 'object' &&
    cuerpo !== null &&
    typeof (cuerpo as Problema).detail === 'string' &&
    typeof (cuerpo as Problema).status === 'number'
  );
}

function agruparPorCampo(
  errores: components['schemas']['ErrorDeCampo'][],
): Record<string, string[]> {
  const campos: Record<string, string[]> = {};
  for (const { campo, mensaje } of errores) {
    (campos[campo] ??= []).push(mensaje);
  }
  return campos;
}
