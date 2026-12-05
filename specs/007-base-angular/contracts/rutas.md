# Rutas de la aplicación

| Ruta | Pantalla | Sección | Issue |
|---|---|---|---|
| `/` | Generar carga | Generar carga | #16 |
| `/cargas` | Cargas guardadas | Cargas | #17 |
| `/cargas/:id` | Detalle de una carga | Cargas | #17 |
| `/docentes` | Docentes | Docentes | #13 |
| `/docentes/nuevo` | Registrar docente | Docentes | #13 |
| `/docentes/:id` | Corregir docente | Docentes | #13 |
| `/periodos` | Periodos académicos | Periodos | #14 |
| `/periodos/nuevo` | Registrar periodo | Periodos | #14 |
| `/umbrales` | Umbrales | Umbrales | #15 |
| cualquier otra | Página no encontrada, con enlace al inicio | | #12 |

Navegación, en este orden: Generar carga, Cargas, Docentes, Periodos, Umbrales. Sin pantalla de acceso ni restricciones (F-01).

Todas las peticiones a la API usan rutas relativas `/api/...`. En desarrollo las atiende el proxy.
