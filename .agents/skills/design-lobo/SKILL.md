---
name: design-lobo
description: Princípios visuais e regras de implementação do site da Lobo (HTML, CSS, JS). Use ao propor layout ou ao implementar um design aprovado.
---

# Design e implementação

Leia `AGENTS.md` e `docs/CONTEXTO-LOBO.md`.

## Identidade
- Manter logo e cores existentes: azul-noturno #102631, marfim #F2EEE7, cobre fosco; #d7e5eb como apoio. Registrar os valores encontrados no código antes de propor mudanças. Não redesenhar o logo sem autorização.
- No máximo duas famílias tipográficas; não fixar fonte sem testar visualmente. Texto corrido com 60 a 75 caracteres por linha.

## Composição
- Uma ação principal por tela.
- Botões reais, preenchidos ou contornados; nada de setinhas como botão ou CTA.
- Variar o ritmo das seções; evitar fileiras repetidas de três cartões com ícone e degradê decorativo.
- Mostrar o trabalho: exemplo de relatório, matriz de prioridades, painel com dados fictícios rotulados.
- Navegação clara. Consistência entre homepage e páginas internas.

## Espaçamento
- Desconfie de espaços grandes demais: vazio sem função, colunas espalhadas pela tela, conteúdo grudado numa borda com um buraco do outro lado. Espaço em branco precisa separar ou dar ênfase; se não faz nenhum dos dois, reduza.
- Agrupe o que é relacionado (links, colunas, título e texto) num bloco com largura máxima, em vez de esticar até as bordas em telas largas.
- Confira o ritmo vertical: distância entre seções, entre título e texto, e antes do rodapé, sem alturas exageradas.
- Teste também em tela larga (1920 px) e em tablet (768 a 1024 px), não só em 1440 e no celular.

## Implementação
- Só implementar redesign integral depois de a direção visual ser aprovada.
- Inspecionar estrutura e estilos existentes; diagnosticar a cascata e consolidar tokens e componentes em vez de empilhar overrides.
- Preservar rotas, identidade e funcionalidades (formulário, simulador, índice lateral fixo dos artigos).
- Começar pelo celular. HTML semântico, contraste AA, foco visível, animação discreta que respeite `prefers-reduced-motion`.
- Imagens responsivas, com largura e altura, `alt` adequado e lazy loading quando fizer sentido; fotos licenciadas guardadas localmente se autorizado.
- Não adicionar dependência sem explicar o motivo.

## Verificação
- Testar em 320, 360, 390, 768, 1024, 1440 e 1920 px, com imagens efetivamente carregadas.
- Conferir links, menu, simulador, artigo e formulário (sem envio real).
- Rodar `bundle exec jekyll build && python3 tests/validar_estatico.py`.
- Não alegar testes não realizados; registrar limitações.
