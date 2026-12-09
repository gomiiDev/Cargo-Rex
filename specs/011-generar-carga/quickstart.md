# Quickstart: generar carga

Con el backend y `npm start` en marcha, registre los docentes `1700000004`, `1700000009` y `1700000011` (titulares a tiempo completo) y el periodo `2026-2` (del 01/10/2026 al 28/02/2027). Abra <http://localhost:4200/>.

1. Elija `1700000004` y `2026-2` y pulse «Generar carga»: «Válida», 40 de 40 h, barra completa.
2. Elija `1700000009`: «No válida», 39 de 40 h, «RN-03 Falta 1 hora para llegar a 40» y una casilla vacía.
3. Vuelva a generar la misma: aviso de que se sustituyó la anterior.
4. Elija `1700000011`: «No se pudo generar» con el mensaje de la API.
5. Con la base vacía, la pantalla enlaza a registrar docente y periodo.

Pruebas, desde `frontend/`: `npm test`.
