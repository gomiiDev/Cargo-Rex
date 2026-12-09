# Traspaso: frontend de Cargo-Rex

Este documento es para el agente de IA que construirá el frontend. Contiene el contexto, las decisiones ya tomadas y la forma de aplicarlas. Léalo entero antes de empezar.

- **Encargo:** construir la aplicación Angular de Cargo-Rex, issues #10 a #18.
- **Repositorio:** <https://github.com/gomiiDev/Cargo-Rex> (público)
- **Tablero:** <https://github.com/users/gomiiDev/projects/2>
- **Estado del backend:** completo para su primera versión. 113 pruebas en verde.
- **Estado del frontend:** sin empezar. `frontend/` solo contiene un README provisional.

## 1. Qué es Cargo-Rex

Automatiza la carga horaria semanal de los docentes de una universidad. Reúne las horas de un docente en un periodo académico, comprueba que cumplan la norma y guarda el resultado. La primera versión solo admite **docentes titulares a tiempo completo**, cuya carga debe sumar exactamente 40 horas.

Es un proyecto didáctico. El responsable está aprendiendo Git y Spec Kit, así que el historial, las ramas y las especificaciones importan tanto como el código.

### Lo mínimo del dominio

| Concepto | Qué debe saber |
|---|---|
| **Docencia y clase no son lo mismo** | La docencia se divide en horas de **clase** y **otras horas de docencia**. Los límites solo se aplican a las de clase. Nunca las sume en pantalla sin mostrar ambas |
| **Actividades** | Clase, otras horas de docencia, investigación, vinculación con la sociedad y gestión |
| **RN-03** | El total debe ser exactamente 40 |
| **RN-06** | Las horas de clase van de 8 a 20 |
| **RN-07** | El mínimo baja a 3 si hay investigación, vinculación o gestión. Es automático |
| **Umbrales** | Los límites son datos con vigencia. Los números 40, 8, 3 y 20 **no se escriben en el frontend**: llegan en cada respuesta |
| **«Sin datos» no es «0 horas»** | Si falta un dato, la carga no se genera |

La fuente completa es `docs/reglas-negocio.md`. Léala antes de especificar las issues #16 y #17.

## 2. Decisiones tomadas

El responsable respondió a todas las preguntas. No las vuelva a plantear.

| Pregunta | Respuesta | Cómo aplicarla |
|---|---|---|
| **F-01.** ¿Quién la usa? | Solo quien asigna la carga, sin inicio de sesión | No cree pantalla de acceso, roles, sesiones ni guardas de rutas. Mantenga en el README el aviso de que no debe publicarse así |
| **F-02.** ¿Qué componentes? | Angular Material | Úselo para formularios, tablas, selectores y calendario. Adapte su aspecto según la sección 7 |
| **F-03.** ¿Identidad de la universidad? | Diseño neutro que pueda cambiarse después | Sin logotipos ni nombre de la ESPE en la interfaz. Todos los colores, bordes, sombras y fuentes son variables en un solo archivo |
| **F-04.** ¿Qué dispositivos? | **Solo ordenador** | Diseñe para 1280 px o más y compruebe 1024 px. No diseñe ni pruebe versiones móviles |
| **F-05.** ¿Fechas de los commits? | Simuladas, desde lo antes posible según los commits del backend | Sección 4 |
| **F-06.** ¿Parar en cada especificación? | No | Recorra todas las issues seguidas. Deténgase solo en los casos de la sección 10 |

Los puntos S-01 a S-05 de las reglas de negocio son supuestos provisionales del backend. El frontend los respeta: no ajusta horas ni inventa datos.

## 3. Preparación del entorno

| Herramienta | Versión | Nota |
|---|---|---|
| Node.js | 24.15 o posterior | Angular 22 no admite versiones anteriores de la rama 24 |
| JDK | 25 | En el equipo del responsable: `export JAVA_HOME=~/.jdks/temurin-25` |
| Docker | Con Compose | Base de datos y pruebas del backend |
| PowerShell (`pwsh`) | 7 | Métricas |
| `gh` | Con sesión iniciada y permiso `project` | Issues y tablero |

```bash
docker compose up -d                        # desde la raíz: PostgreSQL en :5432
cd backend && ./mvnw spring-boot:run        # API en :8080
curl localhost:8080/actuator/health         # debe incluir "status":"UP"
```

