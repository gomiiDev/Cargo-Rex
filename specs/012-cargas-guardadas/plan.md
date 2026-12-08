# Implementation Plan: Consultar las cargas guardadas

**Branch**: `012-cargas-guardadas` | **Date**: 2026-12-10 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/012-cargas-guardadas/spec.md`

## Summary

Lista con filtros y detalle en `frontend/src/app/cargas/`. Los filtros llegan como entradas del componente desde la dirección (`withComponentInputBinding`); al cambiarlos se navega a la misma ruta con otros parámetros, y un `effect` pide la lista. El detalle reutiliza `ResultadoCarga` (011). Con esta funcionalidad ya no quedan rutas pendientes: se elimina `PaginaPendiente`.

## Technical Context

**Language/Version**: TypeScript 6.0, Angular 22.3

**Primary Dependencies**: Angular Material (tabla y selectores), Router

**Storage**: la dirección (parámetros de consulta)

**Testing**: Vitest con `TestBed`, `HttpTestingController` y `RouterTestingHarness`

**Target Platform**: navegador de escritorio, 1280 px o más

**Project Type**: aplicación web

**Performance Goals**: N/A

**Constraints**: sin reglas en el cliente; una sombra dura por pantalla

**Scale/Scope**: 2 pantallas, 4 operaciones de la API

## Constitution Check

| Principio | Cumplimiento |
|---|---|
| I. Una sola fuente | Validez, total y horas semanales vienen de la API |
| V. Pruebas | Vitest para la lista, los filtros y el detalle |
| VI. El frontend muestra | Sin reglas; la validez se lee como texto |
| Restricciones técnicas | Angular Material; solo ordenador |

Sin excepciones, antes y después del diseño.

## Project Structure

### Documentation (this feature)

```text
specs/012-cargas-guardadas/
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
├── compartido/pagina-pendiente.ts   # se elimina
└── cargas/
    ├── cargas.routes.ts
    ├── cargas-api.ts                # + buscar(), obtener()
    ├── lista-cargas.ts
    └── detalle-carga.ts
```

**Structure Decision**: misma carpeta que la #16, que ya tiene el servicio y el resultado.
