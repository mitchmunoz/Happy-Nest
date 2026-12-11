# Happy Nest: plan de prueba cerrada y llegada a producción

Hoy es el viernes 11 de diciembre de 2026. Meta pedida: estar en producción en Google Play antes del 31 de diciembre.

## Veredicto

**Con una cuenta de desarrollador personal creada después del 13 de noviembre de 2023, el 31 de diciembre no se alcanza de forma realista.** La fecha realista para estar en producción es **entre el 6 y el 12 de enero de 2027**.

Por qué: a esas cuentas Google les exige una prueba cerrada con **al menos 12 verificadores inscritos durante 14 días seguidos** antes de poder *solicitar* el acceso a producción. Después, Google revisa esa solicitud (normalmente en 7 días o menos) y luego revisa la versión de producción. Los 14 días no se pueden acortar y solo empiezan a contar cuando la prueba cerrada ya está aprobada y las verificadoras se inscribieron.

- **Mejor caso posible:** en vivo el 30 o 31 de diciembre. Exige que Google apruebe tres revisiones en un día cada una, en plena semana de Navidad. No conviene planificar con eso.
- **Si Google rechaza la solicitud de producción** (pasa cuando las verificadoras casi no juegan), hay que repetir 14 días de prueba: la salida pasa a fines de enero.
- **Si la cuenta de desarrollador todavía no existe o no está verificada**, sumar los días de verificación de identidad y del dispositivo Android: tampoco hay forma de llegar al 31.

**El 31 sí se puede alcanzar** solo si la cuenta está exenta del requisito de 12 verificadores y 14 días: una cuenta de **organización**, o una cuenta **personal creada antes del 13 de noviembre de 2023**. Ver el plan B. Pasar ahora a una cuenta de organización no ayuda, porque su verificación (número D-U-N-S y documentos) tarda días o semanas.

**Cómo saberlo hoy:** al crear la app en Play Console, mira el Panel. Si aparece la tarea de prueba cerrada con "12 verificadores" y "14 días" y un botón para *solicitar acceso a producción*, aplica el requisito (plan A). Si deja crear una versión de producción directamente, la cuenta está exenta (plan B). El tipo de cuenta se ve en Configuración → Cuenta de desarrollador.

## Calendario

### Plan A: cuenta personal nueva (lo más probable)

| Fecha | Qué pasa | Quién |
|---|---|---|
| Vie 11 – sáb 12 dic | Crear la app, completar Contenido de la app y la ficha, subir el AAB a **prueba interna** y probar en un teléfono propio. Crear la **prueba cerrada** con la lista de verificadoras y enviarla a revisión. | Estudio |
| Sáb 12 – mié 16 dic | Google revisa la prueba cerrada (la primera revisión de una app nueva suele tardar más). | Google |
| El mismo día de la aprobación | Mandar el enlace por WhatsApp y confirmar que **al menos 12** se inscribieron (mejor 15 o más). | Estudio |
| Desde la inscripción, 14 días | Las verificadoras juegan. Día 3: primer recordatorio y primeras opiniones. Día 7: publicar la 1.0.1 con arreglos en la prueba cerrada. Día 10: segundo recordatorio y formulario. | Verificadoras y estudio |
| Lun 28 – jue 31 dic | Se cumplen los 14 días (si se inscribieron entre el 14 y el 17). **Solicitar acceso a producción** desde el Panel con las respuestas de abajo. | Estudio |
| Hasta 7 días después | Google responde la solicitud: aprox. **4 al 7 de enero**. | Google |
| Al aprobarse | Crear la versión de producción (el mismo AAB de la prueba o el último) y enviarla a revisión. | Estudio |
| **6 al 12 de enero de 2027** | Revisión de producción y publicación. | Google |

Mejor caso, como referencia: prueba aprobada el sáb 12 y 12 inscritas ese día; 14 días cumplidos el vie 25; solicitud el sáb 26; respuesta el 27 o 28; revisión de producción el 29 o 30. En vivo el 30 o 31 de diciembre solo si todo eso pasa sin un día de espera.

### Plan B: cuenta exenta (organización o personal anterior al 13 de noviembre de 2023)

