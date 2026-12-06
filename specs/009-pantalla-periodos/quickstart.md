# Quickstart: pantalla de periodos

Con el backend y `npm start` en marcha, abra <http://localhost:4200/periodos>.

1. Sin periodos, la pantalla lo indica y ofrece «Registrar el primer periodo».
2. Registre `2026-2`, «Octubre 2026 - Febrero 2027», del 1/10/2026 al 28/2/2027 (escritas a mano o con el calendario). En la lista aparece del 01/10/2026 al 28/02/2027.
3. Intente registrar otra vez `2026-2`: el mensaje de la API aparece bajo «Código».
4. Ponga una fecha de fin anterior a la de inicio: se avisa bajo «Fecha de fin» y no se envía.

Pruebas, desde `frontend/`: `npm test`.
