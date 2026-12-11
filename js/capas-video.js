// Capas em vídeo: cada vídeo só toca enquanto aparece na tela, para não gastar bateria nem dados
// com o que o visitante não está vendo. Com "reduzir movimento" ligado, o vídeo não toca
// e fica só a imagem parada (o poster).

export function iniciarCapasVideo() {
  const videos = document.querySelectorAll("video.capa-video");
  if (!videos.length) return;
  if (!("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        const video = entrada.target;
        if (entrada.isIntersecting) {
          // play() devolve uma promessa que falha se o navegador bloquear a reprodução; sem problema.
          const tocando = video.play();
          if (tocando && tocando.catch) tocando.catch(() => {});
        } else {
          video.pause();
        }
      });
    },
    { threshold: 0.25 }
  );

  videos.forEach((video) => observador.observe(video));
}
