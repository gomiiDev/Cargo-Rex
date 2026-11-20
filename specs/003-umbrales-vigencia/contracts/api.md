# Contrato de la API: umbrales

| Operación | Respuesta correcta | Errores |
|---|---|---|
| `GET /api/umbrales` | 200, todos los conjuntos | |
| `GET /api/umbrales/vigentes?relacionLaboral=TITULAR&dedicacion=TIEMPO_COMPLETO&fecha=2026-10-01` | 200, el conjunto vigente | 400, 404 |

```json
{
  "relacionLaboral": "TITULAR",
  "dedicacion": "TIEMPO_COMPLETO",
  "vigenteDesde": "2026-01-01",
  "vigenteHasta": "2026-12-31",
  "norma": "ESPE-CA-RES-2026-017",
  "umbrales": {
    "horasSemanales": 40,
    "claseMinimo": 8,
    "claseMinimoReducido": 3,
    "claseMaximo": 20
  }
}
```

Los errores siguen el formato de la [funcionalidad 002](../../002-docentes-periodos/contracts/api.md).
