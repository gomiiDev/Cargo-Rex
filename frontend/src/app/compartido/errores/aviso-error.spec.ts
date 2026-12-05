import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AvisoError } from './aviso-error';
import { ErrorApi } from './error-api';

describe('AvisoError', () => {
  function mostrar(error: ErrorApi, enlaceLista?: string) {
    TestBed.configureTestingModule({ imports: [AvisoError], providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(AvisoError);
    fixture.componentRef.setInput('error', error);
    if (enlaceLista) {
      fixture.componentRef.setInput('enlaceLista', enlaceLista);
    }
    fixture.detectChanges();
    return { fixture, aviso: fixture.nativeElement as HTMLElement };
  }

  it.each([
    [{ tipo: 'campos', mensaje: 'Revise los campos indicados', campos: {} }, 'Revise los datos'],
    [
      { tipo: 'general', mensaje: 'El cuerpo no se puede leer' },
      'No se pudo completar la operación',
    ],
    [{ tipo: 'no-encontrado', mensaje: 'No existe el docente 99' }, 'No encontrado'],
    [{ tipo: 'conflicto', mensaje: 'Ya existe un docente' }, 'Ya existe'],
    [{ tipo: 'no-procesable', mensaje: 'Faltan datos de investigación' }, 'No se pudo generar'],
    [{ tipo: 'sin-conexion', mensaje: 'No hay conexión con el servidor.' }, 'Sin conexión'],
  ] as [ErrorApi, string][])('el error %o se titula «%s» y muestra el mensaje', (error, titulo) => {
    const { aviso } = mostrar(error);

    const alerta = aviso.querySelector('[role="alert"]');
    expect(alerta?.querySelector('.aviso__titulo')?.textContent?.trim()).toBe(titulo);
    expect(alerta?.textContent).toContain(error.mensaje);
  });

  it('un error que no se pudo generar nunca se presenta como «no válida»', () => {
    const { aviso } = mostrar({ tipo: 'no-procesable', mensaje: 'Faltan datos' });

    expect(aviso.textContent?.toLowerCase()).not.toContain('no válida');
  });

  it('sin conexión ofrece reintentar y avisa al pulsarlo', () => {
    const { fixture, aviso } = mostrar({ tipo: 'sin-conexion', mensaje: 'No hay conexión.' });
    let reintentos = 0;
    fixture.componentInstance.reintentar.subscribe(() => reintentos++);

    aviso.querySelector<HTMLButtonElement>('button')!.click();

    expect(aviso.querySelector('button')?.textContent?.trim()).toBe('Reintentar');
    expect(reintentos).toBe(1);
  });

  it('los demás errores no ofrecen reintentar', () => {
    const { aviso } = mostrar({ tipo: 'conflicto', mensaje: 'Ya existe' });

    expect(aviso.querySelector('button')).toBeNull();
  });

  it('no encontrado ofrece volver a la lista', () => {
    const { aviso } = mostrar({ tipo: 'no-encontrado', mensaje: 'No existe' }, '/docentes');

    const enlace = aviso.querySelector<HTMLAnchorElement>('a');
    expect(enlace?.textContent?.trim()).toBe('Volver a la lista');
    expect(enlace?.getAttribute('href')).toBe('/docentes');
  });
});
