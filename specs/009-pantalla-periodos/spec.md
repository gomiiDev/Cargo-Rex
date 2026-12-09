# Feature Specification: Pantalla de periodos académicos

**Feature Branch**: `009-pantalla-periodos`

**Created**: 2026-12-09

**Status**: Draft

**Input**: User description: "Pantalla de periodos académicos (issue #14): listar del más reciente al más antiguo y registrar con código, nombre y fechas; sin edición"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Ver los periodos registrados (Priority: P1)

Quien asigna la carga consulta los periodos académicos, del más reciente al más antiguo, con su código, nombre y fechas.

**Why this priority**: la carga se genera para un periodo (#16).

**Independent Test**: con periodos registrados, la lista los muestra en el orden de la API; sin ninguno, ofrece registrar el primero.

**Acceptance Scenarios**:

1. **Given** periodos registrados, **When** se abre Periodos, **Then** se ven código, nombre, fecha de inicio y fecha de fin, en el orden de la API.
2. **Given** un periodo que empieza el 2026-10-01, **When** se muestra, **Then** la fecha es el 1 de octubre, no el 30 de septiembre.
3. **Given** ningún periodo, **When** se abre Periodos, **Then** se indica y se ofrece registrar el primero.

---

### User Story 2 - Registrar un periodo (Priority: P1)

Quien asigna la carga registra un periodo con código, nombre, fecha de inicio y fecha de fin.

**Why this priority**: los periodos no vienen cargados; hay que registrarlos.

**Independent Test**: se registra el periodo `2026-2` y aparece en la lista.

**Acceptance Scenarios**:

1. **Given** el formulario completo, **When** se registra, **Then** el periodo se guarda y se vuelve a la lista.
2. **Given** una fecha de fin igual o anterior a la de inicio, **When** se intenta registrar, **Then** se avisa junto a la fecha de fin.
3. **Given** un código ya registrado, **When** se registra, **Then** el mensaje de la API aparece junto al código.
4. **Given** una fecha escrita a mano en formato día/mes/año, **When** se registra, **Then** se interpreta como día/mes/año.

### Edge Cases

- No hay operación para editar periodos: la pantalla no ofrece esa acción.
- Las fechas se envían como texto `AAAA-MM-DD`, formado con el año, mes y día locales.
- Una fecha que no se puede interpretar se indica junto a su campo.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: La pantalla MUST listar los periodos con código, nombre, fecha de inicio y fecha de fin, en el orden de la API (del más reciente al más antiguo).
- **FR-002**: Las fechas MUST mostrarse con la configuración regional de Ecuador sin desplazarse por la zona horaria.
- **FR-003**: Sin periodos, la pantalla MUST indicarlo y ofrecer registrar el primero.
- **FR-004**: El formulario MUST permitir registrar un periodo con código, nombre, fecha de inicio y fecha de fin, eligiendo las fechas en un calendario o escribiéndolas.
- **FR-005**: El formulario MUST comprobar solo obligatorios, longitudes (código 20, nombre 100) y que la fecha de fin sea posterior a la de inicio.
- **FR-006**: El código repetido MUST mostrarse junto al código, y los errores de campo de la API junto a su campo.
- **FR-007**: La pantalla MUST NOT ofrecer editar ni eliminar periodos.

### Key Entities

- **Periodo académico**: código, nombre, fecha de inicio y fecha de fin.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100 % de las fechas mostradas coincide con la guardada, sin desfase de un día.
- **SC-002**: Un periodo se registra en menos de un minuto.

## Assumptions

- La comparación de fechas del formulario es una ayuda para rellenarlo; la API la vuelve a hacer.
- Tras registrar, se vuelve a la lista.
