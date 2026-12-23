import React, { useState } from 'react';
import { products } from '../data/products';
import { AffiliateCard } from './AffiliateCard';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface ShowcaseItem {
  id: string;
  rank: number;
  productId: keyof typeof products;
  shortName: string;
  category: string;
  score: string;
  thumbImage: string;
}

interface ReviewItem {
  id: string;
  rank: number;
  title: string;
  productId: keyof typeof products;
  image: string;
  imageAlt: string;
  paragraphs: string[];
  pros: string[];
  cons: string[];
  worthIt: string;
  avoidIf: string;
}

const showcaseItems: ShowcaseItem[] = [
  {
    id: 'bosch-1',
    rank: 1,
    productId: 'Bosch ｜ Furadeira de Impacto Profissional ｜ GSB 450',
    shortName: 'Bosch GSB 450 RE (450W + 41 Peças)',
    category: 'Compacta Doméstica com Kit X-Line',
    score: '9.1',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Furadeira-de-Impacto-Profissional-｜-GSB-450.webp',
  },
  {
    id: 'bosch-2',
    rank: 2,
    productId: 'furadeira-bosch-gsb-550-re',
    shortName: 'Bosch GSB 550 RE (550W com Maleta)',
    category: 'Melhor Equilíbrio Para Casa',
    score: '9.3',
    thumbImage: '/images/blog/melhor-parafusadeira/Bosch GSB 550 RE.webp',
  },
  {
    id: 'bosch-3',
    rank: 3,
    productId: 'Furadeira de Impacto GSB 13 RE-M',
    shortName: 'Bosch GSB 13 RE-M (750W 127V)',
    category: 'Potência em Alvenaria e Reforma',
    score: '9.5',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Furadeira-de-Impacto-750-W-em-Maleta-127-V-｜-GSB-13-RE-M.webp',
  },
  {
    id: 'bosch-4',
    rank: 4,
    productId: 'Bosch GSB 183-LI',
    shortName: 'Bosch GSB 183-LI 18V (60 Nm)',
    category: 'Melhor Sem Fio Com Impacto',
    score: '9.6',
    thumbImage: '/images/blog/melhor-parafusadeira/Bosch GSB 183-LI.webp',
  },
  {
    id: 'bosch-5',
    rank: 5,
    productId: 'Furadeira de Impacto 850 W GSB 16 RE',
    shortName: 'Bosch GSB 16 RE (220V Antivibração)',
    category: 'Profissional Confortável em Obra',
    score: '9.5',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Furadeira-de-Impacto-850-W-220-V-｜-GSB-16-RE.webp',
  },
  {
    id: 'bosch-6',
    rank: 6,
    productId: 'Furadeira de Impacto 870 W GSB 20-2 RE',
    shortName: 'Bosch GSB 20-2 RE (870W 127V)',
    category: 'Industrial 2 Velocidades + Embreagem',
    score: '9.7',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Furadeira-de-Impacto-870-W-127-V-｜-GSB-20-2-RE.webp',
  },
  {
    id: 'bosch-7',
    rank: 7,
    productId: 'bosch-gsr-7-14-e-400w',
    shortName: 'Bosch GSR 7-14 E (400W Com Fio)',
    category: 'Marcenaria e Parafusamento Contínuo',
    score: '9.2',
    thumbImage: '/images/blog/melhor-parafusadeira/Bosch GSR 7-14 E 400W.webp',
  },
  {
    id: 'bosch-8',
    rank: 8,
    productId: 'parafusadeira-bosch-gsr-1000',
    shortName: 'Bosch GSR 1000 Smart 12V',
    category: 'Ultra Compacta Para Móveis (0,9 kg)',
    score: '9.3',
    thumbImage: '/images/blog/melhor-parafusadeira/Parafusadeira Furadeira Bosch GSR 1000.webp',
  },
];

const comparativeRows = [
  { model: 'Bosch GSB 450 RE', power: '450W (com fio)', impact: 'Com impacto', weight: '1,2 kg', highlight: 'Kit X-Line de 41 peças' },
  { model: 'Bosch GSB 550 RE', power: '550W (com fio)', impact: '49.600 IPM', weight: '1,8 kg', highlight: 'Soft Grip + maleta rígida' },
  { model: 'Bosch GSB 13 RE-M', power: '750W (127V)', impact: '57.000 IPM', weight: '1,7 kg', highlight: 'Limitador de profundidade' },
  { model: 'Bosch GSB 183-LI', power: '18V Bateria (60 Nm)', impact: 'Com impacto', weight: '2,9 kg (kit)', highlight: 'Mandril metálico de 13 mm' },
  { model: 'Bosch GSB 16 RE', power: '850W / 750W (220V)', impact: '48.500 IPM', weight: '1,9 kg', highlight: 'Sistema antivibração + 24m garantia' },
  { model: 'Bosch GSB 20-2 RE', power: '870W (127V)', impact: 'Com impacto (2 vel.)', weight: '2,5 kg', highlight: 'Embreagem de segurança mecânica' },
  { model: 'Bosch GSR 7-14 E', power: '400W (cabo 4 m)', impact: 'Sem impacto', weight: '1,6 kg', highlight: '24 níveis de torque + aperto rápido' },
  { model: 'Bosch GSR 1000 Smart', power: '12V Bateria', impact: 'Sem impacto', weight: '0,9 kg', highlight: 'Até 600 parafusos por carga' },
];

