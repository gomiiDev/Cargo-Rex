# Data Model: Generar la carga horaria

Tipos de `frontend/src/app/api/tipos.ts`: `RespuestaDocente`, `RespuestaPeriodo`, `PeticionCargaHoraria` y `RespuestaCargaHoraria`.

## Formulario

| Control | Valor | Validación | Etiqueta |
|---|---|---|---|
| docenteId | id del docente | Obligatorio | Docente |
| periodoId | id del periodo | Obligatorio | Periodo |

## Actividades

| Clave en `horas` | Etiqueta | Letra |
|---|---|---|
| clase | Clase | C |
| otrasDocencia | Otra docencia | O |
| investigacion | Investigación | I |
| vinculacion | Vinculación | V |
| gestion | Gestión | G |

## Resultado mostrado

| Estado | Cuándo | Texto |
|---|---|---|
| Válida | 200/201 con `valida: true` | «Válida» |
| No válida | 200/201 con `valida: false` | «No válida» y la lista de `incumplimientos` |
| No se pudo generar | 422 | «No se pudo generar», `detail` y «No se guardó ninguna carga.» |
