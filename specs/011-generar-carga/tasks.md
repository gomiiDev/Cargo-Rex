# Tasks: Generar la carga horaria y ver el resultado

**Input**: Design documents from `/specs/011-generar-carga/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/pantallas.md

**Tests**: incluidas (constitución, principio V). Se escriben antes que el código.

Las rutas parten de `frontend/src/app/`.

## Phase 1: Foundational

- [ ] T001 Añadir `ACTIVIDADES` en compartido/etiquetas.ts y los colores de las actividades en estilos/_variables.scss
- [ ] T002 Crear el servicio en cargas/cargas-api.ts con `generar()` que devuelve la carga y si sustituyó a otra

## Phase 2: User Story 1 - Generar la carga y ver si es válida (P1) 🎯 MVP

**Independent Test**: generar con `1700000004` (válida) y `1700000009` (no válida).

- [ ] T003 [US1] Probar las casillas, las letras, las vacías, el exceso tras el límite y la alternativa de texto en cargas/barra-horas.spec.ts
- [ ] T004 [US1] Crear la barra en cargas/barra-horas.ts
- [ ] T005 [US1] Probar el estado, el total, los incumplimientos y la norma en cargas/resultado-carga.spec.ts
- [ ] T006 [US1] Crear el resultado en cargas/resultado-carga.ts
- [ ] T007 [US1] Probar la selección, la petición única, el resultado anunciado y la sombra en cargas/generar-carga.spec.ts
- [ ] T008 [US1] Crear la pantalla en cargas/generar-carga.ts y su ruta `/` en app.routes.ts

## Phase 3: User Story 2 - Distinguir una carga que no se pudo generar (P1)

- [ ] T009 [US2] Probar el 422 y el aviso común en cargas/generar-carga.spec.ts
- [ ] T010 [US2] Mostrar el 422 como «No se pudo generar» en cargas/generar-carga.ts

## Phase 4: User Story 3 - Saber que se sustituyó una carga anterior (P2)

- [ ] T011 [US3] Probar 201 sin aviso y 200 con aviso en cargas/generar-carga.spec.ts
- [ ] T012 [US3] Avisar de la sustitución en cargas/resultado-carga.ts

## Phase 5: User Story 4 - Empezar sin docentes o sin periodos (P2)

- [ ] T013 [US4] Probar los enlaces de registro sin docentes y sin periodos en cargas/generar-carga.spec.ts
- [ ] T014 [US4] Mostrar los enlaces de registro en cargas/generar-carga.ts

## Phase 6: Polish

- [ ] T015 Ejecutar `npm test`, `npm run build` y los pasos de specs/011-generar-carga/quickstart.md

## Dependencies & Execution Order

- La fase 1 bloquea las demás. La barra y el resultado van antes que la pantalla.

## Implementation Strategy

La barra y el resultado primero (se reutilizan en la #17); después la pantalla y sus estados.
