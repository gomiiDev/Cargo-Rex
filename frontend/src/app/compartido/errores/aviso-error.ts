import { Component, computed, input, output } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { ErrorApi, TipoErrorApi } from './error-api';

const TITULOS: Record<TipoErrorApi, string> = {
  campos: 'Revise los datos',
  general: 'No se pudo completar la operación',
  'no-encontrado': 'No encontrado',
  conflicto: 'Ya existe',
  'no-procesable': 'No se pudo generar',
  'sin-conexion': 'Sin conexión',
};

/** Aviso común para cualquier error de la API. Los mensajes de cada campo se muestran junto a su control. */
@Component({
  selector: 'app-aviso-error',
  imports: [MatButton, RouterLink],
  template: `
    <div class="aviso" role="alert">
      <p class="aviso__titulo">{{ titulo() }}</p>
      <p>{{ error().mensaje }}</p>
      @if (error().tipo === 'sin-conexion') {
        <button mat-stroked-button type="button" (click)="reintentar.emit()">Reintentar</button>
      }
      @if (error().tipo === 'no-encontrado' && enlaceLista()) {
        <a [routerLink]="enlaceLista()">Volver a la lista</a>
      }
    </div>
  `,
  styles: `
    .aviso {
      display: grid;
      gap: 0.5rem;
      justify-items: start;
      padding: 1rem 1.25rem;
      border: var(--borde);
      background: var(--papel);
    }

    p {
      margin: 0;
    }

    .aviso__titulo {
      color: var(--error);
      font-weight: 700;
    }
  `,
})
export class AvisoError {
  readonly error = input.required<ErrorApi>();
  /** Ruta de la lista a la que volver si el recurso no existe. */
  readonly enlaceLista = input<string>();
  readonly reintentar = output<void>();

  protected readonly titulo = computed(() => TITULOS[this.error().tipo]);
}
