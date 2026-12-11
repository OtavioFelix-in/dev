"""Gera as imagens de prévia do README (assets/readme/preview.jpg e preview-en.jpg):
a home e a página de projetos no desktop e a home no celular, sobre fundo bege.
Precisa do site rodando em http://localhost:8765 (python -m http.server 8765 na raiz do projeto).
Uso: python ferramentas/gerar-preview.py
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter
from playwright.sync_api import sync_playwright

RAIZ = Path(__file__).resolve().parent.parent
BASE = "http://localhost:8765/"
LARG, ALT = 1680, 900


def capturar(browser, lang, tema, w, h, pagina="index.html"):
    ctx = browser.new_context(viewport={"width": w, "height": h}, device_scale_factor=1.5)
    ctx.add_init_script(f"localStorage.setItem('of-lang','{lang}'); localStorage.setItem('of-theme','{tema}');")
    pg = ctx.new_page()
    pg.goto(BASE + pagina + "?preview", wait_until="networkidle")
    pg.wait_for_timeout(1800)
    caminho = RAIZ / "assets" / "readme" / f"_tmp_{lang}_{tema}_{w}.png"
    pg.screenshot(path=str(caminho))
    ctx.close()
    im = Image.open(caminho).convert("RGB")
    caminho.unlink()
    return im


def arredondar(im, raio):
    mascara = Image.new("L", im.size, 0)
    ImageDraw.Draw(mascara).rounded_rectangle((0, 0, im.size[0] - 1, im.size[1] - 1), raio, fill=255)
    saida = im.convert("RGBA")
    saida.putalpha(mascara)
    return saida


def sombra(tela, caixa, raio=26, desloc=18, opac=80):
    s = Image.new("RGBA", tela.size, (0, 0, 0, 0))
    x, y, w, h = caixa
    ImageDraw.Draw(s).rounded_rectangle((x, y + desloc, x + w, y + h + desloc), 22, fill=(90, 55, 25, opac))
    tela.alpha_composite(s.filter(ImageFilter.GaussianBlur(raio)))


def fundo():
    base = Image.new("RGB", (LARG, ALT))
    d = ImageDraw.Draw(base)
    for y in range(ALT):
        t = y / ALT
        d.line([(0, y), (LARG, y)], fill=(int(250 - 12 * t), int(241 - 22 * t), int(226 - 34 * t)))
    return base.convert("RGBA")


def compor(lang, destino):
    with sync_playwright() as p:
        b = p.chromium.launch(channel="chrome")
        claro = capturar(b, lang, "light", 1280, 800)
        projetos = capturar(b, lang, "light", 1280, 800, "projetos.html")
        cel = capturar(b, lang, "light", 390, 844)
        b.close()
    tela = fundo()
    # home ao fundo, página de projetos à frente, celular à direita
    a = arredondar(claro.resize((900, 562), Image.LANCZOS), 18)
    sombra(tela, (50, 70, 900, 562)); tela.alpha_composite(a, (50, 70))
    e = arredondar(projetos.resize((900, 562), Image.LANCZOS), 18)
    sombra(tela, (500, 262, 900, 562)); tela.alpha_composite(e, (500, 262))
    c = cel.resize((300, int(300 * 844 / 390)), Image.LANCZOS)
    moldura = Image.new("RGBA", (c.width + 24, c.height + 24), (0, 0, 0, 0))
    ImageDraw.Draw(moldura).rounded_rectangle((0, 0, moldura.width - 1, moldura.height - 1), 44, fill=(26, 20, 16, 255))
    moldura.alpha_composite(arredondar(c, 34), (12, 12))
    sombra(tela, (1320, 150, moldura.width, moldura.height))
    tela.alpha_composite(moldura, (1320, 150))
    tela.convert("RGB").save(destino, quality=90, optimize=True)
    print(destino.name, tela.size)


compor("pt", RAIZ / "assets" / "readme" / "preview.jpg")
compor("en", RAIZ / "assets" / "readme" / "preview-en.jpg")
