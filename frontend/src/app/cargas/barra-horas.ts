import { Component, computed, input } from '@angular/core';
import { components } from '../api/tipos';
import { ACTIVIDADES, Actividad } from '../compartido/etiquetas';

type Horas = components['schemas']['HorasPorActividad'];

interface Casilla {
  clave: Actividad | 'vacia';
  letra: string;
}

/**
 * Una casilla por hora semanal del régimen, repartidas por actividad y marcadas con su letra. Las que faltan
 * quedan vacías; las que sobran se dibujan después de la línea del límite. Solo dibuja: no valida nada.
 */
@Component({
  selector: 'app-barra-horas',
  template: `
    <div class="barra" role="img" [attr.aria-label]="alternativa()">
      <div class="dentro" [style.flex-grow]="horasSemanales()">
        @for (casilla of dentro(); track $index) {
          <span class="casilla casilla--{{ casilla.clave }}">{{ casilla.letra }}</span>
        }
      </div>
      @if (exceso().length) {
        <span class="limite"></span>
        <div class="exceso" [style.flex-grow]="exceso().length">
          @for (casilla of exceso(); track $index) {
            <span class="casilla casilla--{{ casilla.clave }}">{{ casilla.letra }}</span>
          }
        </div>
      }
    </div>
    <ul class="leyenda">
      @for (actividad of actividades; track actividad.clave) {
        <li>
          <span class="casilla casilla--{{ actividad.clave }} muestra" aria-hidden="true">{{
            actividad.letra
          }}</span>
          {{ actividad.etiqueta }} <strong class="horas">{{ horas()[actividad.clave] }}</strong>
        </li>
      }
    </ul>
  `,
  styles: `
    :host {
      display: grid;
      gap: 1rem;
    }

    .barra {
      display: flex;
      align-items: stretch;
      gap: 0.5rem;
    }

    .dentro,
    .exceso {
      display: flex;
      flex-basis: 0;
      gap: 2px;
    }

    .dentro .casilla,
    .exceso .casilla {
      flex: 1 1 0;
      min-width: 0;
    }

    .casilla {
      display: grid;
      place-items: center;
      height: 2.5rem;
      border: var(--linea);
      font-size: 0.75rem;
      font-weight: 700;
    }

    .casilla--clase {
      background: var(--clase);
    }

    .casilla--otrasDocencia {
      background: var(--otras-docencia);
    }

    .casilla--investigacion {
      background: var(--investigacion);
    }

    .casilla--vinculacion {
      background: var(--vinculacion);
    }

    .casilla--gestion {
      background: var(--gestion);
    }

    .casilla--vacia {
      border-style: dashed;
      background: var(--papel);
    }

    .limite {
      flex: none;
      width: 4px;
      margin-block: -0.5rem;
      background: var(--tinta);
    }

    .leyenda {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem 2rem;
      margin: 0;
      padding: 0;
      list-style: none;

      li {
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }
    }

    .muestra {
      width: 1.5rem;
      height: 1.5rem;
    }
  `,
})
export class BarraHoras {
  readonly horas = input.required<Horas>();
  readonly horasSemanales = input.required<number>();
  readonly total = input.required<number>();

  protected readonly actividades = ACTIVIDADES;

  private readonly casillas = computed<Casilla[]>(() =>
    ACTIVIDADES.flatMap(({ clave, letra }) =>
      Array.from({ length: this.horas()[clave] }, () => ({ clave, letra })),
    ),
  );

  protected readonly dentro = computed<Casilla[]>(() => {
    const llenas = this.casillas().slice(0, this.horasSemanales());
    const vacias = Array.from({ length: this.horasSemanales() - llenas.length }, () => ({
      clave: 'vacia' as const,
      letra: '',
    }));
    return [...llenas, ...vacias];
  });

  protected readonly exceso = computed(() => this.casillas().slice(this.horasSemanales()));

  protected readonly alternativa = computed(() => {
    const partes = ACTIVIDADES.map(
      ({ clave, etiqueta }, i) =>
        `${i === 0 ? etiqueta : etiqueta.toLowerCase()} ${this.horas()[clave]} h`,
    );
    return `${partes.join(', ')}. Total: ${this.total()} de ${this.horasSemanales()} h.`;
  });
}
