import { DatePipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { BarraHoras } from './barra-horas';
import { CargaHoraria } from './cargas-api';

/** Lo que se muestra tras generar: una carga (válida o no) o el motivo por el que no se pudo generar (422). */
export type ResultadoMostrado =
  | { tipo: 'carga'; carga: CargaHoraria; sustituida: boolean }
  | { tipo: 'no-generada'; mensaje: string };

/** Resultado de una carga. Muestra lo que responde la API: no comprueba ninguna regla. */
@Component({
  selector: 'app-resultado-carga',
  imports: [BarraHoras, DatePipe],
  template: `
    @switch (resultado().tipo) {
      @case ('carga') {
        @let carga = cargaMostrada()!;
        <section
          class="resultado con-sombra"
          [class.resultado--valida]="carga.valida"
          [class.resultado--no-valida]="!carga.valida"
          aria-labelledby="estado-carga"
        >
          <div class="cabecera">
            <h2 id="estado-carga">{{ carga.valida ? 'Válida' : 'No válida' }}</h2>
            <p class="total horas">
              <strong>{{ carga.total }}</strong> de {{ carga.umbrales.horasSemanales }} h
            </p>
          </div>
          <div class="cuerpo">
            <p class="quien">
              {{ carga.docente.apellidos }}, {{ carga.docente.nombres }} ·
              {{ carga.docente.identificacion }} · Periodo {{ carga.periodo.codigo }}
            </p>
            @if (sustituida()) {
              <p class="sustituida">
                Ya existía una carga de este docente en este periodo. Se sustituyó por esta.
              </p>
            }
            @if (carga.incumplimientos.length) {
              <ul class="incumplimientos" aria-label="Reglas incumplidas">
                @for (incumplimiento of carga.incumplimientos; track $index) {
                  <li>
                    <strong>{{ incumplimiento.regla }}</strong> {{ incumplimiento.mensaje }}
                  </li>
                }
              </ul>
            }
            <app-barra-horas
              [horas]="carga.horas"
              [horasSemanales]="carga.umbrales.horasSemanales"
              [total]="carga.total"
            />
          </div>
        </section>
        <p class="norma">
          Validada con {{ carga.norma }} · Generada el
          {{ carga.generadaEn | date: 'dd/MM/yyyy, HH:mm' }}
        </p>
      }
      @case ('no-generada') {
        <section class="resultado resultado--no-generada con-sombra" aria-labelledby="estado-carga">
          <div class="cabecera">
            <h2 id="estado-carga">No se pudo generar</h2>
          </div>
          <div class="cuerpo">
            <p>{{ mensajeNoGenerada() }}</p>
            <p>No se guardó ninguna carga.</p>
          </div>
        </section>
      }
    }
  `,
  styles: `
    .resultado {
      border: var(--borde);
      background: var(--papel);
    }

    .cabecera {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 2rem;
      padding: 1rem 1.5rem;
      border-bottom: var(--borde);

      h2 {
        margin: 0;
        font-size: 1.75rem;
      }
    }

    .resultado--valida .cabecera {
      background: var(--valida);
    }

    .resultado--no-valida .cabecera {
      background: var(--no-valida);
    }

    .resultado--no-generada .cabecera {
      background: var(--no-generada);
    }

    .total {
      margin: 0;
      font-size: 1.25rem;

      strong {
        font-size: 1.75rem;
      }
    }

    .cuerpo {
      display: grid;
      gap: 1.25rem;
      padding: 1.5rem;

      p {
        margin: 0;
      }
    }

    .sustituida {
      padding-left: 0.75rem;
      border-left: 6px solid var(--tinta);
      font-weight: 700;
    }

    .incumplimientos {
      display: grid;
      gap: 0.5rem;
      margin: 0;
      padding: 0;
      list-style: none;

      strong {
        display: inline-block;
        min-width: 4.5rem;
      }
    }

    .norma {
      margin: 1rem 0 0;
    }
  `,
})
export class ResultadoCarga {
  readonly resultado = input.required<ResultadoMostrado>();

  protected readonly cargaMostrada = computed(() => {
    const resultado = this.resultado();
    return resultado.tipo === 'carga' ? resultado.carga : null;
  });
  protected readonly sustituida = computed(() => {
    const resultado = this.resultado();
    return resultado.tipo === 'carga' && resultado.sustituida;
  });
  protected readonly mensajeNoGenerada = computed(() => {
    const resultado = this.resultado();
    return resultado.tipo === 'no-generada' ? resultado.mensaje : '';
  });
}
