"""Baixa as fontes do Google Fonts e gera o CSS para servi-las do próprio site (sem pedir nada ao Google
quando alguém visita). Só o subconjunto latino, que cobre o português e o inglês.

  css/fontes.css            Inter e Fraunces (o site inteiro)
  css/fontes-projetos.css   as fontes dos temas de projeto (só carregado nas páginas de projeto)
  assets/fontes/*.woff2

Uso: python ferramentas/baixar-fontes.py
Todas as famílias abaixo são licenciadas sob a SIL Open Font License (uso e redistribuição livres).
"""
import re
import urllib.request
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
PASTA = RAIZ / "assets" / "fontes"
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36"

SITE = [
    "Inter:wght@400;500;600;700;800",
    "Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,500",
]
PROJETOS = [
    "Source+Serif+4:ital,opsz,wght@0,8..60,500;0,8..60,600;0,8..60,700;1,8..60,500",
    "IBM+Plex+Sans:wght@400;500;600",
    "Atkinson+Hyperlegible+Next:wght@400;500;600;700",
    "Kode+Mono:wght@400;500;600",
    "Bricolage+Grotesque:wght@400;500;600;700;800",
    "IBM+Plex+Sans+Condensed:wght@500;600;700",
    "IBM+Plex+Serif:ital,wght@0,400;0,600;1,400",
    "IBM+Plex+Mono:wght@400;500",
    "Space+Grotesk:wght@500;600;700",
    "Plus+Jakarta+Sans:wght@400;500;600;700",
    "JetBrains+Mono:wght@400;500;600",
]


def pegar(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


def gerar(familias, saida_css):
    PASTA.mkdir(parents=True, exist_ok=True)
    blocos = []
    for fam in familias:
        css = pegar(f"https://fonts.googleapis.com/css2?family={fam}&display=swap").decode("utf-8")
        for m in re.finditer(r"/\*\s*([a-z-]+)\s*\*/\s*(@font-face\s*\{.*?\})", css, re.S):
            if m.group(1) != "latin":          # descarta latin-ext, cirílico, grego, vietnamita
                continue
            bloco = m.group(2)
            url = re.search(r"url\((https://[^)]+\.woff2)\)", bloco).group(1)
            nome = url.rsplit("/", 1)[-1]
            destino = PASTA / nome
            if not destino.exists():
                destino.write_bytes(pegar(url))
            bloco = bloco.replace(url, f"../assets/fontes/{nome}")
            blocos.append(bloco)
    cab = "/* Gerado por ferramentas/baixar-fontes.py. Fontes servidas do próprio site (SIL OFL). */\n"
    (RAIZ / "css" / saida_css).write_text(cab + "\n".join(blocos) + "\n", encoding="utf-8")
    print(saida_css, len(blocos), "faces")


gerar(SITE, "fontes.css")
gerar(PROJETOS, "fontes-projetos.css")
total = sum(f.stat().st_size for f in PASTA.glob("*.woff2"))
print(len(list(PASTA.glob("*.woff2"))), "arquivos,", total // 1024, "KB")
