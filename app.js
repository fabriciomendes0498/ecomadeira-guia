/* =========================================================
   EcoMadeira Mobile - lógica do aplicativo (js/app.js)

   Como funciona, em resumo:
   1. O endereço da página tem um "#" que diz qual tela mostrar
      (ex.: index.html#especies ou index.html#especie-jatoba).
   2. A função mostrarTela() lê esse "#" e chama a função que
      desenha a tela certa dentro do <main id="conteudo">.
   3. Os dados vêm da lista ESPECIES (arquivo dados/especies.js).
   ========================================================= */

const conteudo = document.getElementById("conteudo");

/* ---------- Funções de apoio ---------- */

// Formata número no padrão brasileiro (1074 -> "1.074"; 93.3 -> "93,3")
function formatar(numero) {
  return numero.toLocaleString("pt-BR", { maximumFractionDigits: 1 });
}

// Remove acentos e deixa minúsculo, para a pesquisa achar "macaranduba" = "Maçaranduba"
function normalizar(texto) {
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

// Mostra "[n]" com o número da referência, ou nada se não houver fonte
function citar(n) {
  return n ? ` <span class="ref">[${n}]</span>` : "";
}

// Texto padrão para informação não encontrada (regra do escopo: não estimar)
const NAO_DISPONIVEL = '<span class="indisp">Não disponível nas fontes consultadas.</span>';

/* ---------- Tela: Início ---------- */
function telaInicio() {
  conteudo.innerHTML = `
    <section class="capa">
      <h1>Consulta rápida de madeiras</h1>
      <p>Propriedades, durabilidade e aplicações das espécies usadas na construção civil, com as referências de cada informação.</p>
    </section>
    <p class="sub">Protótipo inicial em desenvolvimento: ${ESPECIES.length} espécies cadastradas até agora.</p>

    <input class="busca" id="buscaInicio" type="search" placeholder="Pesquisar espécie (ex.: jatobá)" aria-label="Pesquisar espécie">

    <div class="atalhos">
      <a class="atalho" href="#especies"><strong>Espécies</strong><span>${ESPECIES.length} espécies cadastradas</span></a>
      <a class="atalho breve" href="#comparar"><strong>Comparar</strong><span>em desenvolvimento</span></a>
      <a class="atalho breve" href="#calculadoras"><strong>Calculadoras</strong><span>em desenvolvimento</span></a>
      <a class="atalho" href="#sobre"><strong>Sobre</strong><span>fontes e informações</span></a>
    </div>

    <p class="aviso">Conteúdo de caráter informativo. Não substitui o projeto estrutural feito por profissional habilitado.</p>
  `;
  // Ao digitar na pesquisa da tela inicial, vai para o catálogo já filtrado
  document.getElementById("buscaInicio").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      termoBusca = e.target.value;
      location.hash = "especies";
    }
  });
}

/* ---------- Tela: Catálogo de espécies ---------- */
let termoBusca = "";   // guarda o que foi digitado na pesquisa

function telaCatalogo() {
  conteudo.innerHTML = `
    <h1>Espécies</h1>
    <p class="sub">Pesquise pelo nome popular ou científico.</p>
    <input class="busca" id="busca" type="search" placeholder="Pesquisar..." aria-label="Pesquisar espécie">
    <ul class="lista" id="lista"></ul>
  `;
  const campo = document.getElementById("busca");
  campo.value = termoBusca;
  campo.addEventListener("input", () => {
    termoBusca = campo.value;
    desenharLista();
  });
  desenharLista();
}

function desenharLista() {
  const termo = normalizar(termoBusca.trim());

  // Filtra: a espécie aparece se o termo estiver no nome popular, científico ou nos outros nomes
  const encontradas = ESPECIES.filter((esp) => {
    const textoDaEspecie = normalizar(esp.nomePopular + " " + esp.nomeCientifico + " " + esp.outrosNomes.join(" "));
    return textoDaEspecie.includes(termo);
  });

  const lista = document.getElementById("lista");
  if (encontradas.length === 0) {
    lista.innerHTML = `<li class="vazio">Nenhuma espécie encontrada para "${termoBusca}".</li>`;
    return;
  }

  // Cria um cartão para cada espécie encontrada
  lista.innerHTML = encontradas.map((esp) => `
    <li>
      <a class="cartao" href="#especie-${esp.id}">
        <span class="tora">${esp.nomePopular[0]}</span>
        <span class="nomes"><strong>${esp.nomePopular}</strong><em>${esp.nomeCientifico}</em></span>
        <span class="dado"><b>${formatar(esp.densidade12)}</b>kg/m³</span>
      </a>
    </li>
  `).join("");
}

