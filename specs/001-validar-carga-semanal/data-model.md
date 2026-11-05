# Data Model: Validar la carga horaria semanal

Son valores inmutables. No se guardan en esta funcionalidad.

## HorasPorActividad

| Campo | Tipo | Restricción |
|---|---|---|
| clase | entero | ≥ 0 |
| otrasDocencia | entero | ≥ 0 |
| investigacion | entero | ≥ 0 |
| vinculacion | entero | ≥ 0 |
| gestion | entero | ≥ 0 |

Valores derivados: `total` (suma de los cinco) y `tieneOtrasActividades` (investigación, vinculación o gestión mayor que 0).

## Umbrales

| Campo | Tipo | Valor en 2026 (titular, tiempo completo) |
|---|---|---|
| horasSemanales | entero | 40 |
| claseMinimo | entero | 8 |
| claseMinimoReducido | entero | 3 |
| claseMaximo | entero | 20 |

Restricción: 0 ≤ claseMinimoReducido ≤ claseMinimo ≤ claseMaximo ≤ horasSemanales.

## ResultadoValidacion

| Campo | Tipo | Descripción |
|---|---|---|
| total | entero | Suma de las horas |
| incumplimientos | lista | Regla y mensaje. Vacía si la carga es válida |
