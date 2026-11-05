# Quickstart: Validar la carga horaria semanal

Desde `backend/`:

```bash
./mvnw test -Dtest='CasosDeReferenciaTest,ValidadorCargaHorariaTest,HorasPorActividadTest,UmbralesTest'
```

**Resultado esperado**: todas las pruebas pasan, incluidos los 10 casos de referencia, sin arrancar Spring ni Docker.
