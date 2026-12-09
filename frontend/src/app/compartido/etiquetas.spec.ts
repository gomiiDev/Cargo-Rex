import { DEDICACIONES, opciones, RELACIONES_LABORALES } from './etiquetas';

describe('etiquetas', () => {
  it('da nombres legibles a las relaciones laborales y a las dedicaciones', () => {
    expect(RELACIONES_LABORALES.NO_TITULAR).toBe('No titular');
    expect(DEDICACIONES.TIEMPO_COMPLETO).toBe('Tiempo completo');
    expect(DEDICACIONES.POR_HORAS).toBe('Por horas');
  });

  it('ofrece las opciones de un selector en orden, para los seis regímenes', () => {
    expect(opciones(RELACIONES_LABORALES)).toEqual([
      { valor: 'TITULAR', etiqueta: 'Titular' },
      { valor: 'NO_TITULAR', etiqueta: 'No titular' },
    ]);
    expect(opciones(DEDICACIONES).map((opcion) => opcion.etiqueta)).toEqual([
      'Tiempo completo',
      'Medio tiempo',
      'Por horas',
    ]);
  });
});
