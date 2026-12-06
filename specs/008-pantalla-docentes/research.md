# Research: Pantalla de docentes

## Un formulario para registrar y corregir

- **Decision**: un solo componente. Si la ruta trae `id`, carga el docente y guarda con `PUT`; si no, registra con `POST`.
- **Rationale**: los campos y las validaciones son los mismos. `PUT` envía todos los campos (sección 6 del traspaso).
- **Alternatives considered**: dos componentes. Duplicaría el formulario.

## Errores de campo

- **Decision**: `asignarErroresDeCampo(formulario, error, conflictoEn)` en `compartido/errores`. Pone en cada control el error `api` con los mensajes de la API. Si el error es un conflicto (409), pone su `detail` en el control indicado (`identificacion`). Los demás errores se muestran con `AvisoError`.
- **Rationale**: el 409 no trae `errores` (sección 6). La función servirá también a periodos (`codigo`).
- **Alternatives considered**: mostrar el 409 con el aviso común. La issue pide mostrarlo junto a la identificación.

## Validación en el cliente

- **Decision**: `Validators.required` y `Validators.maxLength` con los límites de `DatosDocente` (20, 100 y 100). Mensajes con el mismo estilo que la API: «Es obligatorio.», «No puede tener más de 20 caracteres.».
- **Rationale**: principio VI: solo lo que ayuda a rellenar el formulario.

## Etiquetas

- **Decision**: `Record` tipados con los valores de la API (`RespuestaDocente['relacionLaboral']`…), en `compartido/etiquetas.ts`. Las opciones de los selectores salen de esos `Record`.
- **Rationale**: si la API añade un valor, TypeScript obliga a darle etiqueta. Los nombres siguen `docs/reglas-negocio.md`: Titular, No titular; Tiempo completo, Medio tiempo, Por horas.

## Sombra dura

- **Decision**: en la lista, la lleva «Registrar docente»; en el formulario, el botón de guardar.
- **Rationale**: una sola por pantalla, en la acción principal (sección 7).
