import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { components } from '../api/tipos';

export type Periodo = components['schemas']['RespuestaPeriodo'];
export type DatosPeriodo = components['schemas']['DatosPeriodo'];

const RUTA = '/api/periodos';

@Injectable({ providedIn: 'root' })
export class PeriodosApi {
  private readonly http = inject(HttpClient);

  /** Del más reciente al más antiguo. */
  listar() {
    return this.http.get<Periodo[]>(RUTA);
  }

  registrar(datos: DatosPeriodo) {
    return this.http.post<Periodo>(RUTA, datos);
  }
}
