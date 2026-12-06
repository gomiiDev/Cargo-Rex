# Tasks: Pantalla de periodos académicos

**Input**: Design documents from `/specs/009-pantalla-periodos/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/pantallas.md

**Tests**: incluidas (constitución, principio V). Se escriben antes que el código.

Las rutas parten de `frontend/src/app/`.

## Phase 1: Foundational

- [ ] T001 Probar la conversión de fechas (sin desfase por UTC) y el adaptador del calendario en compartido/fechas.spec.ts
- [ ] T002 Crear `fechaLegible`, `aTextoFecha`, `deTextoFecha` y `AdaptadorFechaEcuador` en compartido/fechas.ts
- [ ] T003 Crear el servicio de la API en periodos/periodos-api.ts con `RespuestaPeriodo` y `DatosPeriodo`

## Phase 2: User Story 1 - Ver los periodos registrados (P1) 🎯 MVP

**Independent Test**: la lista muestra los periodos en el orden de la API o, si no hay, ofrece registrar el primero.

- [ ] T004 [US1] Probar la lista, las fechas, el estado vacío y el error sin conexión en periodos/lista-periodos.spec.ts
- [ ] T005 [US1] Crear la lista en periodos/lista-periodos.ts y su ruta en periodos/periodos.routes.ts

## Phase 3: User Story 2 - Registrar un periodo (P1)

**Independent Test**: registrar un periodo y ver los avisos de fecha y de código repetido.

- [ ] T006 [US2] Probar el registro, las fechas enviadas como texto, la fecha de fin anterior, los errores de campo y el 409 en periodos/formulario-periodo.spec.ts
- [ ] T007 [US2] Crear el formulario según data-model.md (`codigo`, `nombre`, `fechaInicio`, `fechaFin`) en periodos/formulario-periodo.ts y su ruta `nuevo`

## Phase 4: Polish

- [ ] T008 Ejecutar `npm test`, `npm run build` y los pasos de specs/009-pantalla-periodos/quickstart.md

## Dependencies & Execution Order

- La fase 1 bloquea las demás. US1 y US2 son independientes salvo por la ruta.

## Implementation Strategy

Las utilidades de fechas primero, después la lista y por último el formulario.
