# Cargo-Rex

Cargo-Rex automatiza la asignación de la carga horaria semanal del personal docente de una universidad. Reúne las horas de docencia, investigación, vinculación con la sociedad y gestión de cada docente, y comprueba que cumplan los umbrales y sumen exactamente 40.

## Estado

La primera versión está completa:

- **Backend**: registra docentes y periodos, reúne las horas de cada actividad, las valida con los umbrales vigentes y guarda el resultado. Las horas de los sistemas externos son simuladas.
- **Frontend**: aplicación Angular para ordenador. Permite registrar docentes y periodos, consultar los umbrales, generar la carga de un docente con una sola acción y consultar las cargas guardadas. Muestra lo que responde la API y no repite ninguna regla.

Ni la API ni la aplicación tienen inicio de sesión ni permisos. No las publique fuera de su equipo sin añadirlos.

| | Alcance |
|---|---|
| **Primera versión** | Docentes titulares a tiempo completo |
| **Más adelante** | Validaciones por cargo, factor para calcular las horas de docencia, y docentes a medio tiempo, no titulares y por horas |

Las reglas, los casos de prueba y las preguntas pendientes están en [docs/reglas-negocio.md](docs/reglas-negocio.md).

## Estructura

```
├── backend/            API en Spring Boot
│   └── src/main/java/ec/edu/espe/cargorex/
│       ├── docente/        docente, relación laboral y dedicación
│       ├── periodo/        periodos académicos
│       ├── cargahoraria/   carga semanal y sus validaciones
│       ├── parametros/     umbrales por régimen y vigencia
│       ├── integracion/    conexión con los sistemas externos
│       └── compartido/     errores y configuración
├── frontend/           aplicación Angular
│   ├── src/app/
│   │   ├── cargas/         generar la carga (pantalla de inicio) y cargas guardadas
│   │   ├── docentes/       lista, registro y corrección
│   │   ├── periodos/       lista y registro
│   │   ├── umbrales/       consulta
│   │   ├── compartido/     errores, etiquetas y fechas
│   │   └── api/tipos.ts    generado desde el contrato OpenAPI
│   └── e2e/            pruebas de extremo a extremo con Playwright
├── docs/               reglas de negocio, planes y traspasos
├── metricas/           registro de esfuerzo del proyecto
├── specs/              especificación, plan y tareas de cada funcionalidad
├── .specify/           Spec Kit y sus extensiones
├── .claude/            comandos y hooks de Claude Code
├── CLAUDE.md           instrucciones para Claude Code
└── compose.yaml        base de datos local
```

## Requisitos

| Herramienta | Versión | Para qué |
|---|---|---|
| JDK | 25 | Backend. Un JRE no basta: hace falta `javac` |
| Docker | Con Compose | Base de datos y pruebas |
| PowerShell (`pwsh`) | 7 | Extensión de métricas |
| Node.js | 24.15 o posterior, con npm 11 | Frontend y hooks de métricas |
| Git | | Ramas y métricas |

No hace falta instalar Maven: `./mvnw` lo descarga.

## Puesta en marcha

1. Indique dónde está el JDK si no es el predeterminado del sistema:

   ```bash
   export JAVA_HOME=~/.jdks/temurin-25
   ```

2. Arranque la base de datos:

   ```bash
   docker compose up -d
   ```

3. Arranque el backend:

   ```bash
   cd backend
   ./mvnw spring-boot:run
   ```

4. Compruebe que responde. El resultado debe incluir `"status":"UP"`:

   ```bash
   curl localhost:8080/actuator/health
   ```

5. En otra terminal, arranque el frontend:

   ```bash
   cd frontend
   npm ci
   npm start
   ```

6. Abra <http://localhost:4200>. Las peticiones a `/api` llegan al backend del puerto 8080 a través del proxy de Angular.

### Primera carga horaria

Los datos simulados corresponden al periodo `2026-2` y a los docentes `1700000001` a `1700000011`. Los diez primeros reproducen los casos de referencia C-01 a C-10.

La base empieza vacía. En la aplicación:

1. En **Docentes**, registre por ejemplo `1700000004` (válida), `1700000009` (no válida) y `1700000011` (no se puede generar), titulares a tiempo completo.
2. En **Periodos**, registre `2026-2`, del 01/10/2026 al 28/02/2027.
3. En **Generar carga**, elija un docente y el periodo y pulse «Generar carga».
4. En **Cargas**, consulte y filtre las cargas guardadas.

Para hacerlo con la API directamente, siga [este ejemplo](specs/005-generar-carga-horaria/quickstart.md).

### Documentación de la API

Con el backend arrancado, la API se puede consultar y probar en <http://localhost:8080/api-docs>. El contrato OpenAPI, útil para generar el cliente de Angular, está en <http://localhost:8080/v3/api-docs>.

### Pruebas y configuración

| Qué | Dónde | Comando |
|---|---|---|
| Backend | `backend/` | `./mvnw verify`. Crea su propia base de datos temporal |
| Frontend, pruebas unitarias | `frontend/` | `npm test` |
| Frontend, compilación | `frontend/` | `npm run build` |
| De extremo a extremo y accesibilidad | `frontend/` | `npm run e2e` |

`npm run e2e` recorre la aplicación con Playwright contra el backend real y revisa cada pantalla con axe (WCAG 2.1 AA). Necesita la base de datos en marcha (`docker compose up -d`) y los puertos 8081 y 4300 libres. Arranca por su cuenta el backend con la base `cargorex_e2e`, que vacía en cada ejecución, y la aplicación con un proxy hacia ese puerto. Nunca usa la base `cargorex`. La primera vez, instale el navegador de Playwright con `npx playwright install chromium`; para usar el Edge instalado, ejecute las pruebas con la variable `NAVEGADOR=msedge`.

Los datos de conexión predeterminados sirven para desarrollo local. Para cambiarlos, copie `.env.example` como `.env`.

## Forma de trabajo

El proyecto usa [Spec Kit](https://github.com/github/spec-kit): primero se especifica y después se programa. Los comandos se escriben en el chat de Claude Code, abierto en la raíz del proyecto:

```
/speckit-constitution                    solo para enmendar la constitución
/speckit-specify <qué se necesita>       crea la rama y la especificación
/speckit-clarify                         resuelve dudas
/speckit-plan  →  /speckit-tasks  →  /speckit-analyze  →  /speckit-implement
```

Haga el primer commit del repositorio **antes** de usar estos comandos. El registro de métricas lo necesita.

### Métricas

La extensión [speckit-metricas](https://github.com/georaura/speckit-metricas) 0.3.0 registra el tiempo y las líneas de código de cada fase. Funciona sola, con tres excepciones:

- Al dejar de trabajar, use `/speckit-metricas-pausetask`; al volver, `/speckit-metricas-resumetask`.
- Los commits llevan el número de funcionalidad: `feat(001): ...`. Si eliminan código, terminan con `Causa: requisito`, `defecto` o `refactor`.
- En `metricas/config.json` faltan por completar `tamano_equipo` y `costo_hora_humano`.

La copia incluida en `.specify/extensions/metricas` corrige un error de la versión 0.3.0 que impedía cerrar sesiones en Linux y macOS. Si reinstala la extensión, vuelva a añadir `-Force` a las dos líneas `Remove-Item -LiteralPath $stateFile` de `sesion.ps1`.
