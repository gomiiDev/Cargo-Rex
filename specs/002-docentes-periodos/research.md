# Research: Registrar docentes y periodos académicos

## Formato de los errores

- **Decision**: `ProblemDetail` de Spring (RFC 9457) con una lista `errores` para los campos.
- **Rationale**: es un estándar, viene incluido y lo exige la constitución.
- **Alternatives considered**: un formato propio. El frontend tendría que aprender otro esquema sin ganar nada.

## Unicidad

- **Decision**: el servicio comprueba si existe y la base de datos tiene además una restricción única.
- **Rationale**: la comprobación da un mensaje claro; la restricción cubre dos registros simultáneos (SC-003).
- **Alternatives considered**: solo la comprobación. Fallaría con peticiones simultáneas.

## Aislamiento de las pruebas

- **Decision**: cada prueba empieza con las tablas vacías y no se ejecuta dentro de una transacción.
- **Rationale**: una transacción que abarca toda la prueba oculta errores de carga diferida que sí aparecen en producción.
- **Alternatives considered**: `@Transactional` en las pruebas, por el motivo anterior.
