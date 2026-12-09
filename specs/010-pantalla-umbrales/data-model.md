# Data Model: Pantalla de umbrales

Tipo `RespuestaUmbral` de `frontend/src/app/api/tipos.ts`.

| Columna | Origen | Formato |
|---|---|---|
| Relación laboral | `relacionLaboral` | Etiqueta de `RELACIONES_LABORALES` |
| Dedicación | `dedicacion` | Etiqueta de `DEDICACIONES` |
| Vigencia | `vigenteDesde`, `vigenteHasta` | «01/01/2026 – 31/12/2026» y, si incluye hoy, «Vigente hoy» |
| Norma | `norma` | Texto |
| Horas semanales | `umbrales.horasSemanales` | Cifra |
| Clase mínima | `umbrales.claseMinimo` | Cifra |
| Clase mínima reducida | `umbrales.claseMinimoReducido` | Cifra |
| Clase máxima | `umbrales.claseMaximo` | Cifra |
