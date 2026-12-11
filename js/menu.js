// Menu do cabeçalho no celular: o botão abre e fecha a lista de links,
// e escolher um link fecha o menu.

export function iniciarMenu() {
  const botao = document.getElementById("botao-menu");
  const links = document.getElementById("cabecalho-links");
  if (!botao || !links) return;

  botao.addEventListener("click", () => {
    const aberto = links.classList.toggle("aberto");
    botao.setAttribute("aria-expanded", aberto ? "true" : "false");
  });

  links.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      links.classList.remove("aberto");
      botao.setAttribute("aria-expanded", "false");
    });
  });
}
