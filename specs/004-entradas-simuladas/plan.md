# Implementation Plan: Entradas simuladas de los sistemas externos

**Branch**: `004-entradas-simuladas` | **Date**: 2026-12-09 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/004-entradas-simuladas/spec.md`

## Summary

Una interfaz por actividad, definida junto a las reglas, y una implementación simulada de cada una que lee un archivo YAML del proyecto.

## Technical Context

**Language/Version**: Java 25

**Primary Dependencies**: Spring Boot 4.2 (propiedades de configuración y Validation)

**Storage**: archivo `simulacion/horas.yaml` incluido en la aplicación

**Testing**: JUnit 5 y AssertJ

**Target Platform**: servidor Linux

**Project Type**: servicio web

**Performance Goals**: N/A

**Constraints**: las reglas no conocen la procedencia de las horas

**Scale/Scope**: 4 entradas, 11 docentes simulados

## Constitution Check

| Principio | Cumplimiento |
|---|---|
| I. Una sola fuente | Los datos simulados reproducen C-01 a C-10 |
| II. Reglas aisladas | Las interfaces están en `cargahoraria`; las implementaciones, en `integracion` |
| III. Umbrales como datos | No aplica |
| IV. Conceptos separados | Docencia separa clase y otras; «sin datos» es un resultado vacío, no un 0 |
| V. Pruebas | Se prueban los datos, los ausentes y los incoherentes |

Sin excepciones, antes y después del diseño.

## Project Structure

### Documentation (this feature)

```text
specs/004-entradas-simuladas/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
└── tasks.md
```

No hay `contracts/`: las entradas son internas y todavía no existe el contrato de los sistemas reales.

### Source Code (repository root)

```text
backend/src/main/java/ec/edu/espe/cargorex/
├── cargahoraria/
│   ├── HorasDocencia.java
│   ├── EntradaDocencia.java
│   ├── EntradaInvestigacion.java
│   ├── EntradaVinculacion.java
│   └── EntradaGestion.java
└── integracion/
    ├── DatosSimulados.java
    ├── DocenciaSimulada.java
    ├── InvestigacionSimulada.java
    ├── VinculacionSimulada.java
    └── GestionSimulada.java

backend/src/main/resources/simulacion/horas.yaml

backend/src/test/java/ec/edu/espe/cargorex/integracion/
├── DatosSimuladosTest.java
└── EntradasSimuladasTest.java
```

**Structure Decision**: la dependencia va de `integracion` a `cargahoraria`, nunca al revés.
