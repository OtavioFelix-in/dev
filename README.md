<div align="center">

<img src="assets/readme/banner.svg" alt="Otávio Felix da Silva. Ideias que viram projeto no ar: apps, sites que ensinam e ferramentas com IA." width="100%">

<br>

**Português** &nbsp;·&nbsp; [English](README.en.md)

<br>

<img src="assets/logo-ofs.svg" alt="Assinatura OFS" width="84">

# dev

**Vitrine pessoal de Otávio Felix da Silva: projetos, ideias e como falar comigo.**<br>HTML, CSS e JavaScript puros. Sem framework, sem build.

<br>

<a href="https://otaviofelix-in.github.io/dev/"><img src="https://img.shields.io/badge/ver%20o%20site-otaviofelix--in.github.io%2Fdev-9a5b28?style=for-the-badge&labelColor=15110d" alt="Ver o site no ar"></a>

<br>
<br>

<img src="https://img.shields.io/badge/HTML5-9a5b28?style=flat-square&logo=html5&logoColor=white&labelColor=15110d" alt="HTML5"> <img src="https://img.shields.io/badge/CSS3-9a5b28?style=flat-square&logo=css3&logoColor=white&labelColor=15110d" alt="CSS3"> <img src="https://img.shields.io/badge/JavaScript-9a5b28?style=flat-square&logo=javascript&logoColor=white&labelColor=15110d" alt="JavaScript"> <img src="https://img.shields.io/badge/GitHub%20Pages-9a5b28?style=flat-square&logo=github&logoColor=white&labelColor=15110d" alt="GitHub Pages"> <img src="https://img.shields.io/badge/PT%20%2F%20EN-9a5b28?style=flat-square&labelColor=15110d" alt="Português e inglês"> <img src="https://img.shields.io/badge/tema-claro%20%2B%20escuro-9a5b28?style=flat-square&labelColor=15110d" alt="Tema claro e escuro">

<br>
<br>

