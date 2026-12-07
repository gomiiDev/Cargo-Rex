# Research: Generar la carga horaria

## 201 frente a 200

- **Decision**: `http.post(..., { observe: 'response' })`; `sustituida = respuesta.status === 200`.
- **Rationale**: la API responde 201 si la carga es nueva y 200 si sustituye a otra (sección 6 del traspaso). El cuerpo es igual en los dos casos.

## Dónde se muestra el 422

- **Decision**: en la zona del resultado, con la etiqueta «No se pudo generar», el `detail` y «No se guardó ninguna carga.», sobre el color `--no-generada`. Los demás errores usan el aviso común.
- **Rationale**: es uno de los tres resultados que la pantalla debe distinguir (principio VI); el aviso común se reserva para fallos de la operación.

## Barra de horas

- **Decision**: `max(horasSemanales, total)` casillas. Las primeras se rellenan en el orden clase, otra docencia, investigación, vinculación y gestión; las que faltan hasta `horasSemanales` quedan vacías con borde discontinuo; las que sobran van después de una línea gruesa que marca el límite. Cada casilla lleva la letra de su actividad (C, O, I, V, G). La barra es `role="img"` con una alternativa de texto, y debajo hay una leyenda visible con las cifras.
- **Rationale**: sección 7 del traspaso. Letras en lugar de tramas porque las tramas con CSS exigen degradados, que la sección 7 prohíbe.
- **Alternatives considered**: tramas con SVG. Más código para el mismo resultado.

## Colores de las actividades

- **Decision**: cinco colores claros nuevos en `_variables.scss`, todos con contraste mayor que 7 frente a la tinta, distintos del acento y de los colores de los estados.
- **Rationale**: F-03 (un solo archivo con los colores). El texto sobre colores es siempre la tinta.

## La sombra pasa al resultado

- **Decision**: el botón lleva `con-sombra` solo mientras no hay resultado; el resultado la lleva cuando aparece.
- **Rationale**: una sola sombra dura por pantalla (sección 7).

## Anuncio del resultado

- **Decision**: un contenedor `aria-live="polite"` siempre presente que recibe el resultado.
- **Rationale**: una región que aparece junto con su contenido no siempre se anuncia.

## Periodo propuesto

- **Decision**: si un periodo incluye la fecha de hoy (token `HOY`, comparación de textos de la 010), se propone elegido.
- **Rationale**: ahorra un paso; no es una regla de negocio y se puede cambiar.

## Resultado al cambiar la selección

- **Decision**: cambiar el docente o el periodo borra el resultado.
- **Rationale**: evita leer el resultado de otro docente como si fuera del elegido.

## Relleno de los campos de Material

- **Decision**: `outlined-container-shape: 0px` en `form-field-overrides`, sin tocar el ajuste de la sección 7.
- **Rationale**: con `corner-extra-small: 0` (sin unidad), Material calcula el relleno izquierdo con `max(16px, 0 + 4px)`. Esa expresión no es válida y el navegador descarta la regla, así que el texto de los campos quedaba pegado al borde. Se vio aquí, en los selectores con valor; afectaba también a los formularios de la 008 y la 009.
