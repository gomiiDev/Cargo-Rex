# Tasks: Base de la aplicación web

**Input**: Design documents from `/specs/007-base-angular/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/rutas.md

**Tests**: incluidas (constitución, principio V). Se escriben antes que el código.

Las rutas parten de `frontend/`.

## Phase 1: Setup

- [ ] T001 Generar la aplicación con los comandos de la sección 8 del traspaso (sustituye frontend/README.md) y confirmarla sin cambios
- [ ] T002 Añadir `@fontsource-variable/space-grotesk` en package.json, los scripts `test` (`ng test --watch=false`) y `tipos`, y excluir frontend/src/app/api/ en metricas/config.json

## Phase 2: Foundational

- [ ] T003 Definir colores, bordes, sombras y fuente en src/estilos/_variables.scss según la sección 7 del traspaso
- [ ] T004 Aplicar el tema de Material con `mat.theme-overrides` y los estilos globales (foco de 3 px, botón principal, `prefers-reduced-motion`) en src/styles.scss; servir la fuente desde angular.json y quitar los enlaces externos de src/index.html
- [ ] T005 Registrar `es-EC`, `HttpClient` y el router en src/app/app.config.ts

## Phase 3: User Story 1 - Moverse entre las secciones (P1) 🎯 MVP

**Independent Test**: recorrer las cinco secciones y comprobar la sección activa.

- [ ] T006 [US1] Probar la navegación, la sección activa (`aria-current`) y las rutas de contracts/rutas.md en src/app/app.spec.ts
- [ ] T007 [US1] Crear src/app/compartido/pagina-pendiente.ts y src/app/compartido/pagina-no-encontrada.ts
- [ ] T008 [US1] Declarar las rutas con carga diferida en src/app/app.routes.ts, src/app/cargas/cargas.routes.ts, src/app/docentes/docentes.routes.ts, src/app/periodos/periodos.routes.ts y src/app/umbrales/umbrales.routes.ts
- [ ] T009 [US1] Crear la cabecera y la navegación en src/app/app.ts, src/app/app.html y src/app/app.scss

## Phase 4: User Story 2 - Entender cualquier error de la misma forma (P1)

**Independent Test**: traducir y mostrar cada uno de los seis tipos de error.

- [ ] T010 [US2] Probar `traducirError` con los seis casos de data-model.md en src/app/compartido/errores/error-api.spec.ts
- [ ] T011 [US2] Crear `ErrorApi` y `traducirError` en src/app/compartido/errores/error-api.ts según data-model.md (`ErrorApi.tipo`, `ErrorApi.mensaje`, `ErrorApi.campos`)
- [ ] T012 [US2] Probar el aviso (títulos, «Reintentar», enlace a la lista y `role="alert"`) en src/app/compartido/errores/aviso-error.spec.ts
- [ ] T013 [US2] Crear el aviso común en src/app/compartido/errores/aviso-error.ts
- [ ] T014 [US2] Configurar el proxy en proxy.conf.json y angular.json, guardar openapi.json con el contrato de la 006 y generar src/app/api/tipos.ts con `npm run tipos`

## Phase 5: User Story 3 - Un aspecto sobrio que se pueda cambiar (P2)

**Independent Test**: comprobar que ningún componente escribe colores y que no hay recursos externos.

- [ ] T015 [US3] Comprobar que solo src/estilos/_variables.scss contiene colores y que no hay logotipos, nombre de la universidad ni direcciones externas en src/

## Phase 6: Polish

- [ ] T016 Escribir frontend/README.md: requisitos, arranque, comandos, tipos y aviso de que no tiene inicio de sesión
- [ ] T017 Ejecutar `npm test`, `npm run build` y los pasos de specs/007-base-angular/quickstart.md, también a 1024 px

## Dependencies & Execution Order

- T001 → T002 → fase 2 → historias. US1 y US2 son independientes. US3 revisa el resultado de las anteriores.

## Implementation Strategy

Primero la aplicación generada, intacta. Después el tema y la navegación (US1), y por último la conexión con la API y los errores (US2).
