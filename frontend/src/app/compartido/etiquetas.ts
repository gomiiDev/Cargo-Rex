import { components } from '../api/tipos';

export type RelacionLaboral = components['schemas']['RespuestaDocente']['relacionLaboral'];
export type Dedicacion = components['schemas']['RespuestaDocente']['dedicacion'];

/** Nombres de docs/reglas-negocio.md. Si la API añade un valor, TypeScript exige su etiqueta. */
export const RELACIONES_LABORALES: Readonly<Record<RelacionLaboral, string>> = {
  TITULAR: 'Titular',
  NO_TITULAR: 'No titular',
};

export const DEDICACIONES: Readonly<Record<Dedicacion, string>> = {
  TIEMPO_COMPLETO: 'Tiempo completo',
  MEDIO_TIEMPO: 'Medio tiempo',
  POR_HORAS: 'Por horas',
};

/** Pares valor-etiqueta, en el orden de declaración, para los selectores. */
export function opciones<T extends string>(etiquetas: Readonly<Record<T, string>>) {
  return (Object.entries(etiquetas) as [T, string][]).map(([valor, etiqueta]) => ({
    valor,
    etiqueta,
  }));
}