- Contrato OpenAPI: `http://localhost:8080/v3/api-docs`
- Documentación navegable: `http://localhost:8080/api-docs`

**Autor de los commits.** Use el mismo que los existentes (`git log -1 --format='%an <%ae>'`). Es una dirección `noreply`: el responsable no quiere exponer su correo personal. En un clon nuevo, configúrelo con `git config --local` antes del primer commit.

## 4. Ramas, fechas y commits

### De dónde parte el trabajo

El frontend necesita el contrato OpenAPI, que apareció en el commit `5f10b46` (viernes 4 de diciembre de 2026, 15:15). **Ese es el punto más temprano posible.** Las ramas quedan así:

```
main      ──5f10b46──8266687──04244c0────────────────●  integración final
                │       (7 dic)   (8 dic 16:00)     /
frontend        └──●──006──007──008──…──012──●──#18─┘
                                             └ integra main (8 dic, después de las 16:00)
```

1. Cree `frontend` desde `5f10b46`. Es la rama de integración del frontend.
2. Cada funcionalidad sale de `frontend` y vuelve a `frontend` con `git merge --no-ff`.
3. El 8 de diciembre simulado, después de las 16:00, integre `main` en `frontend`. Trae la prueba de extremo a extremo y la última versión de los documentos.
4. Al terminar la issue #18, integre `frontend` en `main` con `--no-ff`.

Este esquema no reescribe el historial y no necesita ningún push forzado.

> Hasta el paso 3, la rama `frontend` tiene versiones anteriores de algunos documentos. Para leer la última, use `git show origin/main:docs/reglas-negocio.md`.

### Calendario simulado

| Fecha | Trabajo |
|---|---|
| Vie 4 dic, desde las 15:30 | Plan y traspaso, enmienda de la constitución, inicio de la 006 |
| Sáb 5 dic | Fin de la 006 (contrato), 007 (base de Angular) |
| Dom 6 dic | 008 (docentes), 009 (periodos) |
| Lun 7 dic | 010 (umbrales), 011 (generar carga) |
| Mar 8 dic | 012 (cargas guardadas). Después de las 16:00, integración de `main` |
| Mié 9 dic | Issue #18 e integración final en `main` |

Reglas de las fechas:

- Cada commit es posterior a todos sus padres, también en las integraciones.
- Ningún commit lleva una fecha futura.
- Reparta los commits en horas distintas, con la zona `-05:00`.
- `docs/plan-frontend.md` debe decir que las fechas son simuladas, como ya hace `docs/plan-backend.md`. No quite esa nota.
- Dentro de los documentos (`Created`, `Date`) use la fecha real.

```bash
# uso: confirmar 2026-12-05T10:20:00 "feat(007): navegación entre secciones"
confirmar() {
  GIT_AUTHOR_DATE="$1-05:00" GIT_COMMITTER_DATE="$1-05:00" git commit -m "$2" &&
  git push -u origin HEAD
}
# uso: integrar 2026-12-05T18:30:00 007-base-angular "merge(007): base de la aplicación"
integrar() {
  git switch frontend &&
  GIT_AUTHOR_DATE="$1-05:00" GIT_COMMITTER_DATE="$1-05:00" git merge --no-ff "$2" -m "$3" &&
  git push -u origin frontend
}
```

### Convenciones

- **Suba cada commit al hacerlo.** El responsable lo pidió expresamente. Si GitHub devuelve un error interno, reintente.
- Haga entre 3 y 5 commits por funcionalidad, cada uno con un propósito. Todos deben compilar.
- El ámbito es el número de la funcionalidad: `feat(008): ...`, `test(008): ...`, `docs(008): ...`.
- Si un commit elimina o reescribe código, añada `Causa: requisito`, `Causa: defecto` o `Causa: refactor`. Las métricas lo usan.
- Añada `Refs #N`, y `Closes #N` en el último commit de cada issue. GitHub las cerrará cuando `frontend` llegue a `main`; hasta entonces, mueva usted las tarjetas del tablero.
- Si añade una línea `Co-Authored-By`, ponga su propio modelo, no el de commits anteriores.
- No confirme nada si las pruebas fallan.

