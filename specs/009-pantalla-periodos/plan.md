# Implementation Plan: Pantalla de periodos académicos

**Branch**: `009-pantalla-periodos` | **Date**: 2026-12-09 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/009-pantalla-periodos/spec.md`

## Summary

Lista y formulario de registro en `frontend/src/app/periodos/`, con el mismo patrón que docentes (008). Las fechas viajan como texto `AAAA-MM-DD`. Un adaptador del calendario de Material lee las fechas escritas como día/mes/año, y las utilidades de `compartido/fechas.ts` convierten entre texto y fecha local sin pasar por UTC.

## Technical Context

**Language/Version**: TypeScript 6.0, Angular 22.3

**Primary Dependencies**: Angular Material (tabla, campos, calendario con `NativeDateAdapter`), formularios reactivos

**Storage**: N/A

**Testing**: Vitest con `TestBed` y `HttpTestingController`

**Target Platform**: navegador de escritorio, 1280 px o más

**Project Type**: aplicación web

**Performance Goals**: N/A

**Constraints**: fechas sin hora como texto (sección 8 del traspaso); sin edición; una sombra dura por pantalla

**Scale/Scope**: 2 pantallas, 2 operaciones de la API

## Constitution Check

| Principio | Cumplimiento |
|---|---|
| I. Una sola fuente | Sin reglas de negocio |
| V. Pruebas | Vitest para fechas, lista y formulario |
| VI. El frontend muestra | Solo obligatorios, longitudes y fechas. Tipos generados |
| Restricciones técnicas | Angular Material; solo ordenador |

Sin excepciones, antes y después del diseño.

## Project Structure

### Documentation (this feature)

```text
specs/009-pantalla-periodos/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/pantallas.md
└── tasks.md
```

### Source Code (repository root)

```text
frontend/src/app/
├── compartido/fechas.ts          # texto ↔ fecha local, formato es-EC, adaptador del calendario
└── periodos/
    ├── periodos.routes.ts
    ├── periodos-api.ts
    ├── lista-periodos.ts
    └── formulario-periodo.ts
```

**Structure Decision**: igual que docentes. Las fechas van a `compartido` porque también las usan umbrales (#15) y cargas (#16, #17).
