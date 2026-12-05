# Quickstart: base de la aplicación

Con la base de datos y el backend arrancados (ver el README de la raíz), desde `frontend/`:

```bash
npm ci
npm start        # http://localhost:4200
npm test         # pruebas, una sola ejecución
npm run build    # compilación
npm run tipos    # regenera src/app/api/tipos.ts desde openapi.json
```

**Resultado esperado**:

- En `http://localhost:4200` aparece la navegación con las cinco secciones. Cada una muestra su título y queda marcada como activa.
- `http://localhost:4200/api/docentes` devuelve la lista del backend a través del proxy.
- `http://localhost:4200/no-existe` muestra «Página no encontrada» con un enlace al inicio.
- Con el backend apagado, cualquier petición muestra «Sin conexión» y el botón «Reintentar».
- En las herramientas del navegador no hay peticiones a dominios externos.
- `npm run tipos` no cambia `src/app/api/tipos.ts` si `openapi.json` no cambió.
