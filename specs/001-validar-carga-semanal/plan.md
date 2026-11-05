# Implementation Plan: Validar la carga horaria semanal

**Branch**: `001-validar-carga-semanal` | **Date**: 2026-12-09 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/001-validar-carga-semanal/spec.md`

## Summary

Reglas puras en Java: un validador recibe las horas por actividad y los umbrales, y devuelve el total y la lista de reglas incumplidas. No hay API ni base de datos en esta funcionalidad.

## Technical Context

**Language/Version**: Java 25

**Primary Dependencies**: ninguna en el código de producto

**Storage**: N/A

**Testing**: JUnit 5 y AssertJ, sin contexto de Spring

**Target Platform**: servidor Linux

**Project Type**: servicio web (solo la capa de reglas)

**Performance Goals**: N/A

**Constraints**: horas como enteros (D-05); ningún umbral como constante

**Scale/Scope**: un régimen, 10 casos de referencia

## Constitution Check

| Principio | Cumplimiento |
|---|---|
| I. Una sola fuente | Cada incumplimiento lleva el identificador de su regla; las pruebas citan `RN-` y `C-` |
| II. Reglas aisladas | El paquete `cargahoraria` no importa Spring ni JPA |
| III. Umbrales como datos | El validador los recibe en cada llamada |
| IV. Conceptos separados | Clase y otra docencia son campos distintos; horas `int` |
| V. Pruebas | Los 10 casos son una prueba parametrizada |

Sin excepciones, antes y después del diseño.

## Project Structure

### Documentation (this feature)

```text
specs/001-validar-carga-semanal/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
└── tasks.md
```

No hay `contracts/`: la funcionalidad no expone ninguna interfaz externa.

### Source Code (repository root)

```text
backend/src/main/java/ec/edu/espe/cargorex/
├── parametros/Umbrales.java
└── cargahoraria/
    ├── HorasPorActividad.java
    ├── Regla.java
    ├── Incumplimiento.java
    ├── ResultadoValidacion.java
    └── ValidadorCargaHoraria.java

backend/src/test/java/ec/edu/espe/cargorex/
├── parametros/UmbralesTest.java
└── cargahoraria/
    ├── HorasPorActividadTest.java
    ├── ValidadorCargaHorariaTest.java
    └── CasosDeReferenciaTest.java
```

**Structure Decision**: se usan los paquetes ya definidos en el backend. `Umbrales` vive en `parametros` porque la funcionalidad de umbrales por vigencia la reutilizará.
