<div align="center">

<img src="assets/readme/banner-en.svg" alt="Otávio Felix da Silva. Ideas that go live: apps, learning sites and AI tools." width="100%">

<br>

[Português](README.md) &nbsp;·&nbsp; **English**

<br>

<img src="assets/logo-ofs.svg" alt="OFS signature" width="84">

# dev

**Personal showcase of Otávio Felix da Silva: projects, ideas and how to reach me.**<br>Plain HTML, CSS and JavaScript. No framework, no build.

<br>

<a href="https://otaviofelix-in.github.io/dev/"><img src="https://img.shields.io/badge/view%20the%20site-otaviofelix--in.github.io%2Fdev-9a5b28?style=for-the-badge&labelColor=15110d" alt="View the live site"></a>

<br>
<br>

<img src="https://img.shields.io/badge/HTML5-9a5b28?style=flat-square&logo=html5&logoColor=white&labelColor=15110d" alt="HTML5"> <img src="https://img.shields.io/badge/CSS3-9a5b28?style=flat-square&logo=css3&logoColor=white&labelColor=15110d" alt="CSS3"> <img src="https://img.shields.io/badge/JavaScript-9a5b28?style=flat-square&logo=javascript&logoColor=white&labelColor=15110d" alt="JavaScript"> <img src="https://img.shields.io/badge/GitHub%20Pages-9a5b28?style=flat-square&logo=github&logoColor=white&labelColor=15110d" alt="GitHub Pages"> <img src="https://img.shields.io/badge/PT%20%2F%20EN-9a5b28?style=flat-square&labelColor=15110d" alt="Portuguese and English"> <img src="https://img.shields.io/badge/theme-light%20%2B%20dark-9a5b28?style=flat-square&labelColor=15110d" alt="Light and dark theme">

<br>
<br>

