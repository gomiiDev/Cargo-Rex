import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { MatAnchor, MatButton } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { Router, RouterLink } from '@angular/router';
import { AvisoError } from '../compartido/errores/aviso-error';
import { ErrorApi, traducirError } from '../compartido/errores/error-api';
import { asignarErroresDeCampo, mensajeDeControl } from '../compartido/errores/errores-de-campo';
import { aTextoFecha, proveerCalendario } from '../compartido/fechas';
import { PeriodosApi } from './periodos-api';

/** La fecha de fin es posterior a la de inicio. Se comparan los textos AAAA-MM-DD locales. */
function posteriorAlInicio(control: AbstractControl<Date | null>): ValidationErrors | null {
  const inicio = control.parent?.get('fechaInicio')?.value as Date | null | undefined;
  const fin = control.value;
  if (!inicio || !fin || aTextoFecha(fin) > aTextoFecha(inicio)) {
    return null;
  }
  return { fechaPosterior: 'fecha de inicio' };
}

/** Registra un periodo académico (`/periodos/nuevo`). La API no permite editarlos. */
@Component({
  selector: 'app-formulario-periodo',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInput,
    MatDatepickerModule,
    MatButton,
    MatAnchor,
    RouterLink,
    AvisoError,
  ],
  providers: [proveerCalendario()],
  template: `
    <h1>Registrar periodo</h1>

    <form [formGroup]="formulario" (ngSubmit)="guardar()" novalidate>
      @if (error(); as error) {
        <app-aviso-error [error]="error" (reintentar)="guardar()" />
      }

      <div class="fila">
        <mat-form-field appearance="outline">
          <mat-label>Código</mat-label>
          <input matInput formControlName="codigo" autocomplete="off" />
          <mat-hint>Por ejemplo, 2026-2</mat-hint>
          <mat-error>{{ mensaje('codigo') }}</mat-error>
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>Nombre</mat-label>
          <input matInput formControlName="nombre" autocomplete="off" />
          <mat-error>{{ mensaje('nombre') }}</mat-error>
        </mat-form-field>
      </div>

      <div class="fila">
        <mat-form-field appearance="outline">
          <mat-label>Fecha de inicio</mat-label>
          <input
            matInput
            [matDatepicker]="calendarioInicio"
            formControlName="fechaInicio"
            autocomplete="off"
          />
          <mat-hint>Día/mes/año</mat-hint>
          <mat-datepicker-toggle matIconSuffix [for]="calendarioInicio" />
          <mat-datepicker #calendarioInicio />
          <mat-error>{{ mensaje('fechaInicio') }}</mat-error>
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>Fecha de fin</mat-label>
          <input
            matInput
            [matDatepicker]="calendarioFin"
            formControlName="fechaFin"
            autocomplete="off"
          />
          <mat-hint>Día/mes/año</mat-hint>
          <mat-datepicker-toggle matIconSuffix [for]="calendarioFin" />
          <mat-datepicker #calendarioFin />
          <mat-error>{{ mensaje('fechaFin') }}</mat-error>
        </mat-form-field>
      </div>

      <div class="acciones">
        <button
          mat-flat-button
          class="accion-principal con-sombra"
          type="submit"
          [disabled]="guardando()"
        >
          Registrar periodo
        </button>
        <a mat-button routerLink="/periodos">Cancelar</a>
      </div>
    </form>
  `,
  styles: `
    h1 {
      margin-bottom: 2rem;
    }

    form {
      display: grid;
      gap: 1rem;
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
export class FormularioPeriodo {
  private readonly api = inject(PeriodosApi);
  private readonly router = inject(Router);

  protected readonly formulario = new FormGroup({
    codigo: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(20)],
    }),
    nombre: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(100)],
    }),
    fechaInicio: new FormControl<Date | null>(null, Validators.required),
    fechaFin: new FormControl<Date | null>(null, [Validators.required, posteriorAlInicio]),
  });

  protected readonly guardando = signal(false);
  protected readonly error = signal<ErrorApi | null>(null);

  constructor() {
    this.formulario.controls.fechaInicio.valueChanges
      .pipe(takeUntilDestroyed(inject(DestroyRef)))
      .subscribe(() => this.formulario.controls.fechaFin.updateValueAndValidity());
  }

  protected guardar() {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
    const { codigo, nombre, fechaInicio, fechaFin } = this.formulario.getRawValue();
    this.guardando.set(true);
    this.error.set(null);
    this.api
      .registrar({
        codigo,
        nombre,
        fechaInicio: aTextoFecha(fechaInicio!),
        fechaFin: aTextoFecha(fechaFin!),
      })
      .subscribe({
        next: () => this.router.navigate(['/periodos']),
        error: (respuesta) => {
          const error = traducirError(respuesta);
          if (!asignarErroresDeCampo(this.formulario, error, 'codigo')) {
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
