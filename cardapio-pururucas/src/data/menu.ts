import type { AddOn, Category, Product } from '../types';

const image = (file: string) => `${import.meta.env.BASE_URL}images/${file}`;

export const categories: Category[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'porcoes', label: 'Porções' },
  { id: 'burgers', label: 'Hambúrgueres' },
  { id: 'pizzas', label: 'Pizzas' },
  { id: 'bebidas', label: 'Bebidas' },
  { id: 'sobremesas', label: 'Sobremesas' },
];

const burgerAddOns: AddOn[] = [
  { id: 'bacon', name: 'Bacon crocante', price: 7 },
  { id: 'cheddar', name: 'Cheddar cremoso', price: 6 },
  { id: 'ovo', name: 'Ovo frito', price: 5 },
  { id: 'carne', name: 'Carne extra (120 g)', price: 12 },
];

const portionAddOns: AddOn[] = [
  { id: 'cheddar', name: 'Cheddar cremoso', price: 6 },
  { id: 'bacon', name: 'Bacon crocante', price: 7 },
  { id: 'maionese', name: 'Maionese da casa', price: 4 },
];

const pizzaAddOns: AddOn[] = [
  { id: 'borda', name: 'Borda recheada de catupiry', price: 12 },
  { id: 'parmesao', name: 'Parmesão extra', price: 8 },
  { id: 'calabresa', name: 'Calabresa extra', price: 10 },
];

const drinkAddOns: AddOn[] = [
  { id: 'gelo', name: 'Gelo extra', price: 0 },
  { id: 'hortela', name: 'Hortelã extra', price: 2 },
];

