# Research: Contrato de la API para el frontend

## Situación de partida

Contrato leído en `/v3/api-docs` antes del cambio (OpenAPI 3.1.0):

- Ningún esquema de respuesta tiene `required`. Los de las peticiones (`DatosDocente`, `DatosPeriodo`, `PeticionCargaHoraria`) sí, por sus validaciones.
- Nombres automáticos: `listar`, `listar_1`, `listar_2`, `registrar`, `registrar_1`, `obtener`, `obtener_1`, `obtener_2`, `actualizar`, `buscar`, `generar`, `vigentes`.
- Los errores usan el esquema `ProblemDetail`, que anuncia `type`, `instance` y `properties`. Las respuestas reales solo traen `title`, `status`, `detail` y, en los 400 de campos, `errores`.

## Campos obligatorios

- **Decision**: un `OpenApiCustomizer` en `ConfiguracionOpenApi` recorre los esquemas que alcanzan las respuestas 2xx, también los anidados, y marca todas sus propiedades como obligatorias.
- **Rationale**: todos los campos llegan siempre y ninguno puede ser nulo (las columnas son `not null`). Así no se anotan las clases del dominio (FR-007), como `Umbrales` o `HorasPorActividad`, y una respuesta nueva queda cubierta sin acordarse de anotarla.
- **Alternatives considered**: `@Schema(requiredMode = REQUIRED)` en cada componente de los `record`. Ensucia el dominio y es fácil olvidarlo.

## Esquemas de las peticiones

- **Decision**: el recorrido parte solo de las respuestas 2xx, así que `DatosDocente`, `DatosPeriodo` y `PeticionCargaHoraria` no cambian (FR-002).
- **Rationale**: en las peticiones, lo obligatorio lo deciden sus validaciones. Ninguna petición comparte esquema con una respuesta.
- **Alternatives considered**: marcar todos los esquemas. Cambiaría lo que el frontend debe enviar.

## Nombres de las operaciones

- **Decision**: `operationId` en cada `@Operation` de los controladores, con verbo y entidad en español:

  | Operación | `operationId` |
  |---|---|
  | `GET /api/docentes` | `listarDocentes` |
  | `GET /api/docentes/{id}` | `obtenerDocente` |
  | `POST /api/docentes` | `registrarDocente` |
  | `PUT /api/docentes/{id}` | `actualizarDocente` |
  | `GET /api/periodos` | `listarPeriodos` |
  | `GET /api/periodos/{id}` | `obtenerPeriodo` |
  | `POST /api/periodos` | `registrarPeriodo` |
  | `GET /api/umbrales` | `listarUmbrales` |
  | `GET /api/umbrales/vigentes` | `obtenerUmbralesVigentes` |
  | `POST /api/cargas-horarias` | `generarCargaHoraria` |
  | `GET /api/cargas-horarias` | `buscarCargasHorarias` |
  | `GET /api/cargas-horarias/{id}` | `obtenerCargaHoraria` |

- **Rationale**: el traspaso propone `listarDocentes`, `registrarDocente`, `listarPeriodos`, `generarCargaHoraria` y `buscarCargasHorarias`. El resto sigue el mismo patrón y el verbo del método actual. Los controladores ya llevan `@Operation` y no son clases del dominio.
- **Alternatives considered**: generar los nombres en el customizer a partir del método y la ruta. Un renombrado del método cambiaría el contrato sin aviso.

## Formato de error

- **Decision**: un `record Problema(title, status, detail, errores)` en `compartido`, solo para la documentación, con `title`, `status` y `detail` obligatorios y `errores` opcional. `ErrorDeCampo` declara `campo` y `mensaje` como obligatorios. `RespuestasDeError` usa `Problema` en lugar de `ProblemDetail`.
- **Rationale**: describe exactamente lo que responde `ManejadorErrores`, sin cambiarlo (FR-005). `errores` es opcional porque solo llega en los 400 de campos; los 404, 409 y 422 no la traen.
- **Alternatives considered**: devolver `Problema` desde `ManejadorErrores`. Cambiaría la respuesta, y la issue lo prohíbe.

## Prueba

- **Decision**: ampliar `DocumentacionApiTest` con tres pruebas, una por punto, más la comprobación de que las peticiones no cambian.
- **Rationale**: la issue pide una prueba de los tres puntos. Las pruebas de la API existentes demuestran que las respuestas no cambian.
- **Alternatives considered**: comparar el contrato completo con un archivo guardado. Fallaría por cualquier cambio de redacción.

## Puerto del backend durante el trabajo

- **Decision**: el backend se arrancó en el puerto 8081 (`SERVER_PORT=8081`) para leer el contrato.
- **Rationale**: en el equipo de trabajo, otro proceso ajeno al proyecto ocupaba el 8080. No cambia nada en el repositorio.
