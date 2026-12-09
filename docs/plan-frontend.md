# Plan del frontend

Objetivo: una aplicación Angular que permita usar todo lo que ofrece el backend de la primera versión. El estado de cada tarea se sigue en el [tablero](https://github.com/users/gomiiDev/projects/2); este documento explica el orden y las decisiones. Las instrucciones detalladas están en [traspaso-frontend.md](traspaso-frontend.md).

> **Las fechas de los commits son simuladas**, como en el backend. Empiezan el 4 de diciembre de 2026, cuando el backend publicó el contrato OpenAPI. El trabajo se hizo a partir del 9 de diciembre de 2026.

## Decisiones

| N.º | Decisión |
|---|---|
| **F-01** | La usa solo quien asigna la carga, sin inicio de sesión |
| **F-02** | Componentes de Angular Material |
| **F-03** | Diseño neutro, minimalista y neobrutalista, sin la identidad de la universidad |
| **F-04** | Solo para ordenador |

## Pantallas

| Pantalla | Para qué sirve | Issue |
|---|---|---|
| **Generar carga** (inicio) | Elegir docente y periodo, y ver si la carga es válida y por qué | #16 |
| **Cargas guardadas** | Buscar cargas por docente y periodo, y abrir su detalle | #17 |
| **Docentes** | Registrar y corregir docentes | #13 |
| **Periodos** | Registrar periodos académicos | #14 |
| **Umbrales** | Consultar los límites vigentes y su norma | #15 |

## Orden de trabajo

| Etapa | Issue | Depende de |
|---|---|---|
| **1. Preparación** | [#10](https://github.com/gomiiDev/Cargo-Rex/issues/10) Resolver las preguntas del frontend | |
| | [#11](https://github.com/gomiiDev/Cargo-Rex/issues/11) Ajustar el contrato de la API | |
| | [#12](https://github.com/gomiiDev/Cargo-Rex/issues/12) Preparar la aplicación Angular | #10, #11 |
| **2. Datos básicos** | [#13](https://github.com/gomiiDev/Cargo-Rex/issues/13) Pantalla de docentes | #12 |
| | [#14](https://github.com/gomiiDev/Cargo-Rex/issues/14) Pantalla de periodos académicos | #12 |
| | [#15](https://github.com/gomiiDev/Cargo-Rex/issues/15) Pantalla de umbrales | #12 |
| **3. Carga horaria** | [#16](https://github.com/gomiiDev/Cargo-Rex/issues/16) Generar la carga horaria y ver el resultado | #13, #14 |
| | [#17](https://github.com/gomiiDev/Cargo-Rex/issues/17) Consultar las cargas guardadas | #16 |
| **4. Cierre** | [#18](https://github.com/gomiiDev/Cargo-Rex/issues/18) Verificar el frontend completo | #15, #17 |

Las issues #11 a #17 son funcionalidades y siguen el flujo de Spec Kit, cada una en su rama. La numeración continúa la del backend, a partir de `006`.

## Propuesta técnica

Se confirma en el `plan.md` de la issue #12.

| Tema | Propuesta | Motivo |
|---|---|---|
| Versión | Angular 22 | Es la actual y admite el Node 24 que ya usa el proyecto |
| Componentes | Angular Material | Biblioteca oficial, con accesibilidad y formularios resueltos |
| Tipos de la API | Generados desde el contrato OpenAPI | Si el backend cambia, el error aparece al compilar |
| Conexión en desarrollo | Proxy de Angular hacia `localhost:8080` | El backend no admite peticiones de otros orígenes y así no hay que abrirlo |
| Pruebas | Vitest para componentes y Playwright para el recorrido completo | Vitest es el predeterminado de Angular; Playwright prueba en un navegador real |

## Reglas para el frontend

- **No repite las reglas de negocio.** Muestra el resultado que devuelve la API. Solo comprueba lo que ayuda a rellenar un formulario, como los campos obligatorios.
- **Distingue tres resultados**: carga válida, carga no válida (se guardó) y carga que no se pudo generar (no se guardó).
- **Ninguna información depende solo del color.**

## Fuera de este plan

- Inicio de sesión y permisos.
- Versión para móvil.
- Editar las horas o ajustar una carga que no suma 40 (S-02).
- Mantener los umbrales desde la aplicación.
- Generar la carga de varios docentes a la vez. El backend la genera de uno en uno.
