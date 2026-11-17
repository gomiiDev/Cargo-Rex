# Feature Specification: Registrar docentes y periodos académicos

**Feature Branch**: `002-docentes-periodos`

**Created**: 2026-12-09

**Status**: Draft

**Input**: User description: "Registrar docentes y periodos académicos (issue #4)"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Registrar y mantener docentes (Priority: P1)

Quien administra el sistema registra a cada docente con su relación laboral y su dedicación, y puede consultarlo y corregirlo.

**Why this priority**: sin docentes no hay carga que asignar.

**Independent Test**: se registra un docente, se consulta y se actualiza.

**Acceptance Scenarios**:

1. **Given** un docente que no existe, **When** se registra con todos sus datos, **Then** queda guardado y se puede consultar.
2. **Given** un docente registrado, **When** se cambia su dedicación, **Then** la consulta devuelve la nueva dedicación y la misma relación laboral.
3. **Given** un docente registrado, **When** se registra otro con la misma identificación, **Then** se rechaza e indica el motivo.
4. **Given** datos incompletos, **When** se intenta registrar, **Then** se rechaza e indica qué campo falta.

---

### User Story 2 - Registrar periodos académicos (Priority: P2)

Quien administra el sistema registra los periodos académicos, porque la carga se asigna para cada uno.

**Why this priority**: la carga se organiza por periodo ([N], literal B.3), pero se puede preparar después de los docentes.

**Independent Test**: se registra un periodo y se consulta.

**Acceptance Scenarios**:

1. **Given** un periodo nuevo con fecha de inicio y fin, **When** se registra, **Then** se puede consultar.
2. **Given** un periodo cuya fecha de fin no es posterior a la de inicio, **When** se registra, **Then** se rechaza.
3. **Given** un periodo registrado, **When** se registra otro con el mismo código, **Then** se rechaza.

### Edge Cases

- Consultar un docente o un periodo que no existe devuelve un error de «no encontrado».
- Al actualizar un docente no se puede usar la identificación de otro.
- Un valor de relación laboral o dedicación que no existe se rechaza e indica los valores admitidos.
- Dos periodos pueden coincidir en el tiempo.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El sistema MUST permitir registrar, consultar, listar y actualizar docentes.
- **FR-002**: Todo docente MUST tener identificación, nombres, apellidos, relación laboral y dedicación.
- **FR-003**: La relación laboral (titular, no titular) y la dedicación (tiempo completo, medio tiempo, por horas) MUST ser datos independientes.
- **FR-004**: La identificación de un docente y el código de un periodo MUST ser únicos.
- **FR-005**: El sistema MUST permitir registrar, consultar y listar periodos académicos con código, nombre, fecha de inicio y fecha de fin.
- **FR-006**: La fecha de fin de un periodo MUST ser posterior a la de inicio.
- **FR-007**: Todo error MUST tener el mismo formato e indicar los campos afectados cuando corresponda.

### Key Entities

- **Docente**: persona a la que se asigna la carga. Su régimen es la combinación de relación laboral y dedicación.
- **Periodo académico**: intervalo de fechas para el que se asigna una carga.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Se puede registrar un docente de cualquiera de los 6 regímenes posibles.
- **SC-002**: El 100 % de los datos no válidos se rechaza con un mensaje que identifica el campo.
- **SC-003**: No pueden existir dos docentes con la misma identificación, ni aunque se registren a la vez.

## Assumptions

- No hay inicio de sesión ni permisos: el requerimiento no los menciona.
- No se comprueba que la identificación sea una cédula válida; puede ser un pasaporte.
- No se eliminan docentes ni periodos en este alcance.
