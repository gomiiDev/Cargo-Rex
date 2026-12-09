import { Component, computed, inject, input, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatAnchor, MatButton } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Router, RouterLink } from '@angular/router';
import {
  DEDICACIONES,
  Dedicacion,
  opciones,
  RELACIONES_LABORALES,
  RelacionLaboral,
} from '../compartido/etiquetas';
import { AvisoError } from '../compartido/errores/aviso-error';
import { ErrorApi, traducirError } from '../compartido/errores/error-api';
import { asignarErroresDeCampo, mensajeDeControl } from '../compartido/errores/errores-de-campo';
import { DatosDocente, DocentesApi } from './docentes-api';

/** Registra un docente (`/docentes/nuevo`) o corrige uno existente (`/docentes/:id`). */
@Component({
  selector: 'app-formulario-docente',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInput,
    MatSelectModule,
    MatButton,
    MatAnchor,
    RouterLink,
    AvisoError,
  ],
  template: `
    <h1>{{ id() ? 'Corregir docente' : 'Registrar docente' }}</h1>

    @if (errorCarga(); as error) {
      <app-aviso-error [error]="error" enlaceLista="/docentes" (reintentar)="cargar()" />
    } @else if (listo()) {
      <form [formGroup]="formulario" (ngSubmit)="guardar()" novalidate>
        @if (error(); as error) {
          <app-aviso-error [error]="error" (reintentar)="guardar()" />
        }

        <mat-form-field appearance="outline">
          <mat-label>Identificación</mat-label>
          <input matInput formControlName="identificacion" autocomplete="off" />
          <mat-error>{{ mensaje('identificacion') }}</mat-error>
        </mat-form-field>

        <div class="fila">
          <mat-form-field appearance="outline">
            <mat-label>Nombres</mat-label>
            <input matInput formControlName="nombres" autocomplete="off" />
            <mat-error>{{ mensaje('nombres') }}</mat-error>
          </mat-form-field>
          <mat-form-field appearance="outline">
            <mat-label>Apellidos</mat-label>
            <input matInput formControlName="apellidos" autocomplete="off" />
            <mat-error>{{ mensaje('apellidos') }}</mat-error>
          </mat-form-field>
        </div>

        <div class="fila">
          <mat-form-field appearance="outline">
            <mat-label>Relación laboral</mat-label>
            <mat-select formControlName="relacionLaboral">
              @for (opcion of relaciones; track opcion.valor) {
                <mat-option [value]="opcion.valor">{{ opcion.etiqueta }}</mat-option>
              }
            </mat-select>
            <mat-error>{{ mensaje('relacionLaboral') }}</mat-error>
          </mat-form-field>
          <mat-form-field appearance="outline">
            <mat-label>Dedicación</mat-label>
            <mat-select formControlName="dedicacion">
              @for (opcion of dedicaciones; track opcion.valor) {
                <mat-option [value]="opcion.valor">{{ opcion.etiqueta }}</mat-option>
              }
            </mat-select>
            <mat-error>{{ mensaje('dedicacion') }}</mat-error>
          </mat-form-field>
        </div>

        <div class="acciones">
          <button
            mat-flat-button
            class="accion-principal con-sombra"
            type="submit"
            [disabled]="guardando()"
          >
            {{ textoGuardar() }}
          </button>
          <a mat-button routerLink="/docentes">Cancelar</a>
        </div>
      </form>
    } @else {
      <p role="status">Cargando el docente…</p>
    }
  `,
  styles: `
    h1 {
      margin-bottom: 2rem;
    }

    form {
      display: grid;
      gap: 0.5rem;
      max-width: 52rem;
      padding: 2rem;
      border: var(--borde);
      background: var(--papel);
    }

    .fila {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5rem;
    }

    .acciones {
      display: flex;
      align-items: center;
      gap: 1.5rem;
      margin-top: 1rem;
    }
  `,
})
export class FormularioDocente implements OnInit {
  private readonly api = inject(DocentesApi);
  private readonly router = inject(Router);

  /** Identificador de la ruta `/docentes/:id`; no existe al registrar. */
  readonly id = input<string>();

  protected readonly relaciones = opciones(RELACIONES_LABORALES);
  protected readonly dedicaciones = opciones(DEDICACIONES);
  protected readonly formulario = new FormGroup({
    identificacion: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(20)],
    }),
    nombres: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(100)],
    }),
    apellidos: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(100)],
    }),
    relacionLaboral: new FormControl<RelacionLaboral | null>(null, Validators.required),
    dedicacion: new FormControl<Dedicacion | null>(null, Validators.required),
  });

  protected readonly listo = signal(false);
  protected readonly guardando = signal(false);
  protected readonly errorCarga = signal<ErrorApi | null>(null);
  protected readonly error = signal<ErrorApi | null>(null);
  protected readonly textoGuardar = computed(() =>
    this.id() ? 'Guardar cambios' : 'Registrar docente',
  );

  ngOnInit() {
    if (this.id()) {
      this.cargar();
    } else {
      this.listo.set(true);
    }
  }

  protected cargar() {
    this.errorCarga.set(null);
    this.api.obtener(Number(this.id())).subscribe({
      next: ({ id, ...datos }) => {
        this.formulario.setValue(datos);
        this.listo.set(true);
      },
      error: (error) => this.errorCarga.set(traducirError(error)),
    });
  }

  protected guardar() {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
    const datos = this.formulario.getRawValue() as DatosDocente;
    const id = this.id();
    this.guardando.set(true);
    this.error.set(null);
    (id ? this.api.actualizar(Number(id), datos) : this.api.registrar(datos)).subscribe({
      next: () => this.router.navigate(['/docentes']),
      error: (respuesta) => {
        const error = traducirError(respuesta);
        if (!asignarErroresDeCampo(this.formulario, error, 'identificacion')) {
          this.error.set(error);
        }
        this.guardando.set(false);
      },
    });
  }

  protected mensaje(campo: keyof typeof this.formulario.controls) {
    return mensajeDeControl(this.formulario.controls[campo].errors);
  }
}
