// Guarda e lê a escolha de idioma do visitante no navegador.
// O localStorage pode estar bloqueado (navegação privada, política do navegador):
// nesse caso o site segue funcionando, só não lembra do idioma na próxima visita.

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
  }
}
