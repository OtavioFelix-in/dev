// Gera projetos.html e projetos/<slug>.html a partir de ferramentas/projetos.mjs.
//   node ferramentas/gerar-projetos.mjs
import { writeFileSync, mkdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { categorias, projetos, outros } from "./projetos.mjs";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");
const URL_SITE = "https://otaviofelix-in.github.io/dev/";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// Texto bilíngue: conteúdo em PT, tradução no data-en.
const t = (par) => `data-en="${esc(par[1])}">${esc(par[0])}`;
const nomeCat = (id) => categorias.find((c) => c.id === id).nome;

const ICONES = {
  seta: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  db: '<ellipse cx="32" cy="20" rx="14" ry="6" fill="none" stroke="var(--banco)" stroke-width="3"/><path d="M18 20v12c0 3.3 6.3 6 14 6s14-2.7 14-6V20M18 32v12c0 3.3 6.3 6 14 6s14-2.7 14-6V32" fill="none" stroke="var(--banco)" stroke-width="3" stroke-linecap="round"/>',
  terminal: '<rect x="16" y="18" width="32" height="28" rx="4" fill="none" stroke="var(--destaque)" stroke-width="3"/><path d="M22 26l5 4-5 4M31 36h10" fill="none" stroke="var(--destaque)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  cruz: '<rect x="16" y="16" width="32" height="32" rx="6" fill="none" stroke="var(--destaque)" stroke-width="3"/><path d="M32 24v16M24 32h16" stroke="var(--destaque)" stroke-width="3.4" stroke-linecap="round"/>',
};

// Versão pelo horário do arquivo: ao trocar uma imagem ou vídeo, o navegador deixa de usar a cópia antiga.
const ver = (arquivo) => `?v=${Math.floor(statSync(join(RAIZ, "assets", "projetos", arquivo)).mtimeMs / 1000)}`;

const verRaiz = (rel) => `?v=${Math.floor(statSync(join(RAIZ, rel)).mtimeMs / 1000)}`;

// Os estilos do site, na ordem em que valem (os de baixo vencem os de cima quando empatam).
// Páginas de projeto carregam ainda as fontes, as regras comuns dos temas e o tema do próprio projeto.
const CSS_SITE = ["estilo", "projetos"];
const linksCss = (p, tema) =>
  [...CSS_SITE.map((n) => `css/${n}.css`), ...(tema ? ["css/fontes-projetos.css", "css/temas.css"] : [])]
    .map((c) => `<link rel="stylesheet" href="${p}${c}${verRaiz(c)}">`)
    .join("\n");

// Capa do projeto: vídeo curto em loop (assets/projetos/<slug>.mp4, gravado por ferramentas/gravar-capas.py)
// com a imagem parada como poster. Sem o vídeo, só a imagem.
function capaMidia(pr, p, extra = "") {
  const img = `${p}assets/projetos/${pr.capa}${ver(pr.capa)}`;
  if (!existsSync(join(RAIZ, "assets", "projetos", `${pr.slug}.mp4`))) {
    return `<img src="${img}" alt="" ${extra}width="1000" height="625">`;
  }
  return `<video class="capa-video" src="${p}assets/projetos/${pr.slug}.mp4${ver(pr.slug + ".mp4")}" poster="${img}" muted loop playsinline preload="none" aria-hidden="true" width="1000" height="625"></video>`;
}

function cabeca({ p, titulo, desc, url, imagem, ativo, tema }) {
  return `<!DOCTYPE html>
<html lang="pt-BR"${tema ? ` data-projeto="${tema}"` : ""}>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<script>document.documentElement.classList.add("com-js")</script>
<meta name="theme-color" content="#ffffff">
<title data-en="${esc(titulo[1])}">${esc(titulo[0])}</title>
<meta name="description" content="${esc(desc[0])}" data-en-content="${esc(desc[1])}">
<meta property="og:site_name" content="Otávio Felix da Silva">
<meta property="og:title" content="${esc(titulo[0])}">
<meta property="og:description" content="${esc(desc[0])}">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${imagem}">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="${p}css/fontes.css">
<link rel="icon" href="${p}assets/favicon.svg?v=2" type="image/svg+xml">
<link rel="icon" href="${p}assets/favicon-32.png?v=2" sizes="32x32" type="image/png">
<link rel="icon" href="${p}assets/favicon-48.png?v=2" sizes="48x48" type="image/png">
<link rel="shortcut icon" href="${p}favicon.ico?v=2">
<link rel="apple-touch-icon" href="${p}assets/apple-touch-icon.png?v=2">
${linksCss(p, tema)}
</head>
<body>

<a class="pular-conteudo" href="#conteudo" data-en="Skip to content">Pular para o conteúdo</a>

<header class="cabecalho" id="cabecalho">
  <div class="cabecalho-miolo">
    <a href="${p}index.html" class="cabecalho-logo" aria-label="Otávio Felix — início"><span class="cabecalho-logo-marca" aria-hidden="true"></span></a>
    <nav class="cabecalho-links" id="cabecalho-links">
      <a href="${p}index.html" data-en="Home">Início</a>
      <a href="${p}projetos.html"${ativo ? ' class="atual" aria-current="page"' : ""} data-en="Projects">Projetos</a>
      <a href="${p}contato.html" data-en="Contact">Contato</a>
      <a href="https://otaviofelix-in.github.io/carreira/" data-en="Career ↗">Carreira ↗</a>
    </nav>
    <button id="botao-idioma" class="botao-idioma" aria-label="Switch language / Mudar idioma" title="PT / EN">
      <span id="botao-idioma-rotulo">EN</span>
    </button>
    <button id="botao-menu" class="botao-menu" aria-label="Abrir menu" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </div>
</header>
`;
}

function rodape(p) {
  return `
<footer class="rodape">
  <p>Otávio Felix da Silva · Paulínia, SP · <span id="ano"></span></p>
  <p class="rodape-links"><a href="https://www.linkedin.com/in/otaviofelix" target="_blank" rel="noopener">LinkedIn</a><a href="https://github.com/OtavioFelix-in" target="_blank" rel="noopener">GitHub</a><a href="${p}contato.html" data-en="Contact">Contato</a></p>
</footer>

<script type="module" src="${p}js/main.js${verRaiz("js/main.js")}"></script>
</body>
</html>
`;
}

const linkExterno = (l, classe) =>
  `<a href="${l.href}" target="_blank" rel="noopener" class="${classe}" ${t(l.texto)}</a>`;

// ---------- Card da listagem ----------
function cardProjeto(pr, p) {
  return `      <article class="cartao-projeto" data-categoria="${pr.categoria}">
        <a class="cartao-projeto-capa" href="${p}projetos/${pr.slug}.html" aria-label="${esc(pr.nome)}">
          ${capaMidia(pr, p, 'loading="lazy" ')}
        </a>
        <div class="cartao-projeto-corpo">
          <div class="cartao-projeto-info"><span class="cartao-status${pr.vivo ? " no-ar" : ""}" ${t(pr.status)}</span><span class="cartao-projeto-categoria" ${t(nomeCat(pr.categoria))}</span></div>
          <h3><a href="${p}projetos/${pr.slug}.html">${esc(pr.nome)}</a></h3>
          <p ${t(pr.resumo)}</p>
          <div class="cartao-tags">${pr.tags.map((x) => `<span>${esc(x)}</span>`).join("")}</div>
          <a class="cartao-link cartao-projeto-mais" href="${p}projetos/${pr.slug}.html" data-en="How it works →">Como funciona →</a>
        </div>
      </article>`;
}

function cardOutro(o) {
  const links = (o.links || []).map((l) => linkExterno(l, "cartao-link")).join("");
  // Com capa (imagem e vídeo), o topo do cartão é a capa e leva ao primeiro link; sem capa, é só o ícone.
  const topo = o.capa
    ? `<a class="cartao-projeto-capa" href="${o.links[0].href}" target="_blank" rel="noopener" aria-label="${esc(o.nome)}">
          ${capaMidia(o, "", 'loading="lazy" ')}
        </a>
        `
    : "";
  const icone = o.capa
    ? ""
    : `<svg class="cartao-icone" viewBox="0 0 64 64" aria-hidden="true"><rect x="1" y="1" width="62" height="62" rx="14" fill="${o.db ? "var(--banco-fundo)" : "var(--destaque-fundo)"}"/>${ICONES[o.icone]}</svg>
          `;
  return `      <article class="cartao-projeto${o.capa ? "" : " cartao-projeto-simples"}" data-categoria="${o.categoria}">
        ${topo}<div class="cartao-projeto-corpo">
          ${icone}<div class="cartao-projeto-info"><span class="cartao-status${o.recente ? " no-ar" : ""}" ${t(o.status)}</span><span class="cartao-projeto-categoria" ${t(nomeCat(o.categoria))}</span></div>
          <h3 data-en="${esc(o.nomeEn)}">${esc(o.nome)}</h3>
          <p ${t(o.resumo)}</p>
          <div class="cartao-tags">${o.tags.map((x) => `<span>${esc(x)}</span>`).join("")}</div>
          ${links ? `<div class="cartao-links">${links}</div>` : ""}${o.nota ? `<span class="cartao-nota" ${t(o.nota)}</span>` : ""}
        </div>
      </article>`;
}

// Cartão grande do projeto mais recente, no topo da lista da inicial.
function cardDestaque(o) {
  const links = (o.links || []).map((l) => linkExterno(l, "cartao-link")).join("");
  return `    <article class="destaque-projeto">
      <a class="destaque-capa" href="${o.links[0].href}" target="_blank" rel="noopener" aria-label="${esc(o.nome)}">
        ${capaMidia(o, "", 'loading="lazy" ')}
      </a>
      <div class="destaque-corpo">
        <div class="cartao-projeto-info"><span class="cartao-status no-ar" ${t(o.status)}</span><span class="cartao-projeto-categoria" ${t(nomeCat(o.categoria))}</span></div>
        <h3 data-en="${esc(o.nomeEn)}">${esc(o.nome)}</h3>
        <p ${t(o.resumo)}</p>
        <div class="cartao-tags">${o.tags.map((x) => `<span>${esc(x)}</span>`).join("")}</div>
        <div class="cartao-links">${links}</div>
      </div>
    </article>`;
}

// ---------- projetos.html ----------
function paginaLista() {
  const p = "";
  const filtros = [`<button class="filtro-botao ativo" data-filtro="todos" aria-pressed="true" data-en="All">Todos</button>`]
    .concat(categorias.map((c) => `<button class="filtro-botao" data-filtro="${c.id}" aria-pressed="false" ${t(c.nome)}</button>`))
    .join("\n      ");
  return cabeca({
    p,
    titulo: ["Projetos — Otávio Felix da Silva", "Projects — Otávio Felix da Silva"],
    desc: ["Apps, sites que ensinam e ferramentas com IA que eu tirei da cabeça e coloquei no ar, com a ideia e como cada um funciona por dentro.", "Apps, learning sites and AI tools I took from idea to live, with the idea and how each one works inside."],
    url: URL_SITE + "projetos.html",
    imagem: URL_SITE + "assets/projetos/prumo.jpg",
    ativo: true,
  }) + `
<main id="conteudo">

  <section class="secao secao-primeira" id="projetos">
    <p class="secao-sobretitulo" data-en="Projects">Projetos</p>
    <h1 class="secao-titulo" data-en="My personal and academic projects">Meus projetos pessoais e acadêmicos</h1>
    <p class="secao-intro" data-en="Apps, sites that teach and tools that make AI work better. Open a project to see the idea behind it and how it works inside.">Apps, sites que ensinam e ferramentas que fazem a IA trabalhar melhor. Abra um projeto para ver a ideia por trás e como ele funciona por dentro.</p>

    <div class="filtros" role="group" aria-label="Filtrar projetos">
      ${filtros}
    </div>

    <div class="grade-projetos">
${projetos.map((pr) => cardProjeto(pr, p)).join("\n")}
${outros.map(cardOutro).join("\n")}
    </div>
  </section>

  <section class="secao secao-chamada" id="contato-final">
    <h2 class="secao-titulo" data-en="Got an idea or a project?">Tem uma ideia ou um projeto?</h2>
    <p class="secao-nota" data-en="If you want to build something together, give feedback or talk about a role, send me a message.">Se quiser construir algo junto, dar um feedback ou conversar sobre uma vaga, me chama.</p>
    <div class="apresentacao-acoes">
      <a class="botao botao-principal" href="mailto:otavio.felix433@gmail.com" data-en="Send an email">Enviar e-mail</a>
      <a class="botao botao-vazado" href="https://www.linkedin.com/in/otaviofelix" target="_blank" rel="noopener">LinkedIn</a>
    </div>
  </section>

</main>
` + rodape(p);
}

// ---------- projetos/<slug>.html ----------
function paginaProjeto(pr) {
  const p = "../";
  const acoes = pr.links
    .map((l) => `<a href="${l.href}" target="_blank" rel="noopener" class="botao ${l.principal ? "botao-principal" : "botao-vazado"}" ${t(l.texto)}</a>`)
    .join("\n        ");
  const galeria = (pr.galeria || [])
    .map((g) => `    <figure class="caso-imagem">
      <img src="${p}assets/projetos/${g.img}${ver(g.img)}" alt="" loading="lazy" width="1000" height="625">
      <figcaption ${t(g.legenda)}</figcaption>
    </figure>`)
    .join("\n");

  return cabeca({
    p,
    titulo: [`${pr.nome} — Projetos de Otávio Felix`, `${pr.nome} — Otávio Felix's projects`],
    desc: pr.resumo,
    url: `${URL_SITE}projetos/${pr.slug}.html`,
    imagem: `${URL_SITE}assets/projetos/${pr.capa}`,
    ativo: true,
    tema: pr.tema,
  }) + `
<main id="conteudo">

  <article class="caso">
    <header class="secao secao-primeira caso-cabecalho">
      <a class="caso-voltar" href="${p}projetos.html" data-en="← All projects">← Todos os projetos</a>
      <div class="cartao-projeto-info"><span class="cartao-status${pr.vivo ? " no-ar" : ""}" ${t(pr.status)}</span><span class="cartao-projeto-categoria" ${t(nomeCat(pr.categoria))}</span><span class="cartao-projeto-categoria">${pr.ano}</span></div>
      <h1 class="caso-titulo">${esc(pr.nome)}</h1>
      <p class="caso-intro" ${t(pr.resumo)}</p>
      <div class="apresentacao-acoes">
        ${acoes}
      </div>
      ${pr.vinheta ? `<div class="caso-vinheta" aria-hidden="true">${pr.vinheta}</div>` : ""}
    </header>

    <figure class="caso-capa">
      ${capaMidia(pr, p)}
    </figure>

    <section class="secao caso-grade">
      <div class="caso-principal">
        <h2 class="caso-subtitulo" data-en="The idea">A ideia</h2>
${pr.ideia.map((par) => `        <p ${t(par)}</p>`).join("\n")}

        <h2 class="caso-subtitulo" data-en="What it does">O que dá para fazer</h2>
        <ul class="caso-lista">
${pr.recursos.map((r) => `          <li ${t(r)}</li>`).join("\n")}
        </ul>
      </div>
      <aside class="caso-lateral">
        <h2 class="caso-lateral-titulo" data-en="Built with">Feito com</h2>
        <div class="cartao-tags">${pr.tags.map((x) => `<span>${esc(x)}</span>`).join("")}</div>
        <h2 class="caso-lateral-titulo" data-en="How I built it">Como eu construí</h2>
        <p ${t(pr.como)}</p>
      </aside>
    </section>

${galeria}

    <section class="secao">
      <h2 class="caso-subtitulo" data-en="How it works inside">Como funciona por dentro</h2>
      <dl class="caso-partes">
${pr.dentro.map((d) => `        <div><dt><code>${esc(d.parte)}</code></dt><dd ${t(d.oque)}</dd></div>`).join("\n")}
      </dl>
${pr.destaque ? `      <p class="caso-destaque" ${t(pr.destaque)}</p>` : ""}
    </section>

  </article>

  <section class="secao secao-chamada" id="contato-final">
    <h2 class="secao-titulo" data-en="Want to talk about this project?">Quer conversar sobre este projeto?</h2>
    <p class="secao-nota" data-en="Feedback, an idea to build together or a role: send me a message.">Feedback, uma ideia para construir junto ou uma vaga: me chama.</p>
    <div class="apresentacao-acoes">
      <a class="botao botao-principal" href="mailto:otavio.felix433@gmail.com" data-en="Send an email">Enviar e-mail</a>
      <a class="botao botao-vazado" href="https://www.linkedin.com/in/otaviofelix" target="_blank" rel="noopener">LinkedIn</a>
    </div>
  </section>

</main>
` + rodape(p);
}

// ---------- index.html: cards em destaque e corpo da inicial ----------
// O hero e o cabeçalho ficam em index.html; o corpo vem de ferramentas/home-corpo.html.
const DESTAQUES = ["meu-bolso", "offpilot", "prumo"];
function trocar(html, marca, miolo) {
  const ini = `<!--${marca}:inicio-->`;
  const fim = `<!--${marca}:fim-->`;
  const a = html.indexOf(ini);
  const b = html.indexOf(fim);
  if (a < 0 || b < 0) throw new Error(`Marcadores ${marca} não encontrados em index.html`);
  return html.slice(0, a + ini.length) + "\n" + miolo + "\n" + html.slice(b);
}
function paginaInicio() {
  const caminho = join(RAIZ, "index.html");
  let html = readFileSync(caminho, "utf8");
  const cards = DESTAQUES.map((slug) => cardProjeto(projetos.find((x) => x.slug === slug), "")).join("\n");
  const destaque = cardDestaque(outros.find((x) => x.recente));
  let corpo = trocar(readFileSync(join(RAIZ, "ferramentas", "home-corpo.html"), "utf8"), "PROJETOS", cards);
  corpo = trocar(corpo, "DESTAQUE", destaque);
  html = trocar(html, "HOME", corpo.replace(/^\n+|\n+$/g, ""));
  writeFileSync(caminho, html);
}

mkdirSync(join(RAIZ, "projetos"), { recursive: true });
writeFileSync(join(RAIZ, "projetos.html"), paginaLista());
projetos.forEach((pr) => writeFileSync(join(RAIZ, "projetos", `${pr.slug}.html`), paginaProjeto(pr)));
paginaInicio();
console.log(`projetos.html + ${projetos.length} páginas em projetos/ + corpo de index.html`);
