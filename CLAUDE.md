# Cargo-Rex

Sistema que automatiza la carga horaria semanal del personal docente de una universidad. Backend en Spring Boot (`backend/`), frontend en Angular (`frontend/`, aún sin generar).

Responde y documenta en español. El vocabulario del dominio también va en español en el código (`Docente`, `CargaHoraria`).

## Reglas de negocio

Lee [docs/reglas-negocio.md](docs/reglas-negocio.md) antes de especificar, planificar o programar cualquier cosa sobre horas, docentes o umbrales.

- Cita los identificadores (`RN-03`) en las especificaciones y en los nombres o descripciones de las pruebas.
- No supongas la respuesta de una pregunta pendiente (sección 7): pregunta al usuario.
- Las reglas futuras (`RF-`) no se implementan sin que el usuario lo pida.
- Si una regla cambia, actualiza primero ese documento y su historial; después, el código.
- Nunca cambies un caso de referencia (`C-01`…) solo para que pase una prueba.

## Flujo de trabajo: Spec Kit

No escribas código de producto sin una especificación aprobada. Cada funcionalidad sigue este orden:

1. `/speckit-constitution`: ya hecha (`.specify/memory/constitution.md`). Úsala solo para enmendarla, con permiso del usuario.
2. `/speckit-specify <descripción>`: crea la rama `NNN-nombre` y `specs/NNN-nombre/spec.md`.
3. `/speckit-clarify`: resuelve las dudas. Úsalo siempre que la funcionalidad dependa de una pregunta pendiente.
4. `/speckit-plan`
5. `/speckit-tasks`
6. `/speckit-analyze`
7. `/speckit-implement`

Detente al terminar cada fase para que el usuario la revise. Los cambios que no afectan al producto (documentación, configuración) no necesitan este flujo.

## Métricas: speckit-metricas

La extensión [speckit-metricas](https://github.com/georaura/speckit-metricas) mide el esfuerzo de cada fase. Sus hooks están en `.specify/extensions.yml` y son obligatorios (`optional: false`): ejecútalos, no te limites a mencionarlos.

- En Linux y macOS los scripts se ejecutan con `pwsh -NoProfile -File`.
- Pasa siempre `-Herramienta claude-code` y `-ModeloIA` con el identificador exacto del modelo. No lo inventes.
- **Debe existir al menos un commit antes del primer comando `/speckit-*`.** Sin él, la sesión queda dañada. Se recupera con `sesion.ps1 cancelar`.
- Si el usuario deja de trabajar: `/speckit-metricas-pausetask`. Al volver: `/speckit-metricas-resumetask`.
- Al terminar una funcionalidad: `/speckit-metricas-cerrar` y `/speckit-metricas-recolectar`.
- No edites a mano `metricas/sesiones/`, salvo para completar horas que el script dejó vacías.

`sesion.ps1` tiene un parche local: `-Force` en las dos llamadas a `Remove-Item` de `$stateFile`. Sin él, en Linux y macOS no se puede cerrar ni cambiar de sesión. Si se actualiza o reinstala la extensión, comprueba que siga ahí.

## Commits

Haz commit solo cuando el usuario lo pida o lo apruebe. Las métricas dependen de este formato:

- El ámbito es el número de la funcionalidad: `feat(001): valida el total de 40 horas`. Para trabajo general: `chore: ...`.
- Si el commit elimina o reescribe código, termina con `Causa: requisito`, `Causa: defecto` o `Causa: refactor`.
- El código generado se confirma **antes** de corregirlo. La corrección va en otro commit con su `Causa:`.

## Backend

Java 25, Spring Boot 4.2, Maven (wrapper), PostgreSQL 18, Flyway. Ejecuta estos comandos desde `backend/`:

```bash
./mvnw verify                          # compila y prueba; necesita Docker (Testcontainers)
./mvnw test -Dtest=NombreDeLaPrueba    # una sola prueba
./mvnw spring-boot:run                 # arranca en :8080; antes, "docker compose up -d" en la raíz
```

- Paquete base: `ec.edu.espe.cargorex`. Cada subpaquete describe su contenido en `package-info.java`.
- Los cambios de esquema son migraciones nuevas en `src/main/resources/db/migration` (`V1__descripcion.sql`). No modifiques una migración ya confirmada.
- Las reglas de negocio se prueban sin Spring ni base de datos.
