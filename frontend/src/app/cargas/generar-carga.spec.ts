import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HOY } from '../compartido/fechas';
import { CARGA_NO_VALIDA } from './carga-de-prueba';
import { GenerarCarga } from './generar-carga';

const DOCENTES = [
  { ...CARGA_NO_VALIDA.docente },
  {
    ...CARGA_NO_VALIDA.docente,
    id: 2,
    identificacion: '1700000004',
    nombres: 'Luis',
    apellidos: 'Andrade',
  },
];
const PERIODOS = [
  {
    id: 2,
    codigo: '2027-1',
    nombre: 'Abril - Agosto 2027',
    fechaInicio: '2027-04-01',
    fechaFin: '2027-08-31',
  },
  { ...CARGA_NO_VALIDA.periodo },
];

describe('GenerarCarga', () => {
  let fixture: ComponentFixture<GenerarCarga>;
  let http: HttpTestingController;

  async function abrir(docentes: object[] = DOCENTES, periodos: object[] = PERIODOS) {
    TestBed.configureTestingModule({
      imports: [GenerarCarga],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        { provide: HOY, useValue: () => new Date(2026, 11, 9) },
      ],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(GenerarCarga);
    fixture.detectChanges();
    http.expectOne('/api/docentes').flush(docentes);
    http.expectOne('/api/periodos').flush(periodos);
    await estable();
  }

  async function estable() {
    fixture.detectChanges();
    await fixture.whenStable();
  }

  function pagina() {
    return fixture.nativeElement as HTMLElement;
  }

  function formulario() {
    return (
      fixture.componentInstance as unknown as {
        formulario: { value: object; patchValue(v: object): void };
      }
    )['formulario'];
  }

  async function opcionesDe(etiqueta: string) {
    const campo = Array.from(pagina().querySelectorAll('mat-form-field')).find(
      (c) => c.querySelector('mat-label')?.textContent?.trim() === etiqueta,
    )!;
    const selector = campo.querySelector<HTMLElement>('mat-select')!;
    selector.click();
    await estable();
    const panel = document.getElementById(selector.getAttribute('aria-controls')!)!;
    const opciones = Array.from(panel.querySelectorAll('mat-option')).map((o) =>
      o.textContent?.trim(),
    );
    selector.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await estable();
    return opciones;
  }

  function boton() {
    return pagina().querySelector<HTMLButtonElement>('button[type="submit"]')!;
  }

  async function generar() {
    boton().click();
    await estable();
    return http.expectOne({ method: 'POST', url: '/api/cargas-horarias' });
  }

  async function responder(
    peticion: ReturnType<HttpTestingController['expectOne']>,
    cuerpo: object,
    status: number,
    statusText: string,
  ) {
    peticion.flush(cuerpo, { status, statusText });
    await estable();
  }

  function zonaResultado() {
    const zona = pagina().querySelector('.zona-resultado')!;
    expect(zona.getAttribute('aria-live')).toBe('polite');
    return zona;
  }

  it('ofrece los docentes por nombre e identificación y propone el periodo de hoy', async () => {
    await abrir();

    expect(await opcionesDe('Docente')).toEqual([
      'Pérez, Ana · 1700000009',
      'Andrade, Luis · 1700000004',
    ]);
    expect(await opcionesDe('Periodo')).toEqual(['2027-1', '2026-2']);
    expect(formulario().value).toEqual({ docenteId: null, periodoId: 1 });
  });

  it('sin docente elegido no envía nada', async () => {
    await abrir();

    boton().click();
    await estable();

    http.expectNone('/api/cargas-horarias');
    expect(pagina().textContent).toContain('Es obligatorio.');
  });

  it('genera con una sola petición y anuncia el resultado; la sombra pasa del botón al resultado', async () => {
    await abrir();
    formulario().patchValue({ docenteId: 1 });
    expect(boton().classList).toContain('con-sombra');

    const peticion = await generar();
    expect(peticion.request.body).toEqual({ docenteId: 1, periodoId: 1 });
    await responder(peticion, CARGA_NO_VALIDA, 201, 'Created');

    expect(zonaResultado().querySelector('h2')?.textContent?.trim()).toBe('No válida');
    expect(zonaResultado().textContent).toContain('Falta 1 hora para llegar a 40');
    expect(zonaResultado().textContent).not.toContain('Se sustituyó');
    expect(boton().classList).not.toContain('con-sombra');
    expect(pagina().querySelectorAll('.con-sombra')).toHaveLength(1);
  });

  it('avisa si la API sustituyó una carga anterior (200)', async () => {
    await abrir();
    formulario().patchValue({ docenteId: 1 });

    await responder(await generar(), CARGA_NO_VALIDA, 200, 'OK');

    expect(zonaResultado().textContent).toContain('Se sustituyó por esta.');
  });

  it('muestra el 422 como «No se pudo generar», nunca como «No válida»', async () => {
    await abrir();
    formulario().patchValue({ docenteId: 1 });

    await responder(
      await generar(),
      {
        title: 'No se pudo generar',
        status: 422,
        detail: 'Faltan las horas de investigación y gestión',
      },
      422,
      'Unprocessable Content',
    );

    expect(zonaResultado().querySelector('h2')?.textContent?.trim()).toBe('No se pudo generar');
    expect(zonaResultado().textContent).toContain('Faltan las horas de investigación y gestión');
    expect(zonaResultado().textContent).not.toContain('No válida');
    expect(pagina().querySelector('app-aviso-error')).toBeNull();
  });

  it('los demás errores usan el aviso común', async () => {
    await abrir();
    formulario().patchValue({ docenteId: 1 });

    (await generar()).flush('', { status: 502, statusText: 'Bad Gateway' });
    await estable();

    expect(pagina().querySelector('app-aviso-error')?.textContent).toContain('Sin conexión');
    expect(zonaResultado().textContent?.trim()).toBe('');
  });

  it('al cambiar la selección borra el resultado anterior', async () => {
    await abrir();
    formulario().patchValue({ docenteId: 1 });
    await responder(await generar(), CARGA_NO_VALIDA, 201, 'Created');

    formulario().patchValue({ docenteId: 2 });
    await estable();

    expect(zonaResultado().textContent?.trim()).toBe('');
    expect(boton().classList).toContain('con-sombra');
  });

  it('sin docentes ni periodos enlaza a su registro', async () => {
    await abrir([], []);

    expect(pagina().querySelector('form')).toBeNull();
    const enlaces = Array.from(pagina().querySelectorAll('a')).map((a) => [
      a.textContent?.trim(),
      a.getAttribute('href'),
    ]);
    expect(enlaces).toEqual([
      ['Registrar docente', '/docentes/nuevo'],
      ['Registrar periodo', '/periodos/nuevo'],
    ]);
  });
});
