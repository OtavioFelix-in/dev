// Guarda e lê as escolhas do visitante (tema e idioma) no navegador.
// O localStorage pode estar bloqueado (navegação privada, política do navegador):
// nesse caso o site segue funcionando, só não lembra da escolha na próxima visita.

export function lerPreferencia(chave) {
  try {
    return localStorage.getItem(chave);
  } catch (erro) {
    return null;
  }
}

export function gravarPreferencia(chave, valor) {
  try {
    localStorage.setItem(chave, valor);
  } catch (erro) {
    // sem localStorage: segue sem lembrar
  }
}
