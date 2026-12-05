# Data Model: Base de la aplicación web

Los datos de la API están en `frontend/src/app/api/tipos.ts`, generado desde `openapi.json`. Aquí solo se describen los tipos propios del frontend.

## ErrorApi

Resultado de `traducirError()`. Es una unión por `tipo`.

| tipo | Cuándo | mensaje | campos |
|---|---|---|---|
| `campos` | 400 con `errores` | `detail` | Mensajes por campo (`ErrorDeCampo.campo` → `ErrorDeCampo.mensaje`) |
| `general` | 400 sin `errores`, o una respuesta sin el formato `Problema` | `detail`, o un texto general | |
| `no-encontrado` | 404 | `detail` | |
| `conflicto` | 409 | `detail` | |
| `no-procesable` | 422 | `detail` | |
| `sin-conexion` | Sin respuesta (estado 0) | Texto fijo que explica la falta de conexión | |

`mensaje` es siempre texto en español listo para mostrar. El título que acompaña a cada tipo lo pone `AvisoError`:

| tipo | Título |
|---|---|
| `campos` | Revise los datos |
| `general` | No se pudo completar la operación |
| `no-encontrado` | No encontrado |
| `conflicto` | Ya existe |
| `no-procesable` | No se pudo generar |
| `sin-conexion` | Sin conexión |
