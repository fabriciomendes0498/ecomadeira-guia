/*
  dados/especies.js
  ------------------
  Cadastro das espécies do EcoMadeira Guia (entrega de 21/12: 5 espécies).

  Cada espécie é um "objeto" com os mesmos campos. Para cadastrar uma nova,
  copie um bloco { ... }, cole no fim da lista e troque os valores.

  Regras do escopo do projeto:
   - toda informação precisa ter referência (campo "fonte" -> ver REFERENCIAS no fim);
   - o que não foi encontrado nas fontes fica como null e aparece como
     "Não disponível nas fontes consultadas" (sem estimativa).

  Propriedades mecânicas (fonte 1): valores MÉDIOS, umidade 12%,
  ensaios do LaMEM/EESC-USP, conforme ABNT NBR 7190:1997, Anexo E.

  Na entrega de 15/01 este arquivo vira um .json (está em .js agora para o
  protótipo abrir com dois cliques, sem precisar de servidor).
*/

const ESPECIES = [
  {
    id: "jatoba",
    nomePopular: "Jatobá",
    nomeCientifico: "Hymenaea spp.",
    outrosNomes: ["jataí", "jatobá-curuba", "jutaí", "jutaí-açu", "jutaí-mirim", "copal", "quebra-machado"],
    outrosNomesFonte: 2,
    grupo: "Folhosa (dicotiledônea) nativa",
    densidade12: 1074,          // kg/m³, massa específica aparente a 12% (fonte 1)
    fc0: 93.3,                  // MPa, compressão paralela às fibras
    ft0: 157.5,                 // MPa, tração paralela às fibras
    ft90: 3.2,                  // MPa, tração normal às fibras
    fv: 15.7,                   // MPa, cisalhamento
    Ec0: 23607,                 // MPa, módulo de elasticidade na compressão paralela
    nCP: 20,                    // nº de corpos de prova
    durabilidade: "H. courbaril: altamente resistente a cupins e a fungos apodrecedores, mas suscetível a perfuradores marinhos. H. stilbocarpa: moderadamente durável.",
    durabilidadeFonte: 2,
    tratabilidade: "Cerne impermeável a soluções preservativas, mesmo em tratamento sob pressão.",
    tratabilidadeFonte: 2,
    aplicacoes: ["dormentes e cruzetas", "vigas, caibros e tesouras", "portas, janelas e batentes", "forros, lambris, rodapés e painéis", "assoalhos"],
    aplicacoesFonte: 2,
    observacoes: "O nome Jatobá reúne várias espécies do gênero Hymenaea, com durabilidade diferente entre elas."
  },
  {
    id: "ipe",
    nomePopular: "Ipê",
    nomeCientifico: "Tabebuia serratifolia",
    outrosNomes: ["ipê-amarelo", "ipê-tabaco", "pau-d'arco", "piúva", "lapacho"],
    outrosNomesFonte: 3,
    grupo: "Folhosa (dicotiledônea) nativa",
    densidade12: 1068,
    fc0: 76.0,
    ft0: 96.8,
    ft90: 3.1,
    fv: 13.1,
    Ec0: 18011,
    nCP: 22,
    durabilidade: "Boa durabilidade natural.",
    durabilidadeFonte: 3,
    tratabilidade: null,
    tratabilidadeFonte: null,
    aplicacoes: ["estruturas de cobertura", "pilares, postes e estacas", "dormentes e cruzetas", "esquadrias", "pisos residenciais e industriais", "deques", "revestimentos internos e externos"],
    aplicacoesFonte: 3,
    observacoes: "Madeira pesada e de secagem fácil, com trabalhabilidade moderada (fonte 3)."
  },
  {
    id: "macaranduba",
    nomePopular: "Maçaranduba",
    nomeCientifico: "Manilkara spp.",
    outrosNomes: ["maçaranduba-amarela", "maçaranduba-vermelha", "parajuba", "aparaiú", "balata", "chauá"],
    outrosNomesFonte: 3,
    grupo: "Folhosa (dicotiledônea) nativa",
    densidade12: 1143,
    fc0: 82.9,
    ft0: 138.5,
    ft90: 5.4,
    fv: 14.9,
    Ec0: 22733,
    nCP: 12,
    durabilidade: null,
    durabilidadeFonte: null,
    tratabilidade: null,
    tratabilidadeFonte: null,
    aplicacoes: ["estruturas de cobertura", "pilares e postes", "estacas marítimas", "dormentes e cruzetas", "esquadrias", "pisos residenciais e industriais"],
    aplicacoesFonte: 3,
    observacoes: null
  },
  {
    id: "cupiuba",
    nomePopular: "Cupiúba",
    nomeCientifico: "Goupia glabra",
    outrosNomes: ["peroba-do-norte", "peroba-fedida", "copiúba", "copiúva", "cupiúba-rosa", "cachaceiro", "peniqueiro", "vinagreiro"],
    outrosNomesFonte: 2,
    grupo: "Folhosa (dicotiledônea) nativa",
    densidade12: 838,
    fc0: 54.4,
    ft0: 62.1,
    ft90: 3.3,
    fv: 10.4,
    Ec0: 13627,
    nCP: 33,
    durabilidade: "Moderadamente resistente a fungos apodrecedores e a cupins.",
    durabilidadeFonte: 2,
    tratabilidade: "Moderadamente permeável a soluções preservativas (creosoto e CCA).",
    tratabilidadeFonte: 2,
    aplicacoes: ["postes, mourões, cruzetas e esteios", "pontes e pranchas de contenção", "vigas e caibros"],
    aplicacoesFonte: 2,
    observacoes: "Cheiro desagradável quando recém-cortada (fontes 2 e 3)."
  },
  {
    id: "eucalipto-citriodora",
    nomePopular: "Eucalipto citriodora",
    nomeCientifico: "Eucalyptus citriodora (sin. Corymbia citriodora)",
    outrosNomes: ["eucalipto"],
    outrosNomesFonte: 2,
    grupo: "Folhosa de reflorestamento",
    densidade12: 999,
    fc0: 62.0,
    ft0: 123.6,
    ft90: 3.9,
    fv: 10.7,
    Ec0: 18421,
    nCP: 68,
    durabilidade: "Resistente ao apodrecimento e suscetível a perfuradores marinhos. As informações sobre resistência a cupins são contraditórias.",
    durabilidadeFonte: 2,
    tratabilidade: "Cerne difícil de tratar; alburno permeável.",
    tratabilidadeFonte: 2,
    aplicacoes: ["postes, cruzetas, dormentes e mourões", "vigas e caibros"],
    aplicacoesFonte: 2,
    observacoes: "Madeira de reflorestamento."
  }
];

/* Lista de referências. O número de cada uma é o que vai nos campos "...Fonte". */
const REFERENCIAS = {
  1: "ASSOCIAÇÃO BRASILEIRA DE NORMAS TÉCNICAS. NBR 7190: Projeto de estruturas de madeira. Rio de Janeiro: ABNT, 1997. Anexo E – Valores médios usuais de resistência e rigidez de algumas madeiras nativas e de florestamento.",
  2: "ZENID, G. J. (coord.). Madeira: uso sustentável na construção civil. 2. ed. São Paulo: Instituto de Pesquisas Tecnológicas (IPT): SVMA, 2009. (Publicação IPT, 3010). Fichas de espécies.",
  3: "MELO, J. E.; CAMARGOS, J. A. A. A madeira e seus usos. Brasília: Serviço Florestal Brasileiro / Laboratório de Produtos Florestais (LPF), 2016. Fichas por espécie."
};
