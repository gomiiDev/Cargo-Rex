# Tasks: Pantalla de umbrales

**Input**: Design documents from `/specs/010-pantalla-umbrales/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/pantallas.md

**Tests**: incluidas (constitución, principio V). Se escriben antes que el código.

Las rutas parten de `frontend/src/app/`.

## Phase 1: Foundational

- [ ] T001 Probar `hoyEnTexto` y `vigenteEn` en compartido/fechas.spec.ts
- [ ] T002 Crear el token `HOY`, `hoyEnTexto` y `vigenteEn` en compartido/fechas.ts
- [ ] T003 Crear el servicio de la API en umbrales/umbrales-api.ts con `RespuestaUmbral`

## Phase 2: User Story 1 - Consultar los umbrales de cada régimen (P1) 🎯 MVP

**Independent Test**: la tabla muestra cada régimen con sus cifras, vigencia y norma.

- [ ] T004 [US1] Probar la tabla, las etiquetas, las fechas, el estado vacío y el error sin conexión en umbrales/lista-umbrales.spec.ts
- [ ] T005 [US1] Crear la tabla en umbrales/lista-umbrales.ts y su ruta en umbrales/umbrales.routes.ts

## Phase 3: User Story 2 - Distinguir los umbrales vigentes hoy (P1)

**Independent Test**: solo el umbral que cubre hoy se marca «Vigente hoy».

- [ ] T006 [US2] Probar la marca con hoy dentro, en el último día y fuera de la vigencia en umbrales/lista-umbrales.spec.ts
- [ ] T007 [US2] Marcar «Vigente hoy» en umbrales/lista-umbrales.ts con el token `HOY`

## Phase 4: Polish

- [ ] T008 Ejecutar `npm test`, `npm run build` y los pasos de specs/010-pantalla-umbrales/quickstart.md

## Dependencies & Execution Order

- La fase 1 bloquea las demás. US2 amplía la tabla de US1.

## Implementation Strategy

La tabla primero; después la marca de vigencia.
