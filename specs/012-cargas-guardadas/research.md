# Research: Consultar las cargas guardadas

## Filtros en la dirección

- **Decision**: `docenteId` y `periodoId` son entradas del componente (`withComponentInputBinding`). Al elegir un filtro se navega a `/cargas` con los parámetros nuevos (`queryParamsHandling: 'merge'`); «Todos» quita el parámetro. Un `effect` pide la lista cada vez que cambian las entradas.
- **Rationale**: sección 9 del traspaso. La dirección es la única fuente: se conserva al volver, al recargar y al compartir el enlace.
- **Alternatives considered**: guardar los filtros en un servicio. Se pierden al recargar.

## Volver del detalle

- **Decision**: el enlace de cada fila conserva los parámetros (`queryParamsHandling: 'preserve'`) y «Volver a las cargas» del detalle los devuelve a la lista de la misma forma.
- **Rationale**: funciona igual con el botón «Atrás» del navegador, con el enlace y tras recargar el detalle.

## Valores de los filtros

- **Decision**: los parámetros se envían a la API tal como están en la dirección. Si no son números, la API responde 400 y se muestra el aviso común.
- **Rationale**: el frontend no repite la validación de la API.

## Sin cargas

- **Decision**: sin filtros, «Todavía no hay cargas guardadas.» con el enlace «Generar carga»; con filtros, «No hay cargas con estos filtros.» con el botón «Quitar los filtros».
- **Rationale**: en el segundo caso, generar no es lo que el usuario busca.

## PaginaPendiente

- **Decision**: se elimina con su uso en `cargas.routes.ts`.
- **Rationale**: era un marcador de la 007 para las secciones sin hacer; ya no queda ninguna.
