import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-pagina-no-encontrada',
  imports: [RouterLink],
  template: `
    <h1>Página no encontrada</h1>
    <p>La dirección que ha abierto no corresponde a ninguna pantalla.</p>
    <a routerLink="/">Volver a Generar carga</a>
  `,
  styles: `
    p {
      margin-block: 1rem 1.5rem;
    }
  `,
})
export class PaginaNoEncontrada {}
