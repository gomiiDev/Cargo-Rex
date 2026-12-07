import { TestBed } from '@angular/core/testing';
import { CARGA_NO_VALIDA } from './carga-de-prueba';
import { ResultadoCarga, ResultadoMostrado } from './resultado-carga';

describe('ResultadoCarga', () => {
  function mostrar(resultado: ResultadoMostrado) {
    const fixture = TestBed.createComponent(ResultadoCarga);
    fixture.componentRef.setInput('resultado', resultado);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  function texto(elemento: Element | null) {
    return elemento?.textContent?.replace(/\s+/g, ' ').trim();
  }

  it('una carga no válida dice «No válida», el total y cada regla incumplida con su mensaje (RN-03)', () => {
    const pagina = mostrar({ tipo: 'carga', carga: CARGA_NO_VALIDA, sustituida: false });

    expect(texto(pagina.querySelector('h2'))).toBe('No válida');
    expect(texto(pagina.querySelector('.total'))).toBe('39 de 40 h');
    expect(texto(pagina.querySelector('.incumplimientos li'))).toBe(
      'RN-03 Falta 1 hora para llegar a 40',
    );
    expect(texto(pagina.querySelector('.quien'))).toBe('Pérez, Ana · 1700000009 · Periodo 2026-2');
    expect(pagina.textContent).toContain('Validada con ESPE-CA-RES-2026-017');
    expect(pagina.querySelector('.resultado--no-valida.con-sombra')).not.toBeNull();
    expect(pagina.querySelector('app-barra-horas')).not.toBeNull();
    expect(pagina.textContent).not.toContain('Se sustituyó');
  });

  it('una carga válida dice «Válida» y no lista incumplimientos', () => {
    const pagina = mostrar({
      tipo: 'carga',
      carga: {
        ...CARGA_NO_VALIDA,
        horas: { clase: 10, otrasDocencia: 10, investigacion: 10, vinculacion: 4, gestion: 6 },
        total: 40,
        valida: true,
        incumplimientos: [],
      },
      sustituida: false,
    });

    expect(texto(pagina.querySelector('h2'))).toBe('Válida');
    expect(texto(pagina.querySelector('.total'))).toBe('40 de 40 h');
    expect(pagina.querySelector('.incumplimientos')).toBeNull();
    expect(pagina.querySelector('.resultado--valida')).not.toBeNull();
  });

  it('avisa si la carga sustituyó a otra', () => {
    const pagina = mostrar({ tipo: 'carga', carga: CARGA_NO_VALIDA, sustituida: true });

    expect(pagina.textContent).toContain(
      'Ya existía una carga de este docente en este periodo. Se sustituyó por esta.',
    );
  });

  it('una carga que no se pudo generar no se confunde con una no válida', () => {
    const pagina = mostrar({
      tipo: 'no-generada',
      mensaje: 'Faltan las horas de investigación y gestión',
    });

    expect(texto(pagina.querySelector('h2'))).toBe('No se pudo generar');
    expect(pagina.textContent).toContain('Faltan las horas de investigación y gestión');
    expect(pagina.textContent).toContain('No se guardó ninguna carga.');
    expect(pagina.textContent).not.toContain('No válida');
    expect(pagina.querySelector('.resultado--no-generada')).not.toBeNull();
  });
});
