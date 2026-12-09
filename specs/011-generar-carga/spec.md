# Feature Specification: Generar la carga horaria y ver el resultado

**Feature Branch**: `011-generar-carga`

**Created**: 2026-12-09

**Status**: Draft

**Input**: User description: "Pantalla principal (issue #16): elegir docente y periodo, generar la carga con una sola acción y ver el resultado; distinguir válida, no válida y no se pudo generar; avisar si sustituyó a otra (RN-03, RN-06, RN-07)"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Generar la carga y ver si es válida (Priority: P1)

Quien asigna la carga elige un docente y un periodo y pulsa «Generar carga». Ve las horas de cada actividad, el total frente a las horas semanales del régimen y si la carga es válida; si no lo es, cada regla incumplida con su mensaje (RN-03, RN-06, RN-07), tal como responde la API.

**Why this priority**: es la pantalla que define la aplicación.

**Independent Test**: con el docente `1700000004` y el periodo `2026-2`, se ve «Válida» y 40 de 40 h; con `1700000009`, «No válida», 39 de 40 h y el mensaje de RN-03.

**Acceptance Scenarios**:

1. **Given** un docente y un periodo elegidos, **When** se pulsa «Generar carga», **Then** se envía una sola petición y se muestra el resultado.
2. **Given** una carga válida, **When** se muestra, **Then** dice «Válida», muestra clase, otra docencia, investigación, vinculación y gestión, y el total «40 de 40 h» con las cifras de la respuesta.
3. **Given** una carga no válida, **When** se muestra, **Then** dice «No válida» y lista cada regla incumplida con su identificador y su mensaje.
4. **Given** cualquier resultado, **When** se muestra, **Then** el estado se lee como texto, no solo como color, y se anuncia a los lectores de pantalla.
5. **Given** el resultado, **When** se muestra, **Then** una barra con una casilla por hora semanal reparte las horas por actividad, con una letra por actividad y una alternativa de texto con las mismas cifras.
6. **Given** un total mayor que las horas semanales, **When** se dibuja la barra, **Then** las horas que sobran aparecen después de una línea que marca el límite.

---

### User Story 2 - Distinguir una carga que no se pudo generar (Priority: P1)

Si faltan datos de un sistema externo, la API responde 422 y no guarda nada. La pantalla lo muestra como «No se pudo generar», nunca como «No válida».

**Why this priority**: criterio de aceptación de la issue #16 y principio VI.

**Independent Test**: con el docente `1700000011` se ve «No se pudo generar» con el mensaje de la API y que no se guardó ninguna carga.

**Acceptance Scenarios**:

1. **Given** una respuesta 422, **When** se muestra, **Then** dice «No se pudo generar», muestra el `detail` y aclara que no se guardó ninguna carga.
2. **Given** otro error (sin conexión, datos no válidos, no encontrado), **When** ocurre, **Then** se muestra el aviso común.

---

### User Story 3 - Saber que se sustituyó una carga anterior (Priority: P2)

Si el docente ya tenía una carga en ese periodo, la API la sustituye y responde 200 en lugar de 201. La pantalla lo avisa.

**Why this priority**: evita confundir una carga nueva con una sustituida.

**Independent Test**: generar dos veces la misma carga; la segunda avisa de la sustitución.

**Acceptance Scenarios**:

1. **Given** una respuesta 201, **When** se muestra, **Then** no hay aviso de sustitución.
2. **Given** una respuesta 200, **When** se muestra, **Then** se avisa de que la carga anterior se sustituyó.

---

### User Story 4 - Empezar sin docentes o sin periodos (Priority: P2)

Si no hay docentes o periodos registrados, la pantalla lo dice y enlaza a su registro.

**Independent Test**: con la base vacía, se ven los enlaces «Registrar docente» y «Registrar periodo».

**Acceptance Scenarios**:

1. **Given** ningún docente, **When** se abre la pantalla, **Then** se indica y se enlaza a `/docentes/nuevo`.
2. **Given** ningún periodo, **When** se abre la pantalla, **Then** se indica y se enlaza a `/periodos/nuevo`.

### Edge Cases

- El frontend no comprueba ninguna regla: solo exige elegir docente y periodo.
- Al cambiar el docente o el periodo, el resultado anterior desaparece para no confundirlo con el nuevo.
- Mientras se genera, el botón no se puede volver a pulsar.
- Si el periodo de hoy está registrado, se propone elegido.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: La pantalla MUST permitir elegir un docente («Apellidos, Nombres · identificación») y un periodo (código) y generar la carga con el botón «Generar carga» (`POST /api/cargas-horarias`).
- **FR-002**: El resultado MUST mostrar las horas por actividad, el total frente a `umbrales.horasSemanales`, el estado y los incumplimientos de la respuesta, y la norma con la que se validó.
- **FR-003**: El estado MUST distinguirse con texto: «Válida», «No válida» o «No se pudo generar» (422).
- **FR-004**: La barra MUST tener `umbrales.horasSemanales` casillas, distinguir las actividades con una letra y tener una alternativa de texto.
- **FR-005**: El resultado MUST anunciarse con `aria-live`.
- **FR-006**: La respuesta 200 MUST avisar de que se sustituyó la carga anterior; la 201, no.
- **FR-007**: Sin docentes o sin periodos, la pantalla MUST enlazar a su registro.
- **FR-008**: El frontend MUST NOT comprobar las reglas RN- ni escribir sus umbrales.
- **FR-009**: Cuando aparece el resultado, la sombra dura MUST pasar del botón al resultado.

### Key Entities

- **Carga horaria**: docente, periodo, horas por actividad, total, validez, incumplimientos, norma y umbrales.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Una carga se genera con una sola acción después de elegir docente y periodo.
- **SC-002**: Los tres resultados se distinguen sin depender del color.
- **SC-003**: El 100 % de las cifras y mensajes mostrados coincide con la respuesta de la API.

## Assumptions

- El resultado de la carga se reutiliza en el detalle de las cargas guardadas (#17).
