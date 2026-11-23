# Tasks: Entradas simuladas de los sistemas externos

**Input**: Design documents from `/specs/004-entradas-simuladas/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md

**Tests**: incluidas, porque la constitución las exige (principio V). Se escriben antes que el código.

Las rutas parten de `backend/src/main/java/ec/edu/espe/cargorex/` (código) y `backend/src/test/java/ec/edu/espe/cargorex/` (pruebas).

## Phase 1: Foundational

- [ ] T001 Definir las entradas en cargahoraria/EntradaDocencia.java, cargahoraria/EntradaInvestigacion.java, cargahoraria/EntradaVinculacion.java, cargahoraria/EntradaGestion.java y cargahoraria/HorasDocencia.java

## Phase 2: User Story 1 - Obtener las horas de cada actividad (P1) 🎯 MVP

**Independent Test**: pedir las horas de un docente simulado.

- [ ] T002 [US1] Probar las horas de las cuatro actividades en integracion/EntradasSimuladasTest.java
- [ ] T003 [US1] Crear los datos de C-01 a C-10 y del docente incompleto en backend/src/main/resources/simulacion/horas.yaml
- [ ] T004 [US1] Leer y comprobar los datos en integracion/DatosSimulados.java según la tabla «Registro simulado» de `data-model.md`
- [ ] T005 [US1] Crear las cuatro entradas simuladas en integracion/DocenciaSimulada.java, integracion/InvestigacionSimulada.java, integracion/VinculacionSimulada.java e integracion/GestionSimulada.java

## Phase 3: User Story 2 - Distinguir «sin datos» de «0 horas» (P1)

**Independent Test**: pedir un dato que es 0 y otro que falta.

- [ ] T006 [US2] Probar los datos ausentes en integracion/EntradasSimuladasTest.java
- [ ] T007 [US2] Probar que se rechazan los registros repetidos y las horas negativas en integracion/DatosSimuladosTest.java

## Phase 4: Polish

- [ ] T008 Ejecutar los pasos de specs/004-entradas-simuladas/quickstart.md

## Dependencies & Execution Order

- T001 bloquea las demás. T006 y T007 necesitan T004 y T005.

## Implementation Strategy

Las interfaces permiten avanzar con la carga horaria aunque la simulación cambie.
