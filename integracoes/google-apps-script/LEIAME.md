# Formulário de contato → Planilha Google

O formulário de `contato/index.html` envia os dados para um script na conta Google da Lobo (`miguellobo001@gmail.com`). O script grava cada contato na planilha e manda um e-mail de aviso. Esta pasta não é publicada no site.

## Configurar (uma vez, cerca de 10 minutos)

1. **Criar a planilha.** Entre em [sheets.google.com](https://sheets.google.com) com `miguellobo001@gmail.com` e crie uma planilha em branco com o nome **Contatos do site**.
2. **Abrir o editor de script.** Na planilha, vá em **Extensões → Apps Script**. Uma nova aba abre com um arquivo `Código.gs` contendo `function myFunction() {}`.
3. **Colar o código.** Apague tudo o que estiver no `Código.gs`, cole o conteúdo de `Codigo.gs` (desta pasta) e salve (ícone de disquete ou `Cmd+S`). No topo, dê ao projeto o nome **Formulário do site**.
4. **Autorizar e testar.** No seletor de funções, ao lado do botão **Executar**, escolha `testarEnvio` e clique em **Executar**.
   - O Google pede permissão: **Revisar permissões** → escolha a conta.
   - Vai aparecer "O Google não verificou este app". É esperado, porque o script é seu. Clique em **Avançado → Acessar Formulário do site (não seguro)** → **Permitir**.
   - Confira: a planilha ganhou a aba **Contatos** com uma linha "Teste do formulário", e chegou um e-mail "Novo contato pelo site — Teste".
5. **Publicar.** Clique em **Implantar → Nova implantação**. Na engrenagem ao lado de "Selecionar tipo", escolha **App da Web** e preencha:
   - Descrição: `Formulário do site`
   - Executar como: **Eu (miguellobo001@gmail.com)**
   - Quem pode acessar: **Qualquer pessoa**

   Clique em **Implantar** e copie o **URL do app da Web**, que termina em `/exec`.
6. **Testar o endereço.** Abra o URL `/exec` no navegador. Deve aparecer `{"ok":true,"servico":"formulario-lobo"}`.
7. **Ligar no site.** Cole o URL em `_config.yml`, em `formulario.endereco`:
   ```yaml
   formulario:
     endereco: "https://script.google.com/macros/s/.../exec"
   ```
   Com o endereço vazio, o formulário continua abrindo o aplicativo de e-mail, como antes.

"Qualquer pessoa" permite que visitantes do site **enviem** dados ao script. Ninguém consegue **ler** a planilha, que continua privada.

## Trocar quem recebe os avisos

No editor do Apps Script: **Configurações do projeto** (engrenagem, à esquerda) → **Propriedades do script** → **Adicionar propriedade do script**:
- Propriedade: `EMAIL_AVISO`
- Valor: o novo e-mail (para vários, separe por vírgula: `a@x.com,b@y.com`)

Salve. Vale a partir do próximo envio, sem publicar de novo. Sem essa propriedade, os avisos vão para `miguellobo001@gmail.com`.

## Alterar o código do script

1. Edite `Codigo.gs` aqui no repositório, que é a cópia versionada, e cole a nova versão no editor do Apps Script.
2. **Implantar → Gerenciar implantações** → lápis (editar) → Versão: **Nova versão** → **Implantar**.
3. O URL `/exec` continua o mesmo. **Não** use "Nova implantação", porque ela gera outro URL.

## Usando a planilha

- Cada envio vira uma linha. As colunas **Status** (começa como "Novo") e **Observações** são para vocês acompanharem o contato.
- Para responder, use **Responder** no e-mail de aviso: a resposta vai direto para o e-mail do visitante.
- Política informada no site: dados guardados por **até 2 anos**. Apague as linhas antigas periodicamente.

## Proteções do script

- Campo-armadilha invisível e tempo mínimo de 3 s de preenchimento: robôs recebem "ok", mas nada é gravado.
- Validação de e-mail e campos obrigatórios, e limite de tamanho por campo.
- Textos que começam com `=`, `+`, `-` ou `@` são gravados como texto, para não virarem fórmula.
