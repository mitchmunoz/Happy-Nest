# np1.py — generador de piezas New Player One (SVG -> PNG)
# Copia del generador de la habilidad np1-brand-assets, con la ficha de Happy Nest agregada a GAMES.
# En este entorno no hay rsvg-convert: las piezas de Happy Nest se renderizan con Chromium (make_assets.js),
# y de aquí solo se usa emblem() para la firma del estudio (export_emblem al final).
import base64, subprocess, html
F = "system-ui,-apple-system,Segoe UI,Roboto,DejaVu Sans,sans-serif"
C = dict(ground="#000000", surface="#0b1020", ink="#ffffff", muted="#9aa4c7", cyan="#00e5ff",
         violet="#7c4dff", pink="#ff4081", red="#ff1744", gold="#ffe14d", orange="#ff6d00")
GAMES = {
 "santa-maze-run": dict(name=["SANTA", "MAZE RUN"], bg="#0a1a14", glow="#46105a", accent="#ffd34d", second="#e53935",
    font="Impact,Arial Black,DejaVu Sans,sans-serif", logo=["#fffbe0", "#ffe14d", "#ff9800", "#e01b00"], stroke="#2a0700"),
 "towrix": dict(name=["TOWRIX"], bg="#12081f", glow="#2a1440", accent="#c6ff00", second="#ff2d95",
    font="Bungee,Impact,Arial Black,DejaVu Sans,sans-serif", logo=["#f4ffb0", "#c6ff00", "#8bc34a"], stroke="#1a1026"),
 # Ficha nueva (propuesta): mundo claro y pastel del juego. Acento #c2386a = 4.71:1 sobre #fff1f6.
 # Logo: "Happy" blanco con contorno #d94f7d y "Nest" #fff3b0 con contorno #d98c0b, en Fredoka 700 (OFL).
 # Motivos: jardín, flores, Lulú (gatita mascota), piezas de los 4 mundos. Frase: Junta · Relájate · Sonríe.
 "happy-nest": dict(name=["HAPPY", "NEST"], bg="#fff1f6", glow="#ffd3e2", accent="#c2386a", second="#4cc96e",
    font="Fredoka,Nunito,DejaVu Sans,sans-serif", logo=["#ffffff", "#fff3b0"], stroke="#d94f7d"),
}
DEFS = ('<linearGradient id="npg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00e5ff"/><stop offset="1" stop-color="#7c4dff"/></linearGradient>'
 '<linearGradient id="npg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe14d"/><stop offset="1" stop-color="#ff6d00"/></linearGradient>'
 '<linearGradient id="npname" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#00e5ff"/><stop offset=".55" stop-color="#7c4dff"/><stop offset="1" stop-color="#ff4081"/></linearGradient>')
esc = html.escape

def fit(txt, max_w, size, k=0.68, ls=0.0):
    """Baja el tamaño hasta que el texto quepa en max_w (k = ancho medio por letra en 900 itálica)."""
    need = len(txt) * size * (k + ls)
    return size if need <= max_w else int(size * max_w / need)

def emblem(x, y, s, one=True):
    one_svg = ('<circle cx="88" cy="88" r="15" fill="#ff1744" stroke="#0b1020" stroke-width="3"/>'
      f'<text x="88" y="94" text-anchor="middle" font-family="{F}" font-size="18" font-weight="900" fill="#fff">1</text>') if one and s >= 48 else ""
    return (f'<g transform="translate({x},{y}) scale({s/120:.4f})"><polygon points="60,5 109,32 109,88 60,115 11,88 11,32" fill="#0b1020" stroke="url(#npg1)" stroke-width="6"/>'
      f'<polygon points="44,34 44,86 88,60" fill="url(#npg2)"/>{one_svg}</g>')

def endorse(w, h, m, corner="br"):
    """Firma del estudio para piezas N3: emblema pequeño en una esquina."""
    s = round(min(w, h) * .09); x = w - m - s if "r" in corner else m; y = h - m - s if "b" in corner else m
    return emblem(x, y, s)

def export_emblem(path, size=120, one=True):
    """Emblema suelto (con su zona de respeto fuera del archivo) para incrustarlo en piezas HTML."""
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}" viewBox="0 0 {size} {size}">'
           f'<defs>{DEFS}</defs>{emblem(0, 0, size, one)}</svg>')
    open(path, "w").write(svg)
    return path

if __name__ == "__main__":
    import os
    here = os.path.dirname(os.path.abspath(__file__))
    print(export_emblem(os.path.join(here, "np1-emblem.svg"), 120, True))
    print(export_emblem(os.path.join(here, "np1-emblem-small.svg"), 46, False))
