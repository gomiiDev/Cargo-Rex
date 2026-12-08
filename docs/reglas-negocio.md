# Reglas de negocio de Cargo-Rex

Este documento es la referencia de las reglas de la carga horaria docente. Si el código, una especificación o una prueba lo contradicen, se corrige el que esté mal antes de seguir; no se deja la diferencia.

**Cómo usarlo**

- Cada regla tiene un identificador fijo (`RN-01`). Las especificaciones y las pruebas lo citan.
- Un identificador no se reutiliza. Una regla que deja de valer se marca como derogada, con fecha y motivo.
- Las preguntas pendientes de la sección 7 no están decididas. No se programa suponiendo una respuesta.

**Fuentes**

| Sigla | Fuente |
|---|---|
| **[R]** | Requerimiento del responsable del proyecto (9 de diciembre de 2026) |
| **[N]** | [Resolución ESPE-CA-RES-2026-017](https://consejos.espe.edu.ec/wp-content/uploads/2026/04/RESOLUCION-ESPE-CA-RES-2026-017.pdf), «Distribución de carga horaria semanal del personal académico para el año 2026» |

[N] es la norma que debe cumplir el sistema (D-01). Contiene textualmente la excepción de las 3 horas que cita el requerimiento.

## 1. Alcance

| | Incluye |
|---|---|
| **Alcance actual** | Docente **titular a tiempo completo**: reunir sus horas por actividad, comprobar los umbrales y comprobar que suman 40 |
| **Futuro** | Validaciones por cargo, cálculo de horas de docencia con un factor, y docentes a medio tiempo, no titulares y por horas |

Lo futuro no se programa todavía, pero el diseño no debe impedirlo (sección 6).

## 2. Vocabulario

| Término | Significado |
|---|---|
| **Relación laboral** | Titular o no titular |
| **Dedicación** | Tiempo completo, medio tiempo o por horas. Es independiente de la relación laboral |
| **Régimen** | La combinación de relación laboral y dedicación. Determina los umbrales |
| **Horas de clase** | Horas de impartición de clases |
| **Otras horas de docencia** | Preparación, evaluación, tutorías y demás actividades de docencia que no son dar clase |
| **Horas de docencia** | Horas de clase + otras horas de docencia |
| **Gestión** | Horas asociadas a un cargo, por ejemplo la dirección de un departamento. [R] la llama «gestión académica» y [N] «gestión educativa»; son lo mismo |

> **«Docencia» y «clase» no son sinónimos.** Confundirlas es el error más probable en este proyecto. Ver RN-06.

## 3. Reglas del alcance actual

Todas se refieren al docente titular a tiempo completo.

### Jornada

**RN-01. La carga semanal es de 40 horas**, a razón de 8 horas diarias. [R]

**RN-02. El almuerzo no forma parte de las 40 horas.** El docente tiene 1 hora diaria de almuerzo, que no se suma a ninguna actividad ni al total. [R]

**RN-03. La suma de las actividades debe ser exactamente 40.** Con 39 o con 41 la carga no es válida. [R]

```
horas de docencia + investigación + vinculación + gestión = 40
```

[N] solo prohíbe superar la dedicación (literal B.1). Cargo-Rex aplica la condición más estricta de [R].

### Actividades

**RN-04. Hay cuatro tipos de actividad**: docencia, investigación, vinculación con la sociedad y gestión. [R]

**RN-05. Cada actividad tiene un origen definido.** [R]

| Actividad | De dónde salen las horas |
|---|---|
| Docencia | Sistema externo, según las materias asignadas al docente. Puede tener varias |
| Investigación | Sistema externo, en horas por semana |
| Vinculación | Sistema externo, en horas semanales aprobadas |
| Gestión | El cargo del docente. Por ahora se simula (S-01) |

**Por ahora, las entradas de los sistemas externos se simulan** y llegan ya calculadas, en horas por semana (D-03). Cargo-Rex no calcula horas a partir de las materias. La docencia simulada debe separar las horas de clase de las otras horas de docencia; sin esa separación no se pueden comprobar RN-06 y RN-07.

### Umbrales

**RN-06. Las horas de clase deben estar entre 8 y 20 por semana**, ambos valores incluidos. [R] [N, tabla A.1.a]

El requerimiento habla de «horas de docencia», pero [N] fija estos límites para la **impartición de clases**. Aplicarlos al total de docencia lleva a una contradicción:

- Si el total de docencia no puede pasar de 20, todo docente necesita al menos 20 horas de otras actividades para llegar a 40.
- Entonces siempre se aplicaría la excepción de RN-07, y el mínimo de 8 no se usaría nunca.

Por eso el umbral se aplica a las horas de clase. Confirmado por el responsable del proyecto (D-02).

**RN-07. El mínimo baja a 3 horas de clase** si el docente realiza investigación, vinculación o gestión. Basta una de las tres. El máximo sigue siendo 20. [R] [N, literal C.1.c]

[N] añade una condición: la reducción se permite «únicamente» cuando el total de horas asignadas está debidamente justificado. Cargo-Rex la aplica de forma automática, sin comprobar esa justificación (D-04).

| ¿Tiene investigación, vinculación o gestión? | Mínimo de clase | Máximo de clase |
|---|---|---|
| No | 8 | 20 |
| Sí | 3 | 20 |

**RN-08. Los umbrales son variables.** Dependen del régimen y cambian con el tiempo: [N] aprueba una tabla para cada año. [R] [N]

## 4. Casos de referencia

Estos casos deben existir como pruebas automatizadas. Si un cambio rompe uno, el cambio está mal o la regla cambió; en el segundo caso, primero se actualiza este documento.

| Caso | Clase | Otras doc. | Invest. | Vincul. | Gestión | Total | Resultado | Regla |
|---|---|---|---|---|---|---|---|---|
| C-01 | 20 | 20 | 0 | 0 | 0 | 40 | Válida | RN-03, RN-06 |
| C-02 | 8 | 32 | 0 | 0 | 0 | 40 | Válida hoy; no lo será con el factor (RF-01) | RN-06 |
| C-03 | 7 | 33 | 0 | 0 | 0 | 40 | Inválida: menos de 8 y sin excepción | RN-06 |
| C-04 | 10 | 10 | 10 | 4 | 6 | 40 | Válida | RN-03, RN-06 |
| C-05 | 3 | 3 | 24 | 10 | 0 | 40 | Válida por la excepción | RN-07 |
| C-06 | 3 | 3 | 34 | 0 | 0 | 40 | Válida: basta una de las tres actividades | RN-07 |
| C-07 | 2 | 2 | 26 | 10 | 0 | 40 | Inválida: menos de 3 | RN-07 |
| C-08 | 21 | 13 | 6 | 0 | 0 | 40 | Inválida: más de 20; la excepción no sube el máximo | RN-07 |
| C-09 | 10 | 10 | 19 | 0 | 0 | 39 | Inválida: falta 1 hora | RN-03 |
| C-10 | 10 | 10 | 21 | 0 | 0 | 41 | Inválida: sobra 1 hora | RN-03 |

En C-04, si alguien suma las 5 horas semanales de almuerzo obtiene 45 y rechaza una carga válida (RN-02).

## 5. Reglas futuras

Provienen de [R] y los valores de [N]. Se recogen para orientar el diseño; **no se implementan todavía** y hay que confirmarlas antes de especificarlas.

**RF-01. Factor de docencia.** Las otras horas de docencia se calculan a partir de las de clase:

```
otras horas de docencia = horas de clase × factor
```

El factor va de 0,6 a 1 para titulares y de 0,6 a 0,8 para no titulares. Depende del número de estudiantes, de asignaturas y de las demás actividades del docente. [N, literal C.1.g]

**RF-02. Umbrales por régimen.** [N, sección A]

| Régimen | Horas semanales | Clase | Investigación y vinculación | Gestión |
|---|---|---|---|---|
| Titular, tiempo completo | 40 | 8 a 20 | Sí | Sí |
| Titular, medio tiempo | 20 (*) | 6 a 12 | Sí | No |
| Titular, tiempo parcial | Menos de 20 (*) | 2 a 11 | Sí | No |
| No titular, tiempo completo | 40 | 16 a 22 | Sí | Solo por excepción autorizada |
| No titular, medio tiempo | 20 (*) | 12 fijas, más 8 de otras horas de docencia | No | No |
| No titular, tiempo parcial | Menos de 20 (*) | 2 a 11 | No | No |

(*) El total semanal de estos regímenes procede de resúmenes del reglamento nacional (RCEPASES), no de [N]. Hay que verificarlo en el texto original.

**RF-03. Validaciones por cargo.** Cada cargo tiene su rango de horas de gestión; por ejemplo, 24 a 32 para la dirección de departamento. [N, anexo C]

- Para cargos directivos, entre ellos la dirección de departamento, el mínimo de clase es **4 horas**, no 3, en una sola asignatura como máximo. [N, literal C.1.d]
- Hasta que esta regla exista, el sistema aceptará 3 horas de clase para un director. Es una limitación conocida.

**RF-04. Las horas de gestión de varios cargos no se suman.** Se toma el cargo con más horas. Las actividades de acreditación son la excepción y sí se suman. [N, literales C.1.c y F.5]

## 6. Restricciones para el diseño

Evitan rehacer trabajo cuando lleguen las reglas futuras.

1. **Guardar por separado las horas de clase y las otras horas de docencia.** Con un único campo «horas de docencia» no se pueden comprobar RN-06 y RN-07 ni aplicar RF-01.
2. **No escribir umbrales como constantes.** Se guardan como datos por régimen y con fecha de vigencia. Una carga de un periodo pasado se valida con los umbrales de ese periodo.
3. **Modelar relación laboral y dedicación como dos datos**, no como una lista de combinaciones.
4. **Aislar los sistemas externos.** Las reglas reciben horas y no saben de qué sistema vienen. Deben poder probarse sin conexión. Cambiar una entrada simulada por la integración real no debe tocar las reglas.
5. **Representar las horas como enteros** (D-05). Cuando llegue el factor (RF-01) habrá que decidir cómo se redondea, porque produce decimales (8 × 0,6 = 4,8). Nunca usar `double` ni `float`.
6. **Validar siempre en el backend.** El frontend puede repetir una validación para ayudar al usuario, pero no sustituye a la del backend.

## 7. Decisiones y preguntas pendientes

### Decisiones

| N.º | Decisión | Resuelve | Fecha |
|---|---|---|---|
| **D-01** | [N] es la norma que debe cumplir el sistema | P-01 | 2026-12-09 |
| **D-02** | Los límites de 8 a 20 y el mínimo de 3 se aplican a las horas de clase | P-02 | 2026-12-09 |
| **D-03** | Las entradas de otros sistemas se simulan por ahora, con las horas ya calculadas | P-05 | 2026-12-09 |
| **D-04** | La reducción a 3 horas de clase es automática: nadie tiene que aprobarla | P-03 | 2026-12-09 |
| **D-05** | Solo se admiten horas completas, sin fracciones | P-06 | 2026-12-09 |

### Supuestos provisionales

El responsable del proyecto no ha decidido estos puntos. El sistema se construye con el supuesto indicado, que puede cambiar.

| N.º | Supuesto | Pregunta |
|---|---|---|
| **S-01** | Las horas de gestión también llegan de una entrada simulada, ya calculadas | P-04 |
| **S-02** | Si el total no es 40, la carga se guarda como no válida y se informa la diferencia. El sistema no ajusta horas | P-07 |
| **S-03** | Solo se controla el total semanal; no se reparten las horas por día | P-08 |
| **S-04** | Si falta el dato de una actividad, la carga no se genera y se indica cuál falta. No se supone que sea 0 | P-09 |
| **S-05** | A un periodo se le aplican los umbrales vigentes en su fecha de inicio. La tabla de 2026 vale del 1 de enero al 31 de diciembre de 2026 | P-10 |

### Preguntas pendientes

| N.º | Pregunta | Afecta a | Supuesto actual |
|---|---|---|---|
| **P-04** | ¿De dónde salen el cargo y sus horas: de otro sistema o se ingresan en Cargo-Rex? | RN-05 | S-01 |
| **P-07** | Si el total no llega a 40 o lo supera, ¿quién lo ajusta y qué horas puede cambiar? | RN-03 | S-02 |
| **P-08** | ¿El sistema reparte las horas por día (8 diarias) o solo controla el total semanal? | RN-01 | S-03 |
| **P-09** | ¿Qué ocurre si un sistema externo no responde o no tiene datos del docente? No tener datos no es lo mismo que tener 0 horas | RN-05 | S-04 |
| **P-10** | Si un periodo empieza en un año y termina en otro, ¿qué tabla de umbrales se aplica? | RN-08 | S-05 |

## 8. Historial

| Fecha | Cambio |
|---|---|
| 2026-12-09 | Primera versión, con las decisiones D-01 a D-05 y los supuestos S-01 a S-04 |
| 2026-12-09 | Se añaden la pregunta P-10 y el supuesto S-05, surgidos al programar los umbrales |
