import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { CARGA_NO_VALIDA } from './carga-de-prueba';
import { ListaCargas } from './lista-cargas';

const CARGA_VALIDA = {
  ...CARGA_NO_VALIDA,
  id: 2,
  docente: {
    ...CARGA_NO_VALIDA.docente,
    id: 2,
    identificacion: '1700000004',
    nombres: 'Luis',
    apellidos: 'Andrade',
  },
  total: 40,
  valida: true,
  incumplimientos: [],
};

describe('ListaCargas', () => {
  let harness: RouterTestingHarness;
  let http: HttpTestingController;

  async function abrir(url: string) {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([{ path: 'cargas', component: ListaCargas }], withComponentInputBinding()),
      ],
    });
    http = TestBed.inject(HttpTestingController);
    harness = await RouterTestingHarness.create(url);
    http.expectOne('/api/docentes').flush([CARGA_NO_VALIDA.docente, CARGA_VALIDA.docente]);
    http.expectOne('/api/periodos').flush([CARGA_NO_VALIDA.periodo]);
    await estable();
  }

  async function estable() {
    harness.detectChanges();
    await harness.fixture.whenStable();
  }

  async function responder(
    url: string,
    cuerpo: object | string,
    opciones?: { status: number; statusText: string },
  ) {
    http.expectOne(url).flush(cuerpo, opciones);
    await estable();
  }

  function pagina() {
    return harness.routeNativeElement!;
  }

  function filas() {
    return Array.from(pagina().querySelectorAll('tbody tr')).map((tr) =>
      Array.from(tr.querySelectorAll('td')).map((td) =>
        td.textContent?.replace(/\s+/g, ' ').trim(),
      ),
    );
  }

  it('muestra cada carga con docente, periodo, total y estado como texto, y enlaza a su detalle', async () => {
    await abrir('/cargas');
    await responder('/api/cargas-horarias', [CARGA_VALIDA, CARGA_NO_VALIDA]);

    expect(filas().map((f) => f.slice(0, 4))).toEqual([
      ['Andrade, Luis · 1700000004', '2026-2', '40 de 40 h', 'Válida'],
      ['Pérez, Ana · 1700000009', '2026-2', '39 de 40 h', 'No válida'],
    ]);
    expect(pagina().querySelector('tbody a')?.getAttribute('href')).toBe('/cargas/2');
  });

  it('sin cargas lo indica y enlaza a generar', async () => {
    await abrir('/cargas');
    await responder('/api/cargas-horarias', []);

    expect(
      Array.from(pagina().querySelectorAll('mat-select')).map((s) => s.textContent?.trim()),
    ).toEqual(['Todos los docentes', 'Todos los periodos']);

    expect(pagina().querySelector('table')).toBeNull();
    expect(pagina().textContent).toContain('Todavía no hay cargas guardadas');
    const enlace = Array.from(pagina().querySelectorAll('a')).find(
      (a) => a.textContent?.trim() === 'Generar carga',
    );
    expect(enlace?.getAttribute('href')).toBe('/');
  });

  it('lee los filtros de la dirección, los muestra elegidos y los envía a la API', async () => {
    await abrir('/cargas?docenteId=1&periodoId=1');
    await responder('/api/cargas-horarias?docenteId=1&periodoId=1', [CARGA_NO_VALIDA]);

    const elegidos = Array.from(pagina().querySelectorAll('mat-select')).map((s) =>
      s.textContent?.trim(),
    );
    expect(elegidos).toEqual(['Pérez, Ana · 1700000009', '2026-2']);
    expect(pagina().querySelector('tbody a')?.getAttribute('href')).toBe(
      '/cargas/1?docenteId=1&periodoId=1',
    );
  });

  it('al elegir un docente lo guarda en la dirección y vuelve a pedir la lista', async () => {
    await abrir('/cargas?periodoId=1');
    await responder('/api/cargas-horarias?periodoId=1', [CARGA_VALIDA, CARGA_NO_VALIDA]);

    const selector = pagina().querySelector<HTMLElement>('mat-select')!;
    selector.click();
    await estable();
    const panel = document.getElementById(selector.getAttribute('aria-controls')!)!;
    Array.from(panel.querySelectorAll<HTMLElement>('mat-option'))
      .find((o) => o.textContent?.includes('1700000009'))!
      .click();
    await estable();

    expect(TestBed.inject(Router).url).toBe('/cargas?periodoId=1&docenteId=1');
    expect(
      Array.from(pagina().querySelectorAll('mat-select')).map((s) => s.textContent?.trim()),
    ).toEqual(['Pérez, Ana · 1700000009', '2026-2']);
    await responder('/api/cargas-horarias?docenteId=1&periodoId=1', [CARGA_NO_VALIDA]);
    expect(filas()).toHaveLength(1);
  });

  it('con filtros sin resultados ofrece quitarlos', async () => {
    await abrir('/cargas?docenteId=2');
    await responder('/api/cargas-horarias?docenteId=2', []);

    expect(pagina().textContent).toContain('No hay cargas con estos filtros');
    const quitar = Array.from(pagina().querySelectorAll('button')).find(
      (b) => b.textContent?.trim() === 'Quitar los filtros',
    )!;
    quitar.click();
    await estable();

    expect(TestBed.inject(Router).url).toBe('/cargas');
    await responder('/api/cargas-horarias', [CARGA_NO_VALIDA]);
    expect(filas()).toHaveLength(1);
  });

  it('un filtro que la API rechaza o la falta de conexión se muestran con el aviso común', async () => {
    await abrir('/cargas?docenteId=abc');
    await responder(
      '/api/cargas-horarias?docenteId=abc',
      { title: 'Petición no válida', status: 400, detail: 'El parámetro docenteId no es válido' },
      { status: 400, statusText: 'Bad Request' },
    );

    expect(pagina().querySelector('app-aviso-error')?.textContent).toContain(
      'El parámetro docenteId no es válido',
    );
  });
});
