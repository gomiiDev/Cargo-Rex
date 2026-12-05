# Data Model: Contrato de la API para el frontend

No cambia el modelo ni la base de datos. Cambia la descripción de estos esquemas del contrato.

## Esquemas de respuesta (todos los campos obligatorios)

| Esquema | Campos |
|---|---|
| `RespuestaDocente` | id, identificacion, nombres, apellidos, relacionLaboral, dedicacion |
| `RespuestaPeriodo` | id, codigo, nombre, fechaInicio, fechaFin |
| `RespuestaUmbral` | relacionLaboral, dedicacion, vigenteDesde, vigenteHasta, norma, umbrales |
| `RespuestaCargaHoraria` | id, docente, periodo, horas, total, valida, incumplimientos, norma, umbrales, generadaEn |
| `HorasPorActividad` | clase, otrasDocencia, investigacion, vinculacion, gestion |
| `Umbrales` | horasSemanales, claseMinimo, claseMinimoReducido, claseMaximo |
| `ReglaIncumplida` | regla, mensaje |

## Esquemas de petición (sin cambios)

| Esquema | Campos obligatorios |
|---|---|
| `DatosDocente` | identificacion, nombres, apellidos, relacionLaboral, dedicacion |
| `DatosPeriodo` | codigo, nombre, fechaInicio, fechaFin |
| `PeticionCargaHoraria` | docenteId, periodoId |

## Problema (formato común de error, RFC 9457)

| Campo | Tipo | Obligatorio | Nota |
|---|---|---|---|
| title | texto | Sí | |
| status | entero | Sí | Estado HTTP |
| detail | texto | Sí | Mensaje en español, listo para mostrar |
| errores | lista de `ErrorDeCampo` | No | Solo en los 400 de campos |

## ErrorDeCampo

| Campo | Tipo | Obligatorio |
|---|---|---|
| campo | texto | Sí |
| mensaje | texto | Sí |
