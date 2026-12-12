# Histórico do projeto e pendências

Registro do que foi feito no site, das decisões tomadas e do que falta fazer. Não é publicado (a pasta `docs/` está excluída no `_config.yml`).

**Como manter** (regra completa no `AGENTS.md`, seção 7):
- Ao concluir uma tarefa, acrescente uma entrada no **Histórico**, no topo, com a mais recente primeiro.
- Pendência nova vai para **Pendências**. Pendência concluída **sai da lista** e é citada na entrada do histórico que a concluiu.
- Não reescreva entradas antigas; corrija com uma nova entrada.

---

## Pendências

### Site
- [ ] **Hero em 320 px:** a foto do hero da home termina cerca de 11 px antes da borda direita. Problema anterior às mudanças de dez/2026.
- [ ] **Fotos reais do Miguel:** substituir os retratos gerados por IA (`assets/images/fundador-*.webp`) na home, no sobre e no contato. O Miguel ficou de enviar.
- [ ] **Origem das imagens:** criar `docs/imagens.md` com origem e licença do hero (`lobo-hero-*.webp`) e das imagens demonstrativas.
- [ ] **Validações de SEO pós-publicação** (registradas em `docs/arquivo/SEO_CONSULTORIA_DADOS.md`): conferir as páginas no PageSpeed, no Rich Results Test e no Schema Markup Validator, e a indexação no Search Console. Depois da mudança para endereços limpos (12/12), reenviar o `sitemap.xml` no Search Console. `[CONFIRMAR: já foi feito?]`
- [ ] **Contatos duplicados no código:** o e-mail e o WhatsApp estão no `_config.yml` e também em `assets/contact.js`. Centralizar num lugar só para evitar divergência.

- [ ] **Revisão jurídica da política de privacidade** (`/privacidade/`): o texto foi escrito com base nos fatos do site, mas não substitui a leitura de um advogado.

### Medição e anúncios
- [ ] **Google Ads e Analytics:** criar as contas. Depois, instalar a tag com aviso de consentimento de cookies (LGPD) e cadastrar duas conversões: "URL contém `/obrigado/`" e clique no WhatsApp (por evento). **Ao instalar, atualizar a seção "Cookies" e a data de `/privacidade/`.**
- [ ] **CRM:** nenhum escolhido. Quando houver, ligar no script do Google (mantendo a planilha como cópia) ou importar a planilha.

### Conteúdo a confirmar
- [ ] `[CONFIRMAR]` Prazo típico do Diagnóstico Empresarial, para usar nas páginas.
- [ ] `[CONFIRMAR]` Amostras reais da voz da equipe em `.agents/skills/voz-lobo/referencias.md`.

### Responsável: Miguel
- [ ] Conferir na planilha "Contatos do site" as linhas de teste (Teste Claude 1 a 4 e a do `testarEnvio`) e os e-mails de aviso; depois, apagar as linhas de teste.

### Manutenção
- [ ] Atualizar o Xcode ou as Command Line Tools: o compilador C da máquina falha com o SDK do macOS 27 (contornado com `SDKROOT`, ver `AGENTS.md`).
- [ ] Apagar branches já incorporadas à `main`: locais `chore/integracao-agentes`, `feat/menu`, `feat/formulario` e `feat/obrigado`; remotas `feat/formulario` e `feat/obrigado`. Avaliar as antigas `feat/lobo-master-v5` e `feat/site-claro`.

---

## Histórico

### 12/12/2026 — Política de privacidade, dados da empresa e ajustes finos do rodapé
- **Feito:**
  - Página `/privacidade/` em linguagem simples. Seções: responsável, dados coletados, finalidade e base legal (LGPD art. 7º, V), onde ficam os dados (planilha Google, possivelmente fora do Brasil), compartilhamento (nenhum, salvo exigência legal), guarda de até 2 anos, direitos e como exercê-los, cookies (nenhum de publicidade ou análise hoje) e data de atualização.
  - Rodapé: a última linha ficou "© Lobo Analytics & Business · CNPJ · Política de privacidade · Instagram". O aviso do formulário ganhou o link para a política.
  - Instagram (`@loboanalytics`) nos dados estruturados (`sameAs`) das 9 páginas que os têm.
  - Razão social, CNPJ e Instagram centralizados em `_config.yml` (`empresa`, `contato.instagram`).
  - Rodapé: o "Lobo" passou a ocupar cerca de 75–80% da metade direita (`clamp(96px, 15.5vw, 400px)`). O vão entre as colunas Navegação e Serviços cresce com a tela (de ~68 px em 901 a ~143 px em 2560), e o espaço entre os links também (de 10 a 16 px).
