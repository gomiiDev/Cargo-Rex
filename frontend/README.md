# Frontend de Cargo-Rex

Aplicación Angular para quien asigna la carga horaria: registra docentes y periodos, consulta los umbrales, genera la carga de un docente y consulta las cargas guardadas.

> **No tiene inicio de sesión ni permisos** (decisión F-01). No la publique fuera de su equipo sin añadirlos.

Está pensada solo para ordenador: pantallas de 1280 px o más, y se puede usar a 1024 px y con un zoom del 200 %.

## Requisitos

| Herramienta | Versión |
|---|---|
| Node.js | 24.15 o posterior |
| npm | 11 |
| Backend | En marcha en `localhost:8080` (ver el README de la raíz) |

## Puesta en marcha

Desde `frontend/`:

```bash
npm ci
npm start
```

Abra <http://localhost:4200>. En desarrollo, las peticiones a `/api` llegan al backend a través del proxy de Angular (`proxy.conf.json`). El backend no admite peticiones de otros orígenes y no hace falta cambiarlo.

Si el backend no está en marcha, la aplicación muestra «Sin conexión» y permite reintentar.

## Comandos

| Comando | Para qué |
|---|---|
| `npm start` | Servidor de desarrollo en el puerto 4200, con el proxy |
| `npm run build` | Compilación en `dist/` |
| `npm test` | Pruebas unitarias con Vitest, una sola ejecución |
| `npm run tipos` | Regenera `src/app/api/tipos.ts` desde `openapi.json` |

## Tipos de la API

Los tipos de los datos de la API se generan desde el contrato OpenAPI del backend. No se escriben a mano ni se edita `src/app/api/tipos.ts`. Si el contrato cambia:

```bash
curl -s localhost:8080/v3/api-docs -o openapi.json
npm run tipos
```

`openapi-typescript` se ejecuta con `npx` y no se instala: exige TypeScript 5 y el proyecto usa TypeScript 6.

## Estructura

```
src/
├── estilos/_variables.scss   colores, bordes, sombras y fuente: el único archivo con colores
├── styles.scss               tema de Angular Material y estilos globales
└── app/
    ├── api/tipos.ts          generado desde openapi.json
    ├── cargas/               generar la carga y cargas guardadas
    ├── docentes/
    ├── periodos/
    ├── umbrales/
    └── compartido/           errores, páginas comunes
```

Cada sección se carga de forma diferida. Los errores de la API se traducen en un solo lugar, `compartido/errores/error-api.ts`, y se muestran con `AvisoError`.

## Aspecto

Diseño neutro, minimalista y neobrutalista: bordes negros, esquinas rectas, color plano y una sola sombra dura por pantalla. Para adaptarlo a otra identidad, cambie los valores de `src/estilos/_variables.scss`. La fuente, Space Grotesk, se sirve desde el proyecto: la aplicación no usa servicios externos.
