# Feature Specification: Entradas simuladas de los sistemas externos

**Feature Branch**: `004-entradas-simuladas`

**Created**: 2026-12-09

**Status**: Draft

**Input**: User description: "Simular las entradas de los sistemas externos (issue #6): RN-05, D-03, S-01 y S-04"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Obtener las horas de cada actividad (Priority: P1)

El sistema necesita las horas semanales de docencia, investigación, vinculación y gestión de un docente en un periodo, aunque los sistemas que las entregan todavía no existan.

**Why this priority**: sin estas horas no se puede formar ninguna carga.

**Independent Test**: se piden las horas de un docente simulado y se comparan con los datos de prueba.

**Acceptance Scenarios**:

1. **Given** un docente con datos simulados, **When** se piden sus horas de docencia, **Then** se obtienen por separado las de clase y las otras (D-02, D-03).
2. **Given** un docente con datos simulados, **When** se piden sus horas de investigación, vinculación y gestión, **Then** se obtienen ya calculadas, en horas por semana.

---

### User Story 2 - Distinguir «sin datos» de «0 horas» (Priority: P1)

Quien asigna la carga necesita saber si un docente no tiene horas de una actividad o si el sistema externo no ha informado.

**Why this priority**: tratar un dato que falta como 0 produce cargas equivocadas sin que nadie lo note (S-04).

**Independent Test**: se piden las horas de un docente con 0 horas de investigación y las de otro sin ese dato.

**Acceptance Scenarios**:

1. **Given** un docente con 0 horas de investigación, **When** se piden, **Then** se obtiene 0.
2. **Given** un docente sin dato de investigación, **When** se piden, **Then** se informa de que no hay datos.
3. **Given** un docente con datos en un periodo, **When** se piden los de otro periodo, **Then** se informa de que no hay datos.

### Edge Cases

- Datos simulados con horas negativas o con un docente repetido en el mismo periodo: el sistema no arranca e indica el error.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El sistema MUST obtener por separado las horas de docencia, investigación, vinculación y gestión (RN-05, S-01).
- **FR-002**: Las horas de docencia MUST distinguir las de clase de las otras horas de docencia.
- **FR-003**: El sistema MUST distinguir la ausencia de datos de 0 horas (S-04).
- **FR-004**: Los datos simulados MUST cubrir los casos C-01 a C-10 y un docente con datos incompletos.
- **FR-005**: Sustituir una entrada simulada por la real MUST NOT obligar a cambiar las reglas ni las demás entradas.
- **FR-006**: El sistema MUST rechazar al arrancar los datos simulados que no sean coherentes.

### Key Entities

- **Entrada de una actividad**: quien informa de las horas de un docente en un periodo. Hay una por actividad.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Los 10 casos de referencia se pueden reproducir con los datos simulados.
- **SC-002**: Ninguna consulta de un dato que falta devuelve 0.

## Assumptions

- Los datos se identifican por la identificación del docente y el código del periodo, que serán comunes a todos los sistemas.
- La gestión también se simula (S-01, provisional).
- No se simulan caídas de los sistemas externos. Su tratamiento se decidirá con la integración real (P-09).
