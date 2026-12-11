// Rodapé: escreve o ano atual, para o © nunca ficar desatualizado.

export function iniciarRodape() {
  const ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();
}
