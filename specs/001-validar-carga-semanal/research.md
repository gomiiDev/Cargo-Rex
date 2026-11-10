# Research: Validar la carga horaria semanal

## Informar de los incumplimientos

- **Decision**: el validador devuelve una lista de incumplimientos; no lanza excepciones.
- **Rationale**: una carga no válida es un resultado normal y puede incumplir varias reglas a la vez (FR-006).
- **Alternatives considered**: lanzar una excepción por regla. Solo informaría de la primera.

## Regla que se cita al incumplir un límite de clase

- **Decision**: RN-07 si se aplicó el mínimo reducido y RN-06 en los demás casos, tanto para el mínimo como para el máximo.
- **Rationale**: coincide con la tabla de casos de referencia (C-03, C-07 y C-08).
- **Alternatives considered**: citar siempre RN-06 para el máximo. Contradice C-08.

## Horas negativas

- **Decision**: se rechazan al crear las horas, con `IllegalArgumentException`.
- **Rationale**: no es una carga que incumpla una regla, sino un dato imposible.
- **Alternatives considered**: tratarlo como otro incumplimiento. Obligaría al validador a trabajar con datos sin sentido.
