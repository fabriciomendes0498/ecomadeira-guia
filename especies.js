/*
  especies.js
  ------------------
  Cadastro das espécies do EcoMadeira Mobile.

  Referência normativa: ABNT NBR 7190:2022.
   - A CLASSE DE RESISTÊNCIA e o nome científico de cada espécie nativa vêm da
     ABNT NBR 7190-3:2022, Anexo A, Tabela A.1, páginas 34 a 36 (fonte 2).
   - Os VALORES de cada classe (fc0,k, fv0,k, Ec0,med e densidade)
     vêm da ABNT NBR 7190-1:2022, Tabela 2, página 12 (fonte 1), e estão na lista CLASSES abaixo.
   - Os valores de cálculo usam kmod (Tabelas 4 e 5) e γw (item 5.8.5) da mesma norma.
     O app busca os valores automaticamente pela classe da espécie.

  Para cadastrar uma espécie nova, copie um bloco { ... }, cole no fim da lista
  ESPECIES e troque os valores. Informação não encontrada nas fontes: use null
  (o app mostra "Não disponível nas fontes consultadas").
  Os campos que terminam em "Fonte" recebem o número da referência (lista REFERENCIAS).
*/

/* Classes de resistência de espécies de florestas nativas
   (ABNT NBR 7190-1:2022, Tabela 2 - valores para umidade de 12%) */
const CLASSES = {
  D20: { fc0k: 20, fv0k: 4, Ec0med: 10000, densidade: 500 },
  D30: { fc0k: 30, fv0k: 5, Ec0med: 12000, densidade: 625 },
  D40: { fc0k: 40, fv0k: 6, Ec0med: 14500, densidade: 750 },
  D50: { fc0k: 50, fv0k: 7, Ec0med: 16500, densidade: 850 },
  D60: { fc0k: 60, fv0k: 8, Ec0med: 19500, densidade: 1000 }
};

