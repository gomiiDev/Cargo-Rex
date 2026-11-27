# Implementation Plan: Generar y consultar la carga horaria

**Branch**: `005-generar-carga-horaria` | **Date**: 2026-12-09 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/005-generar-carga-horaria/spec.md`

## Summary

Un servicio une las funcionalidades anteriores: obtiene el docente y el periodo (002), busca los umbrales (003), reúne las horas (004), las valida (001) y guarda el resultado. Se expone en una API REST.

## Technical Context

**Language/Version**: Java 25

**Primary Dependencies**: Spring Boot 4.2 (Web MVC, Validation, Data JPA), Flyway

**Storage**: PostgreSQL 18

**Testing**: JUnit 5, AssertJ, MockMvc y Testcontainers

**Target Platform**: servidor Linux

**Project Type**: servicio web

**Performance Goals**: N/A

**Constraints**: una carga por docente y periodo, garantizado por la base de datos

**Scale/Scope**: 2 tablas, 3 operaciones

## Constitution Check

| Principio | Cumplimiento |
|---|---|
| I. Una sola fuente | La respuesta cita el identificador de cada regla incumplida |
| II. Reglas aisladas | `ValidadorCargaHoraria` no cambia; `RecolectorHoras` se prueba sin Spring |
| III. Umbrales como datos | La carga guarda una copia de los umbrales y de la norma |
| IV. Conceptos separados | Cinco columnas de horas, enteras; los datos que faltan impiden generar |
| V. Pruebas | La API se prueba contra PostgreSQL real |

Sin excepciones, antes y después del diseño.

## Project Structure

### Documentation (this feature)

```text
specs/005-generar-carga-horaria/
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
├── compartido/NoProcesableException.java
└── cargahoraria/
    ├── RecolectorHoras.java
    ├── CargaHoraria.java
    ├── CargaHorariaRepositorio.java
    ├── CargaHorariaServicio.java
    ├── CargaHorariaControlador.java
    ├── PeticionCargaHoraria.java
    └── RespuestaCargaHoraria.java

backend/src/main/resources/db/migration/V4__cargas_horarias.sql

backend/src/test/java/ec/edu/espe/cargorex/cargahoraria/
├── RecolectorHorasTest.java
└── CargaHorariaApiTest.java
```

**Structure Decision**: todo vive en `cargahoraria`, que usa los servicios de `docente`, `periodo` y `parametros`.
