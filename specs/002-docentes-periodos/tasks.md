# Tasks: Registrar docentes y periodos académicos

**Input**: Design documents from `/specs/002-docentes-periodos/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/api.md

**Tests**: incluidas, porque la constitución las exige (principio V). Se escriben antes que el código.

Las rutas parten de `backend/src/main/java/ec/edu/espe/cargorex/` (código) y `backend/src/test/java/ec/edu/espe/cargorex/` (pruebas).

## Phase 1: Foundational

- [X] T001 Crear las excepciones de negocio en compartido/RecursoNoEncontradoException.java y compartido/ConflictoException.java
- [X] T002 Crear el formato común de errores en compartido/ManejadorErrores.java y compartido/ErrorDeCampo.java
- [X] T003 [P] Preparar las pruebas de API contra PostgreSQL en PruebaDeApi.java

**Checkpoint**: todo error de la API tendrá el mismo formato.

## Phase 2: User Story 1 - Registrar y mantener docentes (P1) 🎯 MVP

**Independent Test**: registrar, consultar y actualizar un docente.

- [X] T004 [US1] Probar las operaciones de docentes y sus errores en docente/DocenteApiTest.java
- [X] T005 [US1] Crear la tabla en backend/src/main/resources/db/migration/V1__docentes.sql
- [X] T006 [US1] Crear la entidad y el régimen en docente/Docente.java y docente/Regimen.java según `data-model.md`: `Docente.identificacion`, `Docente.nombres`, `Docente.apellidos`, `Docente.relacionLaboral` y `Docente.dedicacion`
- [X] T007 [US1] Crear el servicio en docente/DocenteServicio.java
- [X] T008 [US1] Crear la API en docente/DocenteControlador.java según contracts/api.md

**Checkpoint**: se pueden mantener docentes.

## Phase 3: User Story 2 - Registrar periodos académicos (P2)

**Independent Test**: registrar y consultar un periodo.

- [ ] T009 [US2] Probar las operaciones de periodos y sus errores en periodo/PeriodoApiTest.java
- [ ] T010 [US2] Crear la tabla en backend/src/main/resources/db/migration/V2__periodos_academicos.sql
- [ ] T011 [US2] Crear la entidad en periodo/PeriodoAcademico.java según `data-model.md`: `PeriodoAcademico.codigo`, `PeriodoAcademico.nombre`, `PeriodoAcademico.fechaInicio` y `PeriodoAcademico.fechaFin`
- [ ] T012 [US2] Crear el servicio en periodo/PeriodoServicio.java
- [ ] T013 [US2] Crear la API en periodo/PeriodoControlador.java según contracts/api.md

## Phase 4: Polish

- [ ] T014 Ejecutar los pasos de specs/002-docentes-periodos/quickstart.md

## Dependencies & Execution Order

- La fase 1 bloquea las demás. US1 y US2 son independientes entre sí.

## Implementation Strategy

La fase 2 ya permite mantener docentes. La 3 añade los periodos.