## 5. Flujo con Spec Kit y métricas

Lea `CLAUDE.md` y `.specify/memory/constitution.md`. Cada funcionalidad sigue este orden: `/speckit-specify`, `/speckit-plan`, `/speckit-tasks`, `/speckit-analyze`, `/speckit-implement`. Use `/speckit-clarify` solo si aparece una duda que este documento no resuelve.

- Los comandos son skills en `.claude/skills/`. Si su herramienta no las carga, abra el `SKILL.md` correspondiente y siga sus pasos.
- `/speckit-specify` crea la rama desde la actual. **Sitúese antes en `frontend`.**
- Los hooks de `.specify/extensions.yml` marcados `optional: false` se ejecutan siempre:

```bash
pwsh -NoProfile -File .specify/extensions/metricas/scripts/powershell/sesion.ps1 \
  cambiar -Evento before_plan -Herramienta <su-herramienta> -ModeloIA <su-modelo-exacto>
```

- Después de `tasks.md`, ejecute `puntos.ps1`, revise cada fila de `puntos-tarea.csv` y vuelva a ejecutarlo.
- Al terminar cada funcionalidad, cierre la sesión con `sesion.ps1 cerrar -Actividad "..."`.
- `sesion.ps1` tiene un parche local (`-Force` en dos líneas). No lo pierda ni reinstale la extensión.
- En `metricas/config.json`, añada la carpeta de tipos generados a `rutas_excluidas`, para que no cuente como código escrito.
- Los archivos de `specs/001-*` a `specs/005-*` son un buen ejemplo del nivel de detalle esperado.

### Enmienda de la constitución

La constitución 1.0.0 solo cubre el backend. Aplique esta enmienda (versión 1.1.0) con `/speckit-constitution`, en un commit propio. **El responsable la aprueba al entregarle este documento**; si la cambia, consúltele.

> **VI. El frontend muestra, no decide**
>
> - El frontend NO DEBE repetir las reglas `RN-` ni sus umbrales. Muestra lo que responde la API.
> - Solo DEBE validar lo que ayuda a rellenar un formulario: campos obligatorios, longitudes y fechas.
> - Los tipos de la API DEBEN generarse desde el contrato OpenAPI. NO DEBEN escribirse a mano.
> - Una carga válida, una no válida y una que no se pudo generar DEBEN distinguirse con texto, no solo con color.
>
> **Motivo**: si las reglas viven en dos sitios, acabarán por contradecirse.

En «Restricciones técnicas», añada: Angular 22, Angular Material, Vitest y Playwright; aplicación solo para ordenador; WCAG 2.1 AA en las comprobaciones automáticas.

En «Flujo de trabajo», aclare que una funcionalidad del frontend se integra en la rama `frontend`, y que esta se integra en `main` al completar el alcance.

## 6. La API

Todas las rutas empiezan por `/api`. No hay paginación, ni operaciones para eliminar.

| Operación | Correcto | Errores |
|---|---|---|
| `GET /docentes` | 200, por apellidos y nombres | |
| `GET /docentes/{id}` | 200 | 404 |
| `POST /docentes` | 201 | 400, 409 |
| `PUT /docentes/{id}` (todos los campos) | 200 | 400, 404, 409 |
| `GET /periodos` | 200, del más reciente al más antiguo | |
| `GET /periodos/{id}` | 200 | 404 |
| `POST /periodos` | 201 | 400, 409 |
| `GET /umbrales` | 200 | |
| `GET /umbrales/vigentes?relacionLaboral&dedicacion&fecha` | 200 | 400, 404 |
| `POST /cargas-horarias` con `{docenteId, periodoId}` | **201** si es nueva, **200** si sustituye a otra | 400, 404, 422 |
| `GET /cargas-horarias?docenteId&periodoId` (filtros opcionales) | 200 | 400 |
| `GET /cargas-horarias/{id}` | 200 | 404 |

Respuesta de una carga:

