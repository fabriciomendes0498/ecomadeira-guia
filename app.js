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
        <span class="dado"><b>${esp.classe}</b>classe</span>
      </a>
    </li>
  `).join("");
}

/* ---------- Tela: Ficha de uma espécie ---------- */
function telaFicha(id) {
  const esp = ESPECIES.find((e) => e.id === id);
  if (!esp) { telaCatalogo(); return; }

  // Valores da classe de resistência da espécie (lista CLASSES em especies.js)
  const c = CLASSES[esp.classe];
  // Tabela de propriedades: [nome da propriedade, valor, unidade]
  const propriedades = [
    ["Resistência característica à compressão paralela às fibras (f<sub>c0,k</sub>)", c.fc0k, "MPa"],
    ["Resistência característica ao cisalhamento (f<sub>v0,k</sub>)", c.fv0k, "MPa"],
    ["Módulo de elasticidade médio (E<sub>c0,med</sub>)", c.Ec0med, "MPa"],
    ["Densidade a 12% de umidade", c.densidade, "kg/m³"]
  ];

  conteudo.innerHTML = `
    <a class="voltar" href="#especies">← Espécies</a>
    <h1>${esp.nomePopular}</h1>
    <p class="cientifico">${esp.nomeCientifico}</p>
    <span class="selo">${esp.grupo}</span>

    <div class="foto">Fotografia ilustrativa<br>(a inserir após verificar a permissão de uso da imagem)</div>

    <h2>Outros nomes</h2>
    <p>${esp.outrosNomes.join(", ")}${citar(esp.outrosNomesFonte)}</p>

    <h2>Classe de resistência</h2>
    <p class="classe"><b>${esp.classe}</b> <span class="ref">[2]</span></p>

    <h2>Propriedades da classe ${esp.classe}</h2>
    <table class="tabela">
      ${propriedades.map(([nome, valor, unidade]) => `
        <tr>
          <th scope="row">${nome}</th>
          <td class="valor">${formatar(valor)}</td>
          <td class="unid">${unidade}</td>
        </tr>`).join("")}
    </table>
    <p class="nota">Valores da classe de resistência para umidade de 12% (ABNT NBR 7190-1:2022, Tabela 2) [1]. A classe da espécie segue a ABNT NBR 7190-3:2022, Tabela A.1 [2].</p>

    <h2>Propriedades complementares</h2>
    <table class="tabela">
      <tr><th scope="row">Módulo de elasticidade característico (E<sub>0,05</sub> = 0,7 · E<sub>c0,med</sub>)</th>
          <td class="valor">${formatar(0.7 * c.Ec0med)}</td><td class="unid">MPa</td></tr>
      <tr><th scope="row">Módulo de elasticidade transversal (G<sub>med</sub> = E<sub>0,med</sub> / 16)</th>
          <td class="valor">${formatar(c.Ec0med / 16)}</td><td class="unid">MPa</td></tr>
    </table>
    <p class="nota">Com a Tabela 2, considera-se E<sub>0,med</sub> = E<sub>c0,med</sub> (item 5.8.7) [1].</p>

    <h2>Valores de cálculo</h2>
    <p class="sub">Madeira serrada. Escolha a classe de carregamento e a classe de umidade:</p>
    <div class="calc">
      <label>Classe de carregamento
        <select id="carga">
          <option value="0.60">Permanente (0,60)</option>
          <option value="0.70" selected>Longa duração (0,70)</option>
          <option value="0.80">Média duração (0,80)</option>
          <option value="0.90">Curta duração (0,90)</option>
          <option value="1.10">Instantânea (1,10)</option>
        </select>
      </label>
      <label>Classe de umidade
        <select id="umidade">
          <option value="1.00" selected>1: até 65% (1,00)</option>
          <option value="0.90">2: 65% a 75% (0,90)</option>
          <option value="0.80">3: 75% a 85% (0,80)</option>
          <option value="0.70">4: acima de 85% (0,70)</option>
        </select>
      </label>
    </div>
    <table class="tabela" id="resultado"></table>
    <p class="nota">X<sub>d</sub> = k<sub>mod</sub> · X<sub>k</sub> / γ<sub>w</sub>, com k<sub>mod</sub> = k<sub>mod1</sub> · k<sub>mod2</sub> (Tabelas 4 e 5); γ<sub>w</sub> = 1,4 para tensões normais e 1,8 para cisalhamento (item 5.8.5). Com a Tabela 2: f<sub>t0,d</sub> = f<sub>c0,d</sub> (6.2.2) e f<sub>m,d</sub> = f<sub>c0,d</sub> (6.3.4) [1].</p>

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

  // Calcula os valores de cálculo sempre que o usuário muda uma opção
  const atualizar = () => {
    const kmod1 = Number(document.getElementById("carga").value);
    const kmod2 = Number(document.getElementById("umidade").value);
    const kmod = kmod1 * kmod2;
    const fc0d = kmod * c.fc0k / 1.4;
    const fv0d = kmod * c.fv0k / 1.8;
    const linhas = [
      ["k<sub>mod</sub> = k<sub>mod1</sub> · k<sub>mod2</sub>", kmod.toLocaleString("pt-BR", { maximumFractionDigits: 3 }), ""],
      ["Compressão paralela (f<sub>c0,d</sub>)", formatar(fc0d), "MPa"],
      ["Tração paralela (f<sub>t0,d</sub> = f<sub>c0,d</sub>)", formatar(fc0d), "MPa"],
      ["Flexão (f<sub>m,d</sub> = f<sub>c0,d</sub>)", formatar(fc0d), "MPa"],
      ["Cisalhamento (f<sub>v0,d</sub>)", fv0d.toLocaleString("pt-BR", { maximumFractionDigits: 2 }), "MPa"]
    ];
    document.getElementById("resultado").innerHTML = linhas.map(([n, v, u]) =>
      `<tr><th scope="row">${n}</th><td class="valor">${v}</td><td class="unid">${u}</td></tr>`).join("");
  };
  document.getElementById("carga").addEventListener("change", atualizar);
  document.getElementById("umidade").addEventListener("change", atualizar);
  atualizar();
}

// Junta só as referências usadas nesta ficha, sem repetir
function referenciasDaFicha(esp) {
  const usadas = [1, 2, esp.outrosNomesFonte, esp.durabilidadeFonte, esp.tratabilidadeFonte, esp.aplicacoesFonte]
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
    <p>As informações têm caráter informativo e não substituem o projeto estrutural. As propriedades mostradas são os valores da classe de resistência de cada espécie, conforme a ABNT NBR 7190:2022; o dimensionamento deve seguir a norma completa.</p>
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
