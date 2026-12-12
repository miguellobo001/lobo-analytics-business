# Unificação visual — Consultoria de Dados e Guia de Investimento

Base: pacote `lobo-analytics-business-consultoria-dados.zip`.

- Os novos heros reutilizam `page-hero`, `wrap`, `page-hero__title`, `accent-serif`, `page-hero__aside` e os botões institucionais.
- As seções adotam `light-block`, `dark-block` e `statement`; o CSS de dados contém apenas extensões de conteúdo (gráfico, simulador, lista e artigo).
- As duas páginas carregam os arquivos compartilhados `motion.css` e `motion.js`, que respeitam a preferência de movimento reduzido.
- A visualização de margem fica em um bloco escuro próprio; o guia conserva navegação editorial e largura de leitura.
- SEO, sitemap, URLs, simulador, FAQ, integrações de contato e demais páginas foram preservados.

## Validação
`python tests/validar_estatico.py`: 11 páginas HTML, 219 referências locais e sete scripts validados.
Chromium: cinco páginas em 1440, 768, 390 e 320 px, sem overflow horizontal global ou erros JavaScript. Menu, FAQ e simulador testados. Renderização com recursos locais incorporados e movimento reduzido. O PageSpeed em produção ainda precisa ser conferido.

## Publicação
Se a versão anterior já estiver no repositório, basta substituir `assets/dados.css`, `servicos/consultoria-de-dados/index.html` e `artigos/quanto-custa-consultoria-de-dados/index.html`. Este documento é opcional.

## Revisão global de ritmo — 09/12/2026

O artigo passou a usar as faixas claras e escuras compartilhadas com as páginas institucionais, sumário horizontal e capítulos em duas colunas no desktop e uma no celular. O texto informativo foi preservado; apenas a referência posicional ao exemplo foi ajustada e o CTA duplicado foi retirado (o mesmo CTA permanece no rodapé). Não foram acrescentados textos de preenchimento.

O ritmo global está centralizado em `assets/style.css` (`--section-space`, `--offer-space`), com compactação adicional dos elementos analíticos em `assets/dados.css`. Mantidos o hero da home, as máscaras de imagem, o menu, o carrossel, o simulador, o conteúdo comercial e os metadados SEO.

### Verificação local

- 11 HTML, incluindo 2 redirecionamentos; 218 referências locais; 7 scripts JavaScript com sintaxe válida.
- 9 páginas de conteúdo renderizadas no Chromium em 1440, 768, 390 e 320 px, com movimento reduzido e recursos incorporados. Sem erros JS ou overflow global observado; simulador recalculado com valores de 50% e 100%.
- Altura total medida (1440 px): artigo 4037 → 3162 px (−21,7%); consultoria de dados 5420 → 4910 px (−9,4%); home 4138 → 4063 px (−1,8%).
- Altura total medida (390 px): artigo 5600 → 4883 px (−12,8%); consultoria de dados 7832 → 7349 px (−6,2%); home 4959 → 4844 px (−2,3%).
- A verificação de renderização local não substitui a navegação, animações em uso real e PageSpeed em produção.

## Índice lateral persistente

O guia voltou à composição lateral no desktop (acima de 850 px), com índice sticky abaixo do menu fixo, limitado à área do artigo. No celular e tablet estreito o índice permanece no fluxo, antes do texto. O ajuste de overflow é restrito ao artigo e preserva o bloqueio de rolagem do menu. Mantidos o conteúdo, o exemplo financeiro, o CTA no rodapé e a compactação global anterior.