```json
{
  "id": 1,
  "docente": { "id": 1, "identificacion": "1700000009", "nombres": "Ana", "apellidos": "Pérez",
               "relacionLaboral": "TITULAR", "dedicacion": "TIEMPO_COMPLETO" },
  "periodo": { "id": 1, "codigo": "2026-2", "nombre": "Octubre 2026 - Febrero 2027",
               "fechaInicio": "2026-10-01", "fechaFin": "2027-02-28" },
  "horas": { "clase": 10, "otrasDocencia": 10, "investigacion": 19, "vinculacion": 0, "gestion": 0 },
  "total": 39,
  "valida": false,
  "incumplimientos": [{ "regla": "RN-03", "mensaje": "Falta 1 hora para llegar a 40" }],
  "norma": "ESPE-CA-RES-2026-017",
  "umbrales": { "horasSemanales": 40, "claseMinimo": 8, "claseMinimoReducido": 3, "claseMaximo": 20 },
  "generadaEn": "2026-12-09T15:04:05Z"
}
```

### Errores

El formato es `application/problem+json`: `title`, `status`, `detail` y, **solo en los 400 de campos**, `errores: [{campo, mensaje}]`. Los mensajes llegan en español y listos para mostrar.

| Estado | Significado | Qué hacer |
|---|---|---|
| 400 con `errores` | Campos no válidos | Mostrar cada mensaje junto a su campo |
| 400 sin `errores` | Petición ilegible | Mensaje general |
| 404 | No existe | Pantalla de «no encontrado» con enlace a la lista |
| 409 | Identificación o código repetido | **No trae `errores`.** En docentes, muestre `detail` junto a `identificacion`; en periodos, junto a `codigo` |
| 422 | La carga no se pudo generar y no se guardó | Mostrar `detail` como «No se pudo generar», nunca como «no válida» |
| Sin respuesta | Backend apagado | Explicar que no hay conexión y ofrecer reintentar |

### Datos simulados

Las horas de los sistemas externos son simuladas y **solo existen para el periodo con código `2026-2`** (del 2026-10-01 al 2027-02-28). Con otro código, la API responde 422. La identificación del docente elige el caso:

| Identificación | Clase / otras / invest. / vincul. / gestión | Resultado |
|---|---|---|
| `1700000001` | 20 / 20 / 0 / 0 / 0 | Válida |
| `1700000002` | 8 / 32 / 0 / 0 / 0 | Válida |
| `1700000003` | 7 / 33 / 0 / 0 / 0 | No válida, RN-06 |
| `1700000004` | 10 / 10 / 10 / 4 / 6 | Válida |
| `1700000005` | 3 / 3 / 24 / 10 / 0 | Válida |
| `1700000006` | 3 / 3 / 34 / 0 / 0 | Válida |
| `1700000007` | 2 / 2 / 26 / 10 / 0 | No válida, RN-07 |
| `1700000008` | 21 / 13 / 6 / 0 / 0 | No válida, RN-07 |
| `1700000009` | 10 / 10 / 19 / 0 / 0 | No válida, RN-03: falta 1 hora |
| `1700000010` | 10 / 10 / 21 / 0 / 0 | No válida, RN-03: sobra 1 hora |
| `1700000011` | 10 / 10 / sin datos / 0 / sin datos | 422: faltan investigación y gestión |

Los docentes y el periodo no vienen cargados: hay que registrarlos.

## 7. Diseño: minimalismo y neobrutalismo

### Use una skill de diseño

**Es un requisito del responsable.** Antes de escribir cualquier interfaz:

1. Revise las skills disponibles y cargue la que mejor encaje con un diseño **minimalista y neobrutalista** (también llamado *neubrutalism*).
2. Si no hay una específica, cargue la skill general de diseño de interfaces que tenga y dele esta sección como encargo.
3. Si no tiene ninguna, siga esta sección directamente y dígalo al terminar. No instale skills de terceros sin permiso.
4. Anote en el `plan.md` de la 007 qué skill usó.

Si la skill contradice este documento, prevalece este orden: accesibilidad, este documento, la skill.

### La idea

Del **neobrutalismo**: bordes negros gruesos, esquinas rectas, color plano y sombras duras, sin difuminar. Del **minimalismo**: pocos elementos, mucho espacio, un solo acento y nada decorativo.

Para que convivan, el estilo fuerte se reserva para lo que importa. En cada pantalla, **solo un elemento lleva sombra dura**: la acción principal o el resultado. Lo demás se ordena con espacio, tipografía y líneas finas.

### Variables

