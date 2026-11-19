# Tasks: Umbrales por régimen y vigencia

**Input**: Design documents from `/specs/003-umbrales-vigencia/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/api.md

**Tests**: incluidas, porque la constitución las exige (principio V). Se escriben antes que el código.

Las rutas parten de `backend/src/main/java/ec/edu/espe/cargorex/` (código) y `backend/src/test/java/ec/edu/espe/cargorex/` (pruebas).

## Phase 1: Foundational

- [X] T001 Crear la tabla, la restricción de solapamiento y los datos de 2026 en backend/src/main/resources/db/migration/V3__umbrales.sql
- [X] T002 Crear la entidad en parametros/UmbralRegimen.java según `data-model.md`: `UmbralRegimen.relacionLaboral`, `UmbralRegimen.dedicacion`, `UmbralRegimen.vigenteDesde`, `UmbralRegimen.vigenteHasta`, `UmbralRegimen.norma` y `UmbralRegimen.umbrales`

## Phase 2: User Story 1 - Obtener los umbrales que corresponden (P1) 🎯 MVP

**Independent Test**: consultar los umbrales de 2026 por la API.

- [ ] T003 [US1] Probar la consulta, los límites de la vigencia y los errores en parametros/UmbralApiTest.java
- [ ] T004 [US1] Crear la búsqueda por régimen y fecha en parametros/UmbralServicio.java y parametros/UmbralRepositorio.java
- [ ] T005 [US1] Crear la API de consulta en parametros/UmbralControlador.java según contracts/api.md
- [ ] T006 [US1] Dar el formato común a los parámetros no válidos en compartido/ManejadorErrores.java

## Phase 3: User Story 2 - Impedir vigencias contradictorias (P2)

**Independent Test**: insertar un conjunto que se solapa.

- [X] T007 [US2] Probar que se rechazan los solapamientos y se aceptan vigencias contiguas en parametros/VigenciaUmbralesTest.java

## Phase 4: Polish

- [ ] T008 Ejecutar los pasos de specs/003-umbrales-vigencia/quickstart.md

## Dependencies & Execution Order

- La fase 1 bloquea las demás. T007 solo necesita T001.

## Implementation Strategy

La fase 2 deja disponibles los umbrales para la validación. La 3 comprueba la garantía de la base de datos.
