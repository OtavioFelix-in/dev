// Tema claro e escuro. A escolha fica lembrada no navegador.
// O tema vai no atributo data-tema do <html>, que o CSS usa para trocar as cores.
// Os valores gravados continuam "light" e "dark": são o que os visitantes antigos já têm guardado.

import { lerPreferencia, gravarPreferencia } from "./armazenamento.js";

const CHAVE = "of-theme";

function aplicarTema(tema) {
  document.documentElement.setAttribute("data-tema", tema === "light" ? "light" : "dark");
}

export function iniciarTema() {
  const salvo = lerPreferencia(CHAVE);
  if (salvo) aplicarTema(salvo);

  const botao = document.getElementById("botao-tema");
  if (!botao) return;

  botao.addEventListener("click", () => {
    const atual = document.documentElement.getAttribute("data-tema") === "light" ? "light" : "dark";
    const proximo = atual === "light" ? "dark" : "light";
    aplicarTema(proximo);
    gravarPreferencia(CHAVE, proximo);
  });
}