| Fecha | Qué pasa |
|---|---|
| Vie 11 – sáb 12 dic | Igual que en el plan A: crear la app, prueba interna, enviar la prueba cerrada. |
| Lun 14 – jue 17 dic | Prueba cerrada corta con 10 a 20 verificadoras. Aquí no se exige un mínimo de verificadoras ni de días: sirve para encontrar errores. |
| **Vie 18 dic** (ideal) | Enviar la versión de producción a revisión. La revisión puede tardar hasta 7 días y en Navidad va más lenta. |
| Lun 21 – mar 22 dic | **Fecha límite** para enviarla con alguna posibilidad de llegar al 31. Después de eso, depende de suerte. |
| Antes del 25 dic (si se envió el 18) | App publicada. Con "publicación administrada" (Resumen de publicación) se puede elegir el momento exacto en que sale. |

## Antes de la prueba cerrada: prueba interna (hoy)

No pude probar el build en un teléfono ni en un emulador (este entorno no tiene virtualización). La prueba interna no pasa por la revisión completa y queda disponible en minutos, así que sirve para revisarlo hoy mismo.

1. Play Console → Pruebas → **Prueba interna** → crear versión → subir `entregables/happy-nest-1.0.0-vc1.aab`. La primera vez la consola activa la **firma de apps de Google Play**: acéptala (la llave de `signing/` es solo la de *subida*).
2. Agregar tu correo como verificador, abrir el enlace desde el teléfono e instalar.
3. Revisar:
   - [ ] Pantalla de inicio con Lulú y luego el menú, sin pantalla blanca.
   - [ ] Fuentes correctas (títulos redondeados y letra cursiva en las frases).
   - [ ] Jugar los niveles 1 a 3: tutorial, sonido y música.
   - [ ] Botón Atrás: en un nivel abre la pausa, en la tienda vuelve al mapa y en el mapa sale de la app. Al volver a abrir, sigue donde estaba.
   - [ ] Cerrar la app por completo y abrirla: el progreso sigue ahí.
   - [ ] Frases: el botón WhatsApp abre WhatsApp con la frase; Copiar muestra "Frase copiada" y la frase se puede pegar.
   - [ ] Girar el teléfono: el juego se queda en vertical.
   - [ ] Nada queda tapado por la barra de estado, la cámara o la barra de gestos.
   - [ ] En modo avión, el juego funciona igual.
   - [ ] Ajustes → Reiniciar progreso funciona.

`entregables/happy-nest-1.0.0-vc1-prueba.apk` es el mismo build en APK, firmado con la llave de subida, para instalarlo directo en un teléfono si hace falta (no se sube a Play).

## Reclutar verificadoras

- **Cuántas:** 20 invitadas para tener al menos 15 inscritas. El mínimo es 12 inscritas *todo el tiempo* durante 14 días: si alguien sale del programa y quedan menos de 12, el conteo puede reiniciarse.
- **Quiénes:** personas reales del público del juego (mamás, tías, abuelas, amigas, compañeras de trabajo y sus familias). Que jueguen de verdad importa para la solicitud de producción. No usar servicios que venden verificadores o cuentas falsas: Google lo detecta y puede rechazar la solicitud o suspender la cuenta.
- **Qué necesitan:** un teléfono Android y una cuenta de Google (Gmail). El correo de la lista debe ser **el mismo con el que usan Play Store en su teléfono**.
- **Lista en la consola:** Pruebas → Prueba cerrada → Verificadores → "Crear lista de correo" con los 20 correos. Para muchas personas que entran y salen, un Grupo de Google es más cómodo.
- **Comentarios:** un formulario corto (Google Forms) con 5 preguntas, y además lo que manden por WhatsApp. Anotar todo en una planilla con fecha: sirve para la solicitud.

### Mensaje para invitar (WhatsApp)

```
¡Hola! Estoy por lanzar Happy Nest, un juego tranquilo de juntar piezas, con frases lindas y una casita para decorar. ¿Me ayudas a probarlo antes de que salga? Son 2 semanas, jugando un ratito cuando quieras.

Necesito el correo Gmail que usas en Play Store en tu teléfono Android, para agregarte a la lista. Cuando esté lista te mando el enlace.

¡Gracias!
```

### Mensaje con el enlace (el día que se aprueba la prueba)

```
¡Ya está! Para entrar a la prueba de Happy Nest:

1. Abre este enlace desde tu teléfono: [enlace de inscripción de la prueba cerrada]
2. Toca "Convertirse en verificador".
3. Toca "Descargar en Google Play" e instala el juego.

Muy importante: no salgas de la prueba ni desinstales el juego durante 2 semanas, hasta el [fecha del día 14]. Juega cuando quieras, aunque sea unos minutos; si puedes, abre el regalo diario todos los días.

Cualquier cosa rara que veas (algo que no se entiende, un error, algo muy difícil), cuéntame por aquí o en este formulario: [enlace del formulario]. ¡Gracias!
```

