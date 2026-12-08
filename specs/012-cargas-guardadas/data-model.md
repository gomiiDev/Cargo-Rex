# Data Model: Consultar las cargas guardadas

Tipo `RespuestaCargaHoraria` de `frontend/src/app/api/tipos.ts`.

## Lista

| Columna | Origen |
|---|---|
| Docente | `docente.apellidos`, `docente.nombres` · `docente.identificacion` |
| Periodo | `periodo.codigo` |
| Total | `total` de `umbrales.horasSemanales` h |
| Estado | «Válida» si `valida`; si no, «No válida» |
| (enlace) | «Ver detalle» → `/cargas/{id}` |

## Filtros (dirección)

| Parámetro | Valor | Etiqueta |
|---|---|---|
| docenteId | id del docente o ausente | Docente («Todos los docentes») |
| periodoId | id del periodo o ausente | Periodo («Todos los periodos») |
