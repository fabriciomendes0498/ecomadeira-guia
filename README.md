# EcoMadeira Guia — protótipo (entrega de 21/12)

Aplicativo web (futura PWA) de consulta técnica sobre madeiras para a construção civil.
Esta versão tem: tela inicial, menu de navegação, catálogo com 5 espécies, pesquisa
e uma ficha técnica para cada espécie.

## Como abrir no computador
Basta dar dois cliques no arquivo `index.html`. Ele abre no navegador.

## Como abrir no celular (GitHub Pages)
1. Crie uma conta em github.com (ou use o repositório indicado pela equipe EcoMadeira).
2. Crie um repositório novo (ex.: `ecomadeira-guia`) e envie todos os arquivos desta pasta
   (botão "Add file" → "Upload files").
3. No repositório: Settings → Pages → em "Branch" escolha `main` e a pasta `/ (root)` → Save.
4. Em 1 ou 2 minutos aparece o endereço, no formato `https://SEU-USUARIO.github.io/ecomadeira-guia/`.
   Abra esse endereço no navegador do celular.

## O que faz cada arquivo
| Arquivo | Função |
|---|---|
| `index.html` | Estrutura da página: cabeçalho, área de conteúdo e menu inferior. Carrega os outros arquivos. |
| `estilo.css` | Aparência: cores (verde, marrom, branco, cinza), tamanhos, cartões e tabela. |
| `app.js` | Lógica: decide qual tela mostrar pelo `#` do endereço, desenha as telas e faz a pesquisa. |
| `especies.js` | Dados das 5 espécies e lista de referências. |
| `manifest.json` | Informações para instalar como aplicativo (nome, cores, ícones). |
| `sw.js` | Service worker: permite instalar o app e abrir sem internet. |
| `icone-192.png`, `icone-512.png` | Ícones provisórios (trocar pela logomarca oficial). |

## Como cadastrar uma espécie nova
Em `especies.js`, copie um bloco `{ ... }` inteiro, cole no fim da lista (antes do `];`),
separe com vírgula e troque os valores. O `id` deve ser único, sem acento e sem espaço
(ex.: `angelim-pedra`). Campo sem informação na fonte: use `null`.
Os campos que terminam em `Fonte` recebem o número da referência na lista `REFERENCIAS`.

## Fontes usadas
1. ABNT NBR 7190:1997, Anexo E (propriedades mecânicas, valores médios a 12%).
2. IPT — Madeira: uso sustentável na construção civil (Zenid, 2009).
3. SFB/LPF — A madeira e seus usos (Melo e Camargos, 2016).

## Próximas entregas
- 15/01: 20 espécies, dados em arquivo JSON, pesquisa, fichas padronizadas e referências.
- 29/01: comparador de espécies.
- 12/02: calculadoras e configuração como PWA.