const reviewsPart1: ReviewItem[] = [
  {
    id: 'bosch-1',
    rank: 1,
    title: '1. Bosch Furadeira de Impacto Profissional GSB 450 RE',
    productId: 'Bosch ｜ Furadeira de Impacto Profissional ｜ GSB 450',
    image: '/images/blog/melhor-furadeira-e-parafusadeira/Furadeira-de-Impacto-Profissional-｜-GSB-450.webp',
    imageAlt: 'Furadeira de Impacto Bosch GSB 450 RE com kit X-Line de 41 peças',
    paragraphs: [
      'Pesando apenas 1,2 kg com motor de 450W, a Bosch GSB 450 RE entrega controle leve em armários, madeira, metal fino e alvenaria leve sem exigir esforço excessivo do punho.',
      'A versão com maleta X-Line traz 41 acessórios selecionados para iniciar reparos domésticos imediatamente, somando reversão de giro e velocidade variável no gatilho.',
      'Por priorizar compacidade e potência de entrada, evite forçá-la em vigas maciças ou concreto armado contínuo, além de considerar o aperto tradicional do mandril com chave.',
    ],
    pros: [
      'Muito leve (1,2 kg) e fácil de posicionar em cantos estreitos',
      'Conjunto X-Line com 41 peças evita compras separadas de início',
      'Gatilho com velocidade variável e rotação reversível',
      'Construção confiável da linha profissional de entrada Bosch',
    ],
    cons: [
      'Potência de 450W não indicada para concreto armado pesado',
      'Mandril tradicional exige chave para trocar brocas',
    ],
    worthIt: 'Excelente escolha para moradores e iniciantes que querem furadeira leve com kit completo em maleta.',
    avoidIf: 'Se você precisa romper alvenaria densa ou fazer furos profundos todos os dias.',
  },
  {
    id: 'bosch-2',
    rank: 2,
    title: '2. Bosch Furadeira de Impacto 550W com Maleta GSB 550 RE',
    productId: 'furadeira-bosch-gsb-550-re',
    image: '/images/blog/melhor-parafusadeira/Bosch GSB 550 RE.webp',
    imageAlt: 'Furadeira de Impacto Bosch GSB 550 RE 550W com maleta',
    paragraphs: [
      'Com 550W e até 49.600 impactos por minuto, a Bosch GSB 550 RE dá um salto claro na velocidade de perfuração em paredes de tijolo e reboco mantendo o corpo equilibrado.',
      'A empunhadura com acabamento Soft Grip reduz a fadiga nas mãos durante instalações sequenciais, acompanhada de maleta plástica rígida para proteger a máquina guardada.',
      'Os principais pontos de atenção ficam no mandril com chave manual e no cabo elétrico curto de cerca de 1,6 m, pedindo extensão próxima ao trabalhar no alto da parede.',
    ],
    pros: [
      'Motor de 550W com 49.600 IPM agiliza furos em alvenaria',
      'Acabamento Soft Grip confortável e firme no punho',
      'Sistema reversível e maleta rígida inclusa',
      'Ótimo custo-benefício entre uso residencial e reformas leves',
    ],
    cons: [
      'Cabo de energia curto (1,6 m) exige extensão em locais altos',
      'Troca de broca feita por chave de mandril',
    ],
    worthIt: 'Melhor equilíbrio para quem quer força extra em paredes domésticas sem pagar preço de máquina industrial.',
    avoidIf: 'Se prefere mandril de aperto rápido ou precisa trabalhar longe de tomadas.',
  },
  {
    id: 'bosch-3',
    rank: 3,
    title: '3. Bosch Furadeira de Impacto 750W em Maleta (127V) GSB 13 RE-M',
    productId: 'Furadeira de Impacto GSB 13 RE-M',
    image: '/images/blog/melhor-furadeira-e-parafusadeira/Furadeira-de-Impacto-750-W-em-Maleta-127-V-｜-GSB-13-RE-M.webp',
    imageAlt: 'Bosch GSB 13 RE-M 750W com empunhadura auxiliar e maleta',
    paragraphs: [
      'Subindo para 750W e impressionantes 57.000 impactos por minuto, a Bosch GSB 13 RE-M atravessa alvenaria densa e concreto com fluidez superior aos modelos básicos residenciais.',
      'Ela traz empunhadura auxiliar emborrachada, limitador de profundidade para furos padronizados e botão trava para operação contínua em sequências longas.',
      'Como o conjunto é mais encorpado que máquinas de 450W e segue com mandril de chave, vale conferir também a voltagem 127V da versão antes de fechar o pedido.',
    ],
    pros: [
      'Alta potência de 750W e 57.000 IPM para alvenaria dura',
      'Acompanha limitador de profundidade, empunhadura e maleta',
      'Botão de uso contínuo facilita serviços repetitivos',
      'Carcaça resistente voltada ao ritmo profissional',
    ],
    cons: [
      'Mandril com chave demanda alguns segundos extras na troca',
      'Peso maior em perfurações acima do nível dos ombros',
    ],
    worthIt: 'Para instaladores e reformas frequentes que precisam de furos rápidos em concreto e tijolo maciço.',
    avoidIf: 'Caso sua casa tenha rede 220V ou você faça apenas ajustes leves esporádicos.',
  },
  {
    id: 'bosch-4',
    rank: 4,
    title: '4. Bosch Furadeira e Parafusadeira de Impacto à Bateria GSB 183-LI 2B',
    productId: 'Bosch GSB 183-LI',
    image: '/images/blog/melhor-parafusadeira/Bosch GSB 183-LI.webp',
    imageAlt: 'Bosch GSB 183-LI 18V sem fio com mandril metálico de 13 mm',
    paragraphs: [
      'Sem depender de extensões pelo ambiente, a Bosch GSB 183-LI 18V entrega 60 Nm de torque, mandril metálico de 13 mm e duas velocidades mecânicas para madeira, aço e alvenaria leve.',
      'O LED integrado ilumina áreas fechadas com clareza e a combinação de duas baterias reduz paradas durante instalações em alturas ou ambientes sem energia ligada.',
      'Tenha em mente que o peso completo na mão sobe para perto de 2,9 kg considerando o conjunto robusto de bateria, exigindo mais firmeza em usos verticais demorados.',
    ],
    pros: [
      'Mobilidade total sem cabos na faixa profissional de 18V',
      'Torque forte de 60 Nm com mandril metálico de 13 mm',
      'Função impacto + duas velocidades para furar e parafusar',
      'Luz LED integrada e boa ergonomia de gatilho',
    ],
    cons: [
      'Mais pesada que máquinas 12V e elétricas leves',
      'Exige atenção ao ciclo de recarga em trabalho contínuo',
    ],
    worthIt: 'Ideal para quem precisa da força de uma furadeira de impacto combinada à liberdade sem fio para obras e montagens.',
    avoidIf: 'Se busca apenas parafusadeira ultraleve para montar móveis pequenos.',
  },
];

