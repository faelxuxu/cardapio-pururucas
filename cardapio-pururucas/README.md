# Pururuca's Vinhedo · Cardápio digital em feed vertical

Cardápio digital imersivo no estilo de feeds sociais (TikTok / Reels), mas com identidade
própria: um produto por tela, categorias no topo e uma lista de pedido para mostrar ao garçom
no salão. Não há delivery nem pagamento pelo celular.

## Stack

- **React 19 + TypeScript** (Vite)
- **CSS organizado em 3 camadas**: tokens e shell (`base.css`), feed (`feed.css`), camadas
  sobrepostas — detalhes, carrinho, toast (`overlays.css`)
- Sem dependências de UI: ícones em SVG próprios, animações em CSS puro
- Dados em arquivos tipados, prontos para trocar por API/banco

## Instalação e execução

Requisitos: Node.js 18+.

```bash
npm install
npm run dev        # http://127.0.0.1:5173
```

Outros scripts:

```bash
npm run build      # typecheck + build de produção em dist/
npm run preview    # serve o build
npm run typecheck  # apenas checagem de tipos
```

## Estrutura

```
public/logo.png          Logo do restaurante (porco, fundo transparente)
public/images/           Fotos dos produtos (9:16)
src/
  components/
    TopBar.tsx           Marca, botão do carrinho e categorias
    CategoryTabs.tsx     Navegação horizontal de categorias
    ProductFeed.tsx      Scroll snap vertical, teclado, paginação
    ProductSlide.tsx     Um produto em tela cheia
    ProductDetails.tsx   Modal com ingredientes, adicionais e quantidade
    CartDrawer.tsx       Resumo do pedido + botão “Mostrar ao garçom”
    WaiterView.tsx       Tela clara e grande com a lista para mostrar ao garçom
    Stepper.tsx          Controle de quantidade reutilizável
    Icons.tsx            Ícones SVG minimalistas
  context/CartContext.tsx  Carrinho (estado + persistência em localStorage)
  data/
    menu.ts              Categorias, produtos e adicionais
    restaurant.ts        Nome, endereço, horário e aviso de atendimento
  lib/
    format.ts            Formatação de preço (pt-BR / BRL)
  styles/                CSS base, feed e overlays
  App.tsx                Composição da tela e estados globais
  types.ts               Tipos de domínio
```

## Personalização

### Produtos (`src/data/menu.ts`)

Cada item segue o tipo `Product`:

```ts
{
  id: 'burger-pururuca',        // único, usado no carrinho
  name: 'Pururuca Burger',
  categoryId: 'burgers',        // precisa existir em `categories`
  price: 42.9,
  image: image('burger-pururuca.jpg'), // arquivo em public/images
  gallery: [                    // opcional: fotos extras da galeria
    image('burger-pururuca-2.jpg'),
    image('burger-pururuca-3.jpg'),
  ],
  badge: 'O mais pedido',       // opcional
  shortDescription: '...',      // texto exibido no feed
  description: '...',           // texto do modal de detalhes
  ingredients: ['...'],
  addOns: [{ id: 'bacon', name: 'Bacon crocante', price: 7 }], // opcional
  prepTime: '20 min',
  serves: '1 pessoa',
}
```

Para adicionar um produto, inclua um objeto no array `products`. O feed, os filtros e o
carrinho se atualizam sozinhos.

### Categorias

Edite o array `categories`. O `id` deve bater com o `categoryId` dos produtos.
A categoria `todos` exibe o cardápio completo.

### Imagens

Coloque os arquivos em `public/images/` e referencie com `image('arquivo.jpg')`.
Recomendado: JPG vertical, proporção **9:16** (ex.: 1080 × 1920), até ~300 KB por imagem.
O `alt` do produto usa o nome do item. As fotos extras vão no campo `gallery`; a galeria
em tela cheia mostra a foto principal e depois essas fotos, sem texto por cima.

### Restaurante, logo e aviso (`src/data/restaurant.ts`)

Os dados atuais são do Pururuca's Vinhedo: nome, endereço (Estrada da Boiada, 850),
horário (segunda a domingo, 11h às 00h) e Instagram. O campo `serviceNote` aparece no
resumo do pedido, nos detalhes do produto e na tela do garçom:

```ts
name: "Pururuca's Vinhedo",
serviceNote: 'Atendimento no salão. Mostre esta tela ao garçom para fazer o pedido.',
```

A logo fica em `public/logo.png` (PNG com fundo transparente) e aparece no topo do feed,
na tela do garçom e como favicon. O topo mostra só a logo, sem texto ao lado. Para trocar,
substitua o arquivo e ajuste o caminho em `src/components/TopBar.tsx`,
`src/components/WaiterView.tsx` e no `index.html`.

### Tema

O site usa só o tema escuro. A raiz do HTML tem `data-theme="dark"` (`index.html`) e as
cores ficam nas variáveis do `:root` no início de `src/styles/base.css`. Não há botão para
trocar o tema.

## Funcionalidades

- Tema escuro fixo, sem botão de troca
- Feed vertical com CSS Scroll Snap, um produto por tela, mouse, trackpad, toque e teclado
  (setas, Page Up/Down, Home, End)
- Filtro por categoria com atualização imediata, voltando ao primeiro item
- Indicador lateral de navegação entre produtos
- Lista de pedido com quantidade, adicionais, remoção, subtotal e total
- Persistência do pedido no `localStorage` (sobrevive ao recarregar a página)
- Modal de detalhes com ingredientes, adicionais e quantidade
- Galeria de fotos em tela cheia: botão “Ver mais fotos” e miniaturas no detalhe, com setas,
  teclado, arraste e botão “Voltar ao cardápio”
- Tela do garçom: lista numerada, clara e em letras grandes para mostrar no salão,
  com campo opcional de número da mesa (salvo com o pedido)
- Layout responsivo: tela cheia no celular e "palco" centralizado em telas grandes
- Acessibilidade: `aria-label`, `aria-pressed`, `aria-current`, foco visível, diálogos com
  `aria-modal`, tecla Esc para fechar e `aria-live` para avisos
- Movimento reduzido respeitado via `prefers-reduced-motion`

## Próximos passos (estrutura preparada)

- Trocar `products` por `fetch` em uma API (o carrinho já resolve itens por `getProductById`)
- Painel administrativo para cadastro de produtos e categorias
- Modo delivery no futuro (o resumo já tem itens, quantidades e total)
