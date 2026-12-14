# Bruno Soares | Portfólio de Tecnologia

Abra `index.html` no navegador. O site é estático e funciona sem instalar dependências.

## Publicação no GitHub Pages

1. Crie um repositório no GitHub e envie os arquivos desta pasta para a branch `main`. Mantenha `index.html` na raiz e preserve as pastas `assets` e `documentos`.
2. Em **Settings → Pages**, escolha **Deploy from a branch**.
3. Selecione `main` e `/ (root)`, salve e aguarde a publicação. O endereço ficará disponível nessa mesma tela.

## Atualizações

Edite os textos e links em `index.html`. Para atualizar o currículo, substitua o PDF em `documentos` mantendo o nome do arquivo. Confira os dados pessoais antes de publicar o PDF na internet.

Para voltar à imagem dos servidores, troque `assets/tecnologia.jpg` por `assets/servidores.jpg` em `index.html`.

As ilustrações de tecnologia, dos servidores e do conceito de Skyfracture foram geradas com IA.

## Adicionar um projeto

1. Salve a nova imagem em `assets/`. Uma imagem horizontal na proporção 2:1 funciona bem. Mantenha o assunto principal perto do centro para acomodar o recorte em telas menores.
2. Em `index.html`, dentro de `<div class="projects">`, duplique o bloco de `<article class="project">` até `</article>`.
3. Atualize o status, título, descrição e etiquetas. Cada etiqueta é um `<li>` e pode ser usada sem o SVG.
4. Troque os caminhos de `href` e `src`, as dimensões da imagem, o texto alternativo, o `aria-label` e a legenda. Se houver uma demo ou um repositório público, inclua o link em `.project-copy`, após a lista de etiquetas.

O primeiro projeto recebe destaque. Os seguintes aparecem em duas colunas no computador e em uma no celular. A ampliação das imagens funciona automaticamente.
