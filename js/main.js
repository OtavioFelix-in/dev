// Ponto de entrada do site: liga cada recurso. A lógica de cada um fica no seu arquivo.
// Carregado pelas páginas com <script type="module">.

import { iniciarTransicao } from "./transicao.js";
import { iniciarTema } from "./tema.js";
import { iniciarIdioma } from "./idioma.js";
import { iniciarMenu } from "./menu.js";
import { iniciarFiltros } from "./filtros.js";
import { iniciarCapasVideo } from "./capas-video.js";
import { iniciarRevelacao } from "./revelacao.js";
import { iniciarRodape } from "./rodape.js";

iniciarTransicao();
iniciarTema();
iniciarIdioma();
iniciarMenu();
iniciarFiltros();
iniciarCapasVideo();
iniciarRevelacao();
iniciarRodape();
