# MASF — site institucional

Landing page institucional responsiva para a MASF, construída em HTML, CSS e JavaScript puro.

## Como visualizar

Abra `index.html` no navegador. Não é necessário instalar dependências ou iniciar servidor.

## Configurar o WhatsApp

Edite `js/config.js` e informe o número da MASF com código do país, DDD e número, somente dígitos:

```js
window.MASF_CONFIG = {
  whatsappNumber: "55DDNUMERO"
};
```

Enquanto o número estiver vazio, o formulário valida os campos e informa que falta configurar o destino. Nenhum dado é enviado ou armazenado pelo site.

## Estrutura

- `index.html` — conteúdo e estrutura da página.
- `css/tokens.css` — cores, tipografia, espaçamentos, cantos, bordas e estados base.
- `css/site.css` — componentes, seções, responsividade e acessibilidade.
- `js/config.js` — configuração do WhatsApp.
- `js/site.js` — menu mobile, ano do rodapé e validação do formulário.
- `assets/masf-logo.png` — logotipo MASF com fundo transparente.

## Identidade e design

O sistema Mobbin Dark Mode & Tech foi usado como referência de contraste, hierarquia tipográfica, botões em pílula, cartões de 24px e composição minimalista. A cor de ação azul foi adaptada para o vermelho do logotipo MASF.

A fonte Hanken Grotesk é carregada do Google Fonts, com fallback para fontes de sistema.
