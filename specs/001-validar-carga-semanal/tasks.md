# Tasks: Validar la carga horaria semanal

**Input**: Design documents from `/specs/001-validar-carga-semanal/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md

**Tests**: incluidas, porque la constitución las exige (principio V). Se escriben antes que el código.

Las rutas parten de `backend/src/main/java/ec/edu/espe/cargorex/` (código) y `backend/src/test/java/ec/edu/espe/cargorex/` (pruebas).

## Phase 1: Foundational

- [ ] T001 [P] Probar las restricciones de los umbrales en parametros/UmbralesTest.java
- [ ] T002 [P] Probar la suma y el rechazo de negativos en cargahoraria/HorasPorActividadTest.java
- [ ] T003 [P] Crear el valor Umbrales en parametros/Umbrales.java con las restricciones de `data-model.md` para `Umbrales.horasSemanales`, `Umbrales.claseMinimo`, `Umbrales.claseMinimoReducido` y `Umbrales.claseMaximo`
- [ ] T004 [P] Crear el valor HorasPorActividad en cargahoraria/HorasPorActividad.java con las restricciones de `data-model.md` para `HorasPorActividad.clase`, `HorasPorActividad.otrasDocencia`, `HorasPorActividad.investigacion`, `HorasPorActividad.vinculacion` y `HorasPorActividad.gestion`

**Checkpoint**: existen las entradas del validador.

## Phase 2: User Story 1 - Comprobar que la carga suma 40 horas (P1) 🎯 MVP

**Independent Test**: validar cargas de 39, 40 y 41 horas.

- [ ] T005 [US1] Probar RN-03 con horas de menos, exactas y de más en cargahoraria/ValidadorCargaHorariaTest.java
- [ ] T006 [US1] Crear Regla, Incumplimiento y ResultadoValidacion en cargahoraria/Regla.java, cargahoraria/Incumplimiento.java y cargahoraria/ResultadoValidacion.java
- [ ] T007 [US1] Comprobar el total en cargahoraria/ValidadorCargaHoraria.java

**Checkpoint**: se detectan las cargas que no suman la jornada.

## Phase 3: User Story 2 - Comprobar los límites de horas de clase (P1)

**Independent Test**: validar cargas de 40 horas que solo difieren en las de clase.

- [ ] T008 [US2] Probar RN-06, RN-07 y los valores límite en cargahoraria/ValidadorCargaHorariaTest.java
- [ ] T009 [US2] Comprobar el mínimo, el mínimo reducido y el máximo en cargahoraria/ValidadorCargaHoraria.java

## Phase 4: Polish

- [ ] T010 Probar los casos C-01 a C-10 en cargahoraria/CasosDeReferenciaTest.java
- [ ] T011 Ejecutar los pasos de specs/001-validar-carga-semanal/quickstart.md

## Dependencies & Execution Order

- La fase 1 bloquea las demás. US2 amplía el validador de US1. T010 necesita ambas.
- T001 a T004 afectan a archivos distintos y pueden hacerse en paralelo.

## Implementation Strategy

Con la fase 2 ya se puede comprobar el total. La fase 3 añade los límites y la 4 confirma los casos de la norma.
