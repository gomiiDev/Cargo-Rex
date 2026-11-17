# Contrato de la API: docentes y periodos

| Operación | Respuesta correcta | Errores |
|---|---|---|
| `POST /api/docentes` | 201 y cabecera `Location` | 400, 409 |
| `GET /api/docentes` | 200, ordenados por apellidos y nombres | |
| `GET /api/docentes/{id}` | 200 | 404 |
| `PUT /api/docentes/{id}` | 200 | 400, 404, 409 |
| `POST /api/periodos` | 201 y cabecera `Location` | 400, 409 |
| `GET /api/periodos` | 200, del más reciente al más antiguo | |
| `GET /api/periodos/{id}` | 200 | 404 |

## Docente

```json
{
  "id": 1,
  "identificacion": "1700000001",
  "nombres": "Ana",
  "apellidos": "Pérez",
  "relacionLaboral": "TITULAR",
  "dedicacion": "TIEMPO_COMPLETO"
}
```

La petición es igual, sin `id`.

## Periodo

```json
{
  "id": 1,
  "codigo": "2026-2",
  "nombre": "Octubre 2026 - Febrero 2027",
  "fechaInicio": "2026-10-01",
  "fechaFin": "2027-02-28"
}
```

La petición es igual, sin `id`.

## Error

```json
{
  "title": "Datos no válidos",
  "status": 400,
  "detail": "Revise los campos indicados",
  "instance": "/api/docentes",
  "errores": [{ "campo": "nombres", "mensaje": "es obligatorio" }]
}
```
