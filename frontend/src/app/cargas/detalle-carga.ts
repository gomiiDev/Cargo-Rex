import { Component, inject, input, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AvisoError } from '../compartido/errores/aviso-error';
import { ErrorApi, traducirError } from '../compartido/errores/error-api';
import { CargasApi } from './cargas-api';
import { ResultadoCarga, ResultadoMostrado } from './resultado-carga';

/** Detalle de una carga guardada: el mismo resultado que al generarla. */
@Component({
  selector: 'app-detalle-carga',
  imports: [RouterLink, AvisoError, ResultadoCarga],
  template: `
    <a class="volver" routerLink="/cargas" queryParamsHandling="preserve">Volver a las cargas</a>
    <h1>Detalle de la carga</h1>

    @if (error(); as error) {
      <app-aviso-error [error]="error" enlaceLista="/cargas" (reintentar)="cargar()" />
    } @else if (resultado(); as resultado) {
      <app-resultado-carga [resultado]="resultado" />
    } @else {
      <p role="status">Cargando la carga…</p>
    }
  `,
  styles: `
    .volver {
      display: inline-block;
      margin-bottom: 1rem;
    }

    h1 {
      margin-bottom: 2rem;
    }
  `,
})
export class DetalleCarga implements OnInit {
  private readonly api = inject(CargasApi);

  /** Identificador de la ruta `/cargas/:id`. */
  readonly id = input.required<string>();

  protected readonly resultado = signal<ResultadoMostrado | null>(null);
  protected readonly error = signal<ErrorApi | null>(null);

  ngOnInit() {
    this.cargar();
  }

  protected cargar() {
    this.error.set(null);
    this.api.obtener(this.id()).subscribe({
      next: (carga) => this.resultado.set({ tipo: 'carga', carga, sustituida: false }),
      error: (error) => this.error.set(traducirError(error)),
    });
  }
}
