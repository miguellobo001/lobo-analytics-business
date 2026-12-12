# Cabeçalho fixo e adaptativo

O menu permanece fixo no topo. Ao passar por uma seção escura, o cabeçalho alterna de marfim/azul para azul-noturno/marfim. Ao voltar para uma seção clara, recupera o tema claro. A detecção considera as seções efetivamente posicionadas atrás do cabeçalho, inclusive ao rolar para cima.

No topo há apenas um botão de contato, **WhatsApp**, além do controle **Menu**. O WhatsApp usa o número centralizado em `assets/contact.js`. Os demais CTAs dentro das páginas foram preservados.

- Estilos: bloco final de `assets/style.css`, iniciado por `Cabeçalho editorial fixo`.
- Comportamento: trecho `Define o contraste` de `assets/script.js`.
- Em telas pequenas, o WhatsApp permanece visível.
- Respeita o sistema em movimento reduzido.

Esta é uma versão de demonstração; nenhuma publicação automática foi feita.

## Ajuste visual — cabeçalho translúcido

Fundo marfim com 64% de opacidade; fundo azul-noturno com 68% de opacidade, ambos com blur leve. Botão WhatsApp preenchido em azul-noturno nas seções claras e cobre fosco nas escuras, inclusive menu expandido.
