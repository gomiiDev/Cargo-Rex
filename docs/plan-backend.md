# Plan del backend

Objetivo: completar el backend para el alcance actual, el docente titular a tiempo completo. El estado de cada tarea se sigue en el [tablero](https://github.com/users/gomiiDev/projects/2); este documento explica el orden.

> **Las fechas de los commits son simuladas.** Este es un proyecto didáctico: los commits del backend llevan fechas entre el 2 de noviembre y el 8 de diciembre de 2026 para practicar con Git y ver cómo responden Spec Kit y speckit-metricas. El trabajo se hizo a partir del 9 de diciembre de 2026.

## Orden de trabajo

| Etapa | Issue | Depende de | Reglas |
|---|---|---|---|
| **1. Preparación** | [#1](https://github.com/gomiiDev/Cargo-Rex/issues/1) Resolver las preguntas de negocio pendientes | | |
| | [#2](https://github.com/gomiiDev/Cargo-Rex/issues/2) Definir la constitución del proyecto | | |
| **2. Reglas y datos** | [#3](https://github.com/gomiiDev/Cargo-Rex/issues/3) Validar la carga horaria semanal | #1, #2 | RN-01 a RN-04, RN-06, RN-07 |
| | [#4](https://github.com/gomiiDev/Cargo-Rex/issues/4) Registrar docentes y periodos académicos | #2 | |
| | [#5](https://github.com/gomiiDev/Cargo-Rex/issues/5) Gestionar los umbrales por régimen y vigencia | #4 | RN-08 |
| | [#6](https://github.com/gomiiDev/Cargo-Rex/issues/6) Simular las entradas de los sistemas externos | #1, #4 | RN-05 |
| **3. Integración** | [#7](https://github.com/gomiiDev/Cargo-Rex/issues/7) Generar y consultar la carga horaria | #3, #5, #6 | RN-01 a RN-08 |
| **4. Cierre** | [#8](https://github.com/gomiiDev/Cargo-Rex/issues/8) Documentar la API para el frontend | #7 | |
| | [#9](https://github.com/gomiiDev/Cargo-Rex/issues/9) Verificar el backend completo | #7, #8 | |

La validación (#3) va primero porque contiene las reglas centrales y se puede probar sin base de datos.

## Cómo se trabaja cada funcionalidad

Las issues #3 a #7 son funcionalidades. Cada una sigue el flujo de Spec Kit descrito en [CLAUDE.md](../CLAUDE.md), en su propia rama `NNN-nombre`. Las tareas detalladas las genera `/speckit-tasks`.

Una funcionalidad está terminada cuando cumple los criterios de aceptación de su issue, `./mvnw verify` pasa y la rama está integrada en `main`.

## Fuera de este plan

- Reglas futuras: factor de docencia, validaciones por cargo y otros regímenes (`RF-01` a `RF-04`).
- Integración real con los sistemas externos.
- Inicio de sesión y permisos. El requerimiento no los menciona; habrá que decidirlos antes de publicar el sistema.
- Frontend.
