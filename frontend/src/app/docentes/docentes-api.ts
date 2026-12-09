import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { components } from '../api/tipos';

export type Docente = components['schemas']['RespuestaDocente'];
export type DatosDocente = components['schemas']['DatosDocente'];

const RUTA = '/api/docentes';

@Injectable({ providedIn: 'root' })
export class DocentesApi {
  private readonly http = inject(HttpClient);

  /** Ordenados por apellidos y nombres. */
  listar() {
    return this.http.get<Docente[]>(RUTA);
  }

  obtener(id: number) {
    return this.http.get<Docente>(`${RUTA}/${id}`);
  }

  registrar(datos: DatosDocente) {
    return this.http.post<Docente>(RUTA, datos);
  }

  /** Sustituye todos los datos del docente. */
  actualizar(id: number, datos: DatosDocente) {
    return this.http.put<Docente>(`${RUTA}/${id}`, datos);
  }
}
