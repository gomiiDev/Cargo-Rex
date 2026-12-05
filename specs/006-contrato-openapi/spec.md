# Feature Specification: Contrato de la API para el frontend

**Feature Branch**: `006-contrato-openapi`

**Created**: 2026-12-09

**Status**: Draft

**Input**: User description: "Ajustar el contrato de la API para el frontend (issue #11): campos obligatorios, nombres de operación propios y formato de error con la lista de errores, sin cambiar las respuestas"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Saber qué datos llegan siempre (Priority: P1)

Quien construye el frontend obtiene del contrato la descripción de cada respuesta. Hoy todos los campos figuran como opcionales, aunque siempre llegan, y obligan a comprobar en cada pantalla datos que nunca faltan.

**Why this priority**: los tipos del frontend se generan desde el contrato (constitución, principio VI). Sin este cambio, esos tipos son poco útiles.

**Independent Test**: se lee el contrato publicado y se comprueba que cada campo de cada respuesta figura como obligatorio.

**Acceptance Scenarios**:

1. **Given** el contrato publicado, **When** se consulta la descripción de un docente, de un periodo, de un umbral o de una carga horaria, **Then** todos sus campos figuran como obligatorios, también los de los datos anidados (horas, umbrales, incumplimientos).
2. **Given** el contrato publicado, **When** se consulta la descripción de los datos que se envían para registrar un docente o un periodo, **Then** sus campos obligatorios no cambian.

---

### User Story 2 - Nombrar cada operación (Priority: P1)

Quien construye el frontend llama a cada operación por su nombre. Hoy algunas tienen nombres automáticos (`listar_1`, `obtener_2`) que cambian si se añade otra operación.

**Why this priority**: un nombre que cambia solo rompe el frontend sin aviso.

**Independent Test**: se leen los nombres de las operaciones del contrato y se comprueba que son los acordados y que no se repiten.

**Acceptance Scenarios**:

1. **Given** el contrato publicado, **When** se listan las operaciones, **Then** cada una tiene un nombre propio, descriptivo y único (por ejemplo, `listarDocentes`, `registrarDocente`, `generarCargaHoraria`).
2. **Given** el contrato publicado, **When** se buscan nombres con un sufijo numérico automático, **Then** no aparece ninguno.

---

### User Story 3 - Leer los errores de los campos (Priority: P2)

Cuando una petición tiene campos no válidos, la API responde con la lista `errores`, cada uno con `campo` y `mensaje`. El contrato todavía no la describe.

**Why this priority**: el frontend muestra cada mensaje junto a su campo. Sin la descripción, ese dato no aparece en los tipos generados.

**Independent Test**: se lee la descripción del formato de error en el contrato.

**Acceptance Scenarios**:

1. **Given** el contrato publicado, **When** se consulta el formato de error de cualquier operación, **Then** describe `title`, `status` y `detail`, y la lista opcional `errores` con `campo` y `mensaje`.
2. **Given** el contrato publicado, **When** se consulta el formato de error, **Then** indica que `errores` solo llega cuando hay campos no válidos.

### Edge Cases

- Un error 409 no trae `errores`: la lista sigue siendo opcional en el formato común.
- Las respuestas de la API no cambian. Las pruebas existentes de cada operación DEBEN seguir pasando sin modificarse.
- Una operación que se añada más adelante sin nombre propio debe hacer fallar la prueba del contrato.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El contrato MUST marcar como obligatorios todos los campos de las respuestas de docentes, periodos, umbrales y cargas horarias, incluidos los anidados.
- **FR-002**: El contrato MUST NOT cambiar los campos obligatorios de los datos que se envían.
- **FR-003**: Cada operación MUST tener un nombre propio, único y estable, sin sufijos automáticos.
- **FR-004**: El contrato MUST describir el formato común de error con `title`, `status`, `detail` y la lista opcional `errores` (`campo`, `mensaje`), y usarlo en todas las respuestas de error.
- **FR-005**: Las respuestas de la API MUST NOT cambiar: mismos estados, mismos campos y mismos valores.
- **FR-006**: Una prueba automática MUST comprobar FR-001, FR-003 y FR-004.
- **FR-007**: El cambio MUST NOT anotar las clases del dominio. Se aplica en la configuración del contrato.

### Key Entities

- **Contrato de la API**: descripción publicada de las operaciones, de los datos que reciben y devuelven, y de sus errores.
- **Formato de error**: respuesta común de error (RFC 9457) con la lista opcional de errores de campo.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100 % de los campos de las respuestas figura como obligatorio en el contrato.
- **SC-002**: Las 12 operaciones tienen un nombre propio y ninguno se repite.
- **SC-003**: El 100 % de las respuestas de error documentadas describe la lista de errores de campo.
- **SC-004**: Todas las pruebas que ya existían pasan sin cambios.

## Assumptions

- Todos los campos de las respuestas llegan siempre con valor. Ninguno puede ser nulo según el esquema de la base de datos.
- Es el único cambio permitido en el backend para el frontend, y solo afecta a la descripción OpenAPI.
- Los nombres de las operaciones siguen el vocabulario del dominio en español.