/* ---------- Tela: Ficha de uma espécie ---------- */
function telaFicha(id) {
  const esp = ESPECIES.find((e) => e.id === id);
  if (!esp) { telaCatalogo(); return; }

  // Tabela de propriedades: [nome da propriedade, valor, unidade]
  const propriedades = [
    ["Densidade aparente (12%)", esp.densidade12, "kg/m³"],
    ["Compressão paralela às fibras (f<sub>c0</sub>)", esp.fc0, "MPa"],
    ["Tração paralela às fibras (f<sub>t0</sub>)", esp.ft0, "MPa"],
    ["Tração normal às fibras (f<sub>t90</sub>)", esp.ft90, "MPa"],
    ["Cisalhamento (f<sub>v</sub>)", esp.fv, "MPa"],
    ["Módulo de elasticidade (E<sub>c0</sub>)", esp.Ec0, "MPa"]
  ];

  conteudo.innerHTML = `
    <a class="voltar" href="#especies">← Espécies</a>
    <h1>${esp.nomePopular}</h1>
    <p class="cientifico">${esp.nomeCientifico}</p>
    <span class="selo">${esp.grupo}</span>

    <div class="foto">Fotografia ilustrativa<br>(a inserir após verificar a permissão de uso da imagem)</div>

    <h2>Outros nomes</h2>
    <p>${esp.outrosNomes.join(", ")}${citar(esp.outrosNomesFonte)}</p>

    <h2>Propriedades físicas e mecânicas</h2>
    <table class="tabela">
      ${propriedades.map(([nome, valor, unidade]) => `
        <tr>
          <th scope="row">${nome}</th>
          <td class="valor">${valor != null ? formatar(valor) : "—"}</td>
          <td class="unid">${unidade}</td>
        </tr>`).join("")}
    </table>
    <p class="nota">Valores médios, teor de umidade de 12%, obtidos em ${esp.nCP} corpos de prova isentos de defeitos (ensaios do LaMEM/EESC-USP). Fonte [1]. Valores médios não são valores característicos de projeto.</p>

    <h2>Durabilidade natural</h2>
    <p>${esp.durabilidade ? esp.durabilidade + citar(esp.durabilidadeFonte) : NAO_DISPONIVEL}</p>

    <h2>Tratabilidade</h2>
    <p>${esp.tratabilidade ? esp.tratabilidade + citar(esp.tratabilidadeFonte) : NAO_DISPONIVEL}</p>

    <h2>Aplicações na construção civil</h2>
    <ul class="tags">${esp.aplicacoes.map((a) => `<li>${a}</li>`).join("")}</ul>
    <p class="ref">Fonte [${esp.aplicacoesFonte}]</p>

    ${esp.observacoes ? `<h2>Observações</h2><p>${esp.observacoes}</p>` : ""}

    <h2>Referências</h2>
    <ol class="refs">${referenciasDaFicha(esp)}</ol>
  `;
}

// Junta só as referências usadas nesta ficha, sem repetir
function referenciasDaFicha(esp) {
  const usadas = [1, esp.outrosNomesFonte, esp.durabilidadeFonte, esp.tratabilidadeFonte, esp.aplicacoesFonte]
    .filter((n) => n)                                   // tira os nulos
    .filter((n, i, lista) => lista.indexOf(n) === i)    // tira os repetidos
    .sort();
  return usadas.map((n) => `<li value="${n}">${REFERENCIAS[n]}</li>`).join("");
}

/* ---------- Telas ainda em desenvolvimento ---------- */
function telaEmBreve(titulo, texto) {
  conteudo.innerHTML = `
    <h1>${titulo}</h1>
    <p class="sub">${texto}</p>
    <p class="aviso">Módulo previsto no cronograma do projeto. Ainda não implementado neste protótipo.</p>
  `;
}

/* ---------- Tela: Sobre ---------- */
function telaSobre() {
  conteudo.innerHTML = `
    <h1>Sobre o aplicativo</h1>
    <p>O EcoMadeira Mobile é um aplicativo de consulta técnica sobre madeiras para a construção civil, desenvolvido pela EcoMadeira.</p>
    <p class="sub">Versão 0.1: protótipo inicial (dezembro de 2026), com ${ESPECIES.length} espécies cadastradas.</p>

    <h2>Fontes das informações</h2>
    <ol class="refs">${Object.entries(REFERENCIAS).map(([n, r]) => `<li value="${n}">${r}</li>`).join("")}</ol>

    <h2>Importante</h2>
    <p>As informações têm caráter informativo e não substituem o projeto estrutural. Os valores de resistência apresentados são médios; o dimensionamento deve seguir a ABNT NBR 7190-1:2022.</p>
    <p>Informações não encontradas nas fontes consultadas aparecem como "Não disponível", sem estimativas.</p>

    <h2>Plataforma EcoMadeira</h2>
    <p><a href="https://ecomadeiraweb.com/">ecomadeiraweb.com</a></p>
  `;
}

/* ---------- Navegação: decide qual tela mostrar ---------- */
function mostrarTela() {
  const rota = location.hash.replace("#", "") || "inicio";

  if (rota === "inicio") telaInicio();
  else if (rota === "especies") telaCatalogo();
  else if (rota.startsWith("especie-")) telaFicha(rota.replace("especie-", ""));
  else if (rota === "comparar") telaEmBreve("Comparar espécies", "Seleção de duas ou três espécies e tabela comparativa.");
  else if (rota === "calculadoras") telaEmBreve("Calculadoras", "Volume, massa estimada, custo e conversão de unidades.");
  else if (rota === "sobre") telaSobre();
  else telaInicio();

  // Destaca no menu inferior a aba atual
  const aba = rota.startsWith("especie-") ? "especies" : rota;
  document.querySelectorAll(".menu a").forEach((link) => {
    link.classList.toggle("ativo", link.dataset.aba === aba);
  });

  window.scrollTo(0, 0);
}

// Mostra a tela certa ao abrir a página e sempre que o "#" mudar
window.addEventListener("hashchange", mostrarTela);
mostrarTela();

/* ---------- Registro do service worker (permite instalar e usar offline) ---------- */
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js");
}
