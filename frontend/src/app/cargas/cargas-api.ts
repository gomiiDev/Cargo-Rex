import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map } from 'rxjs';
import { components } from '../api/tipos';

export type CargaHoraria = components['schemas']['RespuestaCargaHoraria'];
export type PeticionCarga = components['schemas']['PeticionCargaHoraria'];

/** Carga generada y si sustituyó a otra del mismo docente y periodo. */
export interface CargaGenerada {
  carga: CargaHoraria;
  sustituida: boolean;
}

/** Filtros de la lista, tal como están en la dirección. */
export interface FiltrosCarga {
  docenteId?: string;
  periodoId?: string;
}

const RUTA = '/api/cargas-horarias';

@Injectable({ providedIn: 'root' })
export class CargasApi {
  private readonly http = inject(HttpClient);

  /** La API responde 201 si la carga es nueva y 200 si sustituye a otra; el cuerpo es el mismo. */
  generar(peticion: PeticionCarga) {
    return this.http
      .post<CargaHoraria>(RUTA, peticion, { observe: 'response' })
      .pipe(map((respuesta) => ({ carga: respuesta.body!, sustituida: respuesta.status === 200 })));
  }

  /** Ordenadas por periodo (el más reciente primero) y por docente. Sin filtros, todas. */
  buscar(filtros: FiltrosCarga) {
    let params = new HttpParams();
    for (const [nombre, valor] of Object.entries(filtros)) {
      if (valor) {
        params = params.set(nombre, valor);
      }
    }
    return this.http.get<CargaHoraria[]>(RUTA, { params });
  }

  obtener(id: number | string) {
    return this.http.get<CargaHoraria>(`${RUTA}/${id}`);
  }
}
