import { Component, effect, inject, input, signal, untracked } from '@angular/core';
import { MatAnchor, MatButton } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { AvisoError } from '../compartido/errores/aviso-error';
import { ErrorApi, traducirError } from '../compartido/errores/error-api';
import { Docente, DocentesApi } from '../docentes/docentes-api';
import { Periodo, PeriodosApi } from '../periodos/periodos-api';
import { CargaHoraria, CargasApi, FiltrosCarga } from './cargas-api';

/** Cargas guardadas. Los filtros viven en la dirección (`?docenteId=&periodoId=`). */
@Component({
  selector: 'app-lista-cargas',
  imports: [
    MatFormFieldModule,
    MatSelectModule,
    MatTableModule,
    MatAnchor,
    MatButton,
    RouterLink,
    AvisoError,
  ],
  template: `
    <h1>Cargas guardadas</h1>

    @if (opciones(); as opciones) {
      <div class="filtros" role="search" aria-label="Filtrar las cargas">
        <mat-form-field appearance="outline">
          <mat-label>Docente</mat-label>
          <mat-select
            [value]="docenteId() ?? ''"
            (selectionChange)="filtrar('docenteId', $event.value)"
          >
            <mat-option value="">Todos los docentes</mat-option>
            @for (docente of opciones.docentes; track docente.id) {
              <mat-option [value]="'' + docente.id">{{ etiquetaDocente(docente) }}</mat-option>
            }
          </mat-select>
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>Periodo</mat-label>
          <mat-select
            [value]="periodoId() ?? ''"
            (selectionChange)="filtrar('periodoId', $event.value)"
          >
            <mat-option value="">Todos los periodos</mat-option>
            @for (periodo of opciones.periodos; track periodo.id) {
              <mat-option [value]="'' + periodo.id">{{ periodo.codigo }}</mat-option>
            }
          </mat-select>
        </mat-form-field>
      </div>
    }

    @if (error(); as error) {
      <app-aviso-error [error]="error" (reintentar)="reintentar()" />
    } @else if (cargas(); as cargas) {
      @if (cargas.length === 0) {
        <div class="vacio">
          @if (hayFiltros()) {
            <p>No hay cargas con estos filtros.</p>
            <button mat-stroked-button type="button" (click)="quitarFiltros()">
              Quitar los filtros
            </button>
          } @else {
            <p>Todavía no hay cargas guardadas.</p>
            <a mat-flat-button class="accion-principal con-sombra" routerLink="/">Generar carga</a>
          }
        </div>
      } @else {
        <table mat-table [dataSource]="cargas" aria-label="Cargas guardadas">
          <ng-container matColumnDef="docente">
            <th mat-header-cell *matHeaderCellDef>Docente</th>
            <td mat-cell *matCellDef="let carga">{{ etiquetaDocente(carga.docente) }}</td>
          </ng-container>
          <ng-container matColumnDef="periodo">
            <th mat-header-cell *matHeaderCellDef>Periodo</th>
            <td mat-cell *matCellDef="let carga">{{ carga.periodo.codigo }}</td>
          </ng-container>
          <ng-container matColumnDef="total">
            <th mat-header-cell *matHeaderCellDef>Total</th>
            <td mat-cell *matCellDef="let carga" class="horas sin-corte">
              {{ carga.total }} de {{ carga.umbrales.horasSemanales }} h
            </td>
          </ng-container>
          <ng-container matColumnDef="estado">
            <th mat-header-cell *matHeaderCellDef>Estado</th>
            <td mat-cell *matCellDef="let carga">
              <span class="estado" [class.estado--valida]="carga.valida">{{
                carga.valida ? 'Válida' : 'No válida'
              }}</span>
            </td>
          </ng-container>
          <ng-container matColumnDef="acciones">
            <th mat-header-cell *matHeaderCellDef><span class="solo-lectores">Acciones</span></th>
            <td mat-cell *matCellDef="let carga">
              <a [routerLink]="['/cargas', carga.id]" queryParamsHandling="preserve"
                >Ver detalle<span class="solo-lectores">
                  de {{ etiquetaDocente(carga.docente) }} en {{ carga.periodo.codigo }}</span
                ></a
              >
            </td>
          </ng-container>
          <tr mat-header-row *matHeaderRowDef="columnas"></tr>
          <tr mat-row *matRowDef="let fila; columns: columnas"></tr>
        </table>
      }
    } @else {
      <p role="status">Cargando las cargas…</p>
    }
  `,
  styles: `
    h1 {
      margin-bottom: 2rem;
    }

    .filtros {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 16rem;
      gap: 1.5rem;
      max-width: 52rem;
      margin-bottom: 0.5rem;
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

    .sin-corte {
      white-space: nowrap;
    }

    .estado {
      display: inline-block;
      white-space: nowrap;
      padding: 0 0.5rem;
      border: var(--linea);
      background: var(--no-valida);
      font-weight: 700;
    }

    .estado--valida {
      background: var(--valida);
    }
  `,
})
export class ListaCargas {
  private readonly cargasApi = inject(CargasApi);
  private readonly docentesApi = inject(DocentesApi);
  private readonly periodosApi = inject(PeriodosApi);
  private readonly router = inject(Router);
  private readonly ruta = inject(ActivatedRoute);

  /** Parámetros de la dirección. */
  readonly docenteId = input<string>();
  readonly periodoId = input<string>();

  protected readonly columnas = ['docente', 'periodo', 'total', 'estado', 'acciones'];
  protected readonly opciones = signal<{ docentes: Docente[]; periodos: Periodo[] } | null>(null);
  protected readonly cargas = signal<CargaHoraria[] | null>(null);
  protected readonly error = signal<ErrorApi | null>(null);

  constructor() {
    this.cargarOpciones();
    effect(() => {
      const filtros: FiltrosCarga = { docenteId: this.docenteId(), periodoId: this.periodoId() };
      untracked(() => this.buscar(filtros));
    });
  }

  protected hayFiltros() {
    return Boolean(this.docenteId() || this.periodoId());
  }

  /** «Todos» tiene el valor '' y quita el parámetro de la dirección. */
  protected filtrar(parametro: keyof FiltrosCarga, valor: string) {
    this.router.navigate([], {
      relativeTo: this.ruta,
      queryParams: { [parametro]: valor || null },
      queryParamsHandling: 'merge',
    });
  }

  protected quitarFiltros() {
    this.router.navigate([], {
      relativeTo: this.ruta,
      queryParams: { docenteId: null, periodoId: null },
      queryParamsHandling: 'merge',
    });
  }

  protected reintentar() {
    if (!this.opciones()) {
      this.cargarOpciones();
    }
    this.buscar({ docenteId: this.docenteId(), periodoId: this.periodoId() });
  }

  protected etiquetaDocente(docente: Docente) {
    return `${docente.apellidos}, ${docente.nombres} · ${docente.identificacion}`;
  }

  private cargarOpciones() {
    forkJoin({
      docentes: this.docentesApi.listar(),
      periodos: this.periodosApi.listar(),
    }).subscribe({
      next: (opciones) => this.opciones.set(opciones),
      error: (error) => this.error.set(traducirError(error)),
    });
  }

  private buscar(filtros: FiltrosCarga) {
    this.error.set(null);
    this.cargas.set(null);
    this.cargasApi.buscar(filtros).subscribe({
      next: (cargas) => this.cargas.set(cargas),
      error: (error) => this.error.set(traducirError(error)),
    });
  }
}
