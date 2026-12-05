# Implementation Plan: Contrato de la API para el frontend

**Branch**: `006-contrato-openapi` | **Date**: 2026-12-09 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/006-contrato-openapi/spec.md`

## Summary

Solo cambia la descripción OpenAPI que publica springdoc. Un `OpenApiCustomizer` en `ConfiguracionOpenApi` marca como obligatorios los campos de las respuestas correctas, sin anotar las clases del dominio. Cada `@Operation` recibe un `operationId` propio. Un esquema `Problema` sustituye a `ProblemDetail` en la documentación de los errores. Las respuestas de la API no cambian.

## Technical Context

**Language/Version**: Java 25

**Primary Dependencies**: Spring Boot 4.2, springdoc-openapi 3.2.1 (OpenAPI 3.1)

**Storage**: N/A (no cambia el esquema)

**Testing**: JUnit 5, AssertJ, JsonPath y MockMvc (`DocumentacionApiTest`)

**Target Platform**: servidor Linux

**Project Type**: servicio web

**Performance Goals**: N/A

**Constraints**: las respuestas de la API no cambian (FR-005). Las clases del dominio no se anotan (FR-007)

**Scale/Scope**: 12 operaciones, 7 esquemas de respuesta y 1 de error

## Constitution Check

| Principio | Cumplimiento |
|---|---|
| I. Una sola fuente | No toca reglas de negocio |
| II. Reglas aisladas | Las reglas no cambian. El ajuste vive en `compartido` |
| III. Umbrales como datos | No cambia. `Umbrales` se describe sin anotarlo |
| IV. Conceptos separados | No cambia el modelo |
| V. Pruebas | `DocumentacionApiTest` comprueba los tres puntos. Las pruebas de la API no cambian y deben pasar |
| VI. El frontend muestra | Hace posible generar los tipos del frontend desde el contrato |

Sin excepciones, antes y después del diseño.

## Project Structure

### Documentation (this feature)

```text
specs/006-contrato-openapi/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/api.md
└── tasks.md
```

### Source Code (repository root)

```text
backend/src/main/java/ec/edu/espe/cargorex/
├── compartido/
│   ├── ConfiguracionOpenApi.java      # OpenApiCustomizer de los campos obligatorios
│   ├── Problema.java                  # esquema del formato de error, solo para la documentación
│   ├── ErrorDeCampo.java              # campo y mensaje obligatorios en el contrato
│   └── RespuestasDeError.java         # usa Problema en lugar de ProblemDetail
├── docente/DocenteControlador.java    # operationId
├── periodo/PeriodoControlador.java    # operationId
├── parametros/UmbralControlador.java  # operationId
└── cargahoraria/CargaHorariaControlador.java  # operationId

backend/src/test/java/ec/edu/espe/cargorex/DocumentacionApiTest.java
```

**Structure Decision**: el ajuste del contrato vive en `compartido`, junto a la documentación de errores que ya existía. Los controladores solo reciben el nombre de cada operación.
