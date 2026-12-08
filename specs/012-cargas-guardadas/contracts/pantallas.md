# Pantallas de cargas guardadas

| Ruta | Pantalla | API |
|---|---|---|
| `/cargas?docenteId=&periodoId=` | Lista con filtros | `GET /api/docentes`, `GET /api/periodos`, `GET /api/cargas-horarias` |
| `/cargas/:id` | Detalle con el resultado de la #16 | `GET /api/cargas-horarias/{id}` |

| Error | Qué se ve |
|---|---|
| 400 (filtro no válido) | Aviso común |
| 404 (detalle) | Aviso común con «Volver a la lista» |
| Sin conexión | Aviso común con «Reintentar» |
