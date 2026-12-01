"""Grava a capa animada de cada projeto: abre o site no ar, usa por alguns segundos
e salva assets/projetos/<slug>.mp4 (mudo, em loop, 1000x625).

Uso (com o Python que tem playwright e imageio-ffmpeg):
  python ferramentas/gravar-capas.py              -> grava todos
  python ferramentas/gravar-capas.py prumo meu-bolso
Roteiros em ROTEIROS. Para mudar o que aparece, edite a função do projeto.
"""
import subprocess
import sys
import tempfile
import time
from pathlib import Path

import imageio_ffmpeg
from playwright.sync_api import sync_playwright

RAIZ = Path(__file__).resolve().parent.parent
SAIDA = RAIZ / "assets" / "projetos"
VW, VH = 1280, 800          # a página é gravada em tamanho de desktop
OW = 1000                   # largura final do vídeo (proporção 16:10)
FPS = 24


def rolar(pg, ate, ms, de=None):
    """Rolagem suave com easing, em passos de ~16 ms."""
    de = pg.evaluate("window.scrollY") if de is None else de
    passos = max(1, ms // 16)
    for i in range(1, passos + 1):
        t = i / passos
        e = t * t * (3 - 2 * t)
        pg.evaluate(f"window.scrollTo({{top:{de + (ate - de) * e:.1f},behavior:'instant'}})")
        pg.wait_for_timeout(16)


def mover_slider(pg, idx, de, ate, ms):
    passos = max(1, ms // 16)
    for i in range(1, passos + 1):
        v = de + (ate - de) * i / passos
        pg.evaluate("""([i, v]) => { const r = document.querySelectorAll('input[type=range]')[i];
          r.value = v; r.dispatchEvent(new Event('input', {bubbles:true})); r.dispatchEvent(new Event('change', {bubbles:true})); }""", [idx, v])
        pg.wait_for_timeout(16)


# ---------- roteiros (cada um devolve quando terminou; o loop volta ao começo) ----------
def prumo(pg):
    pg.goto("https://otaviofelix-in.github.io/Prumo/licoes/lancamento.html", wait_until="networkidle")
    pg.wait_for_timeout(900)
    return lambda: (
        pg.get_by_role("button", name="Lançar", exact=True).click(),
        pg.wait_for_timeout(3200),
        mover_slider(pg, 0, 20, 30, 1200),
        pg.get_by_role("button", name="Reiniciar").click(),
        pg.wait_for_timeout(300),
        pg.get_by_role("button", name="Lançar", exact=True).click(),
        pg.wait_for_timeout(3600),
    )


def paginar(url, destino, ms_ida=6000, ms_volta=1800, espera=900):
    def roteiro(pg):
        pg.goto(url, wait_until="networkidle")
        pg.wait_for_timeout(espera)
        return lambda: (
            pg.wait_for_timeout(700),
            rolar(pg, destino, ms_ida, 0),
            pg.wait_for_timeout(500),
            rolar(pg, 0, ms_volta),
        )
    return roteiro


def bolsoestagio(pg):
    pg.goto("https://otaviofelix-in.github.io/projeto-devFest/", wait_until="networkidle")
    pg.wait_for_timeout(900)

    def passos():
        pg.get_by_role("button", name="Mês apertado").click(); pg.wait_for_timeout(1500)
        pg.get_by_role("button", name="Extrato").click(); pg.wait_for_timeout(1600)
        pg.get_by_role("button", name="Calendário", exact=True).click(); pg.wait_for_timeout(1600)
        pg.get_by_role("button", name="Metas & Bolsa").click(); pg.wait_for_timeout(1600)
        pg.get_by_role("button", name="Dashboard").click()
        pg.get_by_role("button", name="Cenário padrão").click(); pg.wait_for_timeout(900)
    return passos


def offpilot(pg):
    # Capa animada do repositório (SVG): o ciclo das três cenas e do interruptor dura 9 s.
    pg.goto((RAIZ / "ferramentas" / "offpilot" / "capa.html").as_uri(), wait_until="load")
    return lambda: pg.wait_for_timeout(9000)


ROTEIROS = {
    "offpilot": offpilot,
    "prumo": prumo,
    "commit-english": paginar("https://otaviofelix-in.github.io/commit-english/", 1500),
    "meu-bolso": paginar("https://otaviofelix-in.github.io/MeuBolso-Site/", 1500),
    "studify": paginar("https://otaviofelix-in.github.io/Studify-Site/", 1500),
    "mentes-do-software": paginar("https://otaviofelix-in.github.io/Mentes-do-Software/", 1800),
    "bolsoestagio": bolsoestagio,
}


# Projetos em alta resolução (pagina de universo próprio): página a 2x, vídeo a 1920 px, crf menor.
HD = {"prumo": "22", "commit-english": "28", "meu-bolso": "28", "studify": "28", "mentes-do-software": "30", "bolsoestagio": "24", "offpilot": "26"}   # slug -> crf (menor = mais nítido e mais pesado)


def gravar(p, slug):
    hd = slug in HD
    # HD: janela de 1920x1200 com a página ampliada em 150% (layout de 1280 px, pixels de verdade a mais)
    esc = 1.5 if hd else 1
    larg_saida, crf = (1920, HD[slug]) if hd else (OW, "30")
    destino = SAIDA / f"{slug}.mp4"
    with tempfile.TemporaryDirectory() as tmp:
        browser = p.chromium.launch(channel="chrome")
        ctx = browser.new_context(viewport={"width": int(VW * esc), "height": int(VH * esc)}, device_scale_factor=1,
                                  record_video_dir=tmp, record_video_size={"width": VW * esc, "height": VH * esc})
        t_ctx = time.time()
        pg = ctx.new_page()
        if hd:
            pg.add_init_script("document.addEventListener('DOMContentLoaded', () => { document.documentElement.style.zoom = %s; });" % esc)
        executar = ROTEIROS[slug](pg)
        t0 = time.time() - t_ctx            # tudo antes daqui é carregamento: corta do vídeo
        t_ini = time.time()
        executar()
        dur = time.time() - t_ini
        video = pg.video
        ctx.close()
        bruto = Path(video.path())
        browser.close()
        subprocess.run([
            imageio_ffmpeg.get_ffmpeg_exe(), "-y", "-loglevel", "error",
            "-ss", f"{t0:.2f}", "-i", str(bruto), "-t", f"{dur:.2f}",
            "-vf", f"scale={larg_saida}:-2:flags=lanczos,fps={FPS}", "-an",
            "-c:v", "libx264", "-preset", "slow", "-crf", crf, "-pix_fmt", "yuv420p",
            "-movflags", "+faststart", str(destino),
        ], check=True)
    print(f"{slug}: {dur:.1f}s, {destino.stat().st_size // 1024} KB")


if __name__ == "__main__":
    alvo = sys.argv[1:] or list(ROTEIROS)
    with sync_playwright() as p:
        for slug in alvo:
            gravar(p, slug)
