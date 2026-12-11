# Happy Nest: app de Android para Google Play

Juego de combinar 3 para mujeres adultas, de New Player One. Es un solo archivo HTML (`src/happy-nest.html`) empaquetado como app de Android con Capacitor.

## Qué hay aquí

| Ruta | Qué es |
|---|---|
| `entregables/happy-nest-1.0.0-vc1.aab` | **Lo que se sube a Play Console.** Versión 1.0.0, código de versión 1, firmado con la llave de subida. |
| `entregables/happy-nest-1.0.0-vc1-prueba.apk` | El mismo build en APK, para instalarlo directo en un teléfono. No se sube a Play. |
| `entregables/SHA256SUMS.txt` | Huellas de los dos archivos, para comprobar que no cambiaron. |
| `store/ficha-google-play.md` | Textos de la ficha en español e inglés, ya medidos contra los límites de Play. |
| `store/graficas/` | Ícono 512×512, gráfico de funciones 1024×500 (es y en) y 6 capturas 1080×1920. |
| `store/contenido-de-la-app.md` | Respuestas para "Contenido de la app": privacidad, anuncios, clasificación, público, seguridad de los datos. |
| `store/politica-de-privacidad.html` | Política de privacidad. Falta poner el correo de contacto y publicarla en una URL pública. |
| `store/plan-prueba-cerrada.md` | Plan de la prueba cerrada, calendario hasta producción y veredicto sobre el 31 de diciembre. |
| `signing/` | **Privado.** Llave de subida (`happy-nest-upload.jks`) y sus contraseñas (`keystore.properties`). No va al repositorio. |
| `src/happy-nest.html` | Código del juego. |
| `scripts/build_web.py` | Arma `www/` desde el código del juego en modo lanzamiento (`REL=true`). |
| `android/` | Proyecto Android (Capacitor 9, AGP 9, compileSdk y targetSdk 37, minSdk 26). |
| `store/tools/` | Scripts que generaron las capturas, las gráficas y la ficha. |

## La llave de subida (importante)

- Guarda `signing/happy-nest-upload.jks` y `signing/keystore.properties` en un lugar seguro: un gestor de contraseñas o una unidad cifrada. No los mandes por correo ni por chat y no los subas a un repositorio.
- Es la llave de **subida**. En la primera subida, Play Console activa la firma de apps de Google Play y Google guarda la llave con la que se firma lo que llega a los teléfonos.
- Si la llave de subida se pierde, se puede pedir a Google que la cambie desde Play Console (Configuración → Integridad de la app). Tarda unos días, así que mejor no perderla.
- Huella SHA-256 del certificado de subida, por si Play Console la pide o para confirmar que es la misma:
  `3E:12:63:CE:F8:A5:14:66:13:DA:44:22:21:96:76:66:75:D3:70:1A:95:B2:39:81:D6:F0:91:D0:FA:14:1B:95`

## Compilar

Necesita Node 24 o más, JDK 21 y el SDK de Android (plataforma 37, build-tools 37).

```bash
npm ci
python3 scripts/build_web.py          # arma www/ en modo lanzamiento
npx cap sync android                  # copia www/ dentro del proyecto Android
cp signing/keystore.properties android/keystore.properties   # solo la primera vez
cd android
./gradlew bundleRelease               # AAB en app/build/outputs/bundle/release/
./gradlew assembleRelease             # APK en app/build/outputs/apk/release/
```

`android/local.properties` debe apuntar al SDK (`sdk.dir=...`); Android Studio lo crea solo. En `android/keystore.properties`, `storeFile` es relativo a la carpeta `android/` (por eso apunta a `../signing/`).

## Nueva versión (por ejemplo, 1.0.1 durante la prueba)

1. Hacer los cambios en `src/happy-nest.html` y cambiar `VER='1.0.0'` por `VER='1.0.1'`.
2. En `android/app/build.gradle`, subir `versionCode` en 1 (de 1 a 2) y cambiar `versionName` a `"1.0.1"`. Play rechaza un `versionCode` que ya se usó.
3. Compilar como arriba y subir el AAB nuevo a la prueba cerrada.

## Qué se probó y qué no

- Probado en Chromium con el build de lanzamiento: carga de fuentes, botón Atrás, ningún pedido de red, ningún error de JavaScript, y el botón Copiar con y sin la API de portapapeles.
- Comprobado en el AAB y el APK: firma válida con la llave de subida, paquete `com.newplayerone.happynest`, versión 1.0.0 (1), targetSdk 37, permisos.
- **No se probó en un teléfono ni en un emulador.** Hay que pasar la lista de `store/plan-prueba-cerrada.md` en una prueba interna antes de la prueba cerrada.

## Decisiones de la versión 1.0

- **Nombre del paquete `com.newplayerone.happynest`.** No se puede cambiar después de la primera subida.
- **Sin anuncios ni compras.** El prototipo los simulaba; en la app están apagados (`REL=true`). Para agregarlos hacen falta una cuenta de AdMob y Play Billing, y hay que actualizar las declaraciones de anuncios, seguridad de los datos e ID de publicidad.
- **Sin amigas de ejemplo ni regalo de vidas entre jugadoras.** Regalar vidas de verdad necesita un servidor. En la app, el botón de WhatsApp invita a jugar y comparte frases.
- **Todo sin conexión.** Las fuentes (Fredoka, Nunito y Dancing Script, licencia OFL) vienen dentro de la app.