Todas en `src/estilos/_variables.scss`. Ningún componente escribe un color directamente.

| Variable | Valor | Uso | Contraste con la tinta |
|---|---|---|---|
| `--tinta` | `#111111` | Texto, bordes y sombras | |
| `--fondo` | `#F6F4EE` | Fondo de la página | 17,2 |
| `--papel` | `#FFFFFF` | Formularios y tablas | 18,9 |
| `--acento` | `#FFD23F` | Acción principal y sección activa | 13,1 |
| `--valida` | `#B9F0C6` | Carga válida | 14,7 |
| `--no-valida` | `#FFB4AB` | Carga no válida | 11,1 |
| `--no-generada` | `#D6D6D6` | Carga que no se pudo generar | 13,0 |
| `--error` | `#B3261E` | Mensajes de error sobre blanco | 6,5 sobre blanco |
| `--borde` | `2px solid var(--tinta)` | Controles y paneles | |
| `--sombra` | `5px 5px 0 var(--tinta)` | Un solo elemento por pantalla | |

El texto sobre colores es siempre `--tinta`.

### Reglas

- **Tipografía**: una sola familia, Space Grotesk (`@fontsource-variable/space-grotesk`), con títulos grandes y en negrita. Use `font-variant-numeric: tabular-nums` en las horas.
- **Sin servicios externos**: `ng add @angular/material` añade enlaces a Google Fonts en `index.html`. Quítelos y sirva las fuentes desde el proyecto. Si necesita algún icono, use SVG propio.
- **Botones**: al pulsar, el principal se desplaza hacia su sombra. Respete `prefers-reduced-motion`.
- **Foco**: contorno de 3 px visible en todos los controles, separado del borde.
- **Evite**: degradados, sombras difuminadas, transparencias, esquinas redondeadas, tarjetas dentro de tarjetas, iconos de adorno y textos en mayúsculas sostenidas.
- **Textos**: en español, trato de usted, como los mensajes de la API. Los botones dicen lo que hacen: «Generar carga», no «Enviar».

### Adaptar Angular Material

Material trae esquinas redondeadas y sombras suaves. Este ajuste está comprobado con Material 22.3 y va después de `mat.theme(...)`, en el mismo selector:

```scss
@include mat.theme-overrides((
  primary: #111111, on-primary: #ffffff,
  surface: #f6f4ee, on-surface: #111111, outline: #111111,
  corner-extra-small: 0, corner-small: 0, corner-medium: 0,
  corner-large: 0, corner-extra-large: 0, corner-full: 0,
  level0: none, level1: none, level2: none, level3: none, level4: none, level5: none,
));
@include mat.button-overrides((filled-container-shape: 0, outlined-outline-width: 2px));
```

Para los demás componentes use sus mixins `*-overrides`. No sobrescriba clases internas `.mat-mdc-*` ni use `::ng-deep`.

### Pantalla principal

Es la pantalla que define la aplicación. Su elemento distintivo es una **barra de 40 casillas, una por hora**, divididas por actividad. Se ve de un golpe si faltan o sobran.

```
 Cargo-Rex     Generar carga   Cargas   Docentes   Periodos   Umbrales
 ─────────────────────────────────────────────────────────────────────

 Generar carga

 Docente                         Periodo
 ┌─────────────────────────┐     ┌──────────────────┐   ┏━━━━━━━━━━━━━━━┓
 │ Pérez, Ana · 1700000009 │     │ 2026-2           │   ┃ Generar carga ┃▓
 └─────────────────────────┘     └──────────────────┘   ┗━━━━━━━━━━━━━━━┛▓
                                                          ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
 ┌──────────────────────────────────────────────────────────────────────┐
 │ No válida                                                  39 de 40 h│
 │ RN-03  Falta 1 hora para llegar a 40                                 │
 │                                                                      │
 │ [C][C][C][C][C][C][C][C][C][C][O][O]…[I][I][I]…[I][ ]                │
 │ Clase 10   Otra docencia 10   Investigación 19   Vinculación 0   …   │
 └──────────────────────────────────────────────────────────────────────┘
 Validada con ESPE-CA-RES-2026-017
```

