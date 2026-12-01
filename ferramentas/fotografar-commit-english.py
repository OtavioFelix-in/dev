"""Refaz a imagem fixa do Commit English em alta resolução (2560x1600, tela a 2x).
  assets/projetos/commit-english.jpg   (capa / poster do vídeo)
Uso: python ferramentas/fotografar-commit-english.py
"""
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

SAIDA = Path(__file__).resolve().parent.parent / "assets" / "projetos"

with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome")
    pg = b.new_page(viewport={"width": 1280, "height": 800}, device_scale_factor=2, color_scheme="light")
    pg.goto("https://otaviofelix-in.github.io/commit-english/", wait_until="networkidle")
    pg.wait_for_timeout(1200)
    tmp = SAIDA / "commit-english.png"
    pg.screenshot(path=str(tmp))
    Image.open(tmp).convert("RGB").save(SAIDA / "commit-english.jpg", quality=86, optimize=True, progressive=True)
    tmp.unlink()
    b.close()
im = Image.open(SAIDA / "commit-english.jpg")
print(im.size, (SAIDA / "commit-english.jpg").stat().st_size // 1024, "KB")
