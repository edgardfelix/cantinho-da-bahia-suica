export type Item = {
  id: string;
  name: string;
  desc: string;
  price: number | null;
  tag?: string;
  alt: string;
  img: () => Promise<{ default: string }>;
};

export const WHATSAPP = '41782509275';

export const MENU: Item[] = [
  { id: 'moqueca', name: 'Moqueca de camarão e peixe', desc: 'A moqueca baiana de sexta, com camarão, peixe, tomate e cheiro verde, do jeito que mata a saudade.', price: null, tag: 'Sexta pede', alt: 'Panela de moqueca baiana com camarão, peixe e tomate', img: () => import('./img/moqueca') },
  { id: 'bobo', name: 'Bobó de camarão', desc: 'Bobó cremoso de camarão na marmita, tempero baiano de verdade, pronto pra chegar na sua casa.', price: null, tag: 'Na marmita', alt: 'Marmita de bobó de camarão cremoso', img: () => import('./img/bobo') },
  { id: 'acaraje', name: 'Acarajé da Bahia', desc: 'O verdadeiro acarajé, frito no dendê e recheado na hora. Tradição baiana em Lausanne e região.', price: null, tag: 'Tradição', alt: 'Acarajés recheados com camarão e vinagrete', img: () => import('./img/acaraje') },
  { id: 'pastel', name: 'Pastel de feira', desc: 'Crocante, quentinho e com o sabor que você ama, direto do Brasil para a Suíça.', price: null, alt: 'Pastéis de feira crocantes', img: () => import('./img/pastel') },
  { id: 'coxinha', name: 'Coxinha', desc: 'Bateu a fome? Vai de coxinha: dourada, crocante por fora e bem recheada por dentro.', price: null, alt: 'Coxinhas douradas', img: () => import('./img/coxinha') },
  { id: 'churros', name: 'Churros gourmet', desc: 'Churros gourmet direto do Brasil pra você, com doce de leite e aquele toque especial.', price: 3, tag: '3 CHF a unidade', alt: 'Churros gourmet com doce de leite', img: () => import('./img/churros') },
  { id: 'abara', name: 'Abará tradicional', desc: 'Macio, saboroso e preparado com ingredientes selecionados, do jeito que tem que ser.', price: null, alt: 'Abará tradicional com camarão', img: () => import('./img/abara') },
  { id: 'arrumadinho', name: 'Arrumadinho raiz', desc: 'Carne suculenta, vinagrete fresquinho e farofa crocante. Sabor que conquista.', price: null, alt: 'Arrumadinho com carne, feijão, farofa e vinagrete', img: () => import('./img/arrumadinho') },
  { id: 'escondidinho', name: 'Escondidinho', desc: 'Cremoso, bem temperado e com aquele sabor caseiro que aquece o coração.', price: null, alt: 'Escondidinho gratinado sendo servido', img: () => import('./img/escondidinho') },
  { id: 'bolinho', name: 'Bolinho de estudante', desc: 'Do tabuleiro da baiana pra sua casa: crocante, saboroso e impossível comer um só.', price: null, alt: 'Bolinhos de estudante em prato branco', img: () => import('./img/bolinho') },
  { id: 'beiju', name: 'Beijú na folha de bananeira', desc: 'Tem gosto que a gente não esquece: beijú fresquinho servido na folha de bananeira.', price: null, alt: 'Beijú na folha de bananeira', img: () => import('./img/beiju') },
  { id: 'cuscuz', name: 'Cuscuz nordestino', desc: 'O verdadeiro sabor do Nordeste no seu café da manhã, fofinho e irresistível.', price: null, alt: 'Cuscuz nordestino fofinho fatiado', img: () => import('./img/cuscuz') },
];
