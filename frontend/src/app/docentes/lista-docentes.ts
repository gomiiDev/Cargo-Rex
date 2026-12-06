import { Component, inject, signal } from '@angular/core';
import { MatAnchor } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';
import { DEDICACIONES, RELACIONES_LABORALES } from '../compartido/etiquetas';
import { AvisoError } from '../compartido/errores/aviso-error';
import { ErrorApi, traducirError } from '../compartido/errores/error-api';
import { Docente, DocentesApi } from './docentes-api';

@Component({
  selector: 'app-lista-docentes',
  imports: [MatAnchor, MatTableModule, RouterLink, AvisoError],
  template: `
    <div class="encabezado">
      <h1>Docentes</h1>
      @if (docentes()?.length) {
        <a mat-flat-button class="accion-principal con-sombra" routerLink="/docentes/nuevo">
          Registrar docente
        </a>
      }
    </div>

    @if (error(); as error) {
      <app-aviso-error [error]="error" (reintentar)="cargar()" />
    } @else if (docentes(); as docentes) {
      @if (docentes.length === 0) {
        <div class="vacio">
          <p>Todavía no hay docentes registrados.</p>
          <a mat-flat-button class="accion-principal con-sombra" routerLink="/docentes/nuevo">
            Registrar el primer docente
          </a>
        </div>
      } @else {
        <table mat-table [dataSource]="docentes" aria-label="Docentes registrados">
          <ng-container matColumnDef="identificacion">
            <th mat-header-cell *matHeaderCellDef>Identificación</th>
            <td mat-cell *matCellDef="let docente" class="horas">{{ docente.identificacion }}</td>
          </ng-container>
          <ng-container matColumnDef="nombre">
            <th mat-header-cell *matHeaderCellDef>Apellidos y nombres</th>
            <td mat-cell *matCellDef="let docente">{{ nombre(docente) }}</td>
          </ng-container>
          <ng-container matColumnDef="relacionLaboral">
            <th mat-header-cell *matHeaderCellDef>Relación laboral</th>
            <td mat-cell *matCellDef="let docente">
              {{ relacion(docente) }}
            </td>
          </ng-container>
          <ng-container matColumnDef="dedicacion">
            <th mat-header-cell *matHeaderCellDef>Dedicación</th>
            <td mat-cell *matCellDef="let docente">{{ dedicacion(docente) }}</td>
          </ng-container>
          <ng-container matColumnDef="acciones">
            <th mat-header-cell *matHeaderCellDef><span class="solo-lectores">Acciones</span></th>
            <td mat-cell *matCellDef="let docente">
              <a [routerLink]="['/docentes', docente.id]"
                >Corregir<span class="solo-lectores"> a {{ nombre(docente) }}</span></a
              >
            </td>
          </ng-container>
          <tr mat-header-row *matHeaderRowDef="columnas"></tr>
          <tr mat-row *matRowDef="let fila; columns: columnas"></tr>
        </table>
      }
    } @else {
      <p role="status">Cargando los docentes…</p>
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
export class ListaDocentes {
  private readonly api = inject(DocentesApi);

  protected readonly columnas = [
    'identificacion',
    'nombre',
    'relacionLaboral',
    'dedicacion',
    'acciones',
  ];
  protected readonly docentes = signal<Docente[] | null>(null);
  protected readonly error = signal<ErrorApi | null>(null);

  constructor() {
    this.cargar();
  }

  protected cargar() {
    this.error.set(null);
    this.docentes.set(null);
    this.api.listar().subscribe({
      next: (docentes) => this.docentes.set(docentes),
      error: (error) => this.error.set(traducirError(error)),
    });
  }

  protected relacion(docente: Docente) {
    return RELACIONES_LABORALES[docente.relacionLaboral];
  }

  protected dedicacion(docente: Docente) {
    return DEDICACIONES[docente.dedicacion];
  }

  protected nombre(docente: Docente) {
    return `${docente.apellidos}, ${docente.nombres}`;
  }
}
