# Quickstart: pantalla de docentes

Con el backend y `npm start` en marcha, abra <http://localhost:4200/docentes>.

1. Sin docentes, la pantalla lo indica y ofrece «Registrar el primer docente».
2. Registre `1700000004`, Luis Andrade, Titular, Tiempo completo. Vuelve a la lista y aparece con las etiquetas legibles.
3. Intente registrar otra vez `1700000004`: el mensaje de la API aparece bajo «Identificación».
4. Pulse «Corregir», cambie los nombres y guarde: la lista muestra el cambio.
5. Abra <http://localhost:4200/docentes/9999>: «No encontrado» con «Volver a la lista».

Pruebas, desde `frontend/`: `npm test`.
