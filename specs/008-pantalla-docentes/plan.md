# Implementation Plan: Pantalla de docentes

**Branch**: `008-pantalla-docentes` | **Date**: 2026-12-09 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/008-pantalla-docentes/spec.md`

## Summary

Dos pantallas en `frontend/src/app/docentes/`: la lista (tabla de Angular Material) y un formulario reactivo que sirve para registrar (`/docentes/nuevo`) y para corregir (`/docentes/:id`). Un servicio llama a la API con los tipos generados. Los errores se traducen con `traducirError` (007) y los de campo se asignan a cada control.

## Technical Context

**Language/Version**: TypeScript 6.0, Angular 22.3

**Primary Dependencies**: Angular Material (tabla, campos de formulario, selectores, botones), formularios reactivos

**Storage**: N/A

**Testing**: Vitest con `TestBed` y `HttpTestingController`

**Target Platform**: navegador de escritorio, 1280 px o más

**Project Type**: aplicación web

**Performance Goals**: N/A

**Constraints**: solo validar obligatorios y longitudes (principio VI); una sola sombra dura por pantalla

**Scale/Scope**: 2 pantallas, 4 operaciones de la API

## Constitution Check

| Principio | Cumplimiento |
|---|---|
| I. Una sola fuente | No hay reglas de negocio en esta pantalla |
| V. Pruebas | Vitest para la lista, el formulario y las etiquetas |
| VI. El frontend muestra | Solo obligatorios y longitudes. Tipos de `api/tipos.ts`. Los mensajes de error llegan de la API |
| Restricciones técnicas | Angular Material; solo ordenador |

Sin excepciones, antes y después del diseño.

## Project Structure

### Documentation (this feature)

```text
specs/008-pantalla-docentes/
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
├── compartido/
│   ├── etiquetas.ts                 # relación laboral y dedicación legibles
│   └── errores/errores-de-campo.ts  # asigna los errores de la API a los controles
└── docentes/
    ├── docentes.routes.ts
    ├── docentes-api.ts               # listar, obtener, registrar, actualizar
    ├── lista-docentes.ts
    └── formulario-docente.ts         # registrar y corregir
```

**Structure Decision**: todo en `docentes/`. Las etiquetas y la asignación de errores a controles van a `compartido`, porque también las usarán generar carga (#16) y periodos (#14).
