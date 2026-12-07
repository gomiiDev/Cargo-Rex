import { CargaHoraria } from './cargas-api';

/** Carga de las pruebas: el ejemplo de la sección 6 del traspaso (docente 1700000009). */
export const CARGA_NO_VALIDA: CargaHoraria = {
  id: 1,
  docente: {
    id: 1,
    identificacion: '1700000009',
    nombres: 'Ana',
    apellidos: 'Pérez',
    relacionLaboral: 'TITULAR',
    dedicacion: 'TIEMPO_COMPLETO',
  },
  periodo: {
    id: 1,
    codigo: '2026-2',
    nombre: 'Octubre 2026 - Febrero 2027',
    fechaInicio: '2026-10-01',
    fechaFin: '2027-02-28',
  },
  horas: { clase: 10, otrasDocencia: 10, investigacion: 19, vinculacion: 0, gestion: 0 },
  total: 39,
  valida: false,
  incumplimientos: [{ regla: 'RN-03', mensaje: 'Falta 1 hora para llegar a 40' }],
  norma: 'ESPE-CA-RES-2026-017',
  umbrales: { horasSemanales: 40, claseMinimo: 8, claseMinimoReducido: 3, claseMaximo: 20 },
  generadaEn: '2026-12-09T15:04:05Z',
};
