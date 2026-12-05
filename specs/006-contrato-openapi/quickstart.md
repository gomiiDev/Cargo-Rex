# Quickstart: contrato de la API

Con la base de datos y el backend arrancados (ver el README):

```bash
curl -s localhost:8080/v3/api-docs > openapi.json
```

**Resultado esperado** en `openapi.json`:

- `components.schemas.RespuestaCargaHoraria.required` incluye sus diez campos; lo mismo ocurre con los demás esquemas de respuesta.
- Cada operación de `paths` tiene un `operationId` de [contracts/api.md](contracts/api.md) y ninguno termina en `_1` o `_2`.
- `components.schemas.Problema` tiene `title`, `status`, `detail` y `errores`, y solo los tres primeros en `required`. No aparece `ProblemDetail`.

Las respuestas no cambian: `curl -s localhost:8080/api/docentes/999` sigue devolviendo `{"detail": "No existe el docente 999", "status": 404, "title": "No encontrado"}`.

Pruebas, desde `backend/`: `./mvnw test -Dtest=DocumentacionApiTest`. Todas, con `./mvnw verify`.
