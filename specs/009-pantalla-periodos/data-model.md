# Data Model: Pantalla de periodos académicos

Tipos de `frontend/src/app/api/tipos.ts`: `RespuestaPeriodo` (lista) y `DatosPeriodo` (registrar). Las fechas son texto `AAAA-MM-DD`.

## Formulario de periodo

| Control | Valor | Validación en el cliente | Etiqueta |
|---|---|---|---|
| codigo | texto | Obligatorio, máximo 20 | Código |
| nombre | texto | Obligatorio, máximo 100 | Nombre |
| fechaInicio | fecha local | Obligatoria, fecha válida | Fecha de inicio |
| fechaFin | fecha local | Obligatoria, fecha válida, posterior a `fechaInicio` | Fecha de fin |

Al enviar, `fechaInicio` y `fechaFin` se convierten a texto `AAAA-MM-DD` con el año, mes y día locales.
