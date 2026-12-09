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

export type Actividad = keyof components['schemas']['HorasPorActividad'];

/** Actividades de una carga, en el orden en que se muestran. La letra distingue las casillas sin color. */
export const ACTIVIDADES: readonly { clave: Actividad; etiqueta: string; letra: string }[] = [
  { clave: 'clase', etiqueta: 'Clase', letra: 'C' },
  { clave: 'otrasDocencia', etiqueta: 'Otra docencia', letra: 'O' },
  { clave: 'investigacion', etiqueta: 'Investigación', letra: 'I' },
  { clave: 'vinculacion', etiqueta: 'Vinculación', letra: 'V' },
  { clave: 'gestion', etiqueta: 'Gestión', letra: 'G' },
];
