# Data Model: Entradas simuladas de los sistemas externos

## Registro simulado

| Campo | Tipo | Restricción |
|---|---|---|
| docente | texto | Obligatorio. Identificación del docente |
| periodo | texto | Obligatorio. Código del periodo. Único junto con `docente` |
| docencia.clase | entero | Obligatorio si hay `docencia`, ≥ 0 |
| docencia.otras | entero | Obligatorio si hay `docencia`, ≥ 0 |
| investigacion | entero | Opcional, ≥ 0 |
| vinculacion | entero | Opcional, ≥ 0 |
| gestion | entero | Opcional, ≥ 0 |

Un campo opcional que no aparece significa «sin datos», no 0.

## Datos del periodo `2026-2`

| Docente | Caso |
|---|---|
| 1700000001 a 1700000010 | C-01 a C-10, en el mismo orden |
| 1700000011 | Sin datos de investigación ni de gestión |