- El número de casillas es `umbrales.horasSemanales`. Las horas que sobran se dibujan después de una línea que marca el límite.
- Las actividades se distinguen también por trama o letra, no solo por color. La barra lleva una alternativa de texto con las mismas cifras.
- Cuando aparece el resultado, la sombra dura pasa del botón al resultado.
- El resultado se anuncia a los lectores de pantalla (`aria-live`).

## 8. Base técnica (issue #12)

Comprobado con Angular CLI 22.3.1, Node 24.20 y npm 11.19.

```bash
git rm frontend/README.md      # si existe, "ng new" falla incluso con --force
NG_CLI_ANALYTICS=false npx @angular/cli@22 new cargo-rex-frontend \
  --directory frontend --skip-git --style scss --ssr false --ai-config none --defaults
cd frontend && npx ng add @angular/material --skip-confirmation --defaults
```

| Tema | Indicación |
|---|---|
| **Estilo de código** | Componentes independientes, señales y `@if` / `@for`. Formularios reactivos. Siga el estilo que genera la CLI 22 |
| **Organización** | Una carpeta por sección: `cargas`, `docentes`, `periodos`, `umbrales`, y `compartido`. Cargue cada sección de forma diferida |
| **Rutas** | `/` (generar), `/cargas`, `/cargas/:id`, `/docentes`, `/docentes/nuevo`, `/docentes/:id`, `/periodos`, `/periodos/nuevo`, `/umbrales` |
| **Proxy** | `proxy.conf.json` con `/api` hacia `http://localhost:8080`, declarado en `angular.json`. El backend no admite otros orígenes; no añada CORS |
| **Tipos de la API** | Guarde el contrato en `frontend/openapi.json` y genere `src/app/api/tipos.ts` con un script de npm: `npx -y openapi-typescript@7.13.0 openapi.json -o src/app/api/tipos.ts` |
| **Errores** | Un solo lugar traduce la respuesta de error (sección 6) a un tipo propio: campos, conflicto, no encontrado, no procesable o sin conexión |
| **Idioma** | Registre la configuración regional `es-EC` para fechas y números |

Tres problemas conocidos:

- **No instale `openapi-typescript` como dependencia.** Exige TypeScript 5 y Angular 22 usa TypeScript 6, así que `npm install` falla. Con `npx` funciona.
- **Fechas sin hora.** `new Date('2026-10-01')` se interpreta en UTC y en Ecuador muestra el 30 de septiembre. Trate esas fechas como texto `AAAA-MM-DD`. Al leer el calendario de Material, forme el texto con el año, mes y día locales, no con `toISOString()`.
- **Saber si una carga se sustituyó.** La única señal es el estado 200 en lugar de 201: pida la respuesta completa con `observe: 'response'`.

## 9. Las issues, en orden

Los criterios de aceptación completos están en cada issue (`gh issue view N`). Aquí se indica lo que no es evidente.

| Issue | Rama | Depende de |
|---|---|---|
| #10 Preguntas del frontend | `frontend` (documentos) | |
| #11 Contrato de la API | `006-contrato-openapi` | |
| #12 Aplicación Angular | `007-base-angular` | #10, #11 |
| #13 Docentes | `008-pantalla-docentes` | #12 |
| #14 Periodos | `009-pantalla-periodos` | #12 |
| #15 Umbrales | `010-pantalla-umbrales` | #12 |
| #16 Generar carga | `011-generar-carga` | #13, #14 |
| #17 Cargas guardadas | `012-cargas-guardadas` | #16 |
| #18 Verificación y cierre | `frontend` | #15, #17 |

**#10. Preguntas.** Ya están respondidas (sección 2). Anote las respuestas en la issue, confirme `docs/plan-frontend.md` junto con este documento y aplique la enmienda de la constitución.

**#11. Contrato.** Es el único cambio permitido en el backend, y solo afecta a la descripción OpenAPI. Las respuestas no cambian.
- Campos obligatorios: hoy todos los campos de las respuestas figuran como opcionales. Todos llegan siempre. Un `OpenApiCustomizer` en `ConfiguracionOpenApi` evita anotar las clases del dominio.
- Nombres de operación: defina `operationId` únicos, como `listarDocentes`, `registrarDocente`, `listarPeriodos`, `generarCargaHoraria` o `buscarCargasHorarias`. Hoy hay `listar_1` y `obtener_2`.
- Errores: describa `title`, `status`, `detail` y la lista opcional `errores`. Hoy la documentación usa `ProblemDetail`, que no la incluye.
- Amplíe `DocumentacionApiTest` con los tres puntos. `./mvnw verify` debe pasar.

