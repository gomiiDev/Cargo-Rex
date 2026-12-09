import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { components } from '../api/tipos';

export type Umbral = components['schemas']['RespuestaUmbral'];

@Injectable({ providedIn: 'root' })
export class UmbralesApi {
  private readonly http = inject(HttpClient);

  /** Todos los umbrales, de la vigencia más reciente a la más antigua. */
  listar() {
    return this.http.get<Umbral[]>('/api/umbrales');
  }
}
