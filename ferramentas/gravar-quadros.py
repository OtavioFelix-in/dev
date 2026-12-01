"""Grava as capas em vídeo quadro a quadro, em alta qualidade (1920x1200, 30 fps).

Em vez de filmar a tela (o que comprime cada quadro e deixa o texto borrado), a página é aberta
em 1280x800 com escala 1,5 e, a cada 1/30 s, a rolagem ou a animação é posicionada e tirada uma
captura nítida. Depois o ffmpeg monta o MP4. Fica sem travadas e sem borrão.

Uso (com o Python que tem playwright, pillow e imageio-ffmpeg):
  python ferramentas/gravar-quadros.py                  -> todos os projetos abaixo
  python ferramentas/gravar-quadros.py studify offpilot
O Prumo (simulação em tempo real) continua em gravar-capas.py.
"""
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

import imageio_ffmpeg
from PIL import Image
from playwright.sync_api import sync_playwright

RAIZ = Path(__file__).resolve().parent.parent
SAIDA = RAIZ / "assets" / "projetos"
FPS = 30
VW, VH, ESCALA = 1280, 800, 1.5


def suave(t):
    t = max(0.0, min(1.0, t))
    return t * t * (3 - 2 * t)


class Gravador:
    def __init__(self, pg, pasta):
        self.pg, self.pasta, self.n = pg, Path(pasta), 0

    def quadro(self):
        self.pg.screenshot(path=str(self.pasta / f"f{self.n:05d}.jpg"), type="jpeg", quality=95)
        self.n += 1

    def repetir(self, vezes):
        """Segura o último quadro (cópia do arquivo, sem nova captura)."""
        ultimo = self.pasta / f"f{self.n - 1:05d}.jpg"
        for _ in range(vezes):
            shutil.copy(ultimo, self.pasta / f"f{self.n:05d}.jpg")
            self.n += 1

    def quadro_pil(self, imagem):
        imagem.save(self.pasta / f"f{self.n:05d}.jpg", quality=95)
        self.n += 1


def abrir(p, url):
    browser = p.chromium.launch(channel="chrome")
    ctx = browser.new_context(viewport={"width": VW, "height": VH}, device_scale_factor=ESCALA, color_scheme="light")
    pg = ctx.new_page()
    pg.goto(url, wait_until="networkidle")
    pg.wait_for_timeout(1500)
    return browser, pg


# ---------- roteiros ----------
def rolagem(url, destino, ida_ms, volta_ms, espera_ini=700, espera_fim=500):
    def roteiro(p, g_pasta):
        browser, pg = abrir(p, url)
        g = Gravador(pg, g_pasta)
        g.quadro()
        g.repetir(int(espera_ini / 1000 * FPS))
        for i in range(1, int(ida_ms / 1000 * FPS) + 1):
            y = destino * suave(i / (ida_ms / 1000 * FPS))
            pg.evaluate(f"window.scrollTo({{top:{y:.1f},behavior:'instant'}})")
            g.quadro()
        g.repetir(int(espera_fim / 1000 * FPS))
        for i in range(1, int(volta_ms / 1000 * FPS) + 1):
            y = destino * (1 - suave(i / (volta_ms / 1000 * FPS)))
            pg.evaluate(f"window.scrollTo({{top:{y:.1f},behavior:'instant'}})")
            g.quadro()
        browser.close()
        return g.n
    return roteiro


def offpilot(p, g_pasta):
    """Capa em SVG animado: posiciona todas as animações CSS no instante t (Web Animations API)."""
    browser, pg = abrir(p, (RAIZ / "ferramentas" / "offpilot" / "capa.html").as_uri())
    g = Gravador(pg, g_pasta)
    pg.evaluate("document.getAnimations().forEach(a => a.pause())")
    total = 9 * FPS
    for i in range(total):
        pg.evaluate(f"document.getAnimations().forEach(a => {{ a.currentTime = {1000 * i / FPS + 1500:.1f}; }})")
        g.quadro()
    browser.close()
    return g.n


