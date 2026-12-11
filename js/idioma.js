// Idioma português e inglês, trocados pelo botão do cabeçalho.
//
// Como funciona: o texto em português fica escrito na própria tag e a tradução vai no atributo
// data-en. Assim, sem JavaScript, o site continua legível em português.
//   <h1 data-en="Hello">Olá</h1>
// Ao trocar para inglês, o texto original é guardado em data-pt (para poder voltar) e
// substituído pelo data-en. Metadados (<meta>) usam data-en-content no lugar de data-en.

import { lerPreferencia, gravarPreferencia } from "./armazenamento.js";

const CHAVE = "of-lang";

function aplicarIdioma(idioma) {
  const ingles = idioma === "en";

  document.querySelectorAll("[data-en]").forEach((elemento) => {
    if (ingles) {
      if (!elemento.hasAttribute("data-pt")) {
        elemento.setAttribute("data-pt", elemento.textContent);
      }
      elemento.textContent = elemento.getAttribute("data-en");
    } else if (elemento.hasAttribute("data-pt")) {
      elemento.textContent = elemento.getAttribute("data-pt");
    }
  });

  document.querySelectorAll("[data-en-content]").forEach((meta) => {
    if (!meta.hasAttribute("data-pt-content")) {
      meta.setAttribute("data-pt-content", meta.getAttribute("content"));
    }
    meta.setAttribute("content", meta.getAttribute(ingles ? "data-en-content" : "data-pt-content"));
  });

  document.documentElement.lang = ingles ? "en" : "pt-BR";

  // O botão mostra o idioma para o qual ele troca, não o idioma atual.
  const rotulo = document.getElementById("botao-idioma-rotulo");
  if (rotulo) rotulo.textContent = ingles ? "PT" : "EN";

  const botao = document.getElementById("botao-idioma");
  if (botao) botao.setAttribute("aria-label", ingles ? "Mudar para português" : "Switch to English");
}

export function iniciarIdioma() {
  const salvo = lerPreferencia(CHAVE);
  if (salvo) aplicarIdioma(salvo);

  const botao = document.getElementById("botao-idioma");
  if (!botao) return;

  botao.addEventListener("click", () => {
    const proximo = document.documentElement.lang === "en" ? "pt" : "en";
    aplicarIdioma(proximo);
    gravarPreferencia(CHAVE, proximo);
  });
}
