import { Component, input } from '@angular/core';
import { Route } from '@angular/router';

/** Pantalla que todavía no se ha construido: muestra solo su título. Cada issue la sustituye por la suya. */
@Component({
  selector: 'app-pagina-pendiente',
  template: `<h1>{{ titulo() }}</h1>`,
})
export class PaginaPendiente {
  readonly titulo = input.required<string>();
}

/** Ruta de una pantalla pendiente, con el título de la pestaña del navegador. */
export function rutaPendiente(path: string, titulo: string): Route {
  return {
    path,
    title: `${titulo} · Cargo-Rex`,
    data: { titulo },
    component: PaginaPendiente,
  };
}
