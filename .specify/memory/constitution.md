# Cargo-Rex Constitution

## Core Principles

### I. Las reglas de negocio tienen una sola fuente

`docs/reglas-negocio.md` es la referencia de las reglas.

- Toda especificación y toda prueba de una regla DEBE citar su identificador (`RN-`, `D-`, `S-`).
- Si una regla cambia, DEBE actualizarse primero ese documento y después el código.
- Una pregunta pendiente NO DEBE resolverse en el código. Si hay que avanzar, se registra antes un
  supuesto provisional (`S-`).

**Motivo**: las reglas proceden de una norma que cambia cada año. Si se reparten por el código, se
contradicen.

### II. Reglas aisladas

- Las reglas de la carga horaria DEBEN poder probarse sin Spring, sin base de datos y sin red.
- Las reglas reciben horas y umbrales. NO DEBEN conocer de qué sistema proceden.
- Sustituir una entrada simulada por una integración real NO DEBE modificar las reglas.

**Motivo**: los sistemas externos todavía no existen y las reglas no deben esperar por ellos.

### III. Los umbrales son datos

- Ningún umbral DEBE escribirse como constante en el código de producto.
- Todo umbral DEBE tener régimen, vigencia y la norma de la que procede.
- Una carga guardada DEBE conservar los umbrales con los que se validó.

**Motivo**: los valores dependen del régimen y del año (RN-08).

### IV. El modelo no confunde conceptos

- Las horas de clase y las otras horas de docencia DEBEN guardarse por separado.
- La relación laboral y la dedicación DEBEN ser dos datos independientes.
- Las horas DEBEN representarse como enteros (D-05). `double` y `float` están prohibidos para horas.
- «No hay datos» y «0 horas» DEBEN distinguirse.

**Motivo**: son los errores que más costaría corregir después.

### V. Pruebas antes de integrar

- Cada regla `RN-` DEBE tener pruebas. Los casos `C-01` a `C-10` DEBEN existir y pasar.
- El acceso a datos y la API DEBEN probarse contra PostgreSQL, no contra un sustituto en memoria.
- `./mvnw verify` DEBE pasar antes de integrar una rama en `main`.

**Motivo**: los casos de referencia son la defensa principal frente a los retrocesos.

### VI. El frontend muestra, no decide

- El frontend NO DEBE repetir las reglas `RN-` ni sus umbrales. Muestra lo que responde la API.
- Solo DEBE validar lo que ayuda a rellenar un formulario: campos obligatorios, longitudes y fechas.
- Los tipos de la API DEBEN generarse desde el contrato OpenAPI. NO DEBEN escribirse a mano.
- Una carga válida, una no válida y una que no se pudo generar DEBEN distinguirse con texto, no solo
  con color.

**Motivo**: si las reglas viven en dos sitios, acabarán por contradecirse.

## Restricciones técnicas

- Java 25, Spring Boot 4.2, Maven, PostgreSQL 18 y Flyway.
- Frontend: Angular 22, Angular Material, Vitest y Playwright.
- La aplicación es solo para ordenador.
- Las comprobaciones automáticas de accesibilidad siguen WCAG 2.1 AA.
- El esquema solo cambia con migraciones nuevas. Una migración integrada en `main` NO DEBE editarse.
- La validación DEBE hacerse en el backend, aunque el frontend la repita.
- Los errores de la API DEBEN seguir un formato común (RFC 9457).
- El vocabulario del dominio en el código es el de `docs/reglas-negocio.md`, en español.
- Solo se construye el alcance actual. Las reglas `RF-` NO DEBEN implementarse sin una petición expresa.

## Flujo de trabajo

- Toda funcionalidad DEBE tener especificación, plan y tareas antes que código.
- Cada funcionalidad se desarrolla en su rama `NNN-nombre` y se integra en `main` al cumplir los
  criterios de aceptación de su issue.
- Una funcionalidad del frontend se integra en la rama `frontend`, y esta se integra en `main` al
  completar el alcance del frontend.
- Los commits usan el número de la funcionalidad como ámbito: `feat(001): ...`.
- Un commit que elimina o reescribe código DEBE terminar con `Causa: requisito|defecto|refactor`.

## Governance

- Esta constitución prevalece sobre cualquier otra práctica del proyecto.
- Una enmienda requiere la aprobación del responsable del proyecto y se registra en un commit propio.
- La versión sigue el versionado semántico: MAYOR si se elimina o redefine un principio, MENOR si se
  añade uno, PARCHE si solo se aclara.
- Cada `plan.md` DEBE comprobar el cumplimiento de estos principios y justificar toda excepción.

**Version**: 1.1.0 | **Ratified**: 2026-12-09 | **Last Amended**: 2026-12-09