export const products: Product[] = [
  {
    id: 'burger-pururuca',
    name: 'Pururuca Burger',
    categoryId: 'burgers',
    price: 42.9,
    image: image('burger-pururuca.jpg'),
    gallery: [image('burger-pururuca-2.jpg'), image('burger-pururuca-3.jpg')],
    badge: 'O mais pedido',
    shortDescription:
      'Dois smash burgers de 120 g, cheddar derretido e nossa pururuca crocante no pão brioche.',
    description:
      'Nosso hambúrguer-assinatura. Duas carnes prensadas na chapa quente, queijo cheddar inglês derretido e uma camada generosa de pururuca artesanal feita na casa. Servido no pão brioche tostado com maionese defumada.',
    ingredients: ['Blend bovino 120 g', 'Cheddar inglês', 'Pururuca artesanal', 'Maionese defumada', 'Pão brioche'],
    addOns: burgerAddOns,
    prepTime: '20 min',
    serves: '1 pessoa',
  },
  {
    id: 'pizza-calabresa',
    name: 'Calabresa da Casa',
    categoryId: 'pizzas',
    price: 64.9,
    image: image('pizza-calabresa.jpg'),
    gallery: [image('pizza-calabresa-2.jpg'), image('pizza-calabresa-3.jpg')],
    badge: 'Da forno a lenha',
    shortDescription:
      'Massa de fermentação lenta, calabresa artesanal fatiada fina e cebola roxa caramelizada.',
    description:
      'Massa napolitana com 48 horas de fermentação, molho de tomate italiano, mozzarella de búfala e calabresa defumada artesanal. Finalizada com cebola roxa, orégano e fio de azeite extravirgem.',
    ingredients: ['Massa de fermentação lenta', 'Molho de tomate italiano', 'Mozzarella', 'Calabresa artesanal', 'Cebola roxa'],
    addOns: pizzaAddOns,
    prepTime: '25 min',
    serves: '2 a 3 pessoas',
  },
  {
    id: 'frango-crocante',
    name: 'Frango Crocante',
    categoryId: 'porcoes',
    price: 39.9,
    image: image('frango-crocante.jpg'),
    gallery: [image('frango-crocante-2.jpg'), image('frango-crocante-3.jpg')],
    badge: 'Para dividir',
    shortDescription:
      'Iscas de frango empanadas na cerveja artesanal, crocantes por fora e suculentas por dentro.',
    description:
      'Meio quilo de iscas de frango marinadas em especiarias e empanadas na cerveja da casa. Acompanha molho da casa levemente picante e fatias de limão siciliano.',
    ingredients: ['Filé de frango', 'Empanado de cerveja', 'Molho picante da casa', 'Limão siciliano'],
    addOns: portionAddOns,
    prepTime: '18 min',
    serves: '2 pessoas',
  },
  {
    id: 'limonada',
    name: 'Limonada Suíça',
    categoryId: 'bebidas',
    price: 16.9,
    image: image('limonada.jpg'),
    gallery: [image('limonada-2.jpg'), image('limonada-3.jpg')],
    shortDescription:
      'Limão fresco batido com leite condensado, hortelã e gelo — cremosa e gelada.',
    description:
      'A clássica limonada suíça feita na hora: limão taiti, leite condensado, hortelã fresca e muito gelo. Servida em copo de 500 ml.',
    ingredients: ['Limão taiti', 'Leite condensado', 'Hortelã', 'Gelo'],
    addOns: drinkAddOns,
    prepTime: '5 min',
    serves: '500 ml',
  },
  {
    id: 'petit-gateau',
    name: 'Petit Gateau',
    categoryId: 'sobremesas',
    price: 26.9,
    image: image('petit-gateau.jpg'),
    gallery: [image('petit-gateau-2.jpg'), image('petit-gateau-3.jpg')],
    badge: 'Feito na hora',
    shortDescription:
      'Bolo quente de chocolate 70% com recheio cremoso, sorvete de baunilha e frutas vermelhas.',
    description:
      'Um clássico francês com chocolate belga 70%. Casquinha firme, coração derretido e uma bola de sorvete de baunilha com calda de frutas vermelhas.',
    ingredients: ['Chocolate belga 70%', 'Manteiga', 'Ovos', 'Sorvete de baunilha', 'Frutas vermelhas'],
    prepTime: '12 min',
    serves: '1 pessoa',
  },
  {
    id: 'batata-rustica',
    name: 'Batata Rústica',
    categoryId: 'porcoes',
    price: 27.9,
    image: image('batata-rustica.jpg'),
    gallery: [image('batata-rustica-2.jpg'), image('batata-rustica-3.jpg')],
    shortDescription:
      'Batatas com casca, alecrim, flor de sal e maionese de alho assado para mergulhar.',
    description:
      'Batatas cortadas em gomos grossos, assadas com casca, azeite, alecrim fresco e flor de sal. Acompanham maionese de alho assado feita na casa.',
    ingredients: ['Batata com casca', 'Alecrim fresco', 'Flor de sal', 'Maionese de alho assado'],
    addOns: portionAddOns,
    prepTime: '15 min',
    serves: '2 pessoas',
  },
  {
    id: 'pizza-margherita',
    name: 'Margherita Napoletana',
    categoryId: 'pizzas',
    price: 58.9,
    image: image('pizza-margherita.jpg'),
    gallery: [image('pizza-margherita-2.jpg'), image('pizza-margherita-3.jpg')],
    shortDescription:
      'Mozzarella de búfala, tomate San Marzano e manjericão fresco na massa napolitana.',
    description:
      'Simples e perfeita. Molho de tomate San Marzano, mozzarella de búfala DOP, manjericão fresco e azeite extravirgem, assada em forno a lenha a 450 °C.',
    ingredients: ['Massa napolitana', 'Tomate San Marzano', 'Mozzarella de búfala', 'Manjericão', 'Azeite extravirgem'],
    addOns: pizzaAddOns,
    prepTime: '22 min',
    serves: '2 a 3 pessoas',
  },
  {
    id: 'milkshake',
    name: 'Milkshake Doce de Leite',
    categoryId: 'bebidas',
    price: 21.9,
    image: image('milkshake.jpg'),
    gallery: [image('milkshake-2.jpg'), image('milkshake-3.jpg')],
    badge: 'Novidade',
    shortDescription:
      'Sorvete cremoso, doce de leite argentino, chantilly e farofa de biscoito.',
    description:
      'Milkshake denso de sorvete de baunilha com doce de leite argentino, coroado com chantilly, calda de caramelo e farofa crocante de biscoito. Copo de 400 ml.',
    ingredients: ['Sorvete de baunilha', 'Doce de leite', 'Chantilly', 'Biscoito crocante'],
    prepTime: '6 min',
    serves: '400 ml',
  },
  {
    id: 'burger-veggie',
    name: 'Portobello Veggie',
    categoryId: 'burgers',
    price: 38.9,
    image: image('burger-veggie.jpg'),
    gallery: [image('burger-veggie-2.jpg'), image('burger-veggie-3.jpg')],
    shortDescription:
      'Cogumelo portobello grelhado, gouda defumado, rúcula e tomate no pão australiano.',
    description:
      'Versão vegetariana da casa: portobello marinado e grelhado na chapa, queijo gouda defumado, rúcula fresca e tomate confit. Pão australiano com maionese de ervas.',
    ingredients: ['Cogumelo portobello', 'Gouda defumado', 'Rúcula', 'Tomate confit', 'Pão australiano'],
    addOns: burgerAddOns,
    prepTime: '18 min',
    serves: '1 pessoa',
  },
  {
    id: 'aneis-cebola',
    name: 'Anéis de Cebola',
    categoryId: 'porcoes',
    price: 24.9,
    image: image('aneis-cebola.jpg'),
    gallery: [image('aneis-cebola-2.jpg'), image('aneis-cebola-3.jpg')],
    shortDescription:
      'Anéis crocantes de cebola doce com molho chipotle defumado para mergulhar.',
    description:
      'Cebola doce cortada em anéis grossos, empanada em panko e frita até dourar. Servida com molho chipotle defumado levemente picante.',
    ingredients: ['Cebola doce', 'Empanado panko', 'Molho chipotle'],
    addOns: portionAddOns,
    prepTime: '12 min',
    serves: '2 pessoas',
  },
  {
    id: 'brownie',
    name: 'Brownie com Sorvete',
    categoryId: 'sobremesas',
    price: 24.9,
    image: image('brownie.jpg'),
    gallery: [image('brownie-2.jpg'), image('brownie-3.jpg')],
    shortDescription:
      'Brownie de chocolate amargo, centro úmido, sorvete de creme e calda de caramelo salgado.',
    description:
      'Brownie assado no ponto certo: casquinha crocante e centro úmido. Servido quente com sorvete de creme e calda de caramelo salgado.',
    ingredients: ['Chocolate amargo', 'Cacau', 'Sorvete de creme', 'Caramelo salgado'],
    prepTime: '10 min',
    serves: '1 pessoa',
  },
  {
    id: 'cerveja-ipa',
    name: 'IPA Artesanal',
    categoryId: 'bebidas',
    price: 22.9,
    image: image('cerveja-ipa.jpg'),
    gallery: [image('cerveja-ipa-2.jpg'), image('cerveja-ipa-3.jpg')],
    shortDescription:
      'Chope IPA da casa, cítrico e refrescante, com notas de lúpulo e final amargo elegante.',
    description:
      'Chope IPA de produção local, 500 ml, servido a 4 °C. Notas cítricas e tropicais de lúpulo, corpo médio e amargor equilibrado.',
    ingredients: ['Malte de cevada', 'Lúpulos Citra e Mosaic', 'Levedura ale'],
    prepTime: '2 min',
    serves: '500 ml',
  },
];

export const getProductById = (id: string): Product | undefined =>
  products.find((product) => product.id === id);

export const getProductsByCategory = (categoryId: string): Product[] =>
  categoryId === 'todos' ? products : products.filter((product) => product.categoryId === categoryId);

export const getCategoryById = (categoryId: string): Category | undefined =>
  categories.find((category) => category.id === categoryId);
