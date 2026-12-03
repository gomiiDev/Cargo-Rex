# Data Model: Generar y consultar la carga horaria

## CargaHoraria (`carga_horaria`)

| Campo | Tipo | Restricción |
|---|---|---|
| id | entero | Lo genera la base de datos |
| docente | referencia | Obligatorio |
| periodo | referencia | Obligatorio. Único junto con `docente` |
| horas | `HorasPorActividad` | Cinco enteros ≥ 0 (funcionalidad 001) |
| umbrales | `Umbrales` | Copia de los aplicados (funcionalidad 001) |
| norma | texto | Obligatorio, máximo 100. Copia |
| incumplimientos | lista de `Incumplimiento` | Vacía si la carga es válida |
| generadaEn | instante | Obligatorio |

Valores derivados: `total` (suma de las horas) y `valida` (no hay incumplimientos).

## Incumplimiento (`carga_incumplimiento`)

| Campo | Tipo | Restricción |
|---|---|---|
| regla | enumeración | Obligatorio: `RN_03`, `RN_06`, `RN_07` |
| mensaje | texto | Obligatorio, máximo 200 |
