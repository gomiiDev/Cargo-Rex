import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  async function abrir(url: string) {
    TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes, withComponentInputBinding())],
    });
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl(url);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  function enlaces(pagina: HTMLElement) {
    return Array.from(pagina.querySelectorAll<HTMLAnchorElement>('nav a'));
  }

  it('muestra la navegación con las cinco secciones, en orden', async () => {
    const pagina = await abrir('/');

    expect(enlaces(pagina).map((enlace) => enlace.textContent?.trim())).toEqual([
      'Generar carga',
      'Cargas',
      'Docentes',
      'Periodos',
      'Umbrales',
    ]);
  });

  it('no tiene pantalla de acceso: el inicio es Generar carga', async () => {
    const pagina = await abrir('/');

    expect(pagina.querySelector('h1')?.textContent).toBe('Generar carga');
  });

  it.each([
    ['/', 'Generar carga'],
    ['/cargas', 'Cargas'],
    ['/cargas/7', 'Cargas'],
    ['/docentes', 'Docentes'],
    ['/docentes/nuevo', 'Docentes'],
    ['/periodos/nuevo', 'Periodos'],
    ['/umbrales', 'Umbrales'],
  ])('en %s marca como activa la sección %s, también con aria-current', async (url, seccion) => {
    const pagina = await abrir(url);

    const activas = enlaces(pagina).filter(
      (enlace) => enlace.getAttribute('aria-current') === 'page',
    );
    expect(activas.map((enlace) => enlace.textContent?.trim())).toEqual([seccion]);
    expect(activas[0].classList).toContain('activa');
  });

  it.each([
    ['/', 'Generar carga'],
    ['/cargas', 'Cargas guardadas'],
    ['/cargas/7', 'Detalle de la carga'],
    ['/docentes', 'Docentes'],
    ['/docentes/nuevo', 'Registrar docente'],
    ['/docentes/3', 'Corregir docente'],
    ['/periodos', 'Periodos académicos'],
    ['/periodos/nuevo', 'Registrar periodo'],
    ['/umbrales', 'Umbrales'],
  ])('la ruta %s muestra la pantalla «%s»', async (url, titulo) => {
    const pagina = await abrir(url);

    expect(pagina.querySelector('h1')?.textContent).toBe(titulo);
  });

  it('una dirección desconocida muestra «Página no encontrada» con un enlace al inicio', async () => {
    const pagina = await abrir('/no-existe');

    expect(pagina.querySelector('h1')?.textContent).toBe('Página no encontrada');
    const volver = pagina.querySelector<HTMLAnchorElement>('main a');
    expect(volver?.getAttribute('href')).toBe('/');
  });
});
