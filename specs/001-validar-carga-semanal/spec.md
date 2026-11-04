# Feature Specification: Validar la carga horaria semanal

**Feature Branch**: `001-validar-carga-semanal`

**Created**: 2026-12-09

**Status**: Draft

**Input**: User description: "Validar la carga horaria semanal de un docente titular a tiempo completo (issue #3): reglas RN-01 a RN-04, RN-06 y RN-07, con los casos de referencia C-01 a C-10"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Comprobar que la carga suma 40 horas (Priority: P1)

Quien asigna la carga necesita saber si las horas de un docente suman exactamente 40 y, si no, cuántas faltan o sobran.

**Why this priority**: es la condición básica de toda carga (RN-03).

**Independent Test**: se valida una carga con los umbrales de 2026 y se comprueba el total y el resultado.

**Acceptance Scenarios**:

1. **Given** una carga con 10 de clase, 10 de otra docencia, 10 de investigación, 4 de vinculación y 6 de gestión, **When** se valida, **Then** el total es 40 y es válida (C-04).
2. **Given** una carga que suma 39, **When** se valida, **Then** no es válida por RN-03 y se indica que falta 1 hora (C-09).
3. **Given** una carga que suma 41, **When** se valida, **Then** no es válida por RN-03 y se indica que sobra 1 hora (C-10).

---

### User Story 2 - Comprobar los límites de horas de clase (Priority: P1)

Quien asigna la carga necesita saber si las horas de clase respetan el mínimo y el máximo que corresponden al docente.

**Why this priority**: los límites proceden de la norma y una carga que no los cumple no se puede aprobar.

**Independent Test**: se validan cargas que suman 40 y solo difieren en las horas de clase y en si hay otras actividades.

**Acceptance Scenarios**:

1. **Given** un docente sin investigación, vinculación ni gestión, **When** tiene 7 horas de clase, **Then** no es válida por RN-06 (C-03).
2. **Given** un docente con investigación, vinculación o gestión, **When** tiene 3 horas de clase, **Then** es válida sin que nadie la apruebe (C-05, C-06, D-04).
3. **Given** un docente con investigación, vinculación o gestión, **When** tiene 2 horas de clase, **Then** no es válida por RN-07 (C-07).
4. **Given** un docente con 21 horas de clase, **When** se valida, **Then** no es válida, tenga o no otras actividades (C-08).

### Edge Cases

- Una carga que incumple varias reglas informa de todas, no solo de la primera.
- Los valores límite (3, 8 y 20) son válidos.
- Una cantidad de horas negativa no es una carga: se rechaza antes de validar.
- El almuerzo no es un dato de entrada, así que no puede alterar el total (RN-02).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El sistema MUST calcular el total como la suma de horas de clase, otras horas de docencia, investigación, vinculación y gestión (RN-03, RN-04).
- **FR-002**: El sistema MUST considerar no válida una carga cuyo total no sea exactamente el de la jornada, e indicar cuántas horas faltan o sobran (RN-01, RN-03).
- **FR-003**: El sistema MUST comprobar que las horas de clase están entre el mínimo y el máximo, ambos incluidos (RN-06).
- **FR-004**: El sistema MUST aplicar el mínimo reducido, de forma automática, si hay al menos una hora de investigación, vinculación o gestión (RN-07, D-04).
- **FR-005**: El máximo de horas de clase MUST ser el mismo con y sin mínimo reducido (RN-07).
- **FR-006**: El sistema MUST informar de todas las reglas incumplidas, con su identificador y un mensaje comprensible.
- **FR-007**: El sistema MUST recibir los umbrales como dato de entrada (RN-08).
- **FR-008**: El sistema MUST admitir solo horas completas y no negativas (D-05).

### Key Entities

- **Horas por actividad**: las horas semanales de clase, otra docencia, investigación, vinculación y gestión.
- **Umbrales**: horas de la jornada, mínimo, mínimo reducido y máximo de horas de clase.
- **Resultado de la validación**: total, si es válida y reglas incumplidas.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Los 10 casos de referencia (C-01 a C-10) dan el resultado esperado.
- **SC-002**: El 100 % de las cargas no válidas indica al menos una regla incumplida con su identificador.
- **SC-003**: Cambiar los umbrales de un año a otro no obliga a modificar las reglas.

## Assumptions

- Solo se validan docentes titulares a tiempo completo.
- El factor de docencia (RF-01) no se aplica: las otras horas de docencia se aceptan tal como llegan.
- El mínimo de 4 horas para cargos directivos (RF-03) queda fuera del alcance.
- Solo se controla el total semanal (S-03).
