import { Component, inject, signal } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { DEDICACIONES, RELACIONES_LABORALES } from '../compartido/etiquetas';
import { AvisoError } from '../compartido/errores/aviso-error';
import { ErrorApi, traducirError } from '../compartido/errores/error-api';
import { fechaLegible, HOY, hoyEnTexto, vigenteEn } from '../compartido/fechas';
import { Umbral, UmbralesApi } from './umbrales-api';

/** Umbrales de cada régimen (RN-08). Solo consulta: se añaden con migraciones. */
@Component({
  selector: 'app-lista-umbrales',
  imports: [MatTableModule, AvisoError],
  template: `
    <h1>Umbrales</h1>

    @if (error(); as error) {
      <app-aviso-error [error]="error" (reintentar)="cargar()" />
    } @else if (umbrales(); as umbrales) {
      @if (umbrales.length === 0) {
        <div class="vacio">
          <p>No hay umbrales registrados. Se añaden con migraciones de la base de datos.</p>
        </div>
      } @else {
        <div class="desplazable" role="region" aria-label="Umbrales de cada régimen" tabindex="0">
          <table mat-table [dataSource]="umbrales" aria-label="Umbrales de cada régimen">
            <ng-container matColumnDef="relacionLaboral">
              <th mat-header-cell *matHeaderCellDef>Relación laboral</th>
              <td mat-cell *matCellDef="let umbral">{{ relacion(umbral) }}</td>
            </ng-container>
            <ng-container matColumnDef="dedicacion">
              <th mat-header-cell *matHeaderCellDef>Dedicación</th>
              <td mat-cell *matCellDef="let umbral">{{ dedicacion(umbral) }}</td>
            </ng-container>
            <ng-container matColumnDef="vigencia">
              <th mat-header-cell *matHeaderCellDef>Vigencia</th>
              <td mat-cell *matCellDef="let umbral">
                <span class="horas sin-corte">{{ vigencia(umbral) }}</span>
                @if (vigenteHoy(umbral)) {
                  &ngsp;<span class="vigente">Vigente hoy</span>
                }
              </td>
            </ng-container>
            <ng-container matColumnDef="norma">
              <th mat-header-cell *matHeaderCellDef>Norma</th>
              <td mat-cell *matCellDef="let umbral" class="sin-corte">{{ umbral.norma }}</td>
            </ng-container>
            <ng-container matColumnDef="horasSemanales">
              <th mat-header-cell *matHeaderCellDef class="cifra">Horas semanales</th>
              <td mat-cell *matCellDef="let umbral" class="cifra horas">
                {{ umbral.umbrales.horasSemanales }}
              </td>
            </ng-container>
            <ng-container matColumnDef="claseMinimo">
              <th mat-header-cell *matHeaderCellDef class="cifra">Clase mínima</th>
              <td mat-cell *matCellDef="let umbral" class="cifra horas">
                {{ umbral.umbrales.claseMinimo }}
              </td>
            </ng-container>
            <ng-container matColumnDef="claseMinimoReducido">
              <th mat-header-cell *matHeaderCellDef class="cifra">Clase mínima reducida</th>
              <td mat-cell *matCellDef="let umbral" class="cifra horas">
                {{ umbral.umbrales.claseMinimoReducido }}
              </td>
            </ng-container>
            <ng-container matColumnDef="claseMaximo">
              <th mat-header-cell *matHeaderCellDef class="cifra">Clase máxima</th>
              <td mat-cell *matCellDef="let umbral" class="cifra horas">
                {{ umbral.umbrales.claseMaximo }}
              </td>
            </ng-container>
            <tr mat-header-row *matHeaderRowDef="columnas"></tr>
            <tr mat-row *matRowDef="let fila; columns: columnas"></tr>
          </table>
        </div>
        <p class="nota">Horas por semana. Los umbrales no se editan desde esta pantalla.</p>
      }
    } @else {
      <p role="status">Cargando los umbrales…</p>
    }
  `,
  styles: `
    h1 {
      margin-bottom: 2rem;
    }

    .vacio {
      padding: 2rem;
      border: var(--borde);
      background: var(--papel);

      p {
        margin: 0;
        font-size: 1.25rem;
      }
    }

    .desplazable {
      overflow-x: auto;
      border: var(--borde);
    }

    table {
      width: 100%;
    }

    th,
    td {
      padding-inline: 0.75rem;
    }

    .cifra {
      text-align: end;
    }

    .sin-corte {
      white-space: nowrap;
    }

    .vigente {
      display: block;
      width: fit-content;
      margin-top: 0.25rem;
      padding: 0 0.5rem;
      border: var(--borde);
      font-weight: 700;
    }

    .nota {
      margin-top: 1rem;
    }
  `,
})
export class ListaUmbrales {
  private readonly api = inject(UmbralesApi);
  private readonly hoy = hoyEnTexto(inject(HOY));

  protected readonly columnas = [
    'relacionLaboral',
    'dedicacion',
    'vigencia',
    'norma',
    'horasSemanales',
    'claseMinimo',
    'claseMinimoReducido',
    'claseMaximo',
  ];
  protected readonly umbrales = signal<Umbral[] | null>(null);
  protected readonly error = signal<ErrorApi | null>(null);

  constructor() {
    this.cargar();
  }

  protected cargar() {
    this.error.set(null);
    this.umbrales.set(null);
    this.api.listar().subscribe({
      next: (umbrales) => this.umbrales.set(umbrales),
      error: (error) => this.error.set(traducirError(error)),
    });
  }

  protected relacion(umbral: Umbral) {
    return RELACIONES_LABORALES[umbral.relacionLaboral];
  }

  protected dedicacion(umbral: Umbral) {
    return DEDICACIONES[umbral.dedicacion];
  }

  protected vigencia(umbral: Umbral) {
    return `${fechaLegible(umbral.vigenteDesde)} – ${fechaLegible(umbral.vigenteHasta)}`;
  }

  protected vigenteHoy(umbral: Umbral) {
    return vigenteEn(this.hoy, umbral.vigenteDesde, umbral.vigenteHasta);
  }
}
