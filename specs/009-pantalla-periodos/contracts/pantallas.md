# Pantallas de periodos

| Ruta | Pantalla | API |
|---|---|---|
| `/periodos` | Lista: código, nombre, fecha de inicio y fecha de fin, sin acciones por fila | `GET /api/periodos` |
| `/periodos/nuevo` | Registrar periodo | `POST /api/periodos` → 201 |

| Error | Dónde se muestra |
|---|---|
| 400 con `errores` | Junto a cada campo (por ejemplo, `fechaFin`) |
| 409 | Junto al código |
| Sin conexión | Aviso con «Reintentar» |