[Início](https://otaviofelix-in.github.io/dev/) &nbsp;·&nbsp; [Projetos](https://otaviofelix-in.github.io/dev/projetos.html) &nbsp;·&nbsp; [Qualificações](https://otaviofelix-in.github.io/dev/skills.html) &nbsp;·&nbsp; [Contato](https://otaviofelix-in.github.io/dev/contato.html)

<br>

<img src="assets/readme/preview.jpg" alt="O site em três telas: tema claro no desktop, tema escuro no desktop e a versão para celular." width="100%">

</div>

<br>

---

## Por que existe

Uma vitrine em um link só, para colar no LinkedIn, no currículo e no GitHub: **o que eu penso, o que já coloquei no ar e como falar comigo** para conversar ou construir algo junto. Cada projeto tem a sua página, com a ideia, o que ele faz e como funciona por dentro.

Os projetos são feitos com IA (Claude Code) e também programando. O site mostra a ideia, as decisões, os testes e a publicação, que são a minha parte.

## Páginas

| Página | O que tem |
|---|---|
| **Início** | apresentação, os projetos em destaque com capa animada, a experiência e o convite para conversar |
| **Projetos** | todos os projetos com capa, filtro por tipo (apps, sites que ensinam, ferramentas com IA, faculdade) e os que não têm página própria (SCPTI, Atendimentos de Pronto Socorro e Diagnóstico-PC, o mais recente) |
| **Uma página por projeto** | Prumo, Commit English, Meu Bolso, Studify, Off Pilot, Mentes do Software e BolsoEstágio: a ideia, o que faz, como funciona por dentro e como foi feito |
| **Qualificações** | cursos e certificados, com instituição, carga horária e o PDF de cada um |
| **Contato** | e-mail, LinkedIn, GitHub e currículo em PDF (português e inglês) |

## O universo de cada projeto

Ao abrir a página de um projeto, o site veste a identidade dele: as **cores**, as **fontes**, o formato dos cantos e um detalhe de marca, todos tirados do próprio projeto. Cada tema tem versão clara e escura.

| Projeto | O que muda |
|---|---|
| Prumo | papel milimetrado, tinta azul e fonte de livro |
| Commit English | tinta marrom, vermelho de correção e a vinheta do diff |
| Meu Bolso | preto com verde, no escuro desde a entrada |
| Studify | caderno pautado, azul-tinta e margem vermelha |
| Mentes do Software | revista, filete duplo e o selo da edição |
| BolsoEstágio | verde de planilha e números em fonte de código |
| Off Pilot | verde-escuro de painel, âmbar e o interruptor "piloto automático" |

Os temas ficam em `css/temas/` (um arquivo por projeto, mais o `comum.css`).

## Detalhes de construção

- **Português e inglês.** O botão troca o texto da página, o título da aba e a descrição para busca.
- **Tema claro e escuro**, a escolha fica lembrada no navegador. Meu Bolso e Off Pilot abrem no escuro quando ainda não há escolha.
- **JavaScript em módulos.** Cada recurso (tema, idioma, menu, filtros, capas) é um arquivo em `js/`, ligado por `js/main.js`. Por usar módulos, o site precisa de um servidor para abrir (veja "Rodando localmente").
- **Capas em vídeo.** Cada projeto tem um vídeo curto, mudo e em loop. Ele só carrega e toca enquanto aparece na tela, e com "reduzir movimento" ligado fica a imagem parada.
- **Sem pedir nada ao Google.** As fontes são servidas pelo próprio site (`assets/fontes/`, licença SIL OFL). O site não usa cookies, analytics nem formulários.
- **Acessível.** Contraste conferido nos dois temas, foco visível, navegação por teclado, link "pular para o conteúdo" e respeito a `prefers-reduced-motion`.
- **Funciona sem JavaScript.** O conteúdo aparece mesmo se o script falhar.
- **Preview ao compartilhar.** Tags Open Graph com URLs absolutas e dados estruturados (JSON-LD).
- **Responsivo.** Verificado em tela de celular (390&nbsp;px) e de computador, sem rolagem horizontal.

## Design

Uma marca só no site: bege e marrom, com **um** acento. Hierarquia por peso e espaço, não por enfeite; nenhum número ou depoimento inventado.

| | Claro | Escuro |
|---|---|---|
| Fundo | ![](https://img.shields.io/badge/%20%20%20%20%20%20%20%20-ffffff?style=flat-square) `#ffffff` | ![](https://img.shields.io/badge/%20%20%20%20%20%20%20%20-15110d?style=flat-square) `#15110d` |
| Texto | ![](https://img.shields.io/badge/%20%20%20%20%20%20%20%20-1c1712?style=flat-square) `#1c1712` | ![](https://img.shields.io/badge/%20%20%20%20%20%20%20%20-f4ede3?style=flat-square) `#f4ede3` |
| Acento | ![](https://img.shields.io/badge/%20%20%20%20%20%20%20%20-9a5b28?style=flat-square) `#9a5b28` | ![](https://img.shields.io/badge/%20%20%20%20%20%20%20%20-e0a36a?style=flat-square) `#e0a36a` |

**Tipografia:** [Fraunces](https://fonts.google.com/specimen/Fraunces) nos títulos e [Inter](https://fonts.google.com/specimen/Inter) no corpo. As páginas de projeto trazem as fontes do próprio projeto.

## Estrutura

```text
dev/
├── index.html             início
├── projetos.html          lista de projetos (gerada)
├── projetos/<projeto>.html  uma página por projeto (geradas)
├── skills.html            qualificações
├── contato.html
├── css/
│   ├── tokens.css           cores, raio e larguras (claro e escuro)
│   ├── base.css             reset, corpo da página, foco e transição de página
│   ├── cabecalho.css        cabeçalho, menu e botões de tema e idioma
│   ├── apresentacao.css     o topo da página inicial
│   ├── botoes.css
│   ├── secoes.css           seções, títulos e chamada final
│   ├── projetos.css         filtro, cartões e faixa de trabalho
│   ├── pagina-projeto.css   a página de um projeto
│   ├── qualificacoes.css    lista de cursos
│   ├── contato.css
│   ├── rodape.css
│   ├── temas/               o tema de cada projeto (um arquivo por projeto + comum.css)
│   ├── fontes.css           fontes do site
│   └── fontes-projetos.css  fontes dos temas de projeto
├── js/                    um arquivo por recurso, ligados por main.js
│   ├── main.js              ponto de entrada
│   ├── armazenamento.js     lembrar tema e idioma no navegador
│   ├── transicao.js         fade entre páginas
│   ├── tema.js              claro e escuro
│   ├── idioma.js            português e inglês
│   ├── menu.js              menu no celular
│   ├── filtros.js           filtro dos projetos
│   ├── capas-video.js       vídeos que tocam só na tela
│   ├── revelacao.js         traços dos títulos ao rolar
│   └── rodape.js            ano do rodapé
├── assets/
│   ├── projetos/            capas (imagem e vídeo) de cada projeto
│   ├── fontes/              fontes em woff2 e as licenças
│   └── ...                  foto, favicon, currículos e certificados em PDF
└── ferramentas/           scripts de apoio (não fazem parte do site)
```

## Como editar um projeto

Os textos de cada projeto (ideia, o que faz, como funciona por dentro, em português e inglês) ficam em `ferramentas/projetos.mjs`. As páginas são geradas a partir dele:

```bash
node ferramentas/gerar-projetos.mjs
```

Isso reescreve `projetos.html`, as páginas de `projetos/` e a lista de projetos da página inicial. Para adicionar um projeto, copie um bloco do arquivo, preencha e rode o comando.

Os outros scripts de `ferramentas/` (precisam de Python com Playwright, Pillow e imageio-ffmpeg):

| Script | Para quê |
|---|---|
| `gravar-quadros.py` | grava as capas em vídeo, quadro a quadro, em 1920x1200 |
| `gravar-capas.py` | grava a capa do Prumo, que roda em tempo real |
| `gravar-diagnostico-pc.py` | grava a capa do Diagnóstico-PC (a cena está em `ferramentas/diagnostico-pc/capa.html`) |
| `fotografar-capas.py`, `fotografar-prumo.py`, `fotografar-commit-english.py` | refazem as imagens fixas das capas |
| `baixar-fontes.py` | baixa as fontes e gera o CSS delas |
| `gerar-preview.py` | refaz a imagem de prévia deste README |

## Rodando localmente

Não há build nem dependências. Qualquer servidor estático serve (abrir o `index.html` com duplo clique não funciona, porque o JavaScript usa módulos):

```bash
git clone https://github.com/OtavioFelix-in/dev.git
cd dev
python -m http.server 8000
# abra http://localhost:8000
```

## Publicação

O site é servido pelo **GitHub Pages** a partir da branch `main`. Um `git push` publica em cerca de um minuto.

<p align="center">
  <img src="assets/readme/fluxo.svg" alt="Do código ao ar: editar, conferir, git push e no ar pelo GitHub Pages em cerca de um minuto" width="100%">
</p>

<br>

<div align="center">

**Otávio Felix da Silva** &nbsp;·&nbsp; Paulínia, SP

[E-mail](mailto:otavio.felix433@gmail.com) &nbsp;·&nbsp; [LinkedIn](https://www.linkedin.com/in/otaviofelix) &nbsp;·&nbsp; [GitHub](https://github.com/OtavioFelix-in)

</div>
