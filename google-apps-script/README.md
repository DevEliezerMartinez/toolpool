# Formulario → CRM en Google Sheets

El formulario del sitio manda cada envío a este script, que lo guarda como una fila en la hoja `Solicitudes` del CRM.

## Si "Extensiones → Apps Script" dice "No se pudo abrir el archivo"

Suele pasar cuando hay varias cuentas de Google abiertas en el navegador: la hoja está abierta con una cuenta (por ejemplo `/u/2/` en la URL) y Apps Script intenta abrir con la cuenta principal (`/u/0/`), que no tiene acceso. Dos salidas:

- Abrir la hoja en una ventana de incógnito (o un perfil de Chrome) con **solo** la cuenta de ToolPool y volver a intentar **Extensiones → Apps Script**. Luego sigue la ruta A.
- Usar un proyecto independiente en `script.google.com` con la cuenta correcta y vincularlo a la hoja con `configurar()`. Es la ruta B.

## Ruta B: proyecto independiente en script.google.com

1. Abre el proyecto en `script.google.com` con la cuenta de ToolPool (la misma que es dueña o editora de la hoja).
2. Borra lo que haya en `Código.gs` y pega todo el contenido de `Code.gs`.
3. Elige la hoja:
   - **Hoja existente:** ábrela y copia su ID, que es lo que va entre `/d/` y `/edit` en la URL (`https://docs.google.com/spreadsheets/d/ESTE_ES_EL_ID/edit`). Pégalo en `const ID_HOJA_DE_CALCULO = '...';`.
   - **Hoja nueva:** deja `ID_HOJA_DE_CALCULO` vacío. `configurar()` crea "CRM ToolPool" en tu Drive.
4. Guarda (Ctrl + S). En la barra de arriba elige la función **`configurar`** y da clic en **Ejecutar**.
5. Autoriza los permisos (ver el paso 5 de la ruta A). Al terminar, el **Registro de ejecución** muestra `Listo. Las solicitudes se guardan en: https://docs.google.com/...`. Esa es la hoja: tiene la pestaña `Solicitudes` con los 13 encabezados.
6. Sigue con los pasos 4 a 10 de la ruta A (implementar como aplicación web y poner la URL en `.env`).

`configurar()` guarda el ID de la hoja en las propiedades del script. Si después quieres cambiar de hoja, pon el nuevo ID en `ID_HOJA_DE_CALCULO`, vuelve a ejecutar `configurar()` y publica una versión nueva (ver "Al cambiar el script").

## Ruta A: script dentro de la hoja (generar la URL, una sola vez)

1. Abre la hoja de cálculo del CRM con la cuenta de Google de ToolPool.
2. Confirma que la pestaña se llama **`Solicitudes`** y que la fila 1 tiene estos encabezados, uno por columna (A a M):

   `Folio` · `Fecha y hora` · `Nombre` · `WhatsApp` · `Tipo` · `Producto` · `Mensaje` · `Página de origen` · `Estatus` · `Primer contacto` · `Días para responder` · `Próximo seguimiento` · `Notas`

3. En el menú, abre **Extensiones → Apps Script**, borra lo que haya y pega el contenido de `Code.gs`. Guarda (Ctrl + S).
4. Arriba a la derecha: **Implementar → Nueva implementación**. En el engrane de "Seleccionar tipo" elige **Aplicación web** y llena:
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier usuario**
5. Clic en **Implementar** y autoriza los permisos. Google mostrará "Google no ha verificado esta app": entra en **Configuración avanzada → Ir a (nombre del proyecto)** y permite el acceso.
6. Copia la **URL de la aplicación web**. Termina en `/exec`.
7. Pruébala: ábrela en el navegador. Debe responder `{"ok":true,"mensaje":"Formulario de ToolPool activo"}`.
8. En el proyecto del sitio, crea el archivo `.env` (copia de `.env.example`) y pon la URL:

   ```
   PUBLIC_FORM_ENDPOINT=https://script.google.com/macros/s/XXXX/exec
   ```

