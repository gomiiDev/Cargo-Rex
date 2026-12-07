# Implementation Plan: Generar la carga horaria y ver el resultado

**Branch**: `011-generar-carga` | **Date**: 2026-12-09 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/011-generar-carga/spec.md`

## Summary

Pantalla de inicio (`/`) en `frontend/src/app/cargas/`. Carga docentes y periodos, genera con `POST /api/cargas-horarias` leyendo la respuesta completa (`observe: 'response'`) para distinguir 201 de 200, y muestra el resultado con dos componentes reutilizables: `ResultadoCarga` y `BarraHoras`. El 422 se muestra en el mismo lugar que el resultado, como «No se pudo generar».

## Technical Context

**Language/Version**: TypeScript 6.0, Angular 22.3

**Primary Dependencies**: Angular Material (selectores, botón), formularios reactivos, RxJS `forkJoin`

**Storage**: N/A

**Testing**: Vitest con `TestBed` y `HttpTestingController`

**Target Platform**: navegador de escritorio, 1280 px o más

**Project Type**: aplicación web

**Performance Goals**: N/A

**Constraints**: sin reglas en el cliente; las cifras llegan en la respuesta; una sola sombra dura por pantalla

**Scale/Scope**: 1 pantalla, 3 operaciones de la API

## Constitution Check

| Principio | Cumplimiento |
|---|---|
| I. Una sola fuente | Estado, incumplimientos y umbrales vienen de la API |
| V. Pruebas | Vitest para la barra, el resultado y la pantalla |
| VI. El frontend muestra | Solo se exige elegir docente y periodo; los tres resultados se distinguen con texto |
| Restricciones técnicas | Angular Material; solo ordenador; `aria-live` |

Sin excepciones, antes y después del diseño.

## Project Structure

### Documentation (this feature)

```text
specs/011-generar-carga/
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
├── compartido/etiquetas.ts    # + ACTIVIDADES (etiqueta y letra)
├── estilos/_variables.scss    # + un color por actividad
└── cargas/
    ├── cargas-api.ts          # generar()
    ├── barra-horas.ts         # una casilla por hora semanal
    ├── resultado-carga.ts     # estado, total, incumplimientos, barra y norma
    └── generar-carga.ts       # pantalla de inicio
```

**Structure Decision**: la pantalla va en `cargas` (una carpeta por sección). `ResultadoCarga` queda ahí para el detalle de la #17.
