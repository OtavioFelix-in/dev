// Revelação ao rolar: quando uma seção entra na tela ela ganha a classe "visivel",
// e o CSS desenha o traço sob o título e a linha ao lado do sobretítulo.
// O conteúdo já está visível desde o início; isto só dispara o enfeite.

export function iniciarRevelacao() {
  const secoes = document.querySelectorAll(".secao");

  if (!("IntersectionObserver" in window)) {
    secoes.forEach((secao) => secao.classList.add("visivel"));
    return;
  }

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        entrada.target.classList.add("visivel");
        observador.unobserve(entrada.target);
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
  );

  secoes.forEach((secao) => observador.observe(secao));
}
