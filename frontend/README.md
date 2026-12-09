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
| Docker | Solo para las pruebas de extremo a extremo |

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
| `npm run e2e` | Pruebas de extremo a extremo y de accesibilidad con Playwright |
| `npm run tipos` | Regenera `src/app/api/tipos.ts` desde `openapi.json` |

## Pruebas de extremo a extremo

`e2e/recorrido.spec.ts` registra docentes y un periodo, genera una carga válida (`1700000004`), una no válida (`1700000009`) y una que no se puede generar (`1700000011`), y consulta las cargas con filtros y detalle. Además, revisa cada pantalla con axe (WCAG 2.1 AA), recorre la pantalla principal solo con el teclado y comprueba que se puede usar con un zoom del 200 %.

Las pruebas arrancan por su cuenta:

- el backend en el puerto 8081 con la base `cargorex_e2e`, que se borra y se crea en cada ejecución (`e2e/backend.mjs`), porque la API no permite eliminar datos. Nunca usan la base `cargorex`;
- la aplicación en el puerto 4300, con `proxy.e2e.json` hacia el 8081.

Antes de ejecutarlas, arranque la base de datos (`docker compose up -d` en la raíz) y deje libres los puertos 8081 y 4300. La primera vez, instale el navegador:

```bash
npx playwright install chromium
npm run e2e
```

Para usar el Microsoft Edge instalado en lugar del Chromium de Playwright: `NAVEGADOR=msedge npm run e2e`.

## Accesibilidad

La revisión automática con axe cubre WCAG 2.1 AA. El resultado de una carga se distingue con texto, no solo con color; la barra de horas tiene una alternativa de texto, y el resultado se anuncia a los lectores de pantalla.

Al ser solo para ordenador, no se cubre el criterio 1.4.10 (contenido sin desplazamiento horizontal con un zoom del 400 %). Sí se puede usar con un zoom del 200 %.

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
    └── compartido/           errores, etiquetas, fechas y páginas comunes
e2e/                          pruebas de extremo a extremo
```

Cada sección se carga de forma diferida. Los errores de la API se traducen en un solo lugar, `compartido/errores/error-api.ts`, y se muestran con `AvisoError`.

## Aspecto

Diseño neutro, minimalista y neobrutalista: bordes negros, esquinas rectas, color plano y una sola sombra dura por pantalla. Para adaptarlo a otra identidad, cambie los valores de `src/estilos/_variables.scss`. La fuente, Space Grotesk, se sirve desde el proyecto: la aplicación no usa servicios externos.
