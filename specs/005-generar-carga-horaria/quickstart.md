# Quickstart: cargas horarias

Con la base de datos y el backend arrancados (ver el README):

```bash
J='Content-Type: application/json'
curl -H "$J" localhost:8080/api/docentes -d '{"identificacion": "1700000009", "nombres": "Ana",
  "apellidos": "Pérez", "relacionLaboral": "TITULAR", "dedicacion": "TIEMPO_COMPLETO"}'
curl -H "$J" localhost:8080/api/periodos -d '{"codigo": "2026-2", "nombre": "Octubre 2026 - Febrero 2027",
  "fechaInicio": "2026-10-01", "fechaFin": "2027-02-28"}'
curl -H "$J" localhost:8080/api/cargas-horarias -d '{"docenteId": 1, "periodoId": 1}'
```

Use en la última petición los `id` que devuelvan las dos primeras.

**Resultado esperado**: una carga de 39 horas, no válida por RN-03 (caso C-09). La identificación elige el caso: de `1700000001` a `1700000010` son C-01 a C-10.

Pruebas, desde `backend/`: `./mvnw test -Dtest='RecolectorHorasTest,CargaHorariaApiTest'`
