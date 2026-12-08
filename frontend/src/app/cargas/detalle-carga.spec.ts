import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { CARGA_NO_VALIDA } from './carga-de-prueba';
import { DetalleCarga } from './detalle-carga';

describe('DetalleCarga', () => {
  let harness: RouterTestingHarness;
  let http: HttpTestingController;

  async function abrir(
    url: string,
    cuerpo: object,
    opciones?: { status: number; statusText: string },
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter(
          [{ path: 'cargas/:id', component: DetalleCarga }],
          withComponentInputBinding(),
        ),
      ],
    });
    http = TestBed.inject(HttpTestingController);
    harness = await RouterTestingHarness.create(url);
    const id = url.split('/')[2].split('?')[0];
    http.expectOne(`/api/cargas-horarias/${id}`).flush(cuerpo, opciones);
    harness.detectChanges();
    await harness.fixture.whenStable();
    return harness.routeNativeElement!;
  }

  it('muestra el mismo resultado que al generar la carga', async () => {
    const pagina = await abrir('/cargas/1', CARGA_NO_VALIDA);

    expect(pagina.querySelector('h1')?.textContent).toBe('Detalle de la carga');
    expect(pagina.querySelector('app-resultado-carga h2')?.textContent?.trim()).toBe('No válida');
    expect(pagina.textContent).toContain('Falta 1 hora para llegar a 40');
    expect(pagina.textContent).not.toContain('Se sustituyó');
  });

  it('vuelve a la lista con los mismos filtros', async () => {
    const pagina = await abrir('/cargas/1?docenteId=1&periodoId=1', CARGA_NO_VALIDA);

    const volver = Array.from(pagina.querySelectorAll('a')).find(
      (a) => a.textContent?.trim() === 'Volver a las cargas',
    );
    expect(volver?.getAttribute('href')).toBe('/cargas?docenteId=1&periodoId=1');
  });

  it('si la carga no existe, lo indica y enlaza a la lista', async () => {
    const pagina = await abrir(
      '/cargas/999',
      { title: 'No encontrado', status: 404, detail: 'No existe la carga horaria 999' },
      { status: 404, statusText: 'Not Found' },
    );

    const aviso = pagina.querySelector('app-aviso-error')!;
    expect(aviso.textContent).toContain('No existe la carga horaria 999');
    expect(aviso.querySelector('a')?.getAttribute('href')).toBe('/cargas');
    expect(pagina.querySelector('app-resultado-carga')).toBeNull();
  });
});
