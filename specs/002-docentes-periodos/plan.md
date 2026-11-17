# Implementation Plan: Registrar docentes y periodos académicos

**Branch**: `002-docentes-periodos` | **Date**: 2026-12-09 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/002-docentes-periodos/spec.md`

## Summary

API REST para docentes y periodos sobre PostgreSQL, con un formato de error común para todo el backend.

## Technical Context

**Language/Version**: Java 25

**Primary Dependencies**: Spring Boot 4.2 (Web MVC, Validation, Data JPA), Flyway

**Storage**: PostgreSQL 18

**Testing**: JUnit 5, AssertJ, MockMvc y Testcontainers

**Target Platform**: servidor Linux

**Project Type**: servicio web

**Performance Goals**: N/A

**Constraints**: el esquema solo cambia con migraciones; unicidad garantizada por la base de datos

**Scale/Scope**: 2 entidades, 7 operaciones

## Constitution Check

| Principio | Cumplimiento |
|---|---|
| I. Una sola fuente | No introduce reglas de la carga horaria |
| II. Reglas aisladas | No modifica `ValidadorCargaHoraria` |
| III. Umbrales como datos | No aplica |
| IV. Conceptos separados | `relacion_laboral` y `dedicacion` son columnas distintas |
| V. Pruebas | La API se prueba contra PostgreSQL real |
| Errores RFC 9457 | `ManejadorErrores` usa `ProblemDetail` |

Sin excepciones, antes y después del diseño.

## Project Structure

### Documentation (this feature)

```text
specs/002-docentes-periodos/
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
├── compartido/   ManejadorErrores, ErrorDeCampo, RecursoNoEncontradoException, ConflictoException
├── docente/      Docente, Regimen, RelacionLaboral, Dedicacion, repositorio, servicio, controlador y DTO
└── periodo/      PeriodoAcademico, repositorio, servicio, controlador y DTO

backend/src/main/resources/db/migration/
├── V1__docentes.sql
└── V2__periodos_academicos.sql

backend/src/test/java/ec/edu/espe/cargorex/
├── PruebaDeApi.java
├── docente/DocenteApiTest.java
└── periodo/PeriodoApiTest.java
```

**Structure Decision**: un paquete por concepto del dominio. Se añade `periodo`, que no estaba previsto, porque no pertenece ni al docente ni a la carga.
