# Happy Nest: respuestas para "Contenido de la app" (Play Console)

Respuestas para la versión 1.0.0 (código de versión 1), que corresponden a lo que hace este build. En Play Console están en **Política y programas → Contenido de la app**. Los nombres exactos de los botones pueden cambiar un poco con el tiempo; el sentido de cada respuesta no.

Si una versión futura agrega anuncios, compras, cuentas, estadísticas o cualquier SDK de terceros, **hay que volver a responder** las secciones marcadas con (*) antes de subirla.

## Qué hace la app (base de todas las respuestas)

- Juego sin conexión. No hay servidor, cuentas, anuncios, compras ni estadísticas, y no incluye SDK de terceros.
- El progreso (niveles, monedas, frases, decoración) se guarda solo en el teléfono (almacenamiento local del WebView).
- Lo único que sale del juego es lo que la usuaria decide compartir: el botón de WhatsApp abre un enlace `https://wa.me/?text=...` con una frase del juego, y el botón Copiar pone esa frase en el portapapeles. El juego no envía nada por su cuenta.
- La prueba en navegador del build de lanzamiento registró **cero peticiones de red** (las fuentes vienen dentro de la app).
- Permisos del manifiesto: `INTERNET` (viene de la plantilla de Capacitor; el juego no lo usa) y un permiso interno de AndroidX (`DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION`), que no lleva a ninguna declaración. No pide ubicación, cámara, contactos, micrófono ni almacenamiento, y no declara `AD_ID`.

## Respuestas

| Sección | Respuesta |
|---|---|
| **Política de privacidad** | URL pública donde publiques `store/politica-de-privacidad.html`, después de reemplazar `[correo de contacto del estudio]`. Debe ser una página web (no un PDF), sin login y accesible desde cualquier país. Sirve GitHub Pages, Google Sites o el sitio del estudio. |
| **Acceso a la app** | "Todas las funciones están disponibles sin restricciones de acceso". No hay login ni contenido bloqueado. |
| **Anuncios** (*) | "No, mi app no contiene anuncios". |
| **Clasificación del contenido** | Cuestionario IARC: ver la sección de abajo. Resultado esperado: apta para todo público (ESRB Everyone, PEGI 3, ClassInd L o equivalentes). |
| **Público objetivo y contenido** | Edad objetivo: **solo 18 años o más**. Ver la nota de abajo. |
| **Seguridad de los datos** (*) | "¿Tu app recopila o comparte alguno de los tipos de datos de usuario obligatorios?" → **No**. Con eso la sección queda en "No se recopilan datos" y "No se comparten datos con terceros". Ver la nota de abajo. |
| **ID de publicidad** (*) | "¿Tu app usa un ID de publicidad?" → **No**. |
| **Apps gubernamentales** | No. |
| **Funciones financieras** | "Mi app no ofrece ninguna de estas funciones financieras". |
| **Apps de salud** | "Mi app no tiene funciones relacionadas con la salud". |
| **Apps de noticias** | No es una app de noticias. |
| **Permisos sensibles** | No aplica: no usa permisos que requieran declaración. |

### Cuestionario de clasificación (IARC)

- **Correo:** el de contacto del estudio (IARC envía ahí el certificado).
- **Categoría:** Juego.
- **Violencia, miedo, sexualidad, lenguaje grosero, drogas, alcohol, tabaco, humor crudo:** No en todas.
- **Juegos de apuestas o apuestas simuladas:** **No**. El juego tiene una ruleta diaria gratis y cofres que dan monedas del juego, pero no se apuesta nada, no hay juego de casino y no se puede comprar con dinero real. Si el cuestionario pregunta específicamente por "recompensas aleatorias" que se compran con dinero real, la respuesta también es No.
- **Interacción entre usuarios** (chat, contenido generado por usuarios, comunicación con desconocidos): **No**. Compartir una frase por WhatsApp abre otra app elegida por la usuaria; dentro del juego no hay comunicación entre personas.
- **Comparte la ubicación del usuario:** No.
- **Compras digitales:** No.
- **Navegador web o buscador sin restricciones:** No.

### Público objetivo: notas

- El juego está pensado para mujeres adultas. Marcar solo **18+** deja la app fuera del programa de Familias y de sus requisitos extra (SDK certificados, anuncios para niños, etc.).
- Si la consola pregunta si la ficha "podría atraer a niños sin querer", la respuesta es **No**, explicando que el público son mujeres adultas: textos, frases y temas (recetas de la abuela, tejido, decorar la casa) están dirigidos a adultas. Los colores pastel y los dibujos pueden hacer que Google lo revise con más cuidado; si pide cambios en la ficha, se ajustan los textos o las imágenes.

### Seguridad de los datos: notas

- Para Google, "recopilar" significa que la app envía datos fuera del teléfono. Este build no lo hace, así que la respuesta es No.
- La copia de seguridad automática de Android (`allowBackup="true"`) la hace el sistema en la cuenta de Google de la usuaria, que ella controla desde Ajustes; el estudio no recibe nada. La política de privacidad lo explica.
- No hay cuentas, así que la pregunta de "eliminar la cuenta" no aplica. El progreso se borra en Ajustes → Reiniciar progreso o desinstalando la app.

## Configuración de la ficha (Presencia en Google Play / Configuración de la tienda)

| Campo | Valor |
|---|---|
| App o juego | Juego |
| Categoría | Puzles |
| Gratis o pagada | Gratis (después no se puede pasar a pagada) |
| Correo de contacto | El del estudio (es obligatorio y se muestra en la ficha) |
| Sitio web y teléfono | Opcionales |
| Países | Recomendado para empezar: todos los países de Latinoamérica, España y Estados Unidos. Se pueden agregar más después sin otra revisión de contenido. |
| Textos y gráficas | `store/ficha-google-play.md` y `store/graficas/` |