### Formulario de comentarios (5 preguntas)

1. ¿Hasta qué nivel llegaste?
2. Del 1 al 5, ¿qué tan fácil fue entender cómo se juega?
3. ¿Hubo algo que no se viera bien, se trabara o te sacara del juego?
4. ¿Qué es lo que más te gustó? ¿Y lo que menos?
5. ¿Compartiste alguna frase? ¿Con quién?

## Durante los 14 días

- **Todos los días (2 minutos):** en el Panel, revisar cuántas verificadoras están inscritas y cuántos días lleva la prueba. En Calidad → Android vitals, revisar si hay fallos o "la app no responde".
- **Día 3:** recordatorio por WhatsApp y pedir la primera opinión.
- **Día 7:** publicar la **1.0.1** en la prueba cerrada con lo que hayan reportado (ver README → "Nueva versión"). Aunque los cambios sean pequeños, muestra a Google que la prueba sirvió.
- **Día 10:** segundo recordatorio y pedir que llenen el formulario.
- **Día 14 o 15:** confirmar en el Panel que se cumplió el requisito y solicitar el acceso a producción.

## Borrador de respuestas para "Solicitar acceso a producción"

Google pregunta por la prueba, por la app y por si está lista. Reemplaza lo que está entre corchetes con datos reales: inventarlos es causa de rechazo. Se puede responder en español.

**Sobre la prueba cerrada**

- *¿Cómo reclutaste a los verificadores?* "Invitamos personalmente por WhatsApp a [N] personas de nuestro público objetivo: mujeres adultas, sobre todo de 45 años o más, entre familiares, amigas y conocidas del equipo. [N] se inscribieron y se mantuvieron inscritas los 14 días."
- *¿Qué tan fácil fue reclutarlos?* "[Fácil o difícil, y por qué. Por ejemplo: a varias personas hubo que ayudarlas a encontrar el correo de su cuenta de Google.]"
- *Describe la participación de los verificadores.* "[N] de [N] jugaron en varios días distintos; en promedio llegaron al nivel [N] y [N] llegaron al segundo mundo (nivel 51). Mandamos recordatorios los días 3 y 10."
- *Resume los comentarios y cómo los recogiste.* "Por un formulario de Google y por WhatsApp. Lo más comentado: [1], [2], [3]."

**Sobre la app**

- *¿Quién es el público objetivo?* "Mujeres adultas de Latinoamérica que buscan un juego tranquilo y fácil de entender, sin presión de tiempo y sin anuncios."
- *¿Qué valor aporta?* "Un juego de combinar 3 relajante, sin conexión y sin anuncios ni compras, con frases positivas para compartir con amigas y cuatro mundos temáticos (jardín, recetas, tejido y manualidades) pensados para ese público."
- *¿Cuántas instalaciones esperas el primer año?* "[Rango realista que elija el estudio.]"

**Preparación para producción**

- *¿Qué cambiaste según lo aprendido en la prueba?* "En la versión 1.0.1: [cambios reales]."
- *¿Cómo decidiste que está lista?* "Sin fallos en Android vitals durante la prueba, los problemas reportados quedaron resueltos en la 1.0.1, y [N] verificadoras siguieron jugando después de la primera semana."

## Fuentes

Las páginas de ayuda de Google no se pudieron abrir desde este entorno (el acceso a support.google.com y play.google.com está bloqueado), así que los requisitos salen de búsquedas web. Conviene confirmarlos en Play Console:

- Requisitos de prueba para cuentas personales nuevas: https://support.google.com/googleplay/android-developer/answer/14151465
- Resumen del requisito de 12 verificadores: https://www.choicely.com/blog/google-play-12-tester-rule
- Nivel de API objetivo (las apps nuevas necesitan API 36 o más desde el 31 de agosto de 2026; este build usa 37): https://developer.android.com/google/play/requirements/target-sdk
- Requisito de nivel de API objetivo en la ayuda de Play Console: https://support.google.com/googleplay/android-developer/answer/11926878
- Tiempos de revisión en 2026: https://12testerhive.com/blog/google-play-app-review-time-how-long-2026
- Lentitud de las revisiones en fiestas de fin de año: https://asoagency.io/blogs/holiday-aso-q4-playbook
