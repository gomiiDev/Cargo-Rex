# Quickstart: umbrales

Con la base de datos y el backend arrancados (ver el README):

```bash
curl 'localhost:8080/api/umbrales/vigentes?relacionLaboral=TITULAR&dedicacion=TIEMPO_COMPLETO&fecha=2026-10-01'
```

**Resultado esperado**: `200` con los valores de 2026. Con `fecha=2027-01-01`, `404`.

Pruebas, desde `backend/`: `./mvnw test -Dtest='UmbralApiTest,VigenciaUmbralesTest'`