const reviewsPart2: ReviewItem[] = [
  {
    id: 'bosch-5',
    rank: 5,
    title: '5. Bosch Furadeira de Impacto 850W (220V) GSB 16 RE',
    productId: 'Furadeira de Impacto 850 W GSB 16 RE',
    image: '/images/blog/melhor-furadeira-e-parafusadeira/Furadeira-de-Impacto-850-W-220-V-｜-GSB-16-RE.webp',
    imageAlt: 'Furadeira de Impacto Bosch GSB 16 RE 220V com sistema antivibração',
    paragraphs: [
      'Voltada ao uso profissional em redes 220V, a Bosch GSB 16 RE entrega até 48.500 impactos por minuto com construção robusta da linha pesada (750W a 850W conforme geração do modelo) e garantia estendida de 24 meses.',
      'O grande diferencial prático está no sistema antivibração integrado, que suaviza o tremor transmitido ao pulso durante furos prolongados em concreto e alvenaria estrutural.',
      'Com cerca de 1,9 kg na máquina, ela exige um pouco mais de firmeza em posições altas e pede atenção exclusiva à compatibilidade elétrica em 220V.',
    ],
    pros: [
      'Sistema antivibração eficiente reduz fadiga em uso intenso',
      'Construção profissional com 24 meses de garantia oficial',
      'Controle preciso de velocidade no gatilho',
      'Alta taxa de impactos (48.500 IPM) para alvenaria dura',
    ],
    cons: [
      'Versão específica para rede elétrica 220V',
      'Peso de 1,9 kg cansa mais rápido acima da cabeça',
    ],
    worthIt: 'Excelente escolha profissional em regiões 220V que prioriza conforto contra vibração em concreto.',
    avoidIf: 'Se sua tomada for 127V ou se precisar de ferramenta leve apenas para madeira e móveis.',
  },
  {
    id: 'bosch-6',
    rank: 6,
    title: '6. Bosch Furadeira de Impacto 870W (127V) GSB 20-2 RE',
    productId: 'Furadeira de Impacto 870 W GSB 20-2 RE',
    image: '/images/blog/melhor-furadeira-e-parafusadeira/Furadeira-de-Impacto-870-W-127-V-｜-GSB-20-2-RE.webp',
    imageAlt: 'Furadeira Industrial Bosch GSB 20-2 RE 870W com embreagem de segurança',
    paragraphs: [
      'Topo da seleção em força bruta com fio, a Bosch GSB 20-2 RE soma motor de 870W e caixa mecânica de duas velocidades para transitar entre perfuração pesada em concreto e furos largos em aço.',
      'Sua embreagem de segurança mecânica desarma instantaneamente se a broca travar dentro da parede ou chapa, protegendo o punho do operador contra contragolpes perigosos.',
      'Com 2,5 kg e carcaça encorpada voltada ao uso diário de oficina e obra, ela foi feita para durar anos sob carga severa, não sendo prática para reparos rápidos de gaveta.',
    ],
    pros: [
      'Embreagem de segurança protege o punho em travamentos',
      'Duas velocidades mecânicas ampliam controle em aço e concreto',
      'Motor de 870W aguenta rotinas industriais contínuas',
      'Sistema antivibração integrado na carcaça',
    ],
    cons: [
      'Peso de 2,5 kg exige firmeza com duas mãos em uso longo',
      'Exagerada para pequenas instalações residenciais',
    ],
    worthIt: 'Ferramenta definitiva para serralheiros, instaladores pesados e obras que exigem máxima segurança mecânica.',
    avoidIf: 'Para serviços eventuais em apartamento, onde modelos de 450W ou 550W são muito mais práticos.',
  },
  {
    id: 'bosch-7',
    rank: 7,
    title: '7. Bosch Parafusadeira e Furadeira 400W GSR 7-14 E',
    productId: 'bosch-gsr-7-14-e-400w',
    image: '/images/blog/melhor-parafusadeira/Bosch GSR 7-14 E 400W.webp',
    imageAlt: 'Bosch GSR 7-14 E 400W com cabo de 4 metros e 24 níveis de torque',
    paragraphs: [
      'Diferente das furadeiras de impacto tradicionais, a Bosch GSR 7-14 E combina alimentação elétrica de 400W com cabo longo de 4 metros, mandril de aperto rápido e 24 níveis precisos de embreagem.',
      'Sem depender de carga de bateria, ela mantém força constante na marcenaria, montagem de painéis e chapas metálicas finas pesando cerca de 1,6 kg.',
      'Como não possui modo impacto, evite comprá-la pensando em furar paredes de tijolo duro ou concreto; seu território é madeira, MDF, plástico e metal leve.',
    ],
    pros: [
      '24 ajustes de torque garantem acabamento limpo sem espanar',
      'Cabo longo de 4 metros dispensa extensão na bancada',
      'Mandril de aperto rápido agiliza troca entre broca e bit',
      'Potência contínua sem depender de bateria carregada',
    ],
    cons: [
      'Não possui sistema de impacto para alvenaria',
      'Presa à tomada em trabalhos externos',
    ],
    worthIt: 'Excelente escolha para marceneiros e montadores em oficina fixa que precisam de torque preciso sem pausas.',
    avoidIf: 'Se você precisa furar parede de alvenaria ou trabalhar longe de tomadas.',
  },
  {
    id: 'bosch-8',
    rank: 8,
    title: '8. Bosch Parafusadeira Furadeira GSR 1000 Smart 12V',
    productId: 'parafusadeira-bosch-gsr-1000',
    image: '/images/blog/melhor-parafusadeira/Parafusadeira Furadeira Bosch GSR 1000.webp',
    imageAlt: 'Bosch GSR 1000 Smart 12V ultra compacta com maleta de acessórios',
    paragraphs: [
      'Com apenas 0,9 kg e corpo compacto, a Bosch GSR 1000 Smart entra no ranking como a melhor alternativa da marca para montagem rápida de móveis, nichos e manutenção residencial leve.',
      'A bateria integrada de 12V alcança até 600 parafusamentos por ciclo e conta com luz LED frontal, acompanhada de maleta organizada com pontas e soquetes prontos para uso.',
      'Sem função impacto e voltada a materiais macios e metal fino, ela complementa perfeitamente uma furadeira elétrica caso você prefira separar o trabalho leve do pesado.',
    ],
    pros: [
      'Ultra leve (0,9 kg) e muito confortável em nichos curtos',
      'Autonomia de até 600 parafusamentos por carga',
      'Maleta com conjunto completo de acessórios e soquetes',
      'Iluminação LED frontal facilita visibilidade dentro de armários',
    ],
    cons: [
      'Sem função impacto para paredes de alvenaria',
      'Capacidade limitada frente a máquinas 18V ou elétricas',
    ],
    worthIt: 'Campeã para montagens domésticas rápidas e serviços leves sem cansaço no punho.',
    avoidIf: 'Caso você busque uma ferramenta única para furar concreto e tijolo.',
  },
];

