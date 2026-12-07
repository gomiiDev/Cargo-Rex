import { HttpClient } from '@angular/common/http';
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
}
