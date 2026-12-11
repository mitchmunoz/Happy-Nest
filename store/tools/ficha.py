"""Textos de la ficha de Google Play de Happy Nest, con los límites de Play comprobados.
Uso: python3 store/tools/ficha.py  -> store/ficha-google-play.md
"""
import pathlib

LIMITS = {'title': 30, 'short': 80, 'full': 4000, 'notes': 500}

ES = dict(
    title='Happy Nest: Junta y Relájate',
    short='Junta piezas sin apuro, gana frases lindas y decora tu casa en 4 mundos.',
    full='''Happy Nest es un juego tranquilo de juntar piezas iguales, con colores suaves, música relajante y niveles fáciles de entender. Juega a tu ritmo, sin apuro y sin complicaciones.

JUNTA 3 Y RELÁJATE
Desliza una pieza hacia su vecina y junta 3 o más iguales. Si un nivel se pone difícil, el juego te regala movimientos extra. Y si te quedas pensando, te muestra una pista.

PODERES QUE AYUDAN
• Rayo de sol: junta 4 en línea y limpia toda una fila o columna.
• Ramo mágico: junta en forma de L o de T y despeja todo a su alrededor.
• Arcoíris: junta 5 en línea y se lleva todas las piezas de un color.
Combina dos poderes para un efecto todavía más grande.

CUATRO MUNDOS
Cada 50 niveles cambia el tema, con piezas, tablero y música nuevos:
• El jardín: flores, gotas y tréboles.
• Recetas de la abuela: tomates, limones, tacitas y conchas.
• Tejido con amor: ovillos, calcetines, guantes y botones.
• Manualidades: moños, crayones, globos y rompecabezas.

FRASES LINDAS PARA COMPARTIR
Cada 2 niveles ganas una frase nueva para tu álbum. Mándala a tus amigas por WhatsApp o cópiala para compartirla donde quieras. Hay una frase distinta cada día.

DECORA TU CASA
Usa las estrellas que ganas para arreglar el jardín, la cocina, el rincón de tejer y el taller de manualidades.

UN DETALLE CADA DÍA
Regalo diario, un giro gratis en la ruleta de premios y cofres en el camino.

PENSADO PARA TU COMODIDAD
Botones grandes, opción de letra más grande, música suave que puedes apagar y una guía de trucos siempre a mano.

Juega sin conexión y sin crear cuenta: tu progreso se guarda en tu teléfono.''',
    notes='Primera versión de Happy Nest. ¡Gracias por probarla! Cuéntanos qué te gustó y qué mejorarías.',
)

EN = dict(
    title='Happy Nest: Match & Relax',
    short='Match pieces at your own pace, collect lovely quotes and decorate your home.',
    full='''Happy Nest is a calm match-3 puzzle game with soft colors, relaxing music and levels that are easy to understand. Play at your own pace, with no rush.

Note: the game is in Spanish.

MATCH 3 AND RELAX
Swap a piece with its neighbor to match 3 or more. If a level gets hard, the game gives you extra moves. If you stop to think, it shows you a hint.

HELPFUL POWERS
• Sunbeam: match 4 in a row to clear a whole row or column.
• Magic bouquet: match in an L or T shape to clear everything around it.
• Rainbow: match 5 in a row to remove every piece of one color.
Combine two powers for an even bigger effect.

FOUR WORLDS
Every 50 levels the theme changes, with new pieces, board and music: the garden, grandma's recipes, knitting with love and crafts.

LOVELY QUOTES TO SHARE
Every 2 levels you earn a new quote for your album. Send it to your friends on WhatsApp or copy it to share anywhere.

DECORATE YOUR HOME
Use the stars you earn to fix up the garden, the kitchen, the knitting corner and the craft room.

A LITTLE GIFT EVERY DAY
Daily gift, a free spin of the prize wheel and chests along the way.

MADE FOR YOUR COMFORT
Big buttons, a larger text option, soft music you can turn off and a guide with tips.

Play offline, no account needed: your progress is saved on your phone.''',
    notes='First version of Happy Nest. Thank you for testing it! Tell us what you liked and what you would improve.',
)