def bolsoestagio(p, g_pasta):
    """Troca de abas e de cenário, com cruzamento suave entre um estado e o seguinte."""
    browser, pg = abrir(p, "https://otaviofelix-in.github.io/projeto-devFest/")
    g = Gravador(pg, g_pasta)
    pg.mouse.move(5, 5)
    estados = []

    def foto():
        pg.wait_for_timeout(450)
        # esconde o aviso temporário "Cenário atualizado", que sujaria o cruzamento entre estados
        pg.evaluate("""() => document.querySelectorAll('body *').forEach(e => {
          if (e.children.length === 0 && /Cen[aá]rio atualizado/i.test(e.textContent || '')) {
            let alvo = e; while (alvo.parentElement && alvo.parentElement !== document.body && getComputedStyle(alvo).position !== 'fixed') alvo = alvo.parentElement;
            alvo.style.display = 'none';
          } })""")
        caminho = Path(g_pasta) / f"estado{len(estados)}.png"
        pg.screenshot(path=str(caminho))
        estados.append(Image.open(caminho).convert("RGB"))

    foto()                                                              # 0 inicial
    pg.get_by_role("button", name="Mês apertado").click(); foto()       # 1
    pg.get_by_role("button", name="Extrato").click(); foto()            # 2
    pg.get_by_role("button", name="Calendário", exact=True).click(); foto()  # 3
    pg.get_by_role("button", name="Metas & Bolsa").click(); foto()      # 4
    pg.get_by_role("button", name="Dashboard").click()
    pg.get_by_role("button", name="Cenário padrão").click(); foto()     # 5 (volta ao começo)
    browser.close()
    segura, mistura = int(1.5 * FPS), int(0.3 * FPS)
    for k, im in enumerate(estados[:-1]):
        for _ in range(segura):
            g.quadro_pil(im)
        prox = estados[k + 1]
        for m in range(1, mistura + 1):
            g.quadro_pil(Image.blend(im, prox, m / (mistura + 1)))
    return g.n


ROTEIROS = {
    "commit-english": rolagem("https://otaviofelix-in.github.io/commit-english/", 1500, 6000, 1800),
    "meu-bolso": rolagem("https://otaviofelix-in.github.io/MeuBolso-Site/", 1500, 6000, 1800),
    "studify": rolagem("https://otaviofelix-in.github.io/Studify-Site/", 1500, 6000, 1800),
    "mentes-do-software": rolagem("https://otaviofelix-in.github.io/Mentes-do-Software/", 1800, 6500, 1800),
    "bolsoestagio": bolsoestagio,
    "offpilot": offpilot,
}
CRF = {"commit-english": "22", "meu-bolso": "23", "studify": "23", "mentes-do-software": "28", "bolsoestagio": "20", "offpilot": "22"}


def gravar(p, slug):
    with tempfile.TemporaryDirectory() as tmp:
        n = ROTEIROS[slug](p, tmp)
        destino = SAIDA / f"{slug}.mp4"
        subprocess.run([
            imageio_ffmpeg.get_ffmpeg_exe(), "-y", "-loglevel", "error", "-framerate", str(FPS),
            "-i", str(Path(tmp) / "f%05d.jpg"),
            "-vf", "scale=1920:1200:flags=lanczos", "-an",
            "-c:v", "libx264", "-preset", "slow", "-crf", CRF[slug], "-pix_fmt", "yuv420p",
            "-movflags", "+faststart", str(destino),
        ], check=True)
    print(f"{slug}: {n} quadros ({n / FPS:.1f}s), {destino.stat().st_size // 1024} KB")


if __name__ == "__main__":
    with sync_playwright() as p:
        for slug in (sys.argv[1:] or list(ROTEIROS)):
            gravar(p, slug)
