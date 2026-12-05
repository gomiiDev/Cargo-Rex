# Research: Base de la aplicación web

## Generación

- **Decision**: los comandos de la sección 8 del traspaso (`ng new` con CLI 22.3.1 y `ng add @angular/material`), confirmados sin cambios antes de adaptarlos.
- **Rationale**: CLAUDE.md pide confirmar el código generado antes de corregirlo. Se comprobó en un prototipo fuera del repositorio que genera `app.ts`, Vitest con `@angular/build:unit-test` y enlaces a Google Fonts.
- **Alternatives considered**: generar y adaptar en un solo commit. Mezclaría código generado y escrito.

## Skill de diseño

- **Decision**: ninguna. Se sigue la sección 7 del traspaso.
- **Rationale**: las skills disponibles son de diapositivas, gráficos, documentos y herramientas; ninguna de diseño de interfaces. El traspaso prohíbe instalar skills de terceros sin permiso.

## Variables visuales

- **Decision**: `src/estilos/_variables.scss` define cada valor una vez como variable de Sass y lo publica como propiedad CSS (`--tinta`, `--fondo`…). El tema de Material usa las mismas variables de Sass.
- **Rationale**: `mat.theme-overrides` necesita valores en tiempo de compilación; los componentes usan las propiedades CSS. Así cambiar un color es cambiar una línea (F-03).
- **Alternatives considered**: escribir los valores del tema en `styles.scss`, como el ejemplo del traspaso. Repetiría los colores en dos archivos.

## Fuente

- **Decision**: Space Grotesk desde `@fontsource-variable/space-grotesk`, declarada en los estilos de `angular.json`. Se quitan de `index.html` los enlaces a Google Fonts y a Material Symbols.
- **Rationale**: sin servicios externos (FR-011). Los iconos que hagan falta serán SVG propios.

## Rutas

- **Decision**: las nueve rutas de la sección 8 se declaran ya, cada sección en su archivo y con carga diferida. Las pantallas que aún no existen muestran su título con un componente común, `PaginaPendiente`, que cada issue sustituye.
- **Rationale**: la sección 8 incluye las rutas en la base técnica. Las issues #13 a #17 solo cambian el componente de su ruta.
- **Alternatives considered**: añadir cada ruta en su issue. Dejaría la navegación incompleta.

## Sección activa

- **Decision**: `routerLinkActive` con `ariaCurrentWhenActive="page"`. La sección activa lleva fondo `--acento` y un borde inferior grueso.
- **Rationale**: el borde y `aria-current` la distinguen sin depender del color (FR-002).

## Errores

- **Decision**: `traducirError()` convierte cualquier error de `HttpClient` en un `ErrorApi` con seis tipos: `campos`, `general`, `no-encontrado`, `conflicto`, `no-procesable` y `sin-conexion`. `AvisoError` lo muestra con `role="alert"`, con «Reintentar» si no hay conexión y con un enlace a la lista si no se encontró.
- **Rationale**: un solo lugar (sección 8). El 400 sin `errores` y cualquier respuesta inesperada son `general`. El estado 0 es `sin-conexion`. El 422 se titula «No se pudo generar».
- **Alternatives considered**: un interceptor global que muestre los errores. Las pantallas necesitan colocar los mensajes de campo junto a cada control.

## Proxy y contrato

- **Decision**: `proxy.conf.json` con `/api` hacia `http://localhost:8080`, en `angular.json`. `openapi.json` se guarda con el contrato de la 006, y `npm run tipos` genera `src/app/api/tipos.ts`.
- **Rationale**: el backend no admite otros orígenes. `openapi-typescript` se ejecuta con `npx` porque exige TypeScript 5 y el proyecto usa TypeScript 6.

## Configuración regional

- **Decision**: `registerLocaleData` con `es-EC` y `LOCALE_ID` en `app.config.ts`.
- **Rationale**: fechas y números de Ecuador (sección 8). Las fechas sin hora se muestran como texto `AAAA-MM-DD` en cada pantalla.

## Comandos

- **Decision**: `npm start`, `npm run build` y `npm test` (`ng test --watch=false`).
- **Rationale**: la issue pide un comando para cada cosa. Sin `--watch=false`, `ng test` se queda esperando cambios.

## Métricas

- **Decision**: se añade `frontend/src/app/api/` a `rutas_excluidas` de `metricas/config.json`.
- **Rationale**: lo pide el traspaso: el código generado no cuenta como escrito.

## Contrato obtenido con otro puerto

- **Decision**: en el equipo de trabajo, el 8080 lo ocupaba otro proceso ajeno al proyecto. El backend se arrancó en el 8081 y el contrato se pidió con la cabecera `Host: localhost:8080`.
- **Rationale**: springdoc escribe en `servers` la dirección de la petición. Así `openapi.json` queda igual que si se pidiera al 8080.
