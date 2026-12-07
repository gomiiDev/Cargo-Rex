import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { FormularioPeriodo } from './formulario-periodo';

describe('FormularioPeriodo', () => {
  let fixture: ComponentFixture<FormularioPeriodo>;
  let http: HttpTestingController;
  let navegar: ReturnType<typeof vi.spyOn>;

  async function abrir() {
    TestBed.configureTestingModule({
      imports: [FormularioPeriodo],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    navegar = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    fixture = TestBed.createComponent(FormularioPeriodo);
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
    input.dispatchEvent(new Event('change'));
    input.dispatchEvent(new Event('blur'));
  }

  function rellenar(inicio = '1/10/2026', fin = '28/2/2027') {
    escribir('codigo', '2026-2');
    escribir('nombre', 'Octubre 2026 - Febrero 2027');
    escribir('fechaInicio', inicio);
    escribir('fechaFin', fin);
  }

  async function enviar() {
    pagina().querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
    fixture.detectChanges();
    await fixture.whenStable();
  }

  function errorDe(etiqueta: string) {
    const campo = Array.from(pagina().querySelectorAll('mat-form-field')).find(
      (c) => c.querySelector('mat-label')?.textContent?.trim() === etiqueta,
    );
    return campo?.querySelector('mat-error')?.textContent?.trim() ?? '';
  }

  async function responder(cuerpo: object, status: number, statusText: string) {
    http.expectOne('/api/periodos').flush(cuerpo, { status, statusText });
    fixture.detectChanges();
    await fixture.whenStable();
  }

  it('envía las fechas escritas como día/mes/año en texto AAAA-MM-DD y vuelve a la lista', async () => {
    await abrir();
    expect(pagina().querySelector('h1')?.textContent).toBe('Registrar periodo');

    rellenar();
    await enviar();

    const peticion = http.expectOne({ method: 'POST', url: '/api/periodos' });
    expect(peticion.request.body).toEqual({
      codigo: '2026-2',
      nombre: 'Octubre 2026 - Febrero 2027',
      fechaInicio: '2026-10-01',
      fechaFin: '2027-02-28',
    });
    peticion.flush({ id: 2, ...peticion.request.body }, { status: 201, statusText: 'Created' });
    await fixture.whenStable();
    expect(navegar).toHaveBeenCalledWith(['/periodos']);
  });

  it('avisa junto a la fecha de fin si no es posterior a la de inicio, sin enviar nada', async () => {
    await abrir();
    rellenar('1/10/2026', '1/10/2026');

    await enviar();

    http.expectNone('/api/periodos');
    expect(errorDe('Fecha de fin')).toBe('Debe ser posterior a la fecha de inicio.');
  });

  it('comprueba obligatorios, longitudes y fechas no válidas en el cliente', async () => {
    await abrir();
    rellenar('31/2/2027', '');
    escribir('codigo', '1'.repeat(21));
    escribir('nombre', '');

    await enviar();

    http.expectNone('/api/periodos');
    expect(errorDe('Código')).toBe('No puede tener más de 20 caracteres.');
    expect(errorDe('Nombre')).toBe('Es obligatorio.');
    expect(errorDe('Fecha de inicio')).toBe('Escriba una fecha válida, por ejemplo 01/10/2026.');
    expect(errorDe('Fecha de fin')).toBe('Es obligatorio.');
  });

  it('muestra junto a cada campo los errores que devuelve la API', async () => {
    await abrir();
    rellenar();
    await enviar();

    await responder(
      {
        title: 'Datos no válidos',
        status: 400,
        detail: 'Revise los campos indicados',
        errores: [{ campo: 'fechaFin', mensaje: 'debe ser posterior a la fecha de inicio' }],
      },
      400,
      'Bad Request',
    );

    expect(errorDe('Fecha de fin')).toBe('debe ser posterior a la fecha de inicio');
    expect(navegar).not.toHaveBeenCalled();
  });

  it('muestra el código repetido junto al código', async () => {
    await abrir();
    rellenar();
    await enviar();

    await responder(
      { title: 'Conflicto', status: 409, detail: 'Ya existe un periodo con el código 2026-2' },
      409,
      'Conflict',
    );

    expect(errorDe('Código')).toBe('Ya existe un periodo con el código 2026-2');
  });
});