const crossSellProducts = {
  brocasCyl1: {
    name: 'Jogo de Brocas para Concreto Bosch CYL-1',
    tag: 'Furação em Parede',
    description:
      'Espiral dupla em "U" da própria Bosch para trabalhar em conjunto com as furadeiras de impacto GSB sem superaquecer a vídea.',
    link: products['Jogo de Broca para Concreto – Bosch']?.link || 'https://meli.la/19bjqfn',
    image: '/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Broca-para-Concreto-Bosch.webp',
  },
  kitTitanio103: {
    name: 'Kit Maleta Titânio 103 Peças Bosch',
    tag: 'Kit Completo de Oficina',
    description:
      'Ideal para acompanhar máquinas que vêm sem acessórios como a GSB 16 RE, GSB 20-2 RE e GSR 7-14 E.',
    link: products['bosch-kit-maleta-titanio-103-pecas']?.link || 'https://meli.la/2enDio3',
    image: '/images/blog/1/kit brocas de titanio.webp',
  },
  kitEpi: {
    name: 'Óculos de Proteção Antiembaçante',
    tag: 'Segurança Acima de 41.000 IPM',
    description:
      'Protege a visão contra fragmentos de reboco, poeira de concreto e limalha ao operar furadeiras de alta rotação.',
    link: products['Óculos de proteção']?.link || 'https://meli.la/1XUZWGd',
    image: '/images/blog/1/Kit de Acessórios.webp',
  },
};

