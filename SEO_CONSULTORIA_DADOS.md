# SEO: consultoria de dados

Base: commit `d798dda605a598899984ffa7d4cfebaa8e2762b9` da branch main de miguellobo001/lobo-analytics-business, comparado com o ZIP SEO anterior pelos hashes Git (normalizadas as quebras CRLF para LF quando necessário).

## Entregas
- `servicos/consultoria-de-dados/index.html`: página comercial ligada à oferta Projetos de Transformação. Inclui demonstração fictícia de margem, problemas por área, entregáveis, processo, simulador e dúvidas frequentes.
- `artigos/quanto-custa-consultoria-de-dados/index.html`: guia de escopo, investimento, retorno e comparação de propostas; números exclusivamente hipotéticos.
- `assets/dados.css`, `assets/dados.js` e imagem de compartilhamento: independentes dos estilos e scripts das páginas existentes.
- Links internos na home, Serviços e Projetos de Transformação. Sitemap com nove URLs indexáveis; as duas páginas de redirecionamento permanecem.
- A operação de contato não foi alterada. Não há coleta ou transmissão de dados pelo simulador. Não foram adicionados clientes, métricas de desempenho comercial, depoimentos ou cases reais sem autorização.

## Validação
- `python tests/validar_estatico.py`: 11 HTML, 217 referências locais, sete JavaScript com sintaxe válida.
- Canonical, idioma, H1, JSON-LD (sintaxe) e âncoras conferidos nas nove páginas do sitemap.
- O ambiente bloqueou a navegação HTTP e file:// do Chromium. Foi possível testar versões em memória com CSS, JS e imagens locais incorporados, em 1440, 768, 390 e 320 px, nas duas novas páginas e nas três páginas com links alterados. Menu, FAQ e cálculo (0%, 50%, 100% e valor inválido) foram verificados. Sem erros JavaScript detectados ou overflow global nos cenários testados. Isso não substitui a validação em produção.
- Após publicar, validar as novas URLs em PageSpeed, Rich Results e Schema Markup Validator, testar o contato e confirmar descoberta no Search Console. Não há garantia de posicionamento ou pontuação 100 nas páginas novas.

Referências editoriais: https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing e https://github.com/febbhav/signs-of-ai-design (README). Aplicação: especificidade, exemplos verificáveis ou explicitamente hipotéticos, sem linguagem inflada, layout editorial e visualização com função analítica, sem decoração genérica ou prova social fabricada.