- **Decisões:**
  - Razão social exibida como no cadastro, só formatada: "44.096.726 Miguel Bolzan Gonçalves Lobo"; CNPJ 44.096.726/0001-45 (dígitos conferidos; cadastro ativo consultado na BrasilAPI). Escolha do Miguel.
  - E-mail para pedidos de dados: `miguellobo001@gmail.com`.
  - Termos de uso e política de cookies separada ficaram de fora por ora: o site não vende nem tem login, e hoje não usa cookies.
  - A política só descreve o que é fato hoje; nada foi presumido.
- **Verificação:** build e teste estático passaram (13 páginas); JSON-LD válido nas 9 páginas; nenhum `[CONFIRMAR]` no site; rodapé medido de 320 a 2560 px sem transbordar; política conferida em 1440 e 390 px.

### 12/12/2026 — Regra: commit só depois da validação do Miguel
- **Decisão (Miguel):** a partir de agora, mudanças ficam sem commit até ele validar a versão. Ajustes pedidos na validação entram na mesma rodada; versão rejeitada é desfeita sem commit. Push e publicação continuam dependendo de pedido.
- **Onde ficou:** `AGENTS.md` (Proteção da produção e seção 7), skill `melhorar-pagina` e agente `desenvolvedor-front`.
- **Validado junto:** o rodapé sem a linha divisória do topo (experimento `ff81a38`) foi aprovado e fica.

### 12/12/2026 — Rodapé: sem a linha divisória do topo (experimento)
- **Feito:** removida a linha horizontal no topo do rodapé, entre o destaque de contato e os links. O destaque e o rodapé passam a formar um bloco escuro contínuo; o divisor entre os links e o "Lobo" continua.
- **Status:** experimento pedido pelo Miguel, em commit separado para facilitar a volta (`git revert`).

### 12/12/2026 — Rodapé: volta à composição em metades com divisor
- **Decisão (Miguel):** a versão com espaçamento uniforme e fluido (fileira centralizada, vão crescendo com a tela, commit `a86240f`) ficou pior que a anterior. Voltamos à composição em duas metades iguais com divisor (commit `2f76f45`): links centralizados à esquerda, "Lobo" centralizado à direita, empilhando abaixo de 900 px.
- **Como:** `git revert a86240f`, mantendo no histórico do git a versão testada e descartada.
- **Aprendizado para o design:** o Miguel prefere a composição em metades, com áreas bem definidas, à fileira compacta centralizada.

### 12/12/2026 — Rodapé: uma composição para todas as telas, com divisor
- **Feito:** o rodapé passou a ter uma composição só:
  - duas metades iguais separadas por um **divisor** (pedido do Miguel), com os links centralizados na metade esquerda e o "Lobo" centralizado na direita;
  - abaixo de 900 px, as metades empilham com a mesma lógica: links, divisor horizontal e "Lobo".
  - Substitui o bloco de 1120 px da entrega anterior.
- **Motivo:** ao testar em tamanhos diferentes, o rodapé parecia outro em cada faixa de tela (bloco centralizado no computador, tudo centralizado no celular, margens diferentes).
- **Verificação:** medido em 2560, 1920, 1440, 1024, 901, 900, 768, 390 e 320 px, sem nenhum elemento transbordando; build e teste estático passaram.

### 12/12/2026 — Rodapé: espaçamentos e telas largas; regra de espaçamento no design
- **Feito:**
  - O conteúdo do rodapé passou para um bloco de até 1120 px, centralizado, com as colunas de links à esquerda e o "Lobo" à direita. A linha divisória continua na largura do site.
  - Espaçamentos verticais reduzidos (altura do rodapé de cerca de 330 para cerca de 278 px em 1440 px) e "Lobo" um pouco menor em telas grandes.
  - No tablet e no celular, links e "Lobo" ficam centralizados, um abaixo do outro.
