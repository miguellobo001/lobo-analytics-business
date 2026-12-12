# Relatório de refatoração — Lobo Analytics & Business

## Escopo

Fonte: ZIP de produção fornecido pelo usuário nesta conversa.

**Objetivo estrito:** organizar e limpar o código sem alterar textos,
imagens utilizadas, layout, navegação ou os efeitos já configurados.
Nenhuma alteração foi publicada no repositório ou na URL de produção.

## Modificações

1. **CSS principal:** indentação, propriedades por linha, variáveis globais
   reunidas no início, remoção de 244 declarações sobrescritas pelo mesmo
   seletor na mesma condição de mídia, 24 seletores de classes não encontradas
   no código e 11 regras do antigo pseudoelemento `.studio::before` desativado.
   Mantida a ordem efetiva da cascata e todos os breakpoints.
2. **CSS de movimento:** simplificação de estilos antigos de revelação,
   preservando os estados responsivos, foco, impressão e movimento reduzido.
3. **HTML:** indentação das 9 páginas; textos visíveis, links, descrições
   de imagens e estruturas de navegação mantidos.
4. **JavaScript:** organização do menu e da cópia da mensagem, atualização
   de comentários desatualizados, remoção de busca redundante por elementos e
   identificação mais clara das variáveis. Todos os quatro scripts permanecem
   independentes e sem dependências externas.
5. **Recursos não utilizados:** removidos somente `favicon.svg`,
   `images/acompanhamento-demonstrativo.webp` e `images/metodo-diagrama-sm.webp`.
   Todas as imagens referenciadas nas páginas permanecem.
6. **Documentação:** substituído o histórico acumulado de versões por um
   README técnico atual e adicionado um validador estático.
7. **Pacote de entrega:** excluída a pasta `.git` do ZIP, pois os metadados
   locais do repositório não são necessários para rodar o site. O histórico
   Git do usuário não foi modificado.

## Testes executados

- Comparação de 20 combinações de páginas/resoluções no navegador Chromium
  isolado, entre o original e o código revisado (9 páginas em desktop e
  mobile, além de 320 e 768 px na home).
- Comparação dos estilos computados e das dimensões dos elementos:
  **nenhuma divergência** nas propriedades verificadas.
- Comparação pixel a pixel das primeiras dobras de home, projetos e contato
  em 1440 e 390 px: **6 pares de imagens idênticos** com animações estabilizadas.
- Comparação dos textos visíveis e dos links das 9 páginas: **idênticos**.
- Testes de interação: menu abrir/fechar, Escape, título rotativo,
  progresso bidirecional da cobertura do carrossel, revelação de texto,
  fallback da mensagem de contato: **mesmos estados e resultados**.
- Verificação de recursos locais e sintaxe dos scripts via Node.js.

## Limite da validação

Este ambiente bloqueia acesso direto do navegador de teste a URLs locais e
servidores HTTP. Para comparação visual, os recursos foram incorporados
à página por um processo de teste, usando o navegador Chromium. A comparação
não substitui uma verificação final em dispositivos e navegadores reais
antes da publicação. Não há promessa de equivalência para estados não testados.
