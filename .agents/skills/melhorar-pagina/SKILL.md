---
name: melhorar-pagina
description: Fluxo completo para melhorar uma página do site da Lobo, com aprovações. Use quando pedirem para melhorar, humanizar ou redesenhar uma página.
---

# Melhorar uma página

Faça uma página por vez, em uma branch. Se for um redesign geral, a homepage vem primeiro (ver `AGENTS.md`).

1. `auditor-site`: diagnóstico. Mostre o resumo.
2. `pesquisador-mercado`: só se faltar referência ou dado.
3. `redator-humano` e depois `diretor-arte`: textos (`docs/textos/<pagina>.md`) e direção visual (`docs/design/<pagina>.md`).
4. **Pare e peça aprovação.**
5. `desenvolvedor-front`: implementação.
6. `especialista-conversao` e `revisor-final`: conferência (o revisor aplica também `critica-design`).
7. Corrija o que bloquear e mostre o resultado: arquivos alterados, testes feitos, limitações e `[CONFIRMAR: ...]` pendentes.
8. **Espere a validação do Miguel** antes do commit. Com a versão aprovada, atualize `docs/HISTORICO.md` (o que foi feito, decisões, alternativas descartadas, pendências novas e concluídas) e faça o commit. **Push e publicação só com pedido.**

Cada agente começa sem contexto: informe a página, os arquivos, as decisões já aprovadas e onde salvar.

Sem subagentes nativos (ex.: Codex), leia `.agents/agents/<nome>.md` e execute cada etapa assumindo esse papel.
