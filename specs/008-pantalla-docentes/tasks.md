# Tasks: Pantalla de docentes

**Input**: Design documents from `/specs/008-pantalla-docentes/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/pantallas.md

**Tests**: incluidas (constitución, principio V). Se escriben antes que el código.

Las rutas parten de `frontend/src/app/`.

## Phase 1: Foundational

- [X] T001 Probar las etiquetas y la asignación de errores de campo en compartido/etiquetas.spec.ts y compartido/errores/errores-de-campo.spec.ts
- [X] T002 Crear las etiquetas según data-model.md en compartido/etiquetas.ts y `asignarErroresDeCampo` en compartido/errores/errores-de-campo.ts
- [X] T003 Crear el servicio de la API en docentes/docentes-api.ts con los tipos `RespuestaDocente` y `DatosDocente`

## Phase 2: User Story 1 - Ver los docentes registrados (P1) 🎯 MVP

**Independent Test**: la lista muestra los docentes o, si no hay, ofrece registrar el primero.

- [X] T004 [US1] Probar la lista, el estado vacío y el error sin conexión en docentes/lista-docentes.spec.ts
- [X] T005 [US1] Crear la lista en docentes/lista-docentes.ts y su ruta en docentes/docentes.routes.ts

## Phase 3: User Story 2 - Registrar un docente (P1)

**Independent Test**: registrar un docente y ver los errores de campo y de identificación repetida.

- [X] T006 [US2] Probar el registro, la validación en el cliente, los errores de campo y el 409 en docentes/formulario-docente.spec.ts
- [X] T007 [US2] Crear el formulario según data-model.md (`identificacion`, `nombres`, `apellidos`, `relacionLaboral`, `dedicacion`) en docentes/formulario-docente.ts y su ruta `nuevo`

## Phase 4: User Story 3 - Corregir los datos de un docente (P2)

**Independent Test**: abrir un docente, cambiarlo y guardarlo; abrir uno que no existe.

- [X] T008 [US3] Probar la carga del docente, la actualización y el 404 en docentes/formulario-docente.spec.ts
- [X] T009 [US3] Cargar y actualizar el docente en docentes/formulario-docente.ts y añadir la ruta `:id`

## Phase 5: Polish

- [X] T010 Ejecutar `npm test`, `npm run build` y los pasos de specs/008-pantalla-docentes/quickstart.md

## Dependencies & Execution Order

- La fase 1 bloquea las demás. US2 y US3 comparten el formulario: US3 va después.

## Implementation Strategy

La lista primero; después registrar y, por último, corregir con el mismo formulario.
