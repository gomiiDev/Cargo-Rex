# Implementation Plan: Base de la aplicación web

**Branch**: `007-base-angular` | **Date**: 2026-12-09 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/007-base-angular/spec.md`

## Summary

Se genera la aplicación con Angular CLI 22 y Angular Material, y se confirma sin tocar. Después se aplica el tema minimalista y neobrutalista (sección 7 del traspaso), la navegación con las rutas de todas las pantallas, el proxy hacia el backend, los tipos generados desde el contrato de la 006 y un único traductor de errores con su aviso común.

**Skill de diseño**: no hay ninguna skill de diseño de interfaces disponible (solo de diapositivas, gráficos, documentos y herramientas). Según el paso 3 de la sección 7 del traspaso, se sigue esa sección directamente y no se instala ninguna skill de terceros.

## Technical Context

**Language/Version**: TypeScript 6.0, Angular 22.3 (CLI 22.3.1), Node.js 24

**Primary Dependencies**: Angular Material y CDK 22.3, `@fontsource-variable/space-grotesk`; `openapi-typescript` 7.13.0 por `npx`, sin instalarlo

**Storage**: N/A

**Testing**: Vitest 5 con jsdom (`ng test`), `TestBed`, `RouterTestingHarness` y `HttpTestingController`

**Target Platform**: navegador de escritorio, 1280 px o más; comprobado a 1024 px

**Project Type**: aplicación web (frontend de `backend/`)

**Performance Goals**: N/A

**Constraints**: sin servicios externos; sin CORS (proxy); sin reglas de negocio ni umbrales en el cliente; WCAG 2.1 AA salvo 1.4.10

**Scale/Scope**: 5 secciones, 9 rutas, 6 tipos de error

## Constitution Check

| Principio | Cumplimiento |
|---|---|
| I. Una sola fuente | No toca reglas. Los mensajes llegan de la API |
| II-IV | No aplican al frontend; el backend no cambia |
| V. Pruebas | Vitest para el traductor de errores, el aviso, la navegación y las rutas |
| VI. El frontend muestra | Sin reglas ni umbrales. Tipos generados con `openapi-typescript`. Los estados se distinguen con texto |
| Restricciones técnicas | Angular 22, Material, Vitest; solo ordenador; contraste AA en las variables |
| Flujo de trabajo | Rama `007-base-angular`, integrada en `frontend` |

Sin excepciones, antes y después del diseño.

## Project Structure

### Documentation (this feature)

```text
specs/007-base-angular/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/rutas.md
└── tasks.md
```

### Source Code (repository root)

```text
frontend/
├── openapi.json                 # contrato copiado del backend
├── proxy.conf.json              # /api → http://localhost:8080
├── angular.json                 # proxyConfig, estilos
├── package.json                 # start, build, test, tipos
├── README.md
└── src/
    ├── index.html               # lang="es", sin Google Fonts
    ├── main.ts
    ├── styles.scss              # tema de Material y estilos globales
    ├── estilos/_variables.scss  # colores, bordes, sombras y fuente
    └── app/
        ├── app.ts / app.html / app.scss    # cabecera y navegación
        ├── app.config.ts                   # router, HttpClient, es-EC
        ├── app.routes.ts                   # carga diferida por sección
        ├── api/tipos.ts                    # generado, no se edita
        ├── cargas/cargas.routes.ts
        ├── docentes/docentes.routes.ts
        ├── periodos/periodos.routes.ts
        ├── umbrales/umbrales.routes.ts
        └── compartido/
            ├── errores/error-api.ts        # tipo propio y traductor
            ├── errores/aviso-error.ts      # aviso común
            ├── pagina-pendiente.ts         # título de las pantallas aún sin construir
            └── pagina-no-encontrada.ts
```

**Structure Decision**: una carpeta por sección, cargada de forma diferida, y `compartido` para lo común (sección 8 del traspaso). `api/` solo contiene el archivo generado, para excluirlo de las métricas.
