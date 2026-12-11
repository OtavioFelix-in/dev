"""Grava a capa em vídeo do Diagnóstico-PC (assets/projetos/diagnostico-pc.mp4) e a imagem parada dela
(assets/projetos/diagnostico-pc.jpg), quadro a quadro, do mesmo jeito das outras capas.

A cena é ferramentas/diagnostico-pc/capa.html: um terminal inclinado em 3D que roda o script e mostra
o exemplo do README do projeto (dados fictícios). A página é aberta em 1280x800 com escala 1,5 e, a cada
1/30 s, desenhar(t) posiciona a animação e uma captura nítida é tirada. Depois o ffmpeg monta o MP4.

Uso (com o Python que tem playwright, pillow e imageio-ffmpeg):
  python ferramentas/gravar-diagnostico-pc.py
"""
import subprocess
import tempfile
from pathlib import Path

import imageio_ffmpeg
from PIL import Image
from playwright.sync_api import sync_playwright

RAIZ = Path(__file__).resolve().parent.parent
CENA = RAIZ / "ferramentas" / "diagnostico-pc" / "capa.html"
SAIDA = RAIZ / "assets" / "projetos"
FPS = 30
VW, VH, ESCALA = 1280, 800, 1.5
INSTANTE_DA_IMAGEM = 8.0  # a saída completa, antes do fade final

with sync_playwright() as p, tempfile.TemporaryDirectory() as tmp:
    navegador = p.chromium.launch(channel="chrome")
    pagina = navegador.new_context(viewport={"width": VW, "height": VH}, device_scale_factor=ESCALA).new_page()
    pagina.goto(CENA.as_uri(), wait_until="load")
    pagina.wait_for_timeout(500)
    duracao = pagina.evaluate("window.DURACAO")
    quadros = int(round(duracao * FPS))
    for n in range(quadros):
        pagina.evaluate("t => window.desenhar(t)", n / FPS)
        pagina.screenshot(path=str(Path(tmp) / f"f{n:05d}.jpg"), type="jpeg", quality=95)

    pagina.evaluate("t => window.desenhar(t)", INSTANTE_DA_IMAGEM)
    pagina.screenshot(path=str(Path(tmp) / "capa.png"))
    navegador.close()

    Image.open(Path(tmp) / "capa.png").convert("RGB").resize((1000, 625), Image.LANCZOS).save(
        SAIDA / "diagnostico-pc.jpg", quality=88, optimize=True
    )
    destino = SAIDA / "diagnostico-pc.mp4"
    subprocess.run([
        imageio_ffmpeg.get_ffmpeg_exe(), "-y", "-loglevel", "error", "-framerate", str(FPS),
        "-i", str(Path(tmp) / "f%05d.jpg"),
        "-vf", "scale=1920:1200:flags=lanczos", "-an",
        "-c:v", "libx264", "-preset", "slow", "-crf", "23", "-pix_fmt", "yuv420p",
        "-movflags", "+faststart", str(destino),
    ], check=True)
    print(f"diagnostico-pc: {quadros} quadros ({quadros / FPS:.1f}s), {destino.stat().st_size // 1024} KB")
