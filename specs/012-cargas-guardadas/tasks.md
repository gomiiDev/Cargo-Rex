# Tasks: Consultar las cargas guardadas

**Input**: Design documents from `/specs/012-cargas-guardadas/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/pantallas.md

**Tests**: incluidas (constitución, principio V). Se escriben antes que el código.

Las rutas parten de `frontend/src/app/`.

## Phase 1: Foundational

- [ ] T001 Añadir `buscar(filtros)` y `obtener(id)` en cargas/cargas-api.ts

## Phase 2: User Story 1 - Ver las cargas guardadas (P1) 🎯 MVP

**Independent Test**: la tabla muestra las cargas o, si no hay, enlaza a generar.

- [ ] T002 [US1] Probar la tabla, el estado como texto, el estado vacío y el error sin conexión en cargas/lista-cargas.spec.ts
- [ ] T003 [US1] Crear la lista en cargas/lista-cargas.ts y su ruta en cargas/cargas.routes.ts

## Phase 3: User Story 2 - Filtrar por docente y por periodo (P1)

**Independent Test**: los filtros cambian la dirección y la petición.

- [ ] T004 [US2] Probar los filtros leídos de la dirección, la navegación al elegir y «Quitar los filtros» en cargas/lista-cargas.spec.ts
- [ ] T005 [US2] Añadir los filtros en cargas/lista-cargas.ts

## Phase 4: User Story 3 - Abrir el detalle y volver (P1)

**Independent Test**: abrir el detalle desde una lista filtrada y volver con los filtros.

- [ ] T006 [US3] Probar el detalle, el enlace de vuelta con los filtros y el 404 en cargas/detalle-carga.spec.ts
- [ ] T007 [US3] Crear el detalle en cargas/detalle-carga.ts, su ruta `:id` y eliminar compartido/pagina-pendiente.ts

## Phase 5: Polish

- [ ] T008 Ejecutar `npm test`, `npm run build` y los pasos de specs/012-cargas-guardadas/quickstart.md

## Dependencies & Execution Order

- La fase 1 bloquea las demás. US2 amplía la lista de US1; US3 solo necesita la fase 1.

## Implementation Strategy

La lista primero, después los filtros y por último el detalle.
