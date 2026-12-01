"""Refaz as duas imagens fixas do Prumo em alta resolução (2560x1600, tela a 2x).
  assets/projetos/prumo.jpg        (capa / poster do vídeo)
  assets/projetos/prumo-lab3d.jpg  (laboratório 3D)
Uso: python ferramentas/fotografar-prumo.py
"""
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

SAIDA = Path(__file__).resolve().parent.parent / "assets" / "projetos"
BASE = "https://otaviofelix-in.github.io/Prumo/"


def salvar(pg, nome):
    tmp = SAIDA / f"{nome}.png"
    pg.screenshot(path=str(tmp))
    Image.open(tmp).convert("RGB").save(SAIDA / f"{nome}.jpg", quality=86, optimize=True, progressive=True)
    tmp.unlink()
    im = Image.open(SAIDA / f"{nome}.jpg")
    print(nome, im.size, (SAIDA / f"{nome}.jpg").stat().st_size // 1024, "KB")


with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome")
    pg = b.new_page(viewport={"width": 1280, "height": 800}, device_scale_factor=2)

    pg.goto(BASE + "licoes/lancamento.html", wait_until="networkidle")
    pg.wait_for_timeout(600)
    pg.get_by_role("button", name="Lançar", exact=True).click()
    pg.wait_for_timeout(1700)
    salvar(pg, "prumo")

    pg.goto(BASE + "laboratorio-3d.html", wait_until="networkidle")
    pg.wait_for_timeout(800)
    pg.get_by_role("button", name="Skate").click()
    pg.wait_for_timeout(2500)
    salvar(pg, "prumo-lab3d")
    b.close()
