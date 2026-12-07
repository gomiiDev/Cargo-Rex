# Pantalla de inicio: generar carga

| Ruta | API |
|---|---|
| `/` | `GET /api/docentes`, `GET /api/periodos`, `POST /api/cargas-horarias` |

| Respuesta | Qué se ve |
|---|---|
| 201 | Resultado |
| 200 | Resultado y «Ya existía una carga de este docente en este periodo. Se sustituyó por esta.» |
| 422 | «No se pudo generar» en la zona del resultado |
| 400, 404, sin conexión | Aviso común |
