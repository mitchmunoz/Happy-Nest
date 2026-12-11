"""Builds www/ (the web part of the Android app) from the prototype.

- Reads src/happy-nest.html (the game: one HTML file, the same code as the claude.ai prototype).
  Another file can be passed as the first argument.
- Turns on the release switch (REL=true): no simulated ads or purchases, no review mode, no example friends.
- Replaces Google Fonts with fonts bundled in the app (works offline, sends nothing to third parties).

Usage: python3 scripts/build_web.py [path/to/game.html]
"""
import pathlib, re, shutil

ROOT = pathlib.Path(__file__).resolve().parent.parent
import sys
SRC = pathlib.Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else ROOT / 'src' / 'happy-nest.html'
WWW = ROOT / 'www'
FS = ROOT / 'node_modules' / '@fontsource'

FONTS = [  # (family, package, weights)
    ('Fredoka', 'fredoka', [500, 600, 700]),
    ('Nunito', 'nunito', [700, 800, 900]),
    ('Dancing Script', 'dancing-script', [600, 700]),
]


def must_replace(text, old, new):
    if text.count(old) != 1:
        raise SystemExit(f'Expected exactly one match for: {old[:70]!r} (found {text.count(old)})')
    return text.replace(old, new)


def main():
    html = SRC.read_text(encoding='utf-8')
    html = must_replace(html, "const REL=false,", "const REL=true,")
    html = must_replace(html, '<link rel="preconnect" href="https://fonts.googleapis.com">\n', '')
    html = re.sub(r'<link href="https://fonts\.googleapis\.com/css2\?[^"]*" rel="stylesheet">',
                  '<link href="fonts/fonts.css" rel="stylesheet">', html, count=1)
    html = re.sub(r'<meta name="claude:search"[^>]*>\n?', '', html, count=1)
    if 'googleapis' in html or 'gstatic' in html:
        raise SystemExit('An external font reference is still in the page')

    if WWW.exists():
        shutil.rmtree(WWW)
    (WWW / 'fonts').mkdir(parents=True)
    (WWW / 'index.html').write_text(html, encoding='utf-8')

    css = []
    for family, pkg, weights in FONTS:
        for w in weights:
            name = f'{pkg}-latin-{w}-normal.woff2'
            shutil.copy(FS / pkg / 'files' / name, WWW / 'fonts' / name)
            css.append(f"@font-face{{font-family:'{family}';font-style:normal;font-weight:{w};"
                       f"font-display:swap;src:url({name}) format('woff2')}}")
        shutil.copy(FS / pkg / 'LICENSE', WWW / 'fonts' / f'LICENSE-{pkg}.txt')
    (WWW / 'fonts' / 'fonts.css').write_text('\n'.join(css) + '\n', encoding='utf-8')
    print('www/ built from', SRC)


if __name__ == '__main__':
    main()
