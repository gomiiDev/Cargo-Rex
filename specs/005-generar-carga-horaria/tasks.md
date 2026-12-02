# Tasks: Generar y consultar la carga horaria

**Input**: Design documents from `/specs/005-generar-carga-horaria/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/api.md

**Tests**: incluidas, porque la constitución las exige (principio V). Se escriben antes que el código.

Las rutas parten de `backend/src/main/java/ec/edu/espe/cargorex/` (código) y `backend/src/test/java/ec/edu/espe/cargorex/` (pruebas).

## Phase 1: Foundational

- [X] T001 Crear el error 422 en compartido/NoProcesableException.java y compartido/ManejadorErrores.java
- [X] T002 Crear las tablas en backend/src/main/resources/db/migration/V4__cargas_horarias.sql
- [X] T003 Crear la entidad en cargahoraria/CargaHoraria.java y el repositorio en cargahoraria/CargaHorariaRepositorio.java según `data-model.md`: `CargaHoraria.docente`, `CargaHoraria.periodo`, `CargaHoraria.horas`, `CargaHoraria.umbrales`, `CargaHoraria.norma`, `CargaHoraria.incumplimientos`, `CargaHoraria.generadaEn`, `Incumplimiento.regla` e `Incumplimiento.mensaje`

## Phase 2: User Story 1 - Generar la carga de un docente (P1) 🎯 MVP

**Independent Test**: generar la carga de un docente con datos simulados.

- [X] T004 [US1] Probar que se reúnen las horas y se indican todas las que faltan en cargahoraria/RecolectorHorasTest.java
- [X] T005 [US1] Reunir las horas de las cuatro entradas en cargahoraria/RecolectorHoras.java
- [X] T006 [US1] Generar, validar y guardar la carga en cargahoraria/CargaHorariaServicio.java
- [ ] T007 [US1] Probar la generación y sus errores en cargahoraria/CargaHorariaApiTest.java
- [ ] T008 [US1] Crear la operación de generar en cargahoraria/CargaHorariaControlador.java, cargahoraria/PeticionCargaHoraria.java y cargahoraria/RespuestaCargaHoraria.java según contracts/api.md

## Phase 3: User Story 2 - Consultar las cargas guardadas (P2)

**Independent Test**: filtrar cargas por docente y por periodo.

- [ ] T009 [US2] Probar la consulta, los filtros y la copia de los umbrales en cargahoraria/CargaHorariaApiTest.java
- [ ] T010 [US2] Crear las consultas en cargahoraria/CargaHorariaServicio.java y cargahoraria/CargaHorariaControlador.java

## Phase 4: Polish

- [ ] T011 Ejecutar los pasos de specs/005-generar-carga-horaria/quickstart.md

## Dependencies & Execution Order

- La fase 1 bloquea las demás. US2 necesita cargas generadas por US1.

## Implementation Strategy

La fase 2 entrega el objetivo del sistema. La 3 permite consultarlo.
