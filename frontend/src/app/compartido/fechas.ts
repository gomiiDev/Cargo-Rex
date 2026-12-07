import { formatDate } from '@angular/common';
import { InjectionToken, Injectable, Provider } from '@angular/core';
import { DateAdapter, MAT_DATE_LOCALE, provideNativeDateAdapter } from '@angular/material/core';
import { NativeDateAdapter } from '@angular/material/core';
import { MatDatepickerIntl } from '@angular/material/datepicker';
import { CONFIGURACION_REGIONAL } from './configuracion-regional';

// Las fechas sin hora de la API son texto AAAA-MM-DD. new Date('2026-10-01') las lee en UTC y en Ecuador
// muestra el día anterior: aquí se crean siempre con el año, el mes y el día locales.

const TEXTO_FECHA = /^(\d{4})-(\d{2})-(\d{2})$/;
const DIA_MES_ANIO = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/;

export function deTextoFecha(texto: string): Date {
  const [, anio, mes, dia] = TEXTO_FECHA.exec(texto) ?? [];
  return new Date(Number(anio), Number(mes) - 1, Number(dia));
}

export function aTextoFecha(fecha: Date): string {
  const mes = String(fecha.getMonth() + 1).padStart(2, '0');
  const dia = String(fecha.getDate()).padStart(2, '0');
  return `${fecha.getFullYear()}-${mes}-${dia}`;
}

/** Fecha de hoy en el navegador. Las pruebas la sustituyen para fijar el día. */
export const HOY = new InjectionToken<() => Date>('HOY', { factory: () => () => new Date() });

/** Hoy como texto AAAA-MM-DD, con el año, mes y día locales. */
export function hoyEnTexto(hoy: () => Date = () => new Date()): string {
  return aTextoFecha(hoy());
}

/** La fecha AAAA-MM-DD está entre `desde` y `hasta`, ambas incluidas. Compara los textos. */
export function vigenteEn(fecha: string, desde: string, hasta: string): boolean {
  return desde <= fecha && fecha <= hasta;
}

/** Fecha AAAA-MM-DD en el formato de Ecuador: 01/10/2026. */
export function fechaLegible(texto: string): string {
  return formatDate(deTextoFecha(texto), 'dd/MM/yyyy', CONFIGURACION_REGIONAL);
}

/** Adaptador del calendario de Material que lee las fechas escritas como día/mes/año o AAAA-MM-DD. */
@Injectable()
export class AdaptadorFechaEcuador extends NativeDateAdapter {
  override parse(valor: unknown, formato: object): Date | null {
    if (typeof valor !== 'string') {
      return super.parse(valor, formato);
    }
    const texto = valor.trim();
    if (!texto) {
      return null;
    }
    const diaMesAnio = DIA_MES_ANIO.exec(texto);
    if (diaMesAnio) {
      return this.fecha(Number(diaMesAnio[3]), Number(diaMesAnio[2]), Number(diaMesAnio[1]));
    }
    const anioMesDia = TEXTO_FECHA.exec(texto);
    if (anioMesDia) {
      return this.fecha(Number(anioMesDia[1]), Number(anioMesDia[2]), Number(anioMesDia[3]));
    }
    return this.invalid();
  }

  /** Fecha local, o no válida si el día no existe (31/2). */
  private fecha(anio: number, mes: number, dia: number): Date {
    const fecha = new Date(anio, mes - 1, dia);
    return fecha.getFullYear() === anio && fecha.getMonth() === mes - 1 && fecha.getDate() === dia
      ? fecha
      : this.invalid();
  }
}

/** Textos del calendario de Material en español. */
@Injectable()
export class TextosCalendario extends MatDatepickerIntl {
  override calendarLabel = 'Calendario';
  override openCalendarLabel = 'Abrir el calendario';
  override closeCalendarLabel = 'Cerrar el calendario';
  override prevMonthLabel = 'Mes anterior';
  override nextMonthLabel = 'Mes siguiente';
  override prevYearLabel = 'Año anterior';
  override nextYearLabel = 'Año siguiente';
  override prevMultiYearLabel = 'Años anteriores';
  override nextMultiYearLabel = 'Años siguientes';
  override switchToMonthViewLabel = 'Elegir el día';
  override switchToMultiYearViewLabel = 'Elegir el mes y el año';
}

/** Proveedores del calendario: fechas locales de Ecuador, escritas como día/mes/año. */
export function proveerCalendario(): Provider[] {
  return [
    provideNativeDateAdapter(),
    { provide: DateAdapter, useClass: AdaptadorFechaEcuador },
    { provide: MAT_DATE_LOCALE, useValue: CONFIGURACION_REGIONAL },
    { provide: MatDatepickerIntl, useClass: TextosCalendario },
  ];
}
