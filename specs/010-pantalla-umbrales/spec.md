# Feature Specification: Pantalla de umbrales

**Feature Branch**: `010-pantalla-umbrales`

**Created**: 2026-12-09

**Status**: Draft

**Input**: User description: "Pantalla de umbrales (issue #15): solo consulta; muestra los umbrales de cada régimen, su vigencia y su norma, y distingue los vigentes hoy (RN-08)"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Consultar los umbrales de cada régimen (Priority: P1)

Quien asigna la carga consulta, para cada régimen (relación laboral y dedicación), las horas semanales y los límites de horas de clase, desde cuándo y hasta cuándo rigen y la norma de la que proceden (RN-08).

**Why this priority**: es lo único que hace la pantalla; los umbrales se añaden con migraciones.

**Independent Test**: con umbrales registrados, la tabla muestra cada régimen con sus cifras, su vigencia y su norma, tal como los devuelve la API.

**Acceptance Scenarios**:

1. **Given** umbrales registrados, **When** se abre Umbrales, **Then** cada fila muestra relación laboral, dedicación, vigencia, norma, horas semanales y los tres límites de clase, en el orden de la API.
2. **Given** un umbral vigente del 2026-01-01 al 2026-12-31, **When** se muestra, **Then** la vigencia es del 01/01/2026 al 31/12/2026, sin desfase de un día.
3. **Given** ningún umbral, **When** se abre Umbrales, **Then** se indica que no hay umbrales y que se añaden con migraciones.

---

### User Story 2 - Distinguir los umbrales vigentes hoy (Priority: P1)

Quien asigna la carga ve de un vistazo qué umbrales rigen en la fecha de hoy.

**Why this priority**: criterio de aceptación de la issue #15; la carga se valida con los umbrales vigentes.

**Independent Test**: con un umbral que cubre la fecha de hoy y otro que no, solo el primero se marca como vigente.

**Acceptance Scenarios**:

1. **Given** hoy entre `vigenteDesde` y `vigenteHasta`, ambos incluidos, **When** se muestra el umbral, **Then** se marca «Vigente hoy» con texto, no solo con color.
2. **Given** hoy igual a `vigenteHasta`, **When** se muestra, **Then** sigue marcado como vigente.
3. **Given** un umbral que terminó o que aún no empieza, **When** se muestra, **Then** no se marca.

### Edge Cases

- La pantalla no ofrece registrar, editar ni eliminar umbrales (fuera del alcance).
- Las cifras se muestran tal como llegan; el frontend no escribe ningún umbral.
- Sin conexión, el aviso común permite reintentar.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: La pantalla MUST mostrar, por cada umbral de `GET /api/umbrales`, relación laboral, dedicación, vigencia, norma, `horasSemanales`, `claseMinimo`, `claseMinimoReducido` y `claseMaximo`, en el orden de la API.
- **FR-002**: Las fechas de vigencia MUST mostrarse en el formato de Ecuador sin desfase por la zona horaria.
- **FR-003**: La pantalla MUST marcar con el texto «Vigente hoy» los umbrales cuya vigencia incluye la fecha local de hoy, comparando textos `AAAA-MM-DD`, con ambos extremos incluidos.
- **FR-004**: La pantalla MUST NOT ofrecer acciones para crear, editar o eliminar umbrales.
- **FR-005**: Las relaciones laborales y dedicaciones MUST mostrarse con sus etiquetas legibles.

### Key Entities

- **Umbral de régimen**: relación laboral, dedicación, vigencia, norma y cifras.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100 % de las cifras mostradas coincide con la respuesta de la API.
- **SC-002**: Los umbrales vigentes hoy se identifican sin abrir ningún detalle.

## Assumptions

- «Hoy» es la fecha local del navegador.
- Los nombres de las columnas describen las cifras sin repetir las reglas RN-06 y RN-07.
