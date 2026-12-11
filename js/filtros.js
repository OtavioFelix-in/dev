// Filtro dos projetos por tipo (Todos, Apps, Sites que ensinam...).
// Cada botão traz o tipo em data-filtro; cada cartão de projeto traz o dele em data-categoria.
// O filtro "todos" mostra tudo.

export function iniciarFiltros() {
  const botoes = document.querySelectorAll(".filtro-botao");
  if (!botoes.length) return;

  botoes.forEach((botao) => {
    botao.addEventListener("click", () => {
      const filtro = botao.getAttribute("data-filtro");

      botoes.forEach((outro) => {
        const ativo = outro === botao;
        outro.classList.toggle("ativo", ativo);
        outro.setAttribute("aria-pressed", ativo ? "true" : "false");
      });

      document.querySelectorAll(".cartao-projeto").forEach((cartao) => {
        cartao.hidden = filtro !== "todos" && cartao.getAttribute("data-categoria") !== filtro;
      });
    });
  });
}
