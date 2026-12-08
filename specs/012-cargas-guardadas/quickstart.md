# Quickstart: cargas guardadas

Con el backend y `npm start` en marcha, genere las cargas de `1700000004` y `1700000009` en `2026-2` (quickstart de la 011). Abra <http://localhost:4200/cargas>.

1. La tabla muestra las dos cargas, una «Válida» y otra «No válida», con su total.
2. Elija un docente: la dirección incluye `?docenteId=` y solo queda su carga.
3. Pulse «Ver detalle»: el resultado es el mismo que al generarla.
4. Pulse «Volver a las cargas»: el filtro sigue puesto.
5. Abra <http://localhost:4200/cargas/999>: se indica que no existe y se enlaza a la lista.

Pruebas, desde `frontend/`: `npm test`.