const faqItems = [
  {
    question: 'Qual a diferença entre as linhas Bosch GSB e GSR?',
    answer:
      'Na nomenclatura da Bosch, as linhas GSB contam com função impacto para perfurar alvenaria e tijolo além de madeira e metal, enquanto as linhas GSR não possuem percussão, focando em parafusamento preciso e furos em superfícies macias ou metálicas.',
  },
  {
    question: 'Potência de 450W ou 550W basta para uso residencial?',
    answer:
      'Sim: modelos como GSB 450 RE e GSB 550 RE resolvem com folga instalações de quadros, cortinas, prateleiras e furos em madeira ou tijolo comum, mantendo peso baixo e fácil controle.',
  },
  {
    question: 'Quando vale escolher uma furadeira Bosch com fio em vez da linha a bateria?',
    answer:
      'Para uso contínuo em concreto duro ou furos de grande diâmetro, modelos com fio como GSB 13 RE-M, GSB 16 RE e GSB 20-2 RE entregam força ininterrupta sem depender de recarga; já a GSB 183-LI a bateria brilha na mobilidade em locais sem tomada.',
  },
  {
    question: 'Qual o benefício da embreagem de segurança da GSB 20-2 RE?',
    answer:
      'Se a broca prender em uma ferragem ou madeira densa, a embreagem mecânica desacopla a transmissão no mesmo instante, evitando que o corpo da máquina gire com força contra o pulso do operador.',
  },
];

const Check = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const X = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const Info = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
);

const ChevronDown = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const ChevronUp = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <polyline points="18 15 12 9 6 15" />
  </svg>
);