- **Motivo:** em telas grandes (print do Miguel em cerca de 1900 px), as colunas se espalhavam pela metade esquerda e sobrava um vazio grande até a marca.
- **Decisão técnica:** o `<nav>` agrupa as colunas com flex, e não com `display: contents`, que pode tirar a área de navegação dos leitores de tela em alguns navegadores.
- **Regra nova (pedido do Miguel):** atenção a espaçamentos grandes demais.
  - A skill `design-lobo` ganhou a seção "Espaçamento".
  - O `diretor-arte`, o `desenvolvedor-front` e a skill `critica-design` passaram a verificá-la.
  - A largura de 1920 px entrou nas larguras de teste (AGENTS.md).
- **Verificação:** build e teste estático passaram; posições medidas e prints em 2560, 1920, 1440, 1024, 768 e 390 px.

### 12/12/2026 — Rodapé: ajustes e destaque de contato separado
- **Feito:**
  - Saíram o botão "Voltar ao topo" e as linhas de descrição, local e WhatsApp do rodapé; ficou só "© 2026 Lobo Analytics & Business", centralizado e sem divisória.
  - Os links passaram a ocupar a metade esquerda, em duas colunas iguais, e o "Lobo" ficou centralizado na metade direita.
  - O destaque de contato saiu do rodapé e virou o componente `_includes/contato-cta.html` (classes `.cta-contato__*`), como última seção do `<main>`.
- **Decisões:**
  - **O destaque de contato é um elemento de contato, não rodapé** (definição do Miguel). Ficando dentro do `<main>`, ele também é considerado pelo cabeçalho na troca de cor sobre fundo escuro.
  - O rodapé ficou sem parâmetros: `{% include footer.html %}` em todas as páginas.
  - As regras antigas de espaçamento do `.footer`, que na prática espaçavam o convite, foram removidas, e não sobrescritas. O espaçamento do destaque fica em `.cta-contato`, e o do rodapé, no bloco "Rodapé".
  - `motion.js` passou a animar `.cta-contato__*` no lugar das classes antigas.
- **Correções na revisão visual:** uma faixa clara entre o destaque e o rodapé (margem escapando da seção, resolvido com `display: flow-root`) e o copyright fora do centro.
- **Verificação:** build e teste estático passaram; copyright centralizado medido em 1440 e 390 px; nenhum espaço entre o destaque e o rodapé; prints em 1440, 1024, 390 e 320 px.

### 12/12/2026 — Rodapé compartilhado e novo layout
- **Feito:** o rodapé saiu das 11 páginas e foi para `_includes/footer.html`. A parte de baixo ganhou um layout novo:
  - links em colunas verticais ("Navegação" e "Serviços"), puxados do `_data/menu.yml`, os mesmos do menu;
  - a marca "Lobo" grande à direita, sem o ponto final;
  - na última linha, as informações da empresa (descrição, local, WhatsApp, copyright e slogan) e o "Voltar ao topo".
- **Decisões:**
  - O convite ao contato acima do rodapé foi mantido igual. Cada página passa o próprio título e texto para o template (`{% include footer.html titulo='…' texto='…' %}`). Contato e obrigado usam a versão compacta, sem convite.
  - Foram removidas 102 linhas de CSS antigo da barra e da marca, espalhadas pelo arquivo; o novo estilo ficou num bloco único "Rodapé" no fim do `style.css`. As regras do convite não foram mexidas.
  - O e-mail pessoal não foi exposto no rodapé; o contato público é o WhatsApp.
  - O ano do copyright passa a vir da data de montagem do site.
- **Verificação:** build e teste estático passaram; prints em 1440, 1024, 390 e 320 px. A marca "Lobo" fica dentro da margem e o telefone não quebra no celular. O convite aparece vazio nas capturas por causa da animação de entrada ao rolar (`motion.js`), que já existia; com a animação concluída, ele aparece normalmente.
- **Pendência concluída:** "Rodapé compartilhado".

