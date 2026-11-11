# Data Model: Registrar docentes y periodos académicos

## Docente (`docente`)

| Campo | Tipo | Restricción |
|---|---|---|
| id | entero | Lo genera la base de datos |
| identificacion | texto | Obligatorio, máximo 20, único |
| nombres | texto | Obligatorio, máximo 100 |
| apellidos | texto | Obligatorio, máximo 100 |
| relacionLaboral | enumeración | Obligatorio: `TITULAR`, `NO_TITULAR` |
| dedicacion | enumeración | Obligatorio: `TIEMPO_COMPLETO`, `MEDIO_TIEMPO`, `POR_HORAS` |

`Regimen` es un valor derivado: la combinación de `relacionLaboral` y `dedicacion`. No se guarda aparte.

## PeriodoAcademico (`periodo_academico`)

| Campo | Tipo | Restricción |
|---|---|---|
| id | entero | Lo genera la base de datos |
| codigo | texto | Obligatorio, máximo 20, único |
| nombre | texto | Obligatorio, máximo 100 |
| fechaInicio | fecha | Obligatorio |
| fechaFin | fecha | Obligatorio, posterior a fechaInicio |
