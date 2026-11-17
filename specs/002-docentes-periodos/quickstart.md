# Quickstart: docentes y periodos

Con la base de datos y el backend arrancados (ver el README):

```bash
curl -i -H 'Content-Type: application/json' localhost:8080/api/docentes -d '{
  "identificacion": "1700000001", "nombres": "Ana", "apellidos": "Pérez",
  "relacionLaboral": "TITULAR", "dedicacion": "TIEMPO_COMPLETO"}'
```

**Resultado esperado**: `201` la primera vez y `409` si se repite. El formato está en [contracts/api.md](contracts/api.md).

Pruebas, desde `backend/`: `./mvnw test -Dtest='DocenteApiTest,PeriodoApiTest'`
