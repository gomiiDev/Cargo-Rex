# Feature Specification: Pantalla de docentes

**Feature Branch**: `008-pantalla-docentes`

**Created**: 2026-12-09

**Status**: Draft

**Input**: User description: "Pantalla de docentes (issue #13): listar, registrar y corregir docentes de los seis regímenes, con los errores de cada campo junto a él"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Ver los docentes registrados (Priority: P1)

Quien asigna la carga consulta los docentes con su identificación, nombre, relación laboral y dedicación, en el orden que da la API (por apellidos y nombres).

**Why this priority**: sin docentes no se puede generar ninguna carga (#16).

**Independent Test**: con docentes registrados, la lista los muestra; sin ninguno, ofrece registrar el primero.

**Acceptance Scenarios**:

1. **Given** docentes registrados, **When** se abre Docentes, **Then** se ven su identificación, apellidos y nombres, relación laboral y dedicación con etiquetas legibles («Tiempo completo», no `TIEMPO_COMPLETO`).
2. **Given** ningún docente, **When** se abre Docentes, **Then** se indica que no hay docentes y se ofrece registrar el primero.
3. **Given** el backend apagado, **When** se abre Docentes, **Then** se indica que no hay conexión y se puede reintentar.

---

### User Story 2 - Registrar un docente (Priority: P1)

Quien asigna la carga registra un docente con su identificación, nombres, apellidos, relación laboral y dedicación. Se admiten los seis regímenes.

**Why this priority**: los docentes no vienen cargados; hay que registrarlos.

**Independent Test**: se registra un docente y aparece en la lista.

**Acceptance Scenarios**:

1. **Given** el formulario completo, **When** se registra, **Then** el docente se guarda y se vuelve a la lista, donde aparece.
2. **Given** un campo obligatorio vacío o demasiado largo, **When** se intenta registrar, **Then** se indica junto al campo y no se envía.
3. **Given** una identificación ya registrada, **When** se registra, **Then** el mensaje de la API aparece junto a la identificación.
4. **Given** un campo que la API rechaza, **When** se registra, **Then** el mensaje de la API aparece junto a ese campo.
5. **Given** cualquiera de los seis regímenes, **When** se registra, **Then** se acepta.

---

### User Story 3 - Corregir los datos de un docente (Priority: P2)

Quien asigna la carga corrige cualquier dato de un docente ya registrado.

**Why this priority**: los errores de registro deben poder corregirse; no hay operación para eliminar.

**Independent Test**: se abre un docente desde la lista, se cambia un dato y se guarda.

**Acceptance Scenarios**:

1. **Given** un docente, **When** se abre para corregirlo, **Then** el formulario muestra sus datos actuales.
2. **Given** los datos cambiados, **When** se guardan, **Then** se actualizan todos los campos y se vuelve a la lista.
3. **Given** un docente que no existe, **When** se abre su dirección, **Then** se indica que no se encontró y se ofrece volver a la lista.
4. **Given** una identificación que ya tiene otro docente, **When** se guarda, **Then** el mensaje de la API aparece junto a la identificación.

### Edge Cases

- El formulario solo comprueba campos obligatorios y longitudes máximas (constitución, principio VI). Cualquier otra comprobación la hace la API.
- Mientras se guarda, el botón no se puede pulsar dos veces.
- Si no hay conexión al guardar, los datos escritos no se pierden.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: La pantalla MUST listar los docentes con identificación, apellidos y nombres, relación laboral y dedicación, en el orden de la API.
- **FR-002**: Relación laboral y dedicación MUST mostrarse con etiquetas legibles: Titular, No titular; Tiempo completo, Medio tiempo, Por horas.
- **FR-003**: Sin docentes, la pantalla MUST indicarlo y ofrecer registrar el primero.
- **FR-004**: El formulario MUST permitir registrar un docente de cualquiera de los seis regímenes.
- **FR-005**: El formulario MUST permitir corregir todos los datos de un docente existente.
- **FR-006**: El formulario MUST comprobar solo campos obligatorios y longitudes máximas (identificación 20, nombres 100, apellidos 100).
- **FR-007**: Los errores de campo de la API MUST mostrarse junto a su campo, y el conflicto de identificación junto a la identificación.
- **FR-008**: Los demás errores MUST mostrarse con el aviso común de la aplicación (007).
- **FR-009**: La pantalla MUST NOT ofrecer eliminar docentes.

### Key Entities

- **Docente**: identificación, nombres, apellidos, relación laboral y dedicación.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Un docente se registra en menos de un minuto, sin salir de la aplicación.
- **SC-002**: El 100 % de los errores de campo aparece junto al campo que lo produce.
- **SC-003**: Ningún valor interno de la API (`TIEMPO_COMPLETO`, `NO_TITULAR`…) aparece en pantalla.

## Assumptions

- La API registra los seis regímenes, aunque solo genere la carga del titular a tiempo completo.
- No hay búsqueda ni paginación: la API devuelve todos los docentes.
- Tras registrar o corregir, se vuelve a la lista.
