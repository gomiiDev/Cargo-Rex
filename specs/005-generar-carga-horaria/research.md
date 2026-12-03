# Research: Generar y consultar la carga horaria

## Cargas que no se pueden generar

- **Decision**: respuesta 422 con un mensaje, y no se guarda nada.
- **Rationale**: la petición es correcta, pero con los datos actuales no hay carga que validar. Es distinto de una carga no válida, que sí se guarda (S-02).
- **Alternatives considered**: guardar una carga incompleta. Obligaría a tratar horas ausentes en todo el sistema.

## Generar de nuevo

- **Decision**: la misma operación crea o sustituye. Responde 201 la primera vez y 200 las siguientes.
- **Rationale**: para quien asigna la carga es la misma acción; no necesita saber si ya existía.
- **Alternatives considered**: rechazar la segunda generación y ofrecer otra operación para actualizar.

## Copia de los umbrales

- **Decision**: la carga guarda los cuatro valores y la norma, no una referencia a la tabla de umbrales.
- **Rationale**: si se corrige la tabla, una carga ya validada no debe cambiar de significado (FR-007).
- **Alternatives considered**: una clave foránea, por el motivo anterior.
