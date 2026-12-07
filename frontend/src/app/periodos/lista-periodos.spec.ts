import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ListaPeriodos } from './lista-periodos';

describe('ListaPeriodos', () => {
  async function abrir() {
    TestBed.configureTestingModule({
      imports: [ListaPeriodos],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    const fixture = TestBed.createComponent(ListaPeriodos);
    fixture.detectChanges();
    return { fixture, http: TestBed.inject(HttpTestingController) };
  }

  async function responder(
    fixture: Awaited<ReturnType<typeof abrir>>['fixture'],
    http: HttpTestingController,
    cuerpo: object | string,
    opciones?: { status: number; statusText: string },
  ) {
    http.expectOne('/api/periodos').flush(cuerpo, opciones);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('muestra los periodos en el orden de la API, con las fechas sin desfase y sin acciones', async () => {
    const { fixture, http } = await abrir();
    const pagina = await responder(fixture, http, [
      {
        id: 2,
        codigo: '2026-2',
        nombre: 'Octubre 2026 - Febrero 2027',
        fechaInicio: '2026-10-01',
        fechaFin: '2027-02-28',
      },
      {
        id: 1,
        codigo: '2026-1',
        nombre: 'Abril - Agosto 2026',
        fechaInicio: '2026-04-01',
        fechaFin: '2026-08-31',
      },
    ]);

    const filas = Array.from(pagina.querySelectorAll('tbody tr')).map((tr) =>
      Array.from(tr.querySelectorAll('td')).map((td) => td.textContent?.trim()),
    );
    expect(filas).toEqual([
      ['2026-2', 'Octubre 2026 - Febrero 2027', '01/10/2026', '28/02/2027'],
      ['2026-1', 'Abril - Agosto 2026', '01/04/2026', '31/08/2026'],
    ]);
    expect(pagina.querySelector('tbody a')).toBeNull();
  });

  it('sin periodos lo indica y ofrece registrar el primero', async () => {
    const { fixture, http } = await abrir();
    const pagina = await responder(fixture, http, []);

    expect(pagina.querySelector('table')).toBeNull();
    expect(pagina.textContent).toContain('Todavía no hay periodos registrados');
    const enlaces = Array.from(pagina.querySelectorAll('a')).map((a) => a.textContent?.trim());
    expect(enlaces).toContain('Registrar el primer periodo');
  });

  it('sin conexión muestra el aviso común y vuelve a pedir la lista al reintentar', async () => {
    const { fixture, http } = await abrir();
    const pagina = await responder(fixture, http, '', { status: 502, statusText: 'Bad Gateway' });

    expect(pagina.textContent).toContain('Sin conexión');
    pagina.querySelector<HTMLButtonElement>('app-aviso-error button')!.click();
    await responder(fixture, http, []);
    expect(pagina.textContent).toContain('Todavía no hay periodos registrados');
  });
});
