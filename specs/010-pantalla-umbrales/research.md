# Research: Pantalla de umbrales

## Vigente hoy

- **Decision**: `vigenteDesde <= hoy && hoy <= vigenteHasta`, comparando textos `AAAA-MM-DD`; `hoy` es `aTextoFecha(new Date())` en la hora local.
- **Rationale**: es la misma condición que usa la API (`between`, ambos extremos incluidos). La comparación de textos con ese formato coincide con la de fechas y no pasa por UTC (sección 8 del traspaso).
- **Alternatives considered**: pedir `GET /api/umbrales/vigentes` por cada régimen. Seis peticiones para marcar filas que ya están en la lista.

## Fecha de hoy inyectable

- **Decision**: token `HOY` (`() => Date`) con `new Date()` por defecto.
- **Rationale**: las pruebas fijan la fecha sin simular el reloj global.

## Nombres de las columnas

- **Decision**: «Horas semanales», «Clase mínima», «Clase mínima reducida» y «Clase máxima», sin explicar cuándo se aplica la reducida.
- **Rationale**: explicar la condición repetiría RN-07 en el frontend (principio VI y sección 4 del traspaso). La vigencia y la norma permiten consultar el detalle.

## Marca de vigencia

- **Decision**: texto «Vigente hoy» en la columna de vigencia, con borde y negrita; sin color de fondo.
- **Rationale**: no depender solo del color (WCAG 1.4.1). Los colores de válida y no válida quedan para la carga.

## Sin umbrales

- **Decision**: «No hay umbrales registrados. Se añaden con migraciones de la base de datos.», sin acción.
- **Rationale**: la edición de umbrales está fuera del alcance (sección 10).