**#12. Base.** Incluye el tema visual completo, la navegación, el proxy, los tipos y el tratamiento de errores. Cargue aquí la skill de diseño.

**#13. Docentes.** Acepte los seis regímenes: el backend los registra todos, aunque solo genere la carga del titular a tiempo completo. Muestre etiquetas legibles («Tiempo completo»), no los valores de la API.

**#14. Periodos.** No hay operación para editar. No ofrezca esa acción.

**#15. Umbrales.** Solo consulta. Compare las fechas de vigencia como texto `AAAA-MM-DD`.

**#16. Generar carga.** Es la pantalla de inicio. Distinga tres resultados: válida, no válida (se guardó) y no se pudo generar (422, no se guardó). Si no hay docentes o periodos, enlace a su registro. No compruebe ninguna regla en el cliente.

**#17. Cargas guardadas.** Guarde los filtros en la dirección (`?docenteId=&periodoId=`): así se conservan al volver. El detalle reutiliza el resultado de la #16.

**#18. Verificación.**
- Playwright (`@playwright/test`) recorre registrar docente, registrar periodo, generar y consultar, contra el backend real. Use los docentes `1700000004` (válida), `1700000009` (no válida) y `1700000011` (no se puede generar).
- Revise cada pantalla con `@axe-core/playwright` y con el teclado.
- **No use la base `cargorex` del responsable.** Cree una aparte y vacíela en cada ejecución, porque la API no permite eliminar:

  ```bash
  docker compose exec db dropdb -U cargorex --if-exists cargorex_e2e
  docker compose exec db createdb -U cargorex cargorex_e2e
  cd backend && DB_NAME=cargorex_e2e SERVER_PORT=8081 ./mvnw spring-boot:run
  ```

  El proxy de las pruebas debe apuntar a ese puerto.
- Actualice el README de la raíz: estado, estructura, requisitos y puesta en marcha del frontend.
- Ejecute `recolectar.ps1` e integre `frontend` en `main`.

## 10. Límites

**No haga esto:**

- Push forzado, reescritura del historial o eliminación de ramas.
- Cambios en el backend fuera de la issue #11. Si encuentra un error, abra una issue.
- Funciones fuera del alcance: inicio de sesión, versión móvil, edición de horas, ajuste de cargas, edición de umbrales o generación de varias cargas a la vez.
- Cambios en los casos de referencia C-01 a C-10 para que pase una prueba.
- Publicar datos personales, claves o rutas del equipo. El repositorio es público.

**Deténgase y pregunte si:**

- una issue exige cambiar la respuesta de la API, no solo su descripción;
- una regla de negocio es ambigua y la respuesta cambia lo que ve el usuario;
- necesita permisos de administrador o instalar algo fuera del proyecto;
- `origin/main` tiene commits posteriores a `04244c0` que usted no hizo.

En los demás casos, decida, anótelo en el `research.md` de la funcionalidad y siga.

## 11. Terminado

- [ ] Las issues #10 a #18 están cerradas y sus tarjetas, en «Done».
- [ ] `./mvnw verify` pasa, y también la compilación, las pruebas y Playwright del frontend.
- [ ] Todo funciona desde un clon limpio siguiendo solo el README.
- [ ] Cada commit del frontend compila.
- [ ] Ningún commit es anterior a sus padres ni lleva una fecha futura, y el plan indica que las fechas son simuladas.
- [ ] Se usó una skill de diseño, o se explicó por qué no.
- [ ] El frontend no contiene los números 40, 8, 3 y 20 como límites.

Al terminar, informe al responsable en español y en pocas líneas: qué puede probar, cómo arrancarlo, qué decidió por su cuenta y qué quedó pendiente. Si algo no se comprobó, dígalo.

**Limitación que debe mencionar:** al ser solo para ordenador, no se cubre el criterio 1.4.10 de WCAG 2.1 AA (contenido sin desplazamiento horizontal con un zoom del 400 %). Sí debe poder usarse con un zoom del 200 %.
