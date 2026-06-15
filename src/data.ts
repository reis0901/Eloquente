import { MenuItem, RestaurantInfo } from './types';

export const restaurantInfo: RestaurantInfo = {
  name: 'Eloquente',
  address: 'Av. dos Combatentes da Grande Guerra 18A, 2700-207 Amadora',
  phone: '+351 962 290 597',
  whatsapp: '+351962290597', // Formatted for WhatsApp URL API
  hours: {
    'Segunda-feira': { open: '10:00', close: '17:00' },
    'Terça-feira': { open: '10:00', close: '22:30' },
    'Quarta-feira': { open: '10:00', close: '22:30' },
    'Quinta-feira': { open: '10:00', close: '23:30' },
    'Sexta-feira': { open: '10:00', close: '23:30' },
    'Sábado': { open: '10:00', close: '00:00' },
    'Domingo': { open: '10:00', close: '22:30' },
  }
};

export const menuItems: MenuItem[] = [
  // --- PETISCOS ---
  {
    id: 'camarao-alho',
    name: 'Camarão ao Alho',
    price: 9.00,
    description: 'Camarão frito em azeite com alho, coentros e vinho branco. Um clássico.',
    category: 'petiscos',
    image: '/src/assets/images/shrimp_garlic_1781472112842.jpg'
  },
  {
    id: 'linguica-cv',
    name: 'Linguiça de Cabo Verde',
    price: 7.00,
    description: 'Linguiça picante tradicional de Cabo Verde. Acompanha com azeitonas, queijo de cabra e pão caseiro.',
    category: 'petiscos',
    image: '/src/assets/images/linguica_cv_1781471540445.jpg'
  },
  {
    id: 'tempura-quiabos',
    name: 'Tempura de quiabos',
    price: 5.00,
    description: 'Quiabos panados, fritos em óleo vegetal. Acompanha com maionese de alho e curcuma.',
    category: 'petiscos',
    image: '/src/assets/images/tempura_quiabos_1781471409385.jpg'
  },
  {
    id: 'pica-pau',
    name: 'Pica-Pau',
    price: 8.00,
    description: 'Carne de vaca frita em azeite e alho, regado com molho de carne. Servido com pickles caseiros e batata frita.',
    category: 'petiscos',
    image: '/src/assets/images/pica_pau_1781471552684.jpg'
  },
  {
    id: 'croquetes-alheira',
    name: 'Croquetes de Alheira',
    price: 4.00,
    description: 'Bolinhas de alheira panados, servido com maionese de alho e curcuma.',
    category: 'petiscos',
    image: '/src/assets/images/croquetes_alheira_1781471454227.jpg'
  },
  {
    id: 'bolinhas-berlim',
    name: 'Bolinhas de Berlim',
    price: 6.00,
    description: 'Bolinhas de Berlim com recheio de sapateira e molho hollandaise. Polvilhado com miolo de mexilhão.',
    category: 'petiscos',
    image: '/src/assets/images/bolinhas_berlim_1781471428388.jpg'
  },
  {
    id: 'tiborna-bacalhau',
    name: 'Tiborna de bacalhau',
    price: 7.00,
    description: 'Lascas de bacalhau sobre molho de tomate em pão naan. Temperadas com alho, cebola, coentros. Regados com azeite e vinagre balsâmico.',
    category: 'petiscos',
    image: '/src/assets/images/tiborna_bacalhau_1781471442766.jpg'
  },
  {
    id: 'croquetes-moamba',
    name: 'Croquetes de frango da moamba',
    price: 4.00,
    description: 'Bolinhas de frango, panados com pão ralado japonês. Servido com feijão manteiga cozinhado com óleo de palma.',
    category: 'petiscos',
    image: '/src/assets/images/croquetes_moamba_1781471466742.jpg'
  },
  {
    id: 'queijo-assado',
    name: 'Queijo Assado',
    price: 6.00,
    description: 'Queijo de mistura assado na brasa. Cobertura de doce de tomate caseiro e mix de sementes torradas.',
    category: 'petiscos',
    image: '/src/assets/images/queijo_assado_1781471491999.jpg'
  },
  {
    id: 'baji-peixe',
    name: 'Baji de peixe',
    price: 6.00,
    description: 'Bolinhas de peixe fritos em óleo vegetal. Acompanha com maionese de curcuma e alho.',
    category: 'petiscos',
    image: '/src/assets/images/baji_peixe_1781471479317.jpg'
  },

  // --- SNACKS ---
  {
    id: 'kebab-carnes',
    name: 'Kebab de Carnes',
    price: 8.00,
    description: 'Mistura de carne de vaca, borrego e frango, com pimentos vermelhos e especiarias. Pão caseiro, hummus de grão de bico, beterraba e pistáchio. Acompanha com batata frita caseira.',
    category: 'snacks',
    image: 'https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'hamburguer-atum',
    name: 'Hambúrguer de atum e mexilhão',
    price: 9.90,
    description: 'Hambúrguer de atum fresco e mexilhão com sweet chilli, pickles caseiro, e beterraba.',
    category: 'snacks',
    image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'hamburguer-casa',
    name: 'Hambúrguer da Casa',
    price: 9.90,
    description: 'Hambúrguer de vaca grelhado, em pão de brioche, com queijo cheddar, pickles e aros de cebola panados, molho da casa. Acompanha com batata frita.',
    category: 'snacks',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'prego',
    name: 'Prego',
    price: 7.00,
    description: 'Sanduíche de bife de vaca, frito com alho.',
    category: 'snacks',
    image: '/src/assets/images/prego_pao_1781472130609.jpg'
  },

  // --- ENTRADAS ---
  {
    id: 'couvert',
    name: 'Couvert da Casa',
    price: 5.00,
    description: 'Pão naan, hummus de grão de bico, azeitonas temperadas, queijo.',
    category: 'entradas',
    image: '/src/assets/images/couvert_casa_1781471521226.jpg'
  },
  {
    id: 'creme-ervilhas',
    name: 'Creme de Ervilhas',
    price: 4.00,
    description: 'Aveludado de ervilhas com ovo escalfado, lascas de presunto de pato e pó de cebola e alho.',
    category: 'entradas',
    image: '/src/assets/images/creme_ervilhas_1781471567038.jpg'
  },
  {
    id: 'carpaccio-abobora',
    name: 'Carpaccio de Abóbora',
    price: 5.00,
    description: 'Abóbora assada, finamente laminada, com queijo de cabra, azeite de trufas, mel e frutos secos.',
    category: 'entradas',
    image: '/src/assets/images/carpaccio_abobora_1781471506651.jpg'
  }
];
