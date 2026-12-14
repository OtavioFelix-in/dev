// Transição suave entre páginas: a página aparece com um fade e, ao clicar num link interno,
// some rapidamente antes de abrir a próxima. O CSS só esconde o conteúdo quando o JavaScript
// roda (classe com-js no <html>), então sem JS nada fica invisível.

const DURACAO_SAIDA_MS = 180;

function ehLinkDePaginaInterna(link) {
  const destino = link.getAttribute("href");
  if (!destino) return false;
  if (link.target === "_blank" || link.hasAttribute("download")) return false;
  if (destino.startsWith("#")) return false;
  if (/^(https?:)?\/\//.test(destino) || destino.startsWith("mailto:") || destino.startsWith("tel:")) return false;
  return destino.endsWith(".html");
}

export function iniciarTransicao() {
  requestAnimationFrame(() => {
    document.body.classList.add("pagina-carregada");
  });

  // Ao voltar ou avançar pelo navegador, a página pode vir da memória (bfcache) ainda com a
  // classe "pagina-saindo", ou seja, invisível. Aqui ela volta a aparecer.
  window.addEventListener("pageshow", (evento) => {
    if (evento.persisted || document.body.classList.contains("pagina-saindo")) {
      document.body.classList.remove("pagina-saindo");
      document.body.classList.add("pagina-carregada");
    }
  });

  document.addEventListener("click", (evento) => {
    const link = evento.target.closest("a");
    if (!link || !ehLinkDePaginaInterna(link)) return;

    evento.preventDefault();
    document.body.classList.remove("pagina-carregada");
    document.body.classList.add("pagina-saindo");
    setTimeout(() => {
      window.location.href = link.getAttribute("href");
    }, DURACAO_SAIDA_MS);
  });
}
