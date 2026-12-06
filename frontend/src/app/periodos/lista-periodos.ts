import { Component, inject, signal } from '@angular/core';
import { MatAnchor } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';
import { AvisoError } from '../compartido/errores/aviso-error';
import { ErrorApi, traducirError } from '../compartido/errores/error-api';
import { fechaLegible } from '../compartido/fechas';
import { Periodo, PeriodosApi } from './periodos-api';

/** Periodos académicos, del más reciente al más antiguo. La API no permite editarlos. */
@Component({
  selector: 'app-lista-periodos',
  imports: [MatAnchor, MatTableModule, RouterLink, AvisoError],
  template: `
    <div class="encabezado">
      <h1>Periodos académicos</h1>
      @if (periodos()?.length) {
        <a mat-flat-button class="accion-principal con-sombra" routerLink="/periodos/nuevo">
          Registrar periodo
        </a>
      }
    </div>

    @if (error(); as error) {
      <app-aviso-error [error]="error" (reintentar)="cargar()" />
    } @else if (periodos(); as periodos) {
      @if (periodos.length === 0) {
        <div class="vacio">
          <p>Todavía no hay periodos registrados.</p>
          <a mat-flat-button class="accion-principal con-sombra" routerLink="/periodos/nuevo">
            Registrar el primer periodo
          </a>
        </div>
      } @else {
        <table mat-table [dataSource]="periodos" aria-label="Periodos académicos registrados">
          <ng-container matColumnDef="codigo">
            <th mat-header-cell *matHeaderCellDef>Código</th>
            <td mat-cell *matCellDef="let periodo">{{ periodo.codigo }}</td>
          </ng-container>
          <ng-container matColumnDef="nombre">
            <th mat-header-cell *matHeaderCellDef>Nombre</th>
            <td mat-cell *matCellDef="let periodo">{{ periodo.nombre }}</td>
          </ng-container>
          <ng-container matColumnDef="fechaInicio">
            <th mat-header-cell *matHeaderCellDef>Fecha de inicio</th>
            <td mat-cell *matCellDef="let periodo" class="horas">{{ inicio(periodo) }}</td>
          </ng-container>
          <ng-container matColumnDef="fechaFin">
            <th mat-header-cell *matHeaderCellDef>Fecha de fin</th>
            <td mat-cell *matCellDef="let periodo" class="horas">{{ fin(periodo) }}</td>
          </ng-container>
          <tr mat-header-row *matHeaderRowDef="columnas"></tr>
          <tr mat-row *matRowDef="let fila; columns: columnas"></tr>
        </table>
      }
    } @else {
      <p role="status">Cargando los periodos…</p>
    }
  `,
  styles: `
    .encabezado {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 2rem;
      margin-bottom: 2rem;
    }

    .vacio {
      display: grid;
      gap: 1.25rem;
      justify-items: start;
      padding: 2rem;
      border: var(--borde);
      background: var(--papel);

      p {
        margin: 0;
        font-size: 1.25rem;
      }
    }

    table {
      width: 100%;
      border: var(--borde);
    }
  `,
})
export class ListaPeriodos {
  private readonly api = inject(PeriodosApi);

  protected readonly columnas = ['codigo', 'nombre', 'fechaInicio', 'fechaFin'];
  protected readonly periodos = signal<Periodo[] | null>(null);
  protected readonly error = signal<ErrorApi | null>(null);

  constructor() {
    this.cargar();
  }

  protected cargar() {
    this.error.set(null);
    this.periodos.set(null);
    this.api.listar().subscribe({
      next: (periodos) => this.periodos.set(periodos),
      error: (error) => this.error.set(traducirError(error)),
    });
  }

  protected inicio(periodo: Periodo) {
    return fechaLegible(periodo.fechaInicio);
  }

  protected fin(periodo: Periodo) {
    return fechaLegible(periodo.fechaFin);
  }
}
