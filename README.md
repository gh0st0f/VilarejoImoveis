# Vilarejo Imoveis

Primeira versao do site institucional da imobiliaria, feita em HTML, CSS e JavaScript puro para acelerar a construcao inicial.

## O que esta pronto

- home responsiva para imobiliaria com hero, vitrine de imoveis, servicos, bairros, processo e CTA
- visual mais alinhado ao mercado imobiliario, com identidade mais sobria e confiavel
- interacoes leves em JavaScript para menu mobile, animacao de entrada e estado do header
- organizacao simples em HTML, CSS e JS para facilitar a proxima iteracao

## Estrutura do projeto

- `index.html`: estrutura principal da pagina
- `styles.css`: identidade visual, layout, responsividade e animacoes
- `app.js`: interacoes da interface

## Como abrir

1. Abra `index.html` no navegador.

Se depois quisermos, podemos ligar essa base a um servidor, framework, CMS ou backend sem perder o trabalho visual feito aqui.

## Publicar no GitHub Pages

Este projeto ja foi preparado para GitHub Pages com workflow automatico em `.github/workflows/deploy-pages.yml`.

Para publicar:

1. crie um repositorio no GitHub
2. envie estes arquivos para o repositorio
3. mantenha a branch como `main` ou `master`
4. no GitHub, abra `Settings > Pages`
5. em `Build and deployment`, selecione `GitHub Actions`
6. aguarde o workflow terminar

URL final:

- se o repositorio for `seuusuario.github.io`, a URL sera `https://seuusuario.github.io`
- se o repositorio tiver outro nome, a URL sera `https://seuusuario.github.io/nome-do-repositorio`

Observacao:

- `.tools` e `.temp-web` estao no `.gitignore` para nao subirem junto
- o site atual e totalmente estatico, entao funciona bem no GitHub Pages

## Proximos passos recomendados

1. substituir os imoveis de exemplo pelos imoveis reais da Vilarejo
2. adicionar telefone, WhatsApp, endereco e formulario real de contato
3. criar pagina interna para cada imovel ou uma listagem completa
4. decidir se a proxima fase continua estatica ou migra para React/Next
