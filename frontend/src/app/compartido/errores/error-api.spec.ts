import { HttpErrorResponse } from '@angular/common/http';
import { mensajesDeCampo, traducirError } from './error-api';

function respuesta(status: number, error: unknown = null) {
  return new HttpErrorResponse({ status, error });
}

describe('traducirError', () => {
  it('un 400 con errores es de campos y agrupa los mensajes por campo', () => {
    const error = traducirError(
      respuesta(400, {
        title: 'Datos no válidos',
        status: 400,
        detail: 'Revise los campos indicados',
        errores: [
          { campo: 'nombres', mensaje: 'es obligatorio' },
          { campo: 'identificacion', mensaje: 'debe tener 10 dígitos' },
          { campo: 'identificacion', mensaje: 'no es válida' },
        ],
      }),
    );

    expect(error).toEqual({
      tipo: 'campos',
      mensaje: 'Revise los campos indicados',
      campos: {
        nombres: ['es obligatorio'],
        identificacion: ['debe tener 10 dígitos', 'no es válida'],
      },
    });
    expect(mensajesDeCampo(error, 'identificacion')).toEqual([
      'debe tener 10 dígitos',
      'no es válida',
    ]);
    expect(mensajesDeCampo(error, 'apellidos')).toEqual([]);
  });

  it('un 400 sin errores es general y muestra el detalle de la API', () => {
    const error = traducirError(
      respuesta(400, {
        title: 'Datos no válidos',
        status: 400,
        detail: 'El cuerpo de la petición no se puede leer',
      }),
    );

    expect(error).toEqual({
      tipo: 'general',
      mensaje: 'El cuerpo de la petición no se puede leer',
    });
  });

  it.each([
    [404, 'no-encontrado', 'No existe el docente 99'],
    [409, 'conflicto', 'Ya existe un docente con la identificación 1700000001'],
    [422, 'no-procesable', 'Faltan los datos de investigación y gestión'],
  ])('un %i es %s y conserva el mensaje de la API', (status, tipo, detail) => {
    const error = traducirError(respuesta(status, { title: 'Error', status, detail }));

    expect(error).toEqual({ tipo, mensaje: detail });
  });

  it.each([0, 502, 503, 504])(
    'un estado %i sin respuesta de la API significa que no hay conexión',
    (status) => {
      const error = traducirError(respuesta(status, status === 0 ? null : ''));

      expect(error.tipo).toBe('sin-conexion');
      expect(error.mensaje).toContain('No hay conexión con el servidor');
    },
  );

  it('una respuesta sin el formato común es un error general', () => {
    const error = traducirError(respuesta(500, '<html>Error</html>'));

    expect(error).toEqual({
      tipo: 'general',
      mensaje: 'La respuesta del servidor no es la esperada. Vuelva a intentarlo.',
    });
  });

  it('un error que no viene de la API es general', () => {
    expect(traducirError(new Error('fallo')).tipo).toBe('general');
  });
});
