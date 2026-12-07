# Implementation Plan: Pantalla de umbrales

**Branch**: `010-pantalla-umbrales` | **Date**: 2026-12-09 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/010-pantalla-umbrales/spec.md`

## Summary

Tabla de solo lectura en `frontend/src/app/umbrales/` con `GET /api/umbrales`. La marca «Vigente hoy» compara textos `AAAA-MM-DD` con la fecha local, que llega por el token `HOY` para poder probarla.

## Technical Context

**Language/Version**: TypeScript 6.0, Angular 22.3

**Primary Dependencies**: Angular Material (tabla)

**Storage**: N/A

**Testing**: Vitest con `TestBed` y `HttpTestingController`

**Target Platform**: navegador de escritorio, 1280 px o más

**Project Type**: aplicación web

**Performance Goals**: N/A

**Constraints**: los números de los umbrales no se escriben en el frontend; fechas como texto; sin edición

**Scale/Scope**: 1 pantalla, 1 operación de la API

## Constitution Check

| Principio | Cumplimiento |
|---|---|
| I. Una sola fuente | Las cifras llegan de la API; no se repiten RN-06 ni RN-07 |
| V. Pruebas | Vitest para la tabla, la vigencia y los estados |
| VI. El frontend muestra | Solo compara fechas para marcar la vigencia (criterio de la issue #15) |
| Restricciones técnicas | Angular Material; solo ordenador |

Sin excepciones, antes y después del diseño.

## Project Structure

### Documentation (this feature)

```text
specs/010-pantalla-umbrales/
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
├── compartido/fechas.ts       # + hoyEnTexto(), token HOY
└── umbrales/
    ├── umbrales.routes.ts
    ├── umbrales-api.ts
    └── lista-umbrales.ts
```

**Structure Decision**: igual que periodos. `HOY` va a `compartido` porque la pantalla de generar carga (#16) propone la fecha de hoy.
