# Lobo Analytics & Business — site

Site institucional publicado em **https://www.loboanalytics.com.br/**, hospedado no GitHub Pages e montado pelo Jekyll.

## Onde está cada coisa

| O quê | Onde |
|---|---|
| Páginas | `index.html`, `servicos/`, `sobre/`, `contato/`, `artigos/`, `obrigado/`. Cada página fica em `<pasta>/index.html` |
| Redirecionamentos de URLs antigas | `especialidades/` e `metodo/` |
| Cabeçalho e menu (todas as páginas) | `_includes/header.html`; itens em `_data/menu.yml` |
| Configuração, contatos e formulário | `_config.yml` |
| Estilos | `assets/style.css` (geral; menu no bloco final), `assets/motion.css` (movimento), `assets/dados.css` (consultoria de dados e artigo) |
| Scripts | `assets/script.js` (menu e cabeçalho), `assets/contact.js` (formulário e WhatsApp), `assets/motion.js` (revelação e rolagem), `assets/hero-rotator.js` e `assets/gallery-fade.js` (só na home), `assets/dados.js` (simulador), `assets/project-mosaic.js` (Projetos) |
| Imagens | `assets/images/` |
| Formulário → Planilha Google | `integracoes/google-apps-script/` (código e passo a passo) |
| Teste automático | `tests/validar_estatico.py` |
| Documentação | `docs/` (ver abaixo) |

## Ver o site localmente

```sh
export PATH="/opt/homebrew/opt/ruby@3.3/bin:$PATH"
bundle install                  # só na primeira vez
bundle exec jekyll serve --livereload      # http://localhost:4000
bundle exec jekyll build && python3 tests/validar_estatico.py   # teste antes de publicar
```

Abrir o `.html` direto no navegador não funciona, porque as páginas usam `{% include %}`. Detalhes e solução de problemas estão no `AGENTS.md`.

## Publicar

Merge na `main` e push. O GitHub Pages monta e publica em cerca de 1 minuto. Se o build falhar, o site continua na versão anterior, e o erro aparece na aba **Actions** do repositório.

## Documentação

- `AGENTS.md`: regras do projeto, para pessoas e para agentes de IA (o `CLAUDE.md` apenas o importa).
- `docs/CONTEXTO-LOBO.md`: marca, público, ofertas e briefing visual.
- `docs/HISTORICO.md`: o que foi feito, as decisões e as **pendências**.
- `docs/arquivo/`: documentos de entregas anteriores, guardados como registro.
- `.agents/`: agentes e skills de IA do projeto.

## Detalhes que vale preservar

- Título da home alterna `decidir.`, `priorizar.` e `avançar.` a cada 3,6 s (`assets/hero-rotator.js`).
- Sobreposição do carrossel da home: `base = mobile ? 66 : 95` e `extra = mobile ? 40 : 65` (`assets/gallery-fade.js`).
- Movimento reduzido (`prefers-reduced-motion`) é respeitado em todos os efeitos.
