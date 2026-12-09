# Contrato de la API: descripción para el frontend

Las operaciones, sus estados y sus cuerpos no cambian. Cambia su descripción en `/v3/api-docs`.

| Operación | `operationId` | Respuesta correcta | Errores |
|---|---|---|---|
| `GET /api/docentes` | `listarDocentes` | 200 | |
| `GET /api/docentes/{id}` | `obtenerDocente` | 200 | 400, 404 |
| `POST /api/docentes` | `registrarDocente` | 201 | 400, 409 |
| `PUT /api/docentes/{id}` | `actualizarDocente` | 200 | 400, 404, 409 |
| `GET /api/periodos` | `listarPeriodos` | 200 | |
| `GET /api/periodos/{id}` | `obtenerPeriodo` | 200 | 400, 404 |
| `POST /api/periodos` | `registrarPeriodo` | 201 | 400, 409 |
| `GET /api/umbrales` | `listarUmbrales` | 200 | |
| `GET /api/umbrales/vigentes` | `obtenerUmbralesVigentes` | 200 | 400, 404 |
| `POST /api/cargas-horarias` | `generarCargaHoraria` | 201 si es nueva, 200 si sustituye a otra | 400, 404, 422 |
| `GET /api/cargas-horarias` | `buscarCargasHorarias` | 200 | 400 |
| `GET /api/cargas-horarias/{id}` | `obtenerCargaHoraria` | 200 | 400, 404 |

Todas las respuestas de error usan `application/problem+json` con el esquema `Problema` ([data-model.md](../data-model.md)).

Ejemplo de un 400 de campos:

```json
{"title": "Datos no válidos", "status": 400, "detail": "Revise los campos indicados",
 "errores": [{"campo": "nombres", "mensaje": "es obligatorio"}]}
```

Ejemplo de un 409, sin `errores`:

```json
{"title": "Conflicto", "status": 409, "detail": "Ya existe un docente con la identificación 1700000001"}
```
