# Stelsol · Portfólio

React + Vite + Tailwind CSS v4.

## Rodar local
    npm install
    npm run dev

## Publicar
    npm run build

A pasta `dist` é o site pronto.
- Netlify: arraste a pasta `dist` no Netlify Drop, ou conecte o repositório (build `npm run build`, pasta `dist`).
- Vercel: conecte o repositório.
- GitHub Pages: suba o conteúdo de `dist` (o `base` já é `./`).

## Editar conteúdo
Textos PT/EN, projetos e links ficam em `src/data.js`.

## Foto de perfil
Salve sua foto como `public/foto.jpg` (aparece na seção Sobre mim). Sem o arquivo, aparece um círculo com a letra S.

## Adicionar um projeto
Em `src/data.js`, copie um item de `projects` e troque slug, name, tags, repo/demo (link ou `null`) e os textos.

## Prints dos projetos
1. Coloque as imagens em `public/projects/`.
2. No projeto, em `src/data.js`, preencha `images: ['./projects/dashboard-1.png']`.
O primeiro print vira a capa do card; todos aparecem na página do projeto (clique para ampliar).

## Segurança
- O site é estático: visitantes só leem o código, não alteram nada.
- Só quem tem acesso ao repositório e à hospedagem altera o conteúdo. Ative o 2FA no GitHub e na hospedagem e nunca compartilhe senha ou token.
- Não coloque senhas, chaves ou dados privados no projeto: tudo que está no código fica público.
- `public/_headers` (Netlify) e `vercel.json` (Vercel) ativam cabeçalhos de segurança.