def check(lang, d):
    rows = []
    for k, lim in [('title', LIMITS['title']), ('short', LIMITS['short']), ('full', LIMITS['full']), ('notes', LIMITS['notes'])]:
        n = len(d[k])
        assert n <= lim, f'{lang} {k}: {n} > {lim}'
        rows.append(f'| {k} | {n} / {lim} |')
    return rows


def main():
    out = pathlib.Path(__file__).resolve().parent.parent / 'ficha-google-play.md'
    es_rows, en_rows = check('es', ES), check('en', EN)
    md = f"""# Happy Nest: ficha de Google Play

Textos listos para copiar en Play Console. Generados y medidos con `store/tools/ficha.py` (si cambias algo, vuelve a correrlo: comprueba los límites).

## Datos de la app

| Campo | Valor |
|---|---|
| Nombre de la app | Happy Nest |
| Nombre del paquete | `com.newplayerone.happynest` (no se puede cambiar después de la primera subida) |
| Idioma predeterminado | Español (Latinoamérica), `es-419` |
| Traducción opcional | Inglés (EE. UU.), `en-US` |
| App o juego | Juego |
| Gratis o pagada | Gratis (después no se puede pasar a pagada) |
| Categoría | Puzles |
| Etiquetas sugeridas | Combinar 3, Casual, Relajante, Sin conexión, Un jugador (elige entre las que ofrezca la consola) |
| Correo de contacto | El del estudio (obligatorio y público) |
| Sitio web | Opcional |
| Política de privacidad | URL pública donde publiques `politica-de-privacidad.html` (obligatoria) |
| Versión | 1.0.0 (código de versión 1) |

## Español (Latinoamérica), es-419

**Nombre de la app ({len(ES['title'])}/30)**

```
{ES['title']}
```

**Descripción breve ({len(ES['short'])}/80)**

```
{ES['short']}
```

**Descripción completa ({len(ES['full'])}/4000)**

```
{ES['full']}
```

**Notas de la versión 1.0.0 ({len(ES['notes'])}/500)**

```
{ES['notes']}
```

## Inglés (EE. UU.), en-US (opcional)

El juego solo está en español: por eso la descripción en inglés lo avisa, y las capturas se suben solo en la ficha en español (Play las usa para todos los idiomas que no tengan las suyas).

**App name ({len(EN['title'])}/30)**

```
{EN['title']}
```

**Short description ({len(EN['short'])}/80)**

```
{EN['short']}
```

**Full description ({len(EN['full'])}/4000)**

```
{EN['full']}
```

**Release notes ({len(EN['notes'])}/500)**

```
{EN['notes']}
```

## Gráficas (carpeta `graficas/`)

| Pieza | Archivo | Requisito de Play |
|---|---|---|
| Ícono | `np1_happy-nest_icono-play_512x512.png` | 512×512 PNG, máx. 1 MB |
| Gráfico de funciones (es) | `np1_happy-nest_feature-graphic_1024x500_es.png` | 1024×500, JPG o PNG de 24 bits sin transparencia |
| Gráfico de funciones (en) | `np1_happy-nest_feature-graphic_1024x500_en.png` | ídem, para la ficha en inglés |
| Capturas de teléfono (6) | `np1_happy-nest_captura-1…6_1080x1920_es.png` | 2 a 8 capturas, 9:16, lados entre 320 y 3840 px; Play recomienda al menos 4 de 1080 px o más |

Orden sugerido de las capturas: 1 (jugar), 2 (cocina), 3 (cuatro mundos), 4 (frases), 5 (decorar), 6 (tejido).

## Revisión de los límites

| Español | |
|---|---|
{chr(10).join(es_rows)}

| Inglés | |
|---|---|
{chr(10).join(en_rows)}
"""
    out.write_text(md, encoding='utf-8')
    print('ok', out)


if __name__ == '__main__':
    main()
