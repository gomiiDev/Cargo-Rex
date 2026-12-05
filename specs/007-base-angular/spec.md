# Feature Specification: Base de la aplicación web

**Feature Branch**: `007-base-angular`

**Created**: 2026-12-09

**Status**: Draft

**Input**: User description: "Preparar la aplicación Angular (issue #12): navegación entre secciones, conexión con la API en desarrollo, tipos generados desde el contrato, tratamiento común de los errores y tema visual minimalista y neobrutalista"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Moverse entre las secciones (Priority: P1)

Quien asigna la carga abre la aplicación y ve una navegación con cinco secciones: Generar carga (inicio), Cargas, Docentes, Periodos y Umbrales. Llega a cualquiera con un clic o con el teclado y sabe siempre en cuál está.

**Why this priority**: es la base sobre la que se construyen las pantallas de las issues #13 a #17.

**Independent Test**: se abre la aplicación, se recorren las cinco secciones con el ratón y con el teclado, y se comprueba que la sección activa se indica.

**Acceptance Scenarios**:

1. **Given** la aplicación abierta, **When** se carga la dirección raíz, **Then** se muestra la sección Generar carga y la navegación con las cinco secciones.
2. **Given** cualquier sección, **When** se elige otra en la navegación, **Then** se muestra esa sección y queda marcada como activa con algo más que el color.
3. **Given** la navegación, **When** se recorre solo con el teclado, **Then** cada enlace recibe un foco visible y se puede activar.
4. **Given** una dirección que no corresponde a ninguna sección, **When** se abre, **Then** se indica que la página no existe y se ofrece volver al inicio.

---

### User Story 2 - Entender cualquier error de la misma forma (Priority: P1)

Cuando una operación falla, quien asigna la carga ve siempre el mismo tipo de aviso para el mismo tipo de error, con el mensaje en español que envía la API.

**Why this priority**: todas las pantallas dependen de esta forma común. Si cada una tratara los errores a su manera, el usuario no sabría qué ocurre.

**Independent Test**: se provoca cada tipo de error (campos no válidos, petición ilegible, no encontrado, conflicto, no procesable y sin conexión) y se comprueba el aviso.

**Acceptance Scenarios**:

1. **Given** una petición con campos no válidos, **When** la API responde con la lista de errores, **Then** cada mensaje queda asociado a su campo.
2. **Given** una petición que la API no puede leer, **When** responde sin lista de errores, **Then** se muestra un mensaje general.
3. **Given** un recurso que no existe, **When** se consulta, **Then** se indica que no se encontró y se ofrece volver a la lista.
4. **Given** una identificación o un código repetido, **When** se guarda, **Then** se muestra el mensaje del conflicto.
5. **Given** una carga que no se puede generar, **When** la API lo indica, **Then** se presenta como «No se pudo generar», nunca como «no válida».
6. **Given** el backend apagado, **When** se hace cualquier petición, **Then** se explica que no hay conexión y se ofrece reintentar.

---

### User Story 3 - Un aspecto sobrio que se pueda cambiar (Priority: P2)

La aplicación tiene un aspecto neutro, minimalista y neobrutalista, sin la identidad de la universidad. Quien la mantenga puede cambiar colores, bordes, sombras y fuentes en un solo lugar.

**Why this priority**: la identidad visual puede cambiar después (F-03). La legibilidad y la accesibilidad no pueden esperar.

**Independent Test**: se cambia un color en el archivo de variables y se comprueba que cambia en toda la aplicación; se revisa que no haya logotipos ni el nombre de la universidad.

**Acceptance Scenarios**:

1. **Given** la aplicación, **When** se revisa la interfaz, **Then** no aparece ningún logotipo ni el nombre de la universidad.
2. **Given** el archivo de variables visuales, **When** se cambia un color, **Then** el cambio se aplica en toda la aplicación sin tocar ningún componente.
3. **Given** una pantalla cualquiera, **When** se muestra, **Then** solo un elemento lleva sombra dura.
4. **Given** una ventana de 1024 px de ancho o un zoom del 200 %, **When** se usa la aplicación, **Then** todo el contenido sigue siendo usable.
5. **Given** el sistema con «reducir movimiento» activado, **When** se pulsa el botón principal, **Then** no hay animación de desplazamiento.

