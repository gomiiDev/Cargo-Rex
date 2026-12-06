import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ListaDocentes } from './lista-docentes';

describe('ListaDocentes', () => {
  async function abrir() {
    TestBed.configureTestingModule({
      imports: [ListaDocentes],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    const fixture = TestBed.createComponent(ListaDocentes);
    fixture.detectChanges();
    return { fixture, http: TestBed.inject(HttpTestingController) };
  }

  async function responder(
    fixture: Awaited<ReturnType<typeof abrir>>['fixture'],
    http: HttpTestingController,
    cuerpo: object | string,
    opciones?: { status: number; statusText: string },
  ) {
    http.expectOne('/api/docentes').flush(cuerpo, opciones);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('muestra cada docente con etiquetas legibles y un enlace para corregirlo', async () => {
    const { fixture, http } = await abrir();
    const pagina = await responder(fixture, http, [
      {
        id: 4,
        identificacion: '1700000004',
        nombres: 'Luis',
        apellidos: 'Andrade',
        relacionLaboral: 'NO_TITULAR',
        dedicacion: 'MEDIO_TIEMPO',
      },
    ]);

    const celdas = Array.from(pagina.querySelectorAll('tbody tr td')).map((td) =>
      td.textContent?.trim(),
    );
    expect(celdas.slice(0, 4)).toEqual([
      '1700000004',
      'Andrade, Luis',
      'No titular',
      'Medio tiempo',
    ]);
    expect(pagina.textContent).not.toContain('MEDIO_TIEMPO');
    expect(pagina.querySelector('tbody a')?.getAttribute('href')).toBe('/docentes/4');
  });

  it('sin docentes lo indica y ofrece registrar el primero', async () => {
    const { fixture, http } = await abrir();
    const pagina = await responder(fixture, http, []);

    expect(pagina.querySelector('table')).toBeNull();
    expect(pagina.textContent).toContain('Todavía no hay docentes registrados');
    const enlaces = Array.from(pagina.querySelectorAll('a')).map((a) => a.textContent?.trim());
    expect(enlaces).toContain('Registrar el primer docente');
  });

  it('sin conexión muestra el aviso común y vuelve a pedir la lista al reintentar', async () => {
    const { fixture, http } = await abrir();
    const pagina = await responder(fixture, http, '', { status: 502, statusText: 'Bad Gateway' });

    expect(pagina.textContent).toContain('Sin conexión');
    pagina.querySelector<HTMLButtonElement>('app-aviso-error button')!.click();
    await responder(fixture, http, []);
    expect(pagina.textContent).toContain('Todavía no hay docentes registrados');
  });
});
