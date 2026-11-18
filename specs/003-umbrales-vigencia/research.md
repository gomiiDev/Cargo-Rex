# Research: Umbrales por régimen y vigencia

## Impedir solapamientos

- **Decision**: una restricción de exclusión de PostgreSQL sobre el régimen y el rango de fechas.
- **Rationale**: los umbrales se añaden con migraciones, que no pasan por el código Java. La garantía debe estar en la base de datos.
- **Alternatives considered**: comprobarlo en el servicio. No protegería frente a una migración equivocada.

## Guardar los cuatro valores

- **Decision**: `Umbrales` se marca como embebible y conserva sus comprobaciones.
- **Rationale**: evita repetir los cuatro campos aquí y en la carga guardada (funcionalidad 005). La clase se sigue probando sin Spring ni base de datos.
- **Alternatives considered**: copiar los campos en cada entidad y convertirlos a mano.

## Umbrales que no existen

- **Decision**: la búsqueda devuelve un resultado vacío y quien la usa decide qué error corresponde.
- **Rationale**: en la consulta es un 404; al generar una carga será otro error.
- **Alternatives considered**: valores predeterminados. Lo prohíbe la constitución (principio III).
