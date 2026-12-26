# Catálogo de carros (MeuCarro)

## Como abrir no VS Code
1. Extraia o .zip.
2. No VS Code: **Arquivo > Abrir Pasta...** e escolha a pasta `catalogo-carros`.
3. Abra o `index.html`.
4. Para ver o site, use uma destas opções:
   - Instale a extensão **Live Server**, clique com o botão direito em `index.html` e escolha **Open with Live Server**.
   - Ou dê dois cliques no `index.html` dentro da pasta para abrir no navegador.

## Estrutura
- `index.html`: estrutura da página (o que aparece).
- `css/style.css`: aparência (cores, tamanhos, layout).
- `js/script.js`: funcionamento (lista de carros, filtros, marcas, fotos).
- `fotos/`: fotos dos carros.
- `logos/`: logos das marcas (opcional).

## Onde colocar as fotos
Salve as imagens na pasta `fotos/` e escreva o caminho no campo `fotos` de cada carro, em `js/script.js`.
Também é possível usar o botão **Anunciar carro** da própria página.


## Fotos adicionadas
As cinco fotos enviadas foram copiadas para `fotos/` e associadas aos anúncios:
- `cronos-2023.jpeg` — Fiat Cronos 2023 (anúncio existente)
- `palio-2004.jpeg` — Fiat Palio 2004 (anúncio existente, ajustado para Fiat/2004)
- `peugeot-208-1-5.jpeg` — Peugeot 208 1.5 (novo anúncio; ano não aparece no nome da foto)
- `polo-2003-1-6.jpeg` — Volkswagen Polo 2003 1.6 (novo anúncio)
- `prisma-2010.jpeg` — Chevrolet Prisma 2010 (novo anúncio)

A quilometragem dos três novos anúncios não foi informada; ela aparece como "Quilometragem não informada". Os veículos sem foto correspondente neste pacote ficaram sem caminho de imagem quebrado.