const ESPECIES = [
  {
    id: "jatoba",
    nomePopular: "Jatobá",
    nomeCientifico: "Hymenaea stilbocarpa",
    outrosNomes: ["jataí", "jatobá-curuba", "jutaí", "jutaí-açu", "jutaí-mirim", "copal", "quebra-machado"],
    outrosNomesFonte: 3,
    grupo: "Folhosa nativa",
    classe: "D60",
    durabilidade: "H. courbaril: altamente resistente a cupins e a fungos apodrecedores, mas suscetível a perfuradores marinhos. H. stilbocarpa: moderadamente durável.",
    durabilidadeFonte: 3,
    tratabilidade: "Cerne impermeável a soluções preservativas, mesmo em tratamento sob pressão.",
    tratabilidadeFonte: 3,
    aplicacoes: ["dormentes e cruzetas", "vigas, caibros e tesouras", "portas, janelas e batentes", "forros, lambris, rodapés e painéis", "assoalhos"],
    aplicacoesFonte: 3,
    observacoes: "O nome Jatobá reúne várias espécies do gênero Hymenaea, com durabilidade diferente entre elas."
  },
  {
    id: "ipe",
    nomePopular: "Ipê",
    nomeCientifico: "Tabebuia serratifolia",
    outrosNomes: ["ipê-amarelo", "ipê-tabaco", "pau-d'arco", "piúva", "lapacho"],
    outrosNomesFonte: 4,
    grupo: "Folhosa nativa",
    classe: "D60",
    durabilidade: "Boa durabilidade natural.",
    durabilidadeFonte: 4,
    tratabilidade: null,
    tratabilidadeFonte: null,
    aplicacoes: ["estruturas de cobertura", "pilares, postes e estacas", "dormentes e cruzetas", "esquadrias", "pisos residenciais e industriais", "deques", "revestimentos internos e externos"],
    aplicacoesFonte: 4,
    observacoes: null
  },
  {
    id: "macaranduba",
    nomePopular: "Maçaranduba",
    nomeCientifico: "Manilkara sp.",
    outrosNomes: ["maçaranduba-amarela", "maçaranduba-vermelha", "parajuba", "aparaiú", "balata", "chauá"],
    outrosNomesFonte: 4,
    grupo: "Folhosa nativa",
    classe: "D60",
    durabilidade: null,
    durabilidadeFonte: null,
    tratabilidade: null,
    tratabilidadeFonte: null,
    aplicacoes: ["estruturas de cobertura", "pilares e postes", "estacas marítimas", "dormentes e cruzetas", "esquadrias", "pisos residenciais e industriais"],
    aplicacoesFonte: 4,
    observacoes: null
  },
  {
    id: "angelim-pedra",
    nomePopular: "Angelim-pedra",
    nomeCientifico: "Hymenolobium petraeum",
    outrosNomes: ["angelim", "angelim-amarelo", "angelim-da-mata", "angelim-do-pará", "angelim-macho", "mirarema"],
    outrosNomesFonte: 3,
    grupo: "Folhosa nativa",
    classe: "D50",
    durabilidade: "Durável a muito durável contra fungos apodrecedores; resistente a cupins-de-madeira-seca; moderadamente resistente a perfuradores marinhos.",
    durabilidadeFonte: 3,
    tratabilidade: "Cerne difícil de preservar; alburno muito fácil de preservar sob pressão (creosoto ou CCA).",
    tratabilidadeFonte: 3,
    aplicacoes: ["vigas e caibros", "portas, venezianas e caixilhos", "ripas e caibros secundários", "forros e lambris", "andaimes, pontaletes e fôrmas"],
    aplicacoesFonte: 3,
    observacoes: "Outras espécies do gênero Hymenolobium também são comercializadas como angelim-pedra (fonte 3)."
  },
  {
    id: "cupiuba",
    nomePopular: "Cupiúba",
    nomeCientifico: "Goupia glabra",
    outrosNomes: ["peroba-do-norte", "peroba-fedida", "copiúba", "copiúva", "cupiúba-rosa", "cachaceiro", "peniqueiro", "vinagreiro"],
    outrosNomesFonte: 3,
    grupo: "Folhosa nativa",
    classe: "D40",
    durabilidade: "Moderadamente resistente a fungos apodrecedores e a cupins.",
    durabilidadeFonte: 3,
    tratabilidade: "Moderadamente permeável a soluções preservativas (creosoto e CCA).",
    tratabilidadeFonte: 3,
    aplicacoes: ["postes, mourões, cruzetas e esteios", "pontes e pranchas de contenção", "vigas e caibros"],
    aplicacoesFonte: 3,
    observacoes: "Na Tabela A.1 da ABNT NBR 7190-3:2022 aparece com o nome Copiúba. Cheiro desagradável quando recém-cortada."
  }
];

/* Lista de referências. O número de cada uma é o que vai nos campos "...Fonte". */
const REFERENCIAS = {
  1: "ASSOCIAÇÃO BRASILEIRA DE NORMAS TÉCNICAS. NBR 7190-1: Projeto de estruturas de madeira – Parte 1: Critérios de dimensionamento. Rio de Janeiro: ABNT, 2022. Itens 5.8.4, 5.8.5, 5.8.7, 6.2.2 e 6.3.4; Tabelas 2, 4 e 5.",
  2: "ASSOCIAÇÃO BRASILEIRA DE NORMAS TÉCNICAS. NBR 7190-3: Projeto de estruturas de madeira – Parte 3: Métodos de ensaio para corpos de prova isentos de defeitos para madeiras de florestas nativas. Rio de Janeiro: ABNT, 2022. Anexo A, Tabela A.1.",
  3: "ZENID, G. J. (coord.). Madeira: uso sustentável na construção civil. 2. ed. São Paulo: Instituto de Pesquisas Tecnológicas (IPT): SVMA, 2009. (Publicação IPT, 3010). Fichas de espécies.",
  4: "MELO, J. E.; CAMARGOS, J. A. A. A madeira e seus usos. Brasília: Serviço Florestal Brasileiro / Laboratório de Produtos Florestais (LPF), 2016. Fichas por espécie."
};
