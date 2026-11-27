# Feature Specification: Generar y consultar la carga horaria

**Feature Branch**: `005-generar-carga-horaria`

**Created**: 2026-12-09

**Status**: Draft

**Input**: User description: "Generar y consultar la carga horaria de un docente en un periodo (issue #7): RN-01 a RN-08, S-02 y S-04"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Generar la carga de un docente (Priority: P1)

Quien asigna la carga elige un docente y un periodo. El sistema reúne las horas, aplica los umbrales vigentes y responde si la carga es válida y por qué.

**Why this priority**: es el objetivo del sistema.

**Independent Test**: se genera la carga de un docente con datos simulados y se comprueba el resultado.

**Acceptance Scenarios**:

1. **Given** un docente cuyas horas cumplen las reglas, **When** se genera su carga, **Then** se guarda como válida, con las horas por actividad y el total.
2. **Given** un docente cuyas horas suman 39, **When** se genera su carga, **Then** se guarda como no válida, cita RN-03 e indica que falta 1 hora (S-02).
3. **Given** un docente sin datos de investigación ni de gestión, **When** se genera su carga, **Then** no se guarda y se indican las dos actividades que faltan (S-04).
4. **Given** un docente que no es titular a tiempo completo, **When** se genera su carga, **Then** se informa de que su régimen aún no se admite.
5. **Given** un periodo sin umbrales vigentes, **When** se genera la carga, **Then** se informa de que no hay umbrales.

---

### User Story 2 - Consultar las cargas guardadas (Priority: P2)

Quien asigna la carga consulta las cargas generadas, por docente o por periodo.

**Why this priority**: aporta valor cuando ya existen cargas.

**Independent Test**: se generan varias cargas y se filtran.

**Acceptance Scenarios**:

1. **Given** cargas de varios docentes, **When** se filtra por docente, por periodo o por ambos, **Then** se obtienen solo las que corresponden.
2. **Given** una carga guardada, **When** cambian después los umbrales, **Then** la carga conserva los que se usaron para validarla.

### Edge Cases

- Generar de nuevo la carga de un docente en el mismo periodo sustituye a la anterior.
- Si no se puede generar de nuevo, la carga anterior no cambia.
- Un docente o un periodo que no existe produce un error de «no encontrado».

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El sistema MUST generar la carga de un docente en un periodo con las horas de las cuatro entradas (RN-04, RN-05).
- **FR-002**: El sistema MUST validarla con los umbrales vigentes al inicio del periodo (RN-06, RN-07, RN-08).
- **FR-003**: El sistema MUST guardar la carga aunque no sea válida, con todas las reglas incumplidas (S-02).
- **FR-004**: El sistema MUST NOT modificar las horas recibidas para ajustar el total (S-02).
- **FR-005**: El sistema MUST rechazar la generación si falta el dato de alguna actividad e indicar todas las que faltan (S-04).
- **FR-006**: El sistema MUST rechazar los regímenes distintos de titular a tiempo completo.
- **FR-007**: La carga guardada MUST conservar las horas, los umbrales y la norma con los que se validó.
- **FR-008**: MUST existir como máximo una carga por docente y periodo.
- **FR-009**: El sistema MUST permitir consultar las cargas por docente y por periodo.

### Key Entities

- **Carga horaria**: horas de un docente en un periodo, resultado de la validación y umbrales aplicados.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Los 10 casos de referencia dan el resultado esperado de principio a fin.
- **SC-002**: El 100 % de las cargas no válidas indica qué regla se incumple y por qué.
- **SC-003**: Quien asigna la carga obtiene el resultado con una sola acción, sin introducir horas a mano.

## Assumptions

- Cuando falta un dato, la carga no se genera. Es un supuesto provisional (S-04).
- No se guarda el historial de las cargas sustituidas.
- No hay un paso de aprobación de la carga.
