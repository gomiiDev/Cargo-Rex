# Feature Specification: Consultar las cargas guardadas

**Feature Branch**: `012-cargas-guardadas`

**Created**: 2026-12-10

**Status**: Draft

**Input**: User description: "Cargas guardadas (issue #17): lista con docente, periodo, total y validez; filtros por docente y periodo guardados en la dirección; detalle que reutiliza el resultado de la #16"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Ver las cargas guardadas (Priority: P1)

Quien asigna la carga consulta las cargas generadas, con el docente, el periodo, el total frente a las horas semanales y si son válidas.

**Why this priority**: es lo que queda tras generar.

**Independent Test**: con cargas guardadas, la tabla las muestra en el orden de la API; sin ninguna, enlaza a «Generar carga».

**Acceptance Scenarios**:

1. **Given** cargas guardadas, **When** se abre Cargas, **Then** cada fila muestra docente, periodo, total («39 de 40 h») y «Válida» o «No válida» como texto.
2. **Given** ninguna carga, **When** se abre Cargas, **Then** se indica y se enlaza a la pantalla de generar.

---

### User Story 2 - Filtrar por docente y por periodo (Priority: P1)

Quien asigna la carga filtra la lista por docente, por periodo o por ambos. Los filtros quedan en la dirección (`?docenteId=&periodoId=`).

**Why this priority**: criterio de aceptación de la issue #17.

**Independent Test**: elegir un docente cambia la dirección y la lista pide `GET /api/cargas-horarias?docenteId=…`.

**Acceptance Scenarios**:

1. **Given** la lista, **When** se elige un docente, **Then** la dirección incluye `docenteId` y la lista se pide con ese filtro.
2. **Given** una dirección con `docenteId` y `periodoId`, **When** se abre, **Then** los filtros aparecen elegidos y la lista se pide con ambos.
3. **Given** filtros sin resultados, **When** se muestra la lista, **Then** se indica y se ofrece quitar los filtros.

---

### User Story 3 - Abrir el detalle y volver (Priority: P1)

Desde la lista se abre el detalle de una carga, que muestra el mismo resultado que la pantalla de generar. Al volver, los filtros siguen puestos.

**Why this priority**: criterios de aceptación de la issue #17.

**Independent Test**: abrir el detalle desde una lista filtrada y volver con «Volver a las cargas»: la dirección conserva los filtros.

**Acceptance Scenarios**:

1. **Given** una fila, **When** se pulsa «Ver detalle», **Then** se abre `/cargas/{id}` con el resultado de la carga.
2. **Given** el detalle abierto desde una lista filtrada, **When** se vuelve, **Then** la lista conserva los filtros.
3. **Given** una carga que no existe, **When** se abre su detalle, **Then** se indica y se enlaza a la lista.

### Edge Cases

- Un filtro no válido en la dirección (por ejemplo, texto) lo rechaza la API con 400: se muestra el aviso común.
- La lista no ofrece editar, ajustar ni eliminar cargas (fuera del alcance).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: La lista MUST mostrar docente, periodo, total frente a `umbrales.horasSemanales` y validez como texto, en el orden de la API.
- **FR-002**: Los filtros MUST guardarse en la dirección como `docenteId` y `periodoId` y enviarse a `GET /api/cargas-horarias`.
- **FR-003**: Cada fila MUST enlazar a `/cargas/{id}` conservando los filtros.
- **FR-004**: El detalle MUST reutilizar el resultado de la #16 y enlazar a la lista con los mismos filtros.
- **FR-005**: El 404 del detalle MUST mostrarse con el aviso común y un enlace a la lista.

### Key Entities

- **Carga horaria**: la de la #16.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Al volver del detalle, el 100 % de las veces la lista conserva los filtros.
- **SC-002**: El detalle muestra las mismas cifras y mensajes que la API.

## Assumptions

- La dirección es la única memoria de los filtros: también se conservan al recargar o compartir el enlace.
