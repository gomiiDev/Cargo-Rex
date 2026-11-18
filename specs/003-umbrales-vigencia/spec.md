# Feature Specification: Umbrales por régimen y vigencia

**Feature Branch**: `003-umbrales-vigencia`

**Created**: 2026-12-09

**Status**: Draft

**Input**: User description: "Gestionar los umbrales por régimen y vigencia (issue #5), regla RN-08"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Obtener los umbrales que corresponden (Priority: P1)

Quien asigna la carga necesita saber qué límites se aplican a un régimen en una fecha, y de qué norma proceden.

**Why this priority**: la validación de la carga depende de estos valores.

**Independent Test**: se consultan los umbrales del titular a tiempo completo para una fecha de 2026.

**Acceptance Scenarios**:

1. **Given** los umbrales de 2026, **When** se consultan para un titular a tiempo completo el 1 de octubre de 2026, **Then** se obtienen 40 horas, clase de 8 a 20 y mínimo reducido de 3, con la resolución ESPE-CA-RES-2026-017 como norma.
2. **Given** un régimen sin umbrales, **When** se consultan, **Then** se informa de que no hay y no se devuelve ningún valor supuesto.
3. **Given** una fecha fuera de toda vigencia, **When** se consultan, **Then** se informa de que no hay umbrales.

---

### User Story 2 - Impedir vigencias contradictorias (Priority: P2)

Quien mantiene los umbrales necesita la garantía de que nunca hay dos conjuntos vigentes para el mismo régimen.

**Why this priority**: dos conjuntos a la vez harían que una misma carga fuera válida y no válida.

**Independent Test**: se intenta guardar un conjunto que coincide en un día con otro del mismo régimen.

**Acceptance Scenarios**:

1. **Given** los umbrales de 2026 de un régimen, **When** se guardan otros que empiezan el 31 de diciembre de 2026, **Then** se rechazan.
2. **Given** los umbrales de 2026 de un régimen, **When** se guardan otros que empiezan el 1 de enero de 2027, **Then** se aceptan.

### Edge Cases

- El primer y el último día de la vigencia están incluidos.
- Regímenes distintos pueden tener umbrales en las mismas fechas.
- Un periodo académico puede abarcar dos vigencias: cuenta la fecha de inicio del periodo.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Cada conjunto de umbrales MUST tener régimen, fechas de vigencia, norma de origen y los cuatro valores (RN-08).
- **FR-002**: El sistema MUST incluir los umbrales de 2026 del titular a tiempo completo (RN-01, RN-06, RN-07).
- **FR-003**: Dados un régimen y una fecha, el sistema MUST devolver los umbrales vigentes o informar de que no existen.
- **FR-004**: El sistema MUST impedir dos conjuntos vigentes a la vez para el mismo régimen.
- **FR-005**: El sistema MUST permitir consultar todos los conjuntos registrados.

### Key Entities

- **Umbrales de un régimen**: límites aplicables a un régimen entre dos fechas, con la norma que los aprueba.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Para cualquier régimen y fecha hay un conjunto vigente o ninguno, nunca dos.
- **SC-002**: Añadir los umbrales de un año nuevo no obliga a modificar las reglas.
- **SC-003**: Todo umbral indica la norma de la que procede.

## Assumptions

- La tabla de 2026 está vigente del 1 de enero al 31 de diciembre de 2026, porque la norma se aprueba «para el año 2026».
- A un periodo se le aplican los umbrales vigentes en su fecha de inicio.
- Los umbrales nuevos se añaden con una migración. Una pantalla para mantenerlos queda fuera del alcance.
- Solo se cargan los valores del titular a tiempo completo. Los demás regímenes están en RF-02 y deben confirmarse.
