# Contrato de la API: cargas horarias

| Operación | Respuesta correcta | Errores |
|---|---|---|
| `POST /api/cargas-horarias` | 201 si es nueva, 200 si sustituye a otra | 400, 404, 422 |
| `GET /api/cargas-horarias?docenteId=1&periodoId=1` | 200. Los dos filtros son opcionales | 400 |
| `GET /api/cargas-horarias/{id}` | 200 | 404 |

## Petición

```json
{ "docenteId": 1, "periodoId": 1 }
```

## Respuesta

```json
{
  "id": 1,
  "docente": { "id": 1, "identificacion": "1700000009", "nombres": "Ana", "apellidos": "Pérez", "relacionLaboral": "TITULAR", "dedicacion": "TIEMPO_COMPLETO" },
  "periodo": { "id": 1, "codigo": "2026-2", "nombre": "Octubre 2026 - Febrero 2027", "fechaInicio": "2026-10-01", "fechaFin": "2027-02-28" },
  "horas": { "clase": 10, "otrasDocencia": 10, "investigacion": 19, "vinculacion": 0, "gestion": 0 },
  "total": 39,
  "valida": false,
  "incumplimientos": [{ "regla": "RN-03", "mensaje": "Falta 1 hora para llegar a 40" }],
  "norma": "ESPE-CA-RES-2026-017",
  "umbrales": { "horasSemanales": 40, "claseMinimo": 8, "claseMinimoReducido": 3, "claseMaximo": 20 },
  "generadaEn": "2026-12-09T15:04:05Z"
}
```

Una carga no válida responde 201 o 200, no un error: se ha generado y guardado.

## Motivos del 422

- El régimen del docente aún no se admite.
- No hay umbrales vigentes al inicio del periodo.
- Faltan datos de una o más actividades. El mensaje las nombra todas.

Los errores siguen el formato de la [funcionalidad 002](../../002-docentes-periodos/contracts/api.md).
