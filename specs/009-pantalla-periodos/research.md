# Research: Pantalla de periodos académicos

## Fechas sin hora

- **Decision**: las fechas de la API se tratan como texto `AAAA-MM-DD`. Para mostrarlas, `fechaLegible()` crea la fecha con el constructor local `new Date(año, mes - 1, día)` y la formatea con `es-EC` (`dd/MM/yyyy`). Para enviarlas, `aTextoFecha()` forma el texto con `getFullYear`, `getMonth` y `getDate`.
- **Rationale**: `new Date('2026-10-01')` se interpreta en UTC y en Ecuador muestra el 30 de septiembre; `toISOString()` tiene el mismo problema (sección 8 del traspaso).
- **Alternatives considered**: `DatePipe` con el texto. Pasa por UTC.

## Calendario

- **Decision**: `provideNativeDateAdapter()` con `MAT_DATE_LOCALE` `es-EC` y un adaptador propio, `AdaptadorFechaEcuador`, que solo cambia `parse`: acepta `d/M/aaaa` y `AAAA-MM-DD`.
- **Rationale**: el adaptador nativo usa `Date.parse`, que lee `1/10/2026` como 10 de enero, mientras el calendario muestra las fechas como día/mes/año. No hace falta instalar otra biblioteca de fechas.
- **Alternatives considered**: `@angular/material-date-fns-adapter`. Añade dos dependencias para un caso que cubren diez líneas.

## Fecha de fin posterior

- **Decision**: un validador en `fechaFin` compara los textos `AAAA-MM-DD` de ambas fechas; `fechaFin` se vuelve a validar cuando cambia `fechaInicio`. Mensaje: «Debe ser posterior a la fecha de inicio.».
- **Rationale**: el principio VI permite validar fechas para ayudar a rellenar el formulario. La API hace la misma comprobación y su mensaje se muestra en el mismo campo.

## Código repetido

- **Decision**: `asignarErroresDeCampo(formulario, error, 'codigo')` (008).
- **Rationale**: el 409 no trae `errores` (sección 6).

## Sin edición

- **Decision**: la lista no tiene enlaces por fila.
- **Rationale**: la API no tiene operación para editar periodos (sección 9).