### 12/12/2026 — Endereços limpos, sem `index.html`
- **Feito:** links internos, menu (`_data/menu.yml`), rodapés, botões, canonicals, `og:url`, dados estruturados (JSON-LD), `sitemap.xml`, o redirecionamento do formulário e as páginas de redirecionamento antigas passaram de `/pasta/index.html` para `/pasta/`. Foram 190 referências em 12 páginas, no sitemap e no menu.
- **Decisões:**
  - Os arquivos continuam em `<pasta>/index.html`; muda só o endereço usado nos links. O GitHub Pages já entrega `/pasta/` (e redireciona `/pasta` para `/pasta/`).
  - Os endereços antigos com `index.html` continuam funcionando, então não foi preciso criar redirecionamentos. O canonical indica ao Google o endereço oficial.
  - Links internos passaram a ser a partir da raiz (`/contato/`) em vez de relativos (`../contato/index.html`).
- **Verificação:** teste estático passou; os 9 endereços internos de página abrem com código 200 no site montado; a marcação da página atual no menu continua correta.
- **Pendência atualizada:** reenviar o sitemap no Search Console (junto das validações de SEO).

### 12/12/2026 — Nova home sai das pendências
- **Decisão do Miguel:** a home será melhorada por partes (menu, formulário, rodapé, hero…), sem um redesign único. A tarefa "Nova home" foi retirada das Pendências; cada parte entra como tarefa própria.

### 12/12/2026 — Limpeza da documentação
- **Feito:** os 8 documentos soltos na raiz (`ALTERACOES_CTA`, `CONTATO_CONFIGURACAO`, `DESIGN_UNIFICADO`, `MENU_FIXO`, `PREVIA_FOTOS_IA`, `RELATORIO_TECNICO`, `REVISAO_EDITORIAL`, `SEO_CONSULTORIA_DADOS`) e o README antigo foram movidos para `docs/arquivo/`, com índice em `docs/arquivo/LEIAME.md`. O `README.md` foi reescrito com o estado atual (Jekyll, onde fica cada coisa, como rodar e publicar).
- **Decisões:**
  - Nada foi apagado: tudo foi movido com `git mv`, preservando o histórico.
  - Na raiz ficam só o `AGENTS.md` e o `CLAUDE.md` (as ferramentas de IA os procuram ali) e o `README.md` (exibido pelo GitHub).
  - Novos registros de entrega vão para este histórico, não para arquivos `.md` novos na raiz (regra no `AGENTS.md`).
  - Os parâmetros técnicos ainda válidos do README antigo (carrossel e título rotativo) foram conferidos no código e copiados para o README novo.
- **Pendências novas** tiradas dos documentos antigos: validações de SEO pós-publicação e contatos duplicados no código.
- **Pendência concluída:** "Limpeza de documentos antigos".
- **Confirmado pelo Miguel:** o número de WhatsApp `+55 61 99219-8031` está correto. A pendência aberta a partir do alerta do documento antigo foi encerrada.
- **Verificação:** o site montado ficou idêntico, arquivo por arquivo, ao de antes da limpeza.

### 12/12/2026 — Histórico do projeto
- Criado este arquivo e a regra (AGENTS.md, seção 7) de registrar tarefas, decisões e pendências ao concluir cada trabalho.

### 12/12/2026 — Página de obrigado (publicada às 14:50)
- **Feito:** página `/obrigado/` com confirmação, prazo de resposta, "o que acontece agora" em 4 etapas, WhatsApp e link para o guia de custos. O formulário redireciona para ela só quando o envio dá certo; em caso de erro, a pessoa fica no contato com os dados preservados.
- **Decisões:**
  - A página serve como ponto de medição de conversões para o futuro Google Ads ("URL contém `/obrigado/`").
  - Tem `noindex`, fica fora do `sitemap.xml` e não recebe links de outras páginas, para contar só envios reais.
  - Nenhuma tag instalada por enquanto, porque ainda não há contas. Tags só com aviso de cookies e sem dados pessoais.
  - A 4ª etapa ("Proposta por escrito") usa uma informação que já está publicada na página de Projetos.
- **Verificação:** envio real no site publicado levou a `/obrigado/`.
- **Commit:** `7971ae2`.

