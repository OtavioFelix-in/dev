"""Refaz as imagens fixas (poster dos vídeos) dos projetos em 2560x1600 (tela a 2x).
Uso: python ferramentas/fotografar-capas.py            -> todas
     python ferramentas/fotografar-capas.py studify    -> só uma
(Prumo e Commit English têm script próprio: fotografar-prumo.py e fotografar-commit-english.py.)
"""
import sys
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

RAIZ = Path(__file__).resolve().parent.parent
SAIDA = RAIZ / "assets" / "projetos"

SITES = {
    "meu-bolso": "https://otaviofelix-in.github.io/MeuBolso-Site/",
    "studify": "https://otaviofelix-in.github.io/Studify-Site/",
    "mentes-do-software": "https://otaviofelix-in.github.io/Mentes-do-Software/",
    "bolsoestagio": "https://otaviofelix-in.github.io/projeto-devFest/",
    "offpilot": (RAIZ / "ferramentas" / "offpilot" / "capa-estatica.html").as_uri(),
}
NOMES = {"meu-bolso": "meu-bolso.jpg", "studify": "studify.jpg", "mentes-do-software": "mentes-do-software.jpg",
         "bolsoestagio": "bolsoestagio.jpg", "offpilot": "offpilot-capa.png"}

alvo = sys.argv[1:] or list(SITES)
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome")
    for slug in alvo:
        pg = b.new_page(viewport={"width": 1280, "height": 800}, device_scale_factor=2, color_scheme="light")
        pg.goto(SITES[slug], wait_until="networkidle")
        pg.wait_for_timeout(1500)
        bruto = SAIDA / f"{slug}-bruto.png"
        pg.screenshot(path=str(bruto))
        im = Image.open(bruto).convert("RGB")
        destino = SAIDA / NOMES[slug]
        if destino.suffix == ".png":
            im.save(destino, optimize=True)
        else:
            im.save(destino, quality=86, optimize=True, progressive=True)
        bruto.unlink()
        print(slug, im.size, destino.stat().st_size // 1024, "KB")
        pg.close()
    b.close()
