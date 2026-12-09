import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HOY } from '../compartido/fechas';
import { ListaUmbrales } from './lista-umbrales';

// Cifras de prueba distintas de las reales: la pantalla muestra lo que responde la API.
const UMBRALES = [
  {
    relacionLaboral: 'NO_TITULAR',
    dedicacion: 'MEDIO_TIEMPO',
    vigenteDesde: '2027-01-01',
    vigenteHasta: '2027-12-31',
    norma: 'RES-2027-001',
    umbrales: { horasSemanales: 22, claseMinimo: 6, claseMinimoReducido: 2, claseMaximo: 12 },
  },
  {
    relacionLaboral: 'TITULAR',
    dedicacion: 'TIEMPO_COMPLETO',
    vigenteDesde: '2026-01-01',
    vigenteHasta: '2026-12-31',
    norma: 'RES-2026-017',
    umbrales: { horasSemanales: 41, claseMinimo: 9, claseMinimoReducido: 4, claseMaximo: 19 },
  },
];

describe('ListaUmbrales', () => {
  async function abrir(hoy = new Date(2026, 11, 9)) {
    TestBed.configureTestingModule({
      imports: [ListaUmbrales],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        { provide: HOY, useValue: () => hoy },
      ],
    });
    const fixture = TestBed.createComponent(ListaUmbrales);
    fixture.detectChanges();
    return { fixture, http: TestBed.inject(HttpTestingController) };
  }

  async function responder(
    fixture: Awaited<ReturnType<typeof abrir>>['fixture'],
    http: HttpTestingController,
    cuerpo: object | string,
    opciones?: { status: number; statusText: string },
  ) {
    http.expectOne('/api/umbrales').flush(cuerpo, opciones);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  function filas(pagina: HTMLElement) {
    return Array.from(pagina.querySelectorAll('tbody tr')).map((tr) =>
      Array.from(tr.querySelectorAll('td')).map((td) =>
        td.textContent?.replace(/\s+/g, ' ').trim(),
      ),
    );
  }

  it('muestra cada umbral con etiquetas, vigencia sin desfase, norma y las cifras de la API (RN-08)', async () => {
    const { fixture, http } = await abrir();
    const pagina = await responder(fixture, http, UMBRALES);

    expect(filas(pagina)).toEqual([
      [
        'No titular',
        'Medio tiempo',
        '01/01/2027 – 31/12/2027',
        'RES-2027-001',
        '22',
        '6',
        '2',
        '12',
      ],
      [
        'Titular',
        'Tiempo completo',
        '01/01/2026 – 31/12/2026 Vigente hoy',
        'RES-2026-017',
        '41',
        '9',
        '4',
        '19',
      ],
    ]);
    expect(pagina.querySelector('tbody a, tbody button')).toBeNull();
  });

  it('el último día de la vigencia sigue marcado como vigente', async () => {
    const { fixture, http } = await abrir(new Date(2026, 11, 31, 23, 59));
    const pagina = await responder(fixture, http, UMBRALES);

    expect(filas(pagina).map((f) => f[2]?.includes('Vigente hoy'))).toEqual([false, true]);
  });

  it('no marca los umbrales que terminaron ni los que aún no empiezan', async () => {
    const { fixture, http } = await abrir(new Date(2028, 0, 1));
    const pagina = await responder(fixture, http, UMBRALES);

    expect(pagina.textContent).not.toContain('Vigente hoy');
  });

  it('sin umbrales lo indica, sin ofrecer registrarlos', async () => {
    const { fixture, http } = await abrir();
    const pagina = await responder(fixture, http, []);

    expect(pagina.querySelector('table')).toBeNull();
    expect(pagina.textContent).toContain('No hay umbrales registrados');
    expect(pagina.querySelector('main a, .vacio a')).toBeNull();
  });

  it('sin conexión muestra el aviso común y vuelve a pedir la lista al reintentar', async () => {
    const { fixture, http } = await abrir();
    const pagina = await responder(fixture, http, '', { status: 502, statusText: 'Bad Gateway' });

    expect(pagina.textContent).toContain('Sin conexión');
    pagina.querySelector<HTMLButtonElement>('app-aviso-error button')!.click();
    await responder(fixture, http, []);
    expect(pagina.textContent).toContain('No hay umbrales registrados');
  });
});
