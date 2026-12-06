import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { FormularioDocente } from './formulario-docente';

const DATOS = {
  identificacion: '1700000004',
  nombres: 'Luis',
  apellidos: 'Andrade',
  relacionLaboral: 'TITULAR',
  dedicacion: 'TIEMPO_COMPLETO',
};

describe('FormularioDocente', () => {
  let fixture: ComponentFixture<FormularioDocente>;
  let http: HttpTestingController;
  let navegar: ReturnType<typeof vi.spyOn>;

  async function abrir(id?: string) {
    TestBed.configureTestingModule({
      imports: [FormularioDocente],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    navegar = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    fixture = TestBed.createComponent(FormularioDocente);
    if (id) {
      fixture.componentRef.setInput('id', id);
    }
    fixture.detectChanges();
    await fixture.whenStable();
  }

  function pagina() {
    return fixture.nativeElement as HTMLElement;
  }

  function escribir(campo: string, valor: string) {
    const input = pagina().querySelector<HTMLInputElement>(`input[formcontrolname="${campo}"]`)!;
    input.value = valor;
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new Event('blur'));
  }

  function elegir(campo: 'relacionLaboral' | 'dedicacion', valor: string) {
    (fixture.componentInstance as unknown as { formulario: { patchValue(v: object): void } })[
      'formulario'
    ].patchValue({ [campo]: valor });
  }

  function rellenar() {
    escribir('identificacion', DATOS.identificacion);
    escribir('nombres', DATOS.nombres);
    escribir('apellidos', DATOS.apellidos);
    elegir('relacionLaboral', DATOS.relacionLaboral);
    elegir('dedicacion', DATOS.dedicacion);
  }

  async function enviar() {
    pagina().querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
    fixture.detectChanges();
    await fixture.whenStable();
  }

  /** Mensaje de error del campo con esa etiqueta. */
  function errorDe(etiqueta: string) {
    const campo = Array.from(pagina().querySelectorAll('mat-form-field')).find(
      (c) => c.querySelector('mat-label')?.textContent?.trim() === etiqueta,
    );
    return campo?.querySelector('mat-error')?.textContent?.trim() ?? '';
  }

  describe('registrar', () => {
    it('envía los datos y vuelve a la lista', async () => {
      await abrir();
      expect(pagina().querySelector('h1')?.textContent).toBe('Registrar docente');

      rellenar();
      await enviar();

      const peticion = http.expectOne({ method: 'POST', url: '/api/docentes' });
      expect(peticion.request.body).toEqual(DATOS);
      peticion.flush({ id: 1, ...DATOS }, { status: 201, statusText: 'Created' });
      await fixture.whenStable();
      expect(navegar).toHaveBeenCalledWith(['/docentes']);
    });

    it('comprueba en el cliente los obligatorios y las longitudes, sin enviar nada', async () => {
      await abrir();
      rellenar();
      escribir('identificacion', '1'.repeat(21));
      escribir('nombres', '');

      await enviar();

      http.expectNone('/api/docentes');
      expect(errorDe('Identificación')).toBe('No puede tener más de 20 caracteres.');
      expect(errorDe('Nombres')).toBe('Es obligatorio.');
    });

    it('muestra junto a cada campo los errores que devuelve la API', async () => {
      await abrir();
      rellenar();
      await enviar();

      http.expectOne('/api/docentes').flush(
        {
          title: 'Datos no válidos',
          status: 400,
          detail: 'Revise los campos indicados',
          errores: [{ campo: 'apellidos', mensaje: 'no puede tener más de 100 caracteres' }],
        },
        { status: 400, statusText: 'Bad Request' },
      );
      fixture.detectChanges();
      await fixture.whenStable();

      expect(errorDe('Apellidos')).toBe('no puede tener más de 100 caracteres');
      expect(pagina().querySelector('app-aviso-error')).toBeNull();
      expect(navegar).not.toHaveBeenCalled();
    });

    it('muestra la identificación repetida junto a la identificación', async () => {
      await abrir();
      rellenar();
      await enviar();

      http.expectOne('/api/docentes').flush(
        {
          title: 'Conflicto',
          status: 409,
          detail: 'Ya existe un docente con la identificación 1700000004',
        },
        { status: 409, statusText: 'Conflict' },
      );
      fixture.detectChanges();
      await fixture.whenStable();

      expect(errorDe('Identificación')).toBe(
        'Ya existe un docente con la identificación 1700000004',
      );
    });

    it('sin conexión muestra el aviso común y conserva lo escrito', async () => {
      await abrir();
      rellenar();
      await enviar();

      http.expectOne('/api/docentes').flush('', { status: 502, statusText: 'Bad Gateway' });
      fixture.detectChanges();
      await fixture.whenStable();

      expect(pagina().querySelector('app-aviso-error')?.textContent).toContain('Sin conexión');
      expect(
        pagina().querySelector<HTMLInputElement>('input[formcontrolname="nombres"]')!.value,
      ).toBe('Luis');
    });
  });

  describe('corregir', () => {
    it('carga el docente, envía todos sus campos y vuelve a la lista', async () => {
      await abrir('4');
      http.expectOne('/api/docentes/4').flush({ id: 4, ...DATOS });
      fixture.detectChanges();
      await fixture.whenStable();

      expect(pagina().querySelector('h1')?.textContent).toBe('Corregir docente');
      expect(
        pagina().querySelector<HTMLInputElement>('input[formcontrolname="apellidos"]')!.value,
      ).toBe('Andrade');

      escribir('nombres', 'Luis Alberto');
      await enviar();

      const peticion = http.expectOne({ method: 'PUT', url: '/api/docentes/4' });
      expect(peticion.request.body).toEqual({ ...DATOS, nombres: 'Luis Alberto' });
      peticion.flush({ id: 4, ...DATOS, nombres: 'Luis Alberto' });
      await fixture.whenStable();
      expect(navegar).toHaveBeenCalledWith(['/docentes']);
    });

    it('si el docente no existe, lo indica y ofrece volver a la lista', async () => {
      await abrir('99');
      http
        .expectOne('/api/docentes/99')
        .flush(
          { title: 'No encontrado', status: 404, detail: 'No existe el docente 99' },
          { status: 404, statusText: 'Not Found' },
        );
      fixture.detectChanges();
      await fixture.whenStable();

      const aviso = pagina().querySelector('app-aviso-error')!;
      expect(aviso.textContent).toContain('No existe el docente 99');
      expect(aviso.querySelector('a')?.getAttribute('href')).toBe('/docentes');
      expect(pagina().querySelector('form')).toBeNull();
    });
  });
});
