import { TestBed } from '@angular/core/testing';
import { BarraHoras } from './barra-horas';

describe('BarraHoras', () => {
  function dibujar(
    horas: {
      clase: number;
      otrasDocencia: number;
      investigacion: number;
      vinculacion: number;
      gestion: number;
    },
    horasSemanales: number,
    total: number,
  ) {
    const fixture = TestBed.createComponent(BarraHoras);
    fixture.componentRef.setInput('horas', horas);
    fixture.componentRef.setInput('horasSemanales', horasSemanales);
    fixture.componentRef.setInput('total', total);
    fixture.detectChanges();
    const barra = fixture.nativeElement as HTMLElement;
    const letras = (selector: string) =>
      Array.from(barra.querySelectorAll(selector)).map((c) => c.textContent?.trim() ?? '');
    return { barra, letras };
  }

  it('dibuja una casilla por hora semanal, con la letra de su actividad, y deja vacías las que faltan', () => {
    const { barra, letras } = dibujar(
      { clase: 10, otrasDocencia: 10, investigacion: 19, vinculacion: 0, gestion: 0 },
      40,
      39,
    );

    const casillas = letras('.dentro .casilla');
    expect(casillas).toHaveLength(40);
    expect(casillas.filter((l) => l === 'C')).toHaveLength(10);
    expect(casillas.filter((l) => l === 'O')).toHaveLength(10);
    expect(casillas.filter((l) => l === 'I')).toHaveLength(19);
    expect(casillas.at(-1)).toBe('');
    expect(barra.querySelectorAll('.casilla--vacia')).toHaveLength(1);
    expect(barra.querySelector('.limite')).toBeNull();
  });

  it('el número de casillas sale de las horas semanales que recibe', () => {
    const { letras } = dibujar(
      { clase: 6, otrasDocencia: 6, investigacion: 4, vinculacion: 3, gestion: 3 },
      22,
      22,
    );

    expect(letras('.dentro .casilla')).toHaveLength(22);
  });

  it('dibuja las horas que sobran después de la línea del límite', () => {
    const { barra, letras } = dibujar(
      { clase: 10, otrasDocencia: 10, investigacion: 21, vinculacion: 0, gestion: 0 },
      40,
      41,
    );

    expect(letras('.dentro .casilla')).toHaveLength(40);
    expect(barra.querySelector('.limite')).not.toBeNull();
    expect(letras('.exceso .casilla')).toEqual(['I']);
  });

  it('tiene una alternativa de texto y una leyenda con las mismas cifras', () => {
    const { barra } = dibujar(
      { clase: 10, otrasDocencia: 10, investigacion: 19, vinculacion: 0, gestion: 0 },
      40,
      39,
    );

    expect(barra.querySelector('[role="img"]')?.getAttribute('aria-label')).toBe(
      'Clase 10 h, otra docencia 10 h, investigación 19 h, vinculación 0 h, gestión 0 h. Total: 39 de 40 h.',
    );
    const leyenda = Array.from(barra.querySelectorAll('.leyenda li')).map((li) =>
      li.textContent?.replace(/\s+/g, ' ').trim(),
    );
    expect(leyenda).toEqual([
      'C Clase 10',
      'O Otra docencia 10',
      'I Investigación 19',
      'V Vinculación 0',
      'G Gestión 0',
    ]);
  });
});
