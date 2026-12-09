import { TestBed } from '@angular/core/testing';
import { MAT_DATE_LOCALE } from '@angular/material/core';
import {
  aTextoFecha,
  AdaptadorFechaEcuador,
  deTextoFecha,
  fechaLegible,
  hoyEnTexto,
  vigenteEn,
} from './fechas';

describe('fechas', () => {
  it('muestra una fecha sin hora sin desplazarla un día por la zona horaria', () => {
    expect(fechaLegible('2026-10-01')).toBe('01/10/2026');
    expect(fechaLegible('2027-02-28')).toBe('28/02/2027');
  });

  it('convierte entre texto AAAA-MM-DD y fecha local', () => {
    const fecha = deTextoFecha('2026-10-01');

    expect([fecha.getFullYear(), fecha.getMonth(), fecha.getDate()]).toEqual([2026, 9, 1]);
    expect(aTextoFecha(fecha)).toBe('2026-10-01');
    expect(aTextoFecha(new Date(2027, 1, 8, 23, 30))).toBe('2027-02-08');
  });

  it('da la fecha de hoy con el día local, también a última hora de la noche', () => {
    expect(hoyEnTexto(() => new Date(2026, 11, 31, 23, 45))).toBe('2026-12-31');
  });

  it('una vigencia incluye su primer y su último día', () => {
    expect(vigenteEn('2026-01-01', '2026-01-01', '2026-12-31')).toBe(true);
    expect(vigenteEn('2026-12-31', '2026-01-01', '2026-12-31')).toBe(true);
    expect(vigenteEn('2025-12-31', '2026-01-01', '2026-12-31')).toBe(false);
    expect(vigenteEn('2027-01-01', '2026-01-01', '2026-12-31')).toBe(false);
  });

  describe('AdaptadorFechaEcuador', () => {
    function adaptador() {
      TestBed.configureTestingModule({
        providers: [AdaptadorFechaEcuador, { provide: MAT_DATE_LOCALE, useValue: 'es-EC' }],
      });
      return TestBed.inject(AdaptadorFechaEcuador);
    }

    it('lee las fechas escritas como día/mes/año', () => {
      const fecha = adaptador().parse('1/10/2026', {})!;

      expect(aTextoFecha(fecha)).toBe('2026-10-01');
    });

    it('lee también el formato AAAA-MM-DD', () => {
      expect(aTextoFecha(adaptador().parse('2027-02-28', {})!)).toBe('2027-02-28');
    });

    it('marca como no válida una fecha imposible y deja vacío un texto vacío', () => {
      const fechas = adaptador();

      expect(fechas.isValid(fechas.parse('31/2/2027', {})!)).toBe(false);
      expect(fechas.isValid(fechas.parse('mañana', {})!)).toBe(false);
      expect(fechas.parse('', {})).toBeNull();
    });
  });
});