### 12/12/2026 — Formulário de contato enviando dados (publicado às 14:34)
- **Feito:** o formulário deixou de abrir o aplicativo de e-mail e passou a enviar para um Google Apps Script na conta `miguellobo001@gmail.com`. O script grava cada contato na planilha "Contatos do site" e manda um e-mail de aviso. Código versionado em `integracoes/google-apps-script/`, com passo a passo no `LEIAME.md`.
- **Decisões:**
  - Google Planilha foi escolhida em vez de Formspree e Web3Forms: é gratuita, os dados ficam com a Lobo, a planilha serve de histórico de contatos e o caminho para um futuro CRM fica mais fácil.
  - O formulário continua com o design do site; formulário embutido de CRM ficou descartado por causa de cookies e visual.
  - O e-mail de aviso pode ser trocado na propriedade `EMAIL_AVISO` do script, sem publicar de novo.
  - Prazo de resposta: "em até 1 dia útil". Guarda dos dados: até 2 anos (no aviso de privacidade).
  - Proteções: campo-armadilha, tempo mínimo de 3 s, validação, limites de tamanho e bloqueio de fórmulas na planilha.
  - Sem endereço configurado em `_config.yml`, o formulário volta ao modo antigo (mailto).
- **Commits:** `b8c0a00`, `41535b4`.

### 12/12/2026 — Migração para o Jekyll (publicada às 14:34)
- **Feito:** o site passou a ser montado pelo Jekyll, que o GitHub Pages já usava. O cabeçalho e o menu vêm de `_includes/header.html`, com itens em `_data/menu.yml`. O `_config.yml` deixou de publicar documentos internos. O teste estático passou a validar `_site/`.
- **Decisões:**
  - Jekyll foi escolhido em vez de um script de sincronização ou de menu por JavaScript, para "deixar as coisas como devem ser".
  - Pré-visualização local com `github-pages 233` / Jekyll 3.10 e Ruby 3.3 (`brew install ruby@3.3`), as mesmas versões do GitHub. O Ruby 4 não é compatível com a versão atual da gem.
  - Links internos novos no formato `/pasta/index.html`, o mesmo dos canonicals.
- **Descoberta:** o site publicado expunha `RELATORIO_TECNICO.html`, outros 7 documentos `.md`, `tests/` e um CSS de tema. Tudo passou a dar 404.
- **Commit:** `5041d70` (junto com o menu).

### 12/12/2026 — Menu novo (publicado às 14:34)
- **Feito:** no computador (a partir de 1024 px), os links ficam visíveis no cabeçalho. No celular, o painel ganhou as ofertas e os contatos. Acessibilidade: o botão vira "Fechar", o foco é gerenciado, o Tab fica preso no painel, o Esc fecha e a página atual fica marcada com `aria-current`. O CSS do menu foi consolidado num bloco único (349 linhas espalhadas removidas).
- **Decisões:**
  - Itens: Serviços (com as 4 ofertas), Conteúdos (guia de custos), Sobre a Lobo e Contato.
  - Saíram "Início" (o logo já leva à home) e "WhatsApp" da lista.
  - "Método" não entrou no menu.
  - O WhatsApp continua como botão de destaque no cabeçalho.
- **Commit:** `5041d70`.

### 12/12/2026 — Proposta de nova home (descartada)
- Feitos o diagnóstico da home e três direções de arte. A escolhida foi a A ("Caderno de diagnóstico") com a tabela comparativa de ofertas da C, e os textos foram propostos.
- **Decisão:** desfazer e trabalhar o site etapa por etapa, começando pelo menu. Os documentos foram apagados; nada foi publicado. A home continua em Pendências.

### 12/12/2026 — Integração de agentes e skills
- **Feito:** o `AGENTS.md` virou a fonte única de instruções (o `CLAUDE.md` só o importa). Agentes e skills ficam em `.agents/`, e `.claude/agents` e `.claude/skills` são links simbólicos para lá. Skills sobrepostas foram fundidas (8 no total) e 7 agentes foram ajustados.
- **Decisões:**
  - Três direções de arte em redesign geral; duas em página interna.
  - Larguras de teste: 320, 360, 390, 768, 1024 e 1440 px.
  - Commit em branch permitido; push, merge e deploy só com autorização.
- **Commit:** `46765ba`.
