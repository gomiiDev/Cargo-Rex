import { FormControl, FormGroup } from '@angular/forms';
import { asignarErroresDeCampo } from './errores-de-campo';

describe('asignarErroresDeCampo', () => {
  function formulario() {
    return new FormGroup({ identificacion: new FormControl(''), nombres: new FormControl('') });
  }

  it('pone cada mensaje de la API en su control y lo marca como tocado', () => {
    const form = formulario();

    const asignado = asignarErroresDeCampo(form, {
      tipo: 'campos',
      mensaje: 'Revise los campos indicados',
      campos: { nombres: ['es obligatorio'] },
    });

    expect(asignado).toBe(true);
    expect(form.controls.nombres.errors).toEqual({ api: 'es obligatorio' });
    expect(form.controls.nombres.touched).toBe(true);
  });

  it('pone el conflicto en el control indicado', () => {
    const form = formulario();

    const asignado = asignarErroresDeCampo(
      form,
      { tipo: 'conflicto', mensaje: 'Ya existe un docente con la identificación 1700000004' },
      'identificacion',
    );

    expect(asignado).toBe(true);
    expect(form.controls.identificacion.errors).toEqual({
      api: 'Ya existe un docente con la identificación 1700000004',
    });
  });

  it('no asigna los demás errores, ni los campos que no están en el formulario', () => {
    const form = formulario();

    expect(asignarErroresDeCampo(form, { tipo: 'sin-conexion', mensaje: 'Sin conexión' })).toBe(
      false,
    );
    expect(
      asignarErroresDeCampo(form, {
        tipo: 'campos',
        mensaje: 'Revise los campos indicados',
        campos: { otro: ['no es válido'] },
      }),
    ).toBe(false);
  });
});
