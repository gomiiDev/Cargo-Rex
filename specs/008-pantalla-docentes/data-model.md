# Data Model: Pantalla de docentes

Tipos de `frontend/src/app/api/tipos.ts`: `RespuestaDocente` (lista y detalle) y `DatosDocente` (registrar y corregir).

## Formulario de docente

| Control | Validación en el cliente | Etiqueta |
|---|---|---|
| identificacion | Obligatorio, máximo 20 | Identificación |
| nombres | Obligatorio, máximo 100 | Nombres |
| apellidos | Obligatorio, máximo 100 | Apellidos |
| relacionLaboral | Obligatorio | Relación laboral |
| dedicacion | Obligatorio | Dedicación |

## Etiquetas

| Valor de la API | Etiqueta |
|---|---|
| `TITULAR` | Titular |
| `NO_TITULAR` | No titular |
| `TIEMPO_COMPLETO` | Tiempo completo |
| `MEDIO_TIEMPO` | Medio tiempo |
| `POR_HORAS` | Por horas |
