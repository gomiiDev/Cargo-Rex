# Tasks: Contrato de la API para el frontend

**Input**: Design documents from `/specs/006-contrato-openapi/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/api.md

**Tests**: incluidas, porque la issue #11 y la constitución las exigen (principio V). Se escriben antes que el código.

Las rutas parten de `backend/src/main/java/ec/edu/espe/cargorex/` (código) y `backend/src/test/java/ec/edu/espe/cargorex/` (pruebas).

## Phase 1: User Story 1 - Saber qué datos llegan siempre (P1) 🎯 MVP

**Independent Test**: leer el contrato y comprobar que cada campo de cada respuesta es obligatorio.

- [X] T001 [US1] Probar que los campos de las respuestas son obligatorios y que los de las peticiones no cambian en DocumentacionApiTest.java
- [X] T002 [US1] Marcar como obligatorios los campos de los esquemas que alcanzan las respuestas 2xx con un `OpenApiCustomizer` en compartido/ConfiguracionOpenApi.java según `data-model.md`: `RespuestaDocente`, `RespuestaPeriodo`, `RespuestaUmbral`, `RespuestaCargaHoraria`, `HorasPorActividad`, `Umbrales` y `ReglaIncumplida`; sin cambiar `DatosDocente`, `DatosPeriodo` ni `PeticionCargaHoraria`

## Phase 2: User Story 2 - Nombrar cada operación (P1)

**Independent Test**: leer los `operationId` del contrato y compararlos con contracts/api.md.

- [X] T003 [US2] Probar que cada operación tiene el nombre acordado, único y sin sufijo numérico en DocumentacionApiTest.java
- [X] T004 [US2] Añadir el `operationId` de contracts/api.md a cada `@Operation` en docente/DocenteControlador.java, periodo/PeriodoControlador.java, parametros/UmbralControlador.java y cargahoraria/CargaHorariaControlador.java

## Phase 3: User Story 3 - Leer los errores de los campos (P2)

**Independent Test**: leer el esquema de error del contrato y las respuestas de error de cada operación.

- [X] T005 [US3] Probar que el formato de error describe `title`, `status`, `detail` y la lista opcional `errores`, y que todas las respuestas de error lo usan, en DocumentacionApiTest.java
- [X] T006 [US3] Crear compartido/Problema.java según `data-model.md` (`Problema.title`, `Problema.status` y `Problema.detail` obligatorios; `Problema.errores` opcional), declarar obligatorios `ErrorDeCampo.campo` y `ErrorDeCampo.mensaje` en compartido/ErrorDeCampo.java, y usar `Problema` en compartido/RespuestasDeError.java

## Phase 4: Polish

- [X] T007 Ejecutar `./mvnw verify` (las pruebas existentes de la API pasan sin cambios, FR-005) y los pasos de specs/006-contrato-openapi/quickstart.md

## Dependencies & Execution Order

- Las tres historias son independientes y tocan archivos distintos, salvo DocumentacionApiTest.java, que comparten. Se hacen en orden para no editar ese archivo a la vez.
- T007 va al final.

## Implementation Strategy

La fase 1 hace útiles los tipos generados. Las fases 2 y 3 completan el contrato que el frontend usará desde la funcionalidad 007.
