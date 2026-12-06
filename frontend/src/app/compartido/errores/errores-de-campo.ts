import { FormGroup, ValidationErrors } from '@angular/forms';
import { ErrorApi } from './error-api';

/**
 * Pone los errores de campo de la API junto a sus controles, como error `api`. El conflicto (409) no trae
 * campos: su mensaje va al control `conflictoEn`. Devuelve `false` si el error no se pudo asignar entero y
 * hay que mostrarlo con el aviso común.
 */
export function asignarErroresDeCampo(
  formulario: FormGroup,
  error: ErrorApi,
  conflictoEn?: string,
): boolean {
  if (error.tipo === 'campos') {
    const campos = Object.entries(error.campos);
    if (!campos.every(([campo]) => formulario.get(campo))) {
      return false;
    }
    for (const [campo, mensajes] of campos) {
      marcar(formulario, campo, mensajes.join('. '));
    }
    return true;
  }
  if (error.tipo === 'conflicto' && conflictoEn && formulario.get(conflictoEn)) {
    marcar(formulario, conflictoEn, error.mensaje);
    return true;
  }
  return false;
}

/** Mensaje que se muestra bajo un control: el de la API o el de la validación en el cliente. */
export function mensajeDeControl(errores: ValidationErrors | null): string {
  if (!errores) {
    return '';
  }
  if (errores['api']) {
    return errores['api'];
  }
  if (errores['matDatepickerParse']) {
    return 'Escriba una fecha válida, por ejemplo 01/10/2026.';
  }
  if (errores['required']) {
    return 'Es obligatorio.';
  }
  if (errores['maxlength']) {
    return `No puede tener más de ${errores['maxlength'].requiredLength} caracteres.`;
  }
  if (errores['fechaPosterior']) {
    return `Debe ser posterior a la ${errores['fechaPosterior']}.`;
  }
  return 'No es válido.';
}

function marcar(formulario: FormGroup, campo: string, mensaje: string) {
  const control = formulario.get(campo)!;
  control.setErrors({ ...control.errors, api: mensaje });
  control.markAsTouched();
}