9. Reinicia el servidor de desarrollo para que tome la variable y manda un envío de prueba desde el formulario: debe aparecer una fila nueva con folio `TP-0001` y estatus `Nuevo`.
10. Al publicar el sitio, define la misma variable `PUBLIC_FORM_ENDPOINT` en el servicio de hospedaje y vuelve a compilar.

## Al cambiar el script

Después de editar `Code.gs` en Apps Script hay que publicar una versión nueva: **Implementar → Administrar implementaciones → Editar (lápiz) → Versión: Nueva versión → Implementar**. La URL se conserva.

Si en lugar de eso creas una "Nueva implementación", la URL cambia y hay que actualizar `.env`.

## Qué llena el script

- **Folio, Fecha y hora, Nombre, WhatsApp, Tipo, Producto, Mensaje y Página de origen:** los datos del envío.
- **Estatus:** siempre `Nuevo`.
- **Días para responder:** fórmula que se calcula sola cuando se llena **Primer contacto**.
- **Primer contacto, Próximo seguimiento y Notas** se llenan a mano. El script solo escribe en Notas si un valor no cupo en su columna.

El número de WhatsApp queda como enlace: un clic abre el chat.

## Listas desplegables en la hoja

Si una columna tiene una lista desplegable (Datos → Validación de datos) con "Rechazar la entrada", Google no deja escribir un valor que no esté en la lista y responde con el error "Valor no válido – Elige una opción de la lista". Para que eso no rompa el formulario, el script revisa la lista antes de escribir. Si el valor no está, deja la celda vacía y anota el valor en **Notas** ("Revisar: Tipo: Construcción").

Para que todo quede en su columna, las listas deben incluir exactamente estos valores:

- **Tipo:** `Mantenimiento`, `Construcción`, `Rehabilitación`, `Equipamiento y área de máquinas`, `Tratamiento del agua`, `Asesoría especializada`, `Producto`
- **Estatus:** `Nuevo` (más los que uses a mano)

Para ver qué columnas tienen lista y qué valores aceptan, ejecuta `revisarHoja()` en el editor y abre el registro de ejecución.

Las columnas se buscan por su encabezado en la fila 1, así que puedes moverlas o agregar otras. Si falta un encabezado, ese dato se anota en Notas.

## AppSheet

Si el equipo usa AppSheet para dar seguimiento: en AppSheet crea la app desde esta hoja (**Create → App → Start with existing data** y elige la hoja del CRM). AppSheet lee las filas que escribe el script. Conviene que en AppSheet solo se editen estatus, primer contacto, seguimiento y notas, y que no se cambie el nombre de la pestaña ni los encabezados de la fila 1, porque el script busca las columnas por su encabezado. Si en AppSheet defines listas (Enum) para Tipo o Estatus, usa los mismos valores de la sección anterior.

## Notas

- El folio es consecutivo (`TP-0001`, `TP-0002`, …) y se calcula a partir del mayor folio de la hoja.
- El script valida que haya nombre, tipo y un WhatsApp de 10 dígitos. Si algo falta, el formulario muestra el error y ofrece escribir por WhatsApp.
- Si el campo trampa (`empresa`) llega lleno, es un bot: se responde "ok" sin guardar nada.
- La URL del script es pública (va en el código del sitio): cualquiera que la tenga puede mandar filas. El campo trampa y las validaciones frenan el spam básico, no un ataque dirigido.
- El script no usa token: como la URL es pública, un token no protegería nada.
- **Reintentos sin duplicar:** cada envío lleva un `id`. Si el navegador no alcanza a leer la respuesta y la persona reintenta con los mismos datos, el script devuelve el mismo folio en vez de crear otra fila (recuerda los envíos 6 horas).
- **Errores:** si algo falla, el formulario muestra "No pudimos guardar tus datos…" y ofrece mandar lo que escribió por WhatsApp. El detalle del error queda en Apps Script → **Ejecuciones** (menú de la izquierda).