[Home](https://otaviofelix-in.github.io/dev/) &nbsp;·&nbsp; [Projects](https://otaviofelix-in.github.io/dev/projetos.html) &nbsp;·&nbsp; [Contact](https://otaviofelix-in.github.io/dev/contato.html) &nbsp;·&nbsp; [Career](https://otaviofelix-in.github.io/carreira/)

<br>

<img src="assets/readme/preview-en.jpg" alt="The site on three screens: the home page and the projects page on desktop, and the home page on mobile." width="100%">

</div>

<br>

---

## Why it exists

A showcase behind a single link, to paste into LinkedIn, the resume and GitHub: **what I think, what I've put online and how to reach me** to talk or build something together. Each project has its own page, with the idea, what it does and how it works inside.

My path (experience, qualifications and events) lives on the sister site, [carreira](https://github.com/OtavioFelix-in/carreira).

The site shows each project's idea, the decisions, the testing and the publishing, which are my part.

> The site opens in Portuguese. The **EN** button in the header switches the whole page to English.

## Pages

| Page | What's in it |
|---|---|
| **Home** | introduction with an "Open to internships and junior roles" badge, the latest project featured, three projects with an animated cover and contact cards (email, LinkedIn, resume and a shortcut to the career site) |
| **Projects** | every project with a cover, a filter by type (apps, learning sites, AI tools, university) and the ones without their own page (SCPTI, Emergency Room Care and Diagnóstico-PC, the latest) |
| **One page per project** | Prumo, Commit English, Meu Bolso, Studify, Off Pilot, Mentes do Software and BolsoEstágio: the idea, what it does, how it works inside and how it was made |
| **Contact** | email, LinkedIn, GitHub and resume as PDF (Portuguese and English) |
| **Career ↗** | a menu shortcut to the career site, in another repository |

## Each project's universe

Opening a project page, the site puts on that project's identity: its **colors**, its **fonts**, the corner shape and a brand detail, all taken from the project itself.

| Project | What changes |
|---|---|
| Prumo | graph paper, blue ink and a book typeface |
| Commit English | brown ink, correction red and the diff vignette |
| Meu Bolso | shades of green, the color of the app |
| Studify | ruled notebook, ink blue and a red margin |
| Mentes do Software | magazine, double rule and the edition seal |
| BolsoEstágio | spreadsheet green and numbers in a code font |
| Off Pilot | dark panel green, amber and the "autopilot" switch |

The themes live in `css/temas.css` (the shared rules and one block per project).

## Build details

- **Portuguese and English.** The button switches the page text, the tab title and the search description.
- **Light theme.** The site has only the light theme; the dark one went to the [career site](https://github.com/OtavioFelix-in/carreira).
- **JavaScript in modules.** Each feature (language, menu, filters, covers) is a file in `js/`, wired together by `js/main.js`. Because it uses modules, the site needs a server to open (see "Running locally").
- **Video covers.** Each project has a short, muted, looping video. It only loads and plays while on screen, and with "reduce motion" on it stays a still image.
- **Nothing is requested from Google.** Fonts are served by the site itself (`assets/fontes/`, SIL OFL license). The site uses no cookies, analytics or forms.
- **Accessible.** Contrast checked, visible focus, keyboard navigation, a "skip to content" link and `prefers-reduced-motion` respected.
- **Works without JavaScript.** Content shows even if the script fails.
- **Share preview.** Open Graph tags with absolute URLs and structured data (JSON-LD).
- **Responsive.** Checked on a phone screen (390&nbsp;px) and on desktop, with no horizontal scroll.

## Design

One brand across the site: beige and brown, with **one** accent. Hierarchy through weight and space, not decoration.

| | Color |
|---|---|
| Background | ![](https://img.shields.io/badge/%20%20%20%20%20%20%20%20-ffffff?style=flat-square) `#ffffff` |
| Text | ![](https://img.shields.io/badge/%20%20%20%20%20%20%20%20-1c1712?style=flat-square) `#1c1712` |
| Accent | ![](https://img.shields.io/badge/%20%20%20%20%20%20%20%20-9a5b28?style=flat-square) `#9a5b28` |

**Typography:** [Fraunces](https://fonts.google.com/specimen/Fraunces) for headings and [Inter](https://fonts.google.com/specimen/Inter) for body text. Project pages bring the project's own fonts.

## Structure

```text
dev/
├── index.html             home
├── projetos.html          project list (generated)
├── projetos/<projeto>.html  one page per project (generated)
├── contato.html
├── css/
│   ├── estilo.css           colors, base, header, top of the home page, buttons, sections, contact and footer
│   ├── projetos.css         filter, cards and a project page
│   ├── temas.css            each project's theme (shared rules and one block per project)
│   ├── fontes.css           site fonts
│   └── fontes-projetos.css  fonts of the project themes
├── js/                    one file per feature, wired together by main.js
│   ├── main.js              entry point
│   ├── armazenamento.js     remember the language in the browser
│   ├── transicao.js         fade between pages
│   ├── idioma.js            Portuguese and English
│   ├── menu.js              mobile menu
│   ├── filtros.js           project filter
│   ├── capas-video.js       videos that play only on screen
│   ├── revelacao.js         heading strokes on scroll
│   └── rodape.js            footer year
├── assets/
│   ├── projetos/            covers (image and video) of each project
│   ├── fontes/              woff2 fonts and the licenses
│   └── ...                  photo, favicon and resumes as PDF
└── ferramentas/           helper scripts (not part of the site)
```

## Editing a project

Each project's texts (idea, what it does, how it works inside, in Portuguese and English) live in `ferramentas/projetos.mjs`. The pages are generated from it:

```bash
node ferramentas/gerar-projetos.mjs
```

This rewrites `projetos.html`, the pages in `projetos/` and the project list on the home page. To add a project, copy a block in the file, fill it in and run the command.

The other scripts in `ferramentas/` (need Python with Playwright, Pillow and imageio-ffmpeg):

| Script | What for |
|---|---|
| `gravar-quadros.py` | records the video covers frame by frame, at 1920x1200 |
| `gravar-capas.py` | records the Prumo cover, which runs in real time |
| `gravar-diagnostico-pc.py` | records the Diagnóstico-PC cover (the scene is in `ferramentas/diagnostico-pc/capa.html`) |
| `fotografar-capas.py`, `fotografar-prumo.py`, `fotografar-commit-english.py` | redo the still images of the covers |
| `baixar-fontes.py` | downloads the fonts and generates their CSS |
| `gerar-preview.py` | redoes this README's preview image |

## Running locally

No build and no dependencies. Any static server works (opening `index.html` by double-click does not work, because the JavaScript uses modules):

```bash
git clone https://github.com/OtavioFelix-in/dev.git
cd dev
python -m http.server 8000
# open http://localhost:8000
```

## Publishing

The site is served by **GitHub Pages** from the `main` branch. A `git push` publishes it in about a minute.

<p align="center">
  <img src="assets/readme/fluxo-en.svg" alt="From code to live: edit, check, git push and live on GitHub Pages in about a minute" width="100%">
</p>

<br>

<div align="center">

**Otávio Felix da Silva** &nbsp;·&nbsp; Paulínia, SP

[Email](mailto:otavio.felix433@gmail.com) &nbsp;·&nbsp; [LinkedIn](https://www.linkedin.com/in/otaviofelix) &nbsp;·&nbsp; [GitHub](https://github.com/OtavioFelix-in)

</div>
