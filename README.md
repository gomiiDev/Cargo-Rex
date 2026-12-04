# Cargo-Rex

Cargo-Rex automatiza la asignación de la carga horaria semanal del personal docente de una universidad. Reúne las horas de docencia, investigación, vinculación con la sociedad y gestión de cada docente, y comprueba que cumplan los umbrales y sumen exactamente 40.

## Estado

El proyecto está en su fase inicial. El backend arranca y se conecta a la base de datos, pero todavía no tiene funcionalidad. El frontend está pendiente de generar.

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
│       ├── cargahoraria/   carga semanal y sus validaciones
│       ├── parametros/     umbrales por régimen y vigencia
│       ├── integracion/    conexión con los sistemas externos
│       └── compartido/     errores y configuración
├── frontend/           aplicación Angular (pendiente)
├── docs/               reglas de negocio
├── metricas/           registro de esfuerzo del proyecto
├── specs/              especificaciones (se crea con /speckit-specify)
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
| Node.js | 24 | Hooks de métricas y frontend |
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

### Documentación de la API

Con el backend arrancado, la API se puede consultar y probar en <http://localhost:8080/api-docs>. El contrato OpenAPI, útil para generar el cliente de Angular, está en <http://localhost:8080/v3/api-docs>.

### Pruebas y configuración

Para ejecutar las pruebas, use `./mvnw verify` desde `backend/`. Crean su propia base de datos temporal.

Los datos de conexión predeterminados sirven para desarrollo local. Para cambiarlos, copie `.env.example` como `.env`.

## Forma de trabajo

El proyecto usa [Spec Kit](https://github.com/github/spec-kit): primero se especifica y después se programa. Los comandos se escriben en el chat de Claude Code, abierto en la raíz del proyecto:

```
/speckit-constitution                    una vez, al empezar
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
