# Pantallas de docentes

| Ruta | Pantalla | API |
|---|---|---|
| `/docentes` | Lista: identificación, apellidos y nombres, relación laboral, dedicación y enlace «Corregir» | `GET /api/docentes` |
| `/docentes/nuevo` | Registrar docente | `POST /api/docentes` → 201 |
| `/docentes/:id` | Corregir docente | `GET /api/docentes/{id}`, `PUT /api/docentes/{id}` → 200 |

| Error | Dónde se muestra |
|---|---|
| 400 con `errores` | Junto a cada campo |
| 409 | Junto a la identificación |
| 404 al abrir un docente | Aviso «No encontrado» con «Volver a la lista» |
| Sin conexión | Aviso con «Reintentar» |
