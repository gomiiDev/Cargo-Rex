# Research: Entradas simuladas de los sistemas externos

## Una interfaz por actividad

- **Decision**: cuatro interfaces, no una con las cuatro actividades.
- **Rationale**: serán sistemas distintos y se integrarán en momentos distintos. Cada uno se podrá sustituir por separado (FR-005).
- **Alternatives considered**: una sola interfaz. Obligaría a integrar todos los sistemas a la vez o a mezclar datos reales y simulados en una clase.

## Dónde guardar los datos simulados

- **Decision**: un archivo YAML dentro de la aplicación.
- **Rationale**: se lee y se edita a mano, se versiona y no ensucia el esquema de la base de datos con tablas que se eliminarán.
- **Alternatives considered**: tablas en PostgreSQL. Exigirían migraciones para crearlas y después para quitarlas.

## Representar la ausencia de datos

- **Decision**: `Optional` vacío.
- **Rationale**: obliga a quien lo usa a decidir qué hacer; un 0 o un nulo pasarían inadvertidos.
- **Alternatives considered**: lanzar una excepción. Impediría informar de todas las actividades que faltan a la vez.
