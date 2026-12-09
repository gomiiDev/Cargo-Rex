import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatAnchor, MatButton } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { AvisoError } from '../compartido/errores/aviso-error';
import { ErrorApi, traducirError } from '../compartido/errores/error-api';
import { mensajeDeControl } from '../compartido/errores/errores-de-campo';
import { HOY, hoyEnTexto, vigenteEn } from '../compartido/fechas';
import { Docente, DocentesApi } from '../docentes/docentes-api';
import { Periodo, PeriodosApi } from '../periodos/periodos-api';
import { CargasApi } from './cargas-api';
import { ResultadoCarga, ResultadoMostrado } from './resultado-carga';

/** Pantalla de inicio: elegir docente y periodo y generar la carga. No comprueba ninguna regla. */
@Component({
  selector: 'app-generar-carga',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatButton,
    MatAnchor,
    RouterLink,
    AvisoError,
    ResultadoCarga,
  ],
  template: `
    <h1>Generar carga</h1>

    @if (errorCarga(); as error) {
      <app-aviso-error [error]="error" (reintentar)="cargar()" />
    } @else if (opciones(); as opciones) {
      @if (opciones.docentes.length === 0 || opciones.periodos.length === 0) {
        <div class="faltan">
          @if (opciones.docentes.length === 0) {
            <p>Todavía no hay docentes registrados.</p>
            <a mat-stroked-button routerLink="/docentes/nuevo">Registrar docente</a>
          }
          @if (opciones.periodos.length === 0) {
            <p>Todavía no hay periodos registrados.</p>
            <a mat-stroked-button routerLink="/periodos/nuevo">Registrar periodo</a>
          }
        </div>
      } @else {
        <form [formGroup]="formulario" (ngSubmit)="generar()" novalidate>
          <mat-form-field appearance="outline" class="docente">
            <mat-label>Docente</mat-label>
            <mat-select formControlName="docenteId">
              @for (docente of opciones.docentes; track docente.id) {
                <mat-option [value]="docente.id">{{ etiquetaDocente(docente) }}</mat-option>
              }
            </mat-select>
            <mat-error>{{ mensaje('docenteId') }}</mat-error>
          </mat-form-field>
          <mat-form-field appearance="outline" class="periodo">
            <mat-label>Periodo</mat-label>
            <mat-select formControlName="periodoId">
              @for (periodo of opciones.periodos; track periodo.id) {
                <mat-option [value]="periodo.id">{{ periodo.codigo }}</mat-option>
              }
            </mat-select>
            <mat-error>{{ mensaje('periodoId') }}</mat-error>
          </mat-form-field>
          <button
            mat-flat-button
            class="accion-principal"
            [class.con-sombra]="!resultado()"
            type="submit"
            [disabled]="generando()"
          >
            {{ generando() ? 'Generando…' : 'Generar carga' }}
          </button>
        </form>
      }

      @if (error(); as error) {
        <app-aviso-error [error]="error" (reintentar)="generar()" />
      }

      <div class="zona-resultado" aria-live="polite">
        @if (resultado(); as resultado) {
          <app-resultado-carga [resultado]="resultado" />
        }
      </div>
    } @else {
      <p role="status">Cargando los docentes y los periodos…</p>
    }
  `,
  styles: `
    h1 {
      margin-bottom: 2rem;
    }

    form {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 14rem auto;
      gap: 1.5rem;
      align-items: start;
      margin-bottom: 1.5rem;
    }

    button {
      height: 56px;
    }

    /* Con un zoom del 200 % (1280 px se ven como 640) */
    @media (max-width: 60rem) {
      form {
        grid-template-columns: minmax(0, 1fr) auto;
      }

      .docente {
        grid-column: 1 / -1;
      }
    }

    .faltan {
      display: grid;
      gap: 1rem;
      justify-items: start;
      padding: 2rem;
      border: var(--borde);
      background: var(--papel);

      p {
        margin: 0;
        font-size: 1.25rem;
      }
    }

    app-aviso-error {
      display: block;
      margin-bottom: 1.5rem;
    }
  `,
})
export class GenerarCarga {
  private readonly docentesApi = inject(DocentesApi);
  private readonly periodosApi = inject(PeriodosApi);
  private readonly cargasApi = inject(CargasApi);
  private readonly hoy = hoyEnTexto(inject(HOY));

  protected readonly formulario = new FormGroup({
    docenteId: new FormControl<number | null>(null, Validators.required),
    periodoId: new FormControl<number | null>(null, Validators.required),
  });

  protected readonly opciones = signal<{ docentes: Docente[]; periodos: Periodo[] } | null>(null);
  protected readonly errorCarga = signal<ErrorApi | null>(null);
  protected readonly generando = signal(false);
  protected readonly resultado = signal<ResultadoMostrado | null>(null);
  protected readonly error = signal<ErrorApi | null>(null);

  constructor() {
    this.cargar();
    this.formulario.valueChanges.pipe(takeUntilDestroyed(inject(DestroyRef))).subscribe(() => {
      this.resultado.set(null);
      this.error.set(null);
    });
  }

  protected cargar() {
    this.errorCarga.set(null);
    this.opciones.set(null);
    forkJoin({
      docentes: this.docentesApi.listar(),
      periodos: this.periodosApi.listar(),
    }).subscribe({
      next: (opciones) => {
        this.opciones.set(opciones);
        const deHoy = opciones.periodos.find((p) => vigenteEn(this.hoy, p.fechaInicio, p.fechaFin));
        if (deHoy && this.formulario.controls.periodoId.value === null) {
          this.formulario.controls.periodoId.setValue(deHoy.id);
        }
      },
      error: (error) => this.errorCarga.set(traducirError(error)),
    });
  }

  protected generar() {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
    const { docenteId, periodoId } = this.formulario.getRawValue();
    this.generando.set(true);
    this.resultado.set(null);
    this.error.set(null);
    this.cargasApi.generar({ docenteId: docenteId!, periodoId: periodoId! }).subscribe({
      next: ({ carga, sustituida }) => {
        this.resultado.set({ tipo: 'carga', carga, sustituida });
        this.generando.set(false);
      },
      error: (respuesta) => {
        const error = traducirError(respuesta);
        if (error.tipo === 'no-procesable') {
          this.resultado.set({ tipo: 'no-generada', mensaje: error.mensaje });
        } else {
          this.error.set(error);
        }
        this.generando.set(false);
      },
    });
  }

  protected etiquetaDocente(docente: Docente) {
    return `${docente.apellidos}, ${docente.nombres} · ${docente.identificacion}`;
  }

  protected mensaje(campo: keyof typeof this.formulario.controls) {
    return mensajeDeControl(this.formulario.controls[campo].errors);
  }
}