### Edge Cases

- La aplicación no carga fuentes ni recursos de servicios externos: funciona sin acceso a internet, salvo el propio backend.
- Una respuesta de error sin el formato común se trata como un error general, no rompe la pantalla.
- Las fechas sin hora (`AAAA-MM-DD`) se muestran tal como son, sin desplazarse un día por la zona horaria.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: La aplicación MUST ofrecer una navegación con las secciones Generar carga (inicio), Cargas, Docentes, Periodos y Umbrales, con una dirección propia para cada pantalla de las issues #13 a #17.
- **FR-002**: La sección activa MUST indicarse con texto o marcas, no solo con color.
- **FR-003**: La aplicación MUST NOT tener pantalla de acceso, roles, sesiones ni restricciones de rutas (F-01).
- **FR-004**: En desarrollo, las peticiones a la API MUST llegar al backend sin cambiar su configuración de orígenes.
- **FR-005**: Los tipos de los datos de la API MUST generarse desde el contrato publicado, no escribirse a mano (constitución, principio VI).
- **FR-006**: Un único punto MUST traducir las respuestas de error a seis casos: campos no válidos, petición ilegible, no encontrado, conflicto, no procesable y sin conexión.
- **FR-007**: Los avisos de error MUST mostrar el mensaje que envía la API, sin reescribirlo, y la falta de conexión MUST ofrecer reintentar.
- **FR-008**: La aplicación MUST NOT repetir reglas de negocio ni umbrales (constitución, principio VI).
- **FR-009**: Colores, bordes, sombras y fuentes MUST definirse en un solo archivo. Ningún componente MUST escribir un color directamente.
- **FR-010**: La aplicación MUST NOT mostrar logotipos ni el nombre de la universidad (F-03).
- **FR-011**: La aplicación MUST NOT cargar fuentes, iconos ni otros recursos de servicios externos.
- **FR-012**: Todos los controles MUST tener un foco visible, y las animaciones MUST respetar la preferencia de reducir movimiento.
- **FR-013**: La aplicación MUST diseñarse para pantallas de 1280 px o más, seguir siendo usable a 1024 px y con un zoom del 200 % (F-04).
- **FR-014**: Fechas y números MUST mostrarse con la configuración regional de Ecuador, y las fechas sin hora MUST tratarse como texto `AAAA-MM-DD`.
- **FR-015**: La compilación y las pruebas MUST ejecutarse con un comando cada una, y el arranque MUST explicarse en el README.

### Key Entities

- **Error de la API**: uno de los seis casos de FR-006, con el mensaje general y, si los hay, los mensajes por campo.
- **Sección**: parte de la aplicación con su dirección y su enlace en la navegación.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Las cinco secciones se alcanzan con un solo clic o una sola activación de teclado desde cualquier otra.
- **SC-002**: Los seis tipos de error se presentan siempre de la misma forma en el 100 % de los casos probados.
- **SC-003**: El 100 % de los colores de la interfaz procede del archivo de variables.
- **SC-004**: Todos los textos sobre fondo de color cumplen un contraste de al menos 4,5:1.
- **SC-005**: La aplicación arranca, compila y se prueba siguiendo solo el README.

## Assumptions

- Las pantallas de cada sección se construyen en las issues #13 a #17. Aquí cada sección muestra solo su título.
- Solo la usa quien asigna la carga, en un ordenador (F-01, F-04). No se diseña ni se prueba una versión móvil.
- No se cubre el criterio 1.4.10 de WCAG 2.1 AA (zoom del 400 % sin desplazamiento horizontal), por ser solo para ordenador.
