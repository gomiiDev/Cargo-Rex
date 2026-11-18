# Data Model: Umbrales por régimen y vigencia

## UmbralRegimen (`umbral_regimen`)

| Campo | Tipo | Restricción |
|---|---|---|
| id | entero | Lo genera la base de datos |
| relacionLaboral | enumeración | Obligatorio |
| dedicacion | enumeración | Obligatorio |
| vigenteDesde | fecha | Obligatorio, incluida |
| vigenteHasta | fecha | Obligatorio, incluida, no anterior a vigenteDesde |
| norma | texto | Obligatorio, máximo 100 |
| umbrales | `Umbrales` | Los cuatro valores de la funcionalidad 001, con sus restricciones |

No pueden coincidir en ningún día dos filas con la misma relación laboral y dedicación.

## Datos iniciales

| Régimen | Vigencia | Norma | Horas | Mínimo | Reducido | Máximo |
|---|---|---|---|---|---|---|
| Titular, tiempo completo | 2026-01-01 a 2026-12-31 | ESPE-CA-RES-2026-017 | 40 | 8 | 3 | 20 |