const ArrowRight = ({ size = 18, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const HelpCircle = ({ size = 22, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const ShoppingBag = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);

const ProductReviewBlock: React.FC<{ item: ReviewItem }> = ({ item }) => (
  <section id={item.id} className="scroll-mt-24 pt-10 border-t border-gray-100 first:border-t-0 first:pt-0">
    <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
      {item.title}
    </h2>
    <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
      <img
        src={item.image}
        alt={item.imageAlt}
        width={800}
        height={533}
        loading="lazy"
        className="max-h-80 w-auto object-contain mix-blend-multiply"
      />
    </div>

    <div className="text-gray-700">
      {item.paragraphs.map((text, idx) => (
        <p key={idx} className="mb-5 leading-relaxed text-base sm:text-lg">
          {text}
        </p>
      ))}
    </div>

    <AffiliateCard id={item.productId} />

    <div className="grid md:grid-cols-2 gap-6 mt-6">
      <div className="bg-green-50 p-6 rounded-xl border border-green-100">
        <h3 className="font-bold text-green-800 mb-3 flex items-center gap-2 text-base">
          <Check size={18} /> Prós
        </h3>
        <ul className="space-y-2 text-green-800 text-sm">
          {item.pros.map((pro) => (
            <li key={pro}>{pro}</li>
          ))}
        </ul>
      </div>
      <div className="bg-red-50 p-6 rounded-xl border border-red-100">
        <h3 className="font-bold text-red-800 mb-3 flex items-center gap-2 text-base">
          <X size={18} /> Contras
        </h3>
        <ul className="space-y-2 text-red-800 text-sm">
          {item.cons.map((con) => (
            <li key={con}>{con}</li>
          ))}
        </ul>
      </div>
    </div>

    <div className="grid md:grid-cols-2 gap-6 mt-6">
      <div className="bg-yellow-50 p-5 rounded-xl border border-[#FFD700]/40">
        <h3 className="font-bold text-[#713f12] mb-2 text-sm uppercase">Quando vale a pena</h3>
        <p className="text-sm text-gray-800 leading-relaxed">{item.worthIt}</p>
      </div>
      <div className="bg-gray-100 p-5 rounded-xl border border-gray-200">
        <h3 className="font-bold text-gray-800 mb-2 text-sm uppercase">Quando evitar</h3>
        <p className="text-sm text-gray-700 leading-relaxed">{item.avoidIf}</p>
      </div>
    </div>
  </section>
);

export const MelhorFuradeiraBosch: React.FC = () => {
  const [quizProfile, setQuizProfile] = useState<'casa' | 'obra' | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <article className="bg-white">
      {/* Hero Section */}
      <header className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blog/melhor-parafusadeira/melhor furadeira bosch.webp"
            alt="Melhores furadeiras Bosch de impacto e sem fio"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-20 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-[#FFD700]/20 text-[#FFD700] border border-[#FFD700]/40 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
            Guia Comparativo Bosch
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            Melhores Furadeiras Bosch em 2026:
            <span className="text-[#FFD700] block mt-2">Top 8 Com Fio, Impacto e Bateria</span>
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-4 text-gray-300 text-sm md:text-base">
            <a
              href="/author/andre-carvalho/"
              className="flex items-center gap-2 hover:text-[#FFD700] transition-colors font-semibold"
            >
              <img
                src="/images/autores/andre-carvalho-thumb.webp"
                alt=""
                aria-hidden="true"
                width={32}
                height={32}
                className="w-8 h-8 rounded-full border-2 border-[#FFD700] object-cover"
              />
              Por André Carvalho
            </a>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Introdução Direta */}
        <section className="max-w-none text-gray-700 mb-12">
          <p className="mb-5 leading-relaxed text-lg sm:text-xl font-medium text-gray-800">
            Escolher a melhor furadeira Bosch exige olhar além dos watts na caixa e identificar se sua rotina pede leveza doméstica, mobilidade sem fio ou torque contínuo em concreto.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Com mais de sete décadas de atuação no Brasil e engenharia iniciada em 1886, a marca separa claramente modelos de impacto com fio (GSB 450, 550, 13 RE-M, 16 RE e 20-2 RE), opções sem fio (GSB 183-LI e GSR 1000) e linha dedicada à marcenaria (GSR 7-14 E).
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Caso o seu foco principal seja apertar parafusos no dia a dia, vale conferir também nossa análise de{' '}
            <a href="/melhor-parafusadeira-bosch/" className="text-[#854d0e] font-semibold hover:underline">
              melhores parafusadeiras Bosch
            </a>
            .
          </p>
        </section>

        {/* Simulador Rápido Compacto */}
        <section className="my-10 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
          <h2 className="text-xl sm:text-2xl font-bold text-[#FFD700] mb-2">
            Simulador Rápido: Qual Bosch Combina com Seu Projeto?
          </h2>
          <p className="text-gray-300 text-sm mb-5">
            Escolha seu tipo de uso para ver os modelos Bosch mais indicados:
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setQuizProfile('casa')}
              className={`py-3.5 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center cursor-pointer ${
                quizProfile === 'casa'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Casa, Móveis e Reparos Leves</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => setQuizProfile('obra')}
              className={`py-3.5 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center cursor-pointer ${
                quizProfile === 'obra'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Alvenaria Pesada, Metal e Obra</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>
          </div>

          {quizProfile && (
            <div className="mt-5 p-4 bg-gray-800/80 border border-gray-700 rounded-xl text-sm text-gray-200 leading-relaxed">
              {quizProfile === 'casa' ? (
                <p>
                  Recomendação direta: vá na{' '}
                  <a href="#bosch-2" className="text-[#FFD700] font-bold underline">
                    GSB 550 RE (550W)
                  </a>{' '}
                  para furar paredes em casa com folga, na{' '}
                  <a href="#bosch-1" className="text-[#FFD700] font-bold underline">
                    GSB 450 RE (kit 41 peças)
                  </a>{' '}
                  para ter tudo na maleta ou na{' '}
                  <a href="#bosch-8" className="text-[#FFD700] font-bold underline">
                    GSR 1000 Smart
                  </a>{' '}
                  só para móveis.
                </p>
              ) : (
                <p>
                  Recomendação direta: escolha a{' '}
                  <a href="#bosch-3" className="text-[#FFD700] font-bold underline">
                    GSB 13 RE-M (750W 127V)
                  </a>{' '}
                  ou{' '}
                  <a href="#bosch-6" className="text-[#FFD700] font-bold underline">
                    GSB 20-2 RE (870W com embreagem)
                  </a>{' '}
                  para força máxima com fio, ou a{' '}
                  <a href="#bosch-4" className="text-[#FFD700] font-bold underline">
                    GSB 183-LI
                  </a>{' '}
                  se precisar trabalhar sem tomada.
                </p>
              )}
            </div>
          )}
        </section>

        {/* Vitrine / Tabela Resumo Mobile-First */}
        <section id="vitrine" className="mb-16 max-w-[850px] mx-auto bg-white p-3 rounded-2xl sm:p-6 border border-gray-200 shadow-sm">
          <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
            Top 8 Melhores Furadeiras Bosch
          </h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
            <table className="w-full border-collapse">
              <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold border-b border-gray-200">
                <tr>
                  <th className="p-3 text-center w-[70px] sm:w-[90px]">Foto</th>
                  <th className="p-3 text-left">Modelo / Opção</th>
                  <th className="p-3 text-left hidden md:table-cell">Perfil Indicado</th>
                  <th className="p-3 text-center hidden sm:table-cell">Nota</th>
                  <th className="p-3 text-center w-[100px] sm:w-[150px]">Ação</th>
                </tr>
              </thead>
              <tbody>
                {showcaseItems.map((item) => {
                  const prod = products[item.productId];
                  const displayName = prod?.name || item.shortName;
                  const affiliateUrl = prod?.link || '#';
                  return (
                    <tr key={item.id} className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50/80 transition-colors">
                      <td className="p-2 align-middle text-center">
                        <div className="w-[45px] h-[45px] sm:w-[60px] sm:h-[60px] border border-gray-200 rounded flex items-center justify-center p-0.5 bg-white mx-auto">
                          <img
                            src={item.thumbImage}
                            alt={displayName}
                            title={displayName}
                            width={60}
                            height={60}
                            className="max-w-full max-h-full block object-contain mix-blend-multiply"
                            loading="lazy"
                          />
                        </div>
                      </td>
                      <td className="p-2 align-middle">
                        <a
                          href={`#${item.id}`}
                          className="text-sm sm:text-base font-bold text-[#1a1a1a] hover:text-[#854d0e] hover:underline leading-tight block"
                        >
                          {item.rank}. {item.shortName}
                        </a>
                        <div className="text-[11px] text-gray-600 mt-1 md:hidden">{item.category}</div>
                        <div className="text-[11px] font-bold text-[#854d0e] mt-0.5 sm:hidden">Nota: {item.score} / 10</div>
                      </td>
                      <td className="p-2 align-middle text-gray-600 text-xs sm:text-sm hidden md:table-cell">
                        {item.category}
                      </td>
                      <td className="p-2 align-middle text-center hidden sm:table-cell">
                        <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap">
                          {item.score} / 10
                        </span>
                      </td>
                      <td className="p-2 align-middle text-center">
                        <a
                          href={affiliateUrl}
                          target="_blank"
                          rel="noopener noreferrer sponsored nofollow"
                          className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] font-bold no-underline text-xs py-2 px-3 rounded-lg whitespace-nowrap inline-block transition-all sm:py-2.5 sm:px-5 shadow-sm active:scale-95"
                        >
                          Ver Preço
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Tabela Comparativa Técnica */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
            Comparativo Técnico das Furadeiras Bosch
          </h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full border-collapse text-sm text-left">
              <thead className="bg-[#1a1a1a] text-white text-xs uppercase font-bold">
                <tr>
                  <th className="p-3.5">Modelo</th>
                  <th className="p-3.5">Potência / Energia</th>
                  <th className="p-3.5">Impacto</th>
                  <th className="p-3.5">Peso</th>
                  <th className="p-3.5">Destaque</th>
                </tr>
              </thead>
              <tbody>
                {comparativeRows.map((row) => (
                  <tr key={row.model} className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50">
                    <th className="p-3.5 font-bold text-[#1a1a1a] whitespace-nowrap">{row.model}</th>
                    <td className="p-3.5 text-gray-700">{row.power}</td>
                    <td className="p-3.5 text-gray-700">{row.impact}</td>
                    <td className="p-3.5 text-gray-700 whitespace-nowrap">{row.weight}</td>
                    <td className="p-3.5 text-gray-700">{row.highlight}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Reviews 1 a 4 */}
        <div className="space-y-16 mb-12">
          {reviewsPart1.map((item) => (
            <ProductReviewBlock key={item.id} item={item} />
          ))}
        </div>

        {/* Banner do Meio */}
        <BunnerDoMeio />

        {/* Reviews 5 a 8 */}
        <div className="space-y-16 my-16">
          {reviewsPart2.map((item) => (
            <ProductReviewBlock key={item.id} item={item} />
          ))}
        </div>

        {/* Cross-Sell Estratégico */}
        <section className="my-16 p-6 md:p-8 bg-gradient-to-br from-yellow-50 to-orange-50/70 rounded-2xl border-2 border-[#FFD700]/50 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <ShoppingBag className="text-[#854d0e]" />
            <h2 className="text-2xl font-bold text-[#1a1a1a]">
              Acessórios Bosch Para Completar Sua Furadeira
            </h2>
          </div>
          <p className="text-gray-700 mb-6 text-sm sm:text-base">
            Modelos profissionais como a GSB 16 RE, GSB 20-2 RE e GSR 7-14 E saem da caixa sem brocas; somar um jogo de qualidade (veja também{' '}
            <a href="/melhor-broca-para-concreto/" className="text-[#854d0e] font-semibold hover:underline">
              melhores brocas para concreto
            </a>
            ) evita desgaste rápido na primeira parede.
          </p>

          <div className="grid sm:grid-cols-3 gap-4">
            {Object.values(crossSellProducts).map((item) => (
              <div key={item.name} className="bg-white p-4 rounded-xl border border-gray-200 flex flex-col justify-between shadow-sm">
                <div>
                  <span className="inline-block bg-yellow-100 text-[#713f12] text-[11px] font-bold px-2.5 py-0.5 rounded-full mb-3">
                    {item.tag}
                  </span>
                  <div className="h-28 flex items-center justify-center bg-gray-50 rounded-lg mb-3 p-2">
                    <img
                      src={item.image}
                      alt={item.name}
                      width={120}
                      height={120}
                      loading="lazy"
                      className="max-h-full object-contain mix-blend-multiply"
                    />
                  </div>
                  <h3 className="font-bold text-[#1a1a1a] text-sm mb-1.5">{item.name}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed mb-4">{item.description}</p>
                </div>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer sponsored nofollow"
                  className="block text-center bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] font-bold text-xs py-2.5 px-3 rounded-lg transition-colors"
                >
                  Ver Oferta
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Guia de Escolha */}
        <section className="space-y-10 text-gray-700 mb-16">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
              Como Escolher Entre Impacto Com Fio, Bateria ou Marcenaria
            </h2>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Para trabalhos em casa, potências entre 450W e 550W com peso abaixo de 1,5 kg a 1,8 kg bastam com sobra para madeira, metais leves e paredes comuns sem cansar o operador.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Já em reformas pesadas ou concreto denso, priorize furadeiras acima de 41.000 IPM e 3.000 RPM com alimentação elétrica contínua — avalie as diferenças em{' '}
              <a href="/qual-melhor-compra-parafusadeira-a-bateria-ou-a-eletrica/" className="text-[#854d0e] font-semibold hover:underline">
                ferramenta a bateria ou elétrica
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
              Mandril, Torque, Velocidade Variável e Capacidade em Madeira
            </h2>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Mandris de 3/8&quot; (10 mm) atendem brocas até 10 mm com leveza para o dia a dia, enquanto mandris de 1/2&quot; (13 mm) como o da GSB 183-LI e GSB 20-2 RE suportam hastes mais grossas com folga.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Observe também capacidade de pelo menos 20 mm em madeira, torque acima de 10 Nm, giro reversível e ajuste eletrônico de rotação — critérios que aprofundamos em{' '}
              <a href="/como-escolher-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                como escolher furadeira
              </a>
              .
            </p>
          </div>

          {/* Dica do Especialista */}
          <div className="bg-amber-50 border-l-4 border-[#FFD700] p-6 rounded-r-xl">
            <h3 className="font-bold text-[#1a1a1a] text-lg mb-2 flex items-center gap-2">
              <Info className="text-[#854d0e]" /> Dica do Especialista na Bancada
            </h3>
            <p className="text-gray-800 text-sm sm:text-base leading-relaxed">
              Nos modelos com mandril de chave como GSB 550 RE e GSB 13 RE-M, aperte todos os três furos laterais do mandril em sequência para distribuir a pressão das castanhas e impedir que a broca deslize no impacto.
            </p>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 flex items-center gap-2">
            <HelpCircle className="text-[#854d0e]" /> Perguntas Frequentes Sobre Furadeiras Bosch
          </h2>
          <div className="space-y-3">
            {faqItems.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.question} className="border border-gray-200 rounded-xl overflow-hidden bg-white">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-5 text-left font-bold text-[#1a1a1a] flex justify-between items-center gap-4 hover:bg-gray-50 transition-colors cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span>{item.question}</span>
                    {isOpen ? <ChevronUp className="shrink-0 text-[#854d0e]" /> : <ChevronDown className="shrink-0 text-gray-500" />}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-gray-700 text-sm sm:text-base leading-relaxed border-t border-gray-100 pt-3">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Conclusão */}
        <section className="bg-[#1a1a1a] text-white p-8 md:p-10 rounded-2xl shadow-xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#FFD700] mb-5">
            Conclusão: Qual Furadeira Bosch Comprar?
          </h2>
          <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
            <p className="leading-relaxed">
              Para reformas intensas e concreto duro, a Bosch GSB 20-2 RE (870W com embreagem) e a GSB 13 RE-M (750W) lideram com folga em força contínua, enquanto a GSB 16 RE se destaca no conforto antivibração em 220V.
            </p>
            <p className="leading-relaxed">
              No uso doméstico versátil, a GSB 550 RE e a GSB 450 RE (com maleta X-Line) resolvem a casa inteira sem pesar no orçamento, ao passo que a GSB 183-LI 18V entrega força sem fios.
            </p>
            <p className="leading-relaxed">
              Já para móveis e marcenaria leve sem necessidade de impacto vá na GSR 1000 Smart ou GSR 7-14 E, ou compare concorrentes diretas no ranking de{' '}
              <a href="/melhor-furadeira/" className="text-[#FFD700] font-semibold hover:underline">
                melhores furadeiras
              </a>
              .
            </p>
          </div>
        </section>
      </div>
      <ExitIntentPopup />
    </article>
  );
};
