# Implementation Plan: Umbrales por régimen y vigencia

**Branch**: `003-umbrales-vigencia` | **Date**: 2026-12-09 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/003-umbrales-vigencia/spec.md`

## Summary

Tabla de umbrales con vigencia en PostgreSQL, que impide los solapamientos, y una API de consulta. Reutiliza el valor `Umbrales` de la funcionalidad 001.

## Technical Context

**Language/Version**: Java 25

**Primary Dependencies**: Spring Boot 4.2 (Web MVC, Data JPA), Flyway

**Storage**: PostgreSQL 18, con la extensión `btree_gist`

**Testing**: JUnit 5, AssertJ, MockMvc y Testcontainers

**Target Platform**: servidor Linux

**Project Type**: servicio web

**Performance Goals**: N/A

**Constraints**: sin umbrales en el código Java

**Scale/Scope**: 1 tabla, 2 operaciones de consulta

## Constitution Check

| Principio | Cumplimiento |
|---|---|
| I. Una sola fuente | Los valores citan RN-01, RN-06 y RN-07 en la migración |
| II. Reglas aisladas | `ValidadorCargaHoraria` no cambia |
| III. Umbrales como datos | Régimen, vigencia y norma son obligatorios en la tabla |
| IV. Conceptos separados | Relación laboral y dedicación son columnas distintas |
| V. Pruebas | El solapamiento se prueba contra PostgreSQL real |

Sin excepciones, antes y después del diseño.

## Project Structure

### Documentation (this feature)

```text
specs/003-umbrales-vigencia/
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
├── compartido/ManejadorErrores.java      (parámetros no válidos)
└── parametros/
    ├── Umbrales.java                     (pasa a ser embebible)
    ├── UmbralRegimen.java
    ├── UmbralRepositorio.java
    ├── UmbralServicio.java
    ├── UmbralControlador.java
    └── RespuestaUmbral.java

backend/src/main/resources/db/migration/V3__umbrales.sql

backend/src/test/java/ec/edu/espe/cargorex/parametros/
├── UmbralApiTest.java
└── VigenciaUmbralesTest.java
```

**Structure Decision**: todo vive en `parametros`, que depende de `docente` solo por `Regimen`.
