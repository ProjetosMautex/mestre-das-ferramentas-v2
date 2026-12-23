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
    id: 'p12v-1',
    rank: 1,
    productId: 'parafusadeira-wap-bpf-12k3',
    shortName: 'WAP 12V BPF 12K3',
    category: 'Custo-Benefício Doméstico (17 Nm)',
    score: '9.1',
    thumbImage: '/images/blog/melhor-parafusadeira/Parafusadeira WAP BPF 12K3.webp',
  },
  {
    id: 'p12v-2',
    rank: 2,
    productId: 'Vonder Parafusadeira/Furadeira PFV 012',
    shortName: 'Vonder 12V PFV 012',
    category: 'Precisão em Móveis (23 Nm + Kit)',
    score: '9.0',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/ParafusadeiraFuradeira-Com-Bateria-PFV-012.webp',
  },
  {
    id: 'p12v-3',
    rank: 3,
    productId: 'parafusadeira-bosch-gsr-1000',
    shortName: 'Bosch GSR 1000 Smart 12V',
    category: 'Recarga Rápida em 1h e Compacta',
    score: '9.3',
    thumbImage: '/images/blog/melhor-parafusadeira/Parafusadeira Furadeira Bosch GSR 1000.webp',
  },
  {
    id: 'p12v-4',
    rank: 4,
    productId: 'parafusadeira-wap-bpfi-12k4',
    shortName: 'WAP 12V BPFI 12K4 (Com Impacto)',
    category: '30 Nm + Impacto Versátil',
    score: '9.2',
    thumbImage: '/images/blog/melhor-furadeira/Parafusadeira e Furadeira WAP BPFI 12K4.webp',
  },
  {
    id: 'p12v-5',
    rank: 5,
    productId: 'parafusadeira-vonder-pfv-012i',
    shortName: 'Vonder 12V PFV 012i (Com Impacto)',
    category: '3 Funções com 18 Ajustes de Torque',
    score: '9.1',
    thumbImage: '/images/blog/melhor-parafusadeira/Parafusadeira Furadeira Vonder Pfv 012i 12 V.webp',
  },
  {
    id: 'p12v-6',
    rank: 6,
    productId: 'Parafusadeira e Furadeira Mondial FPF06M',
    shortName: 'Mondial Power Tools FPF-06M',
    category: 'Entrada Econômica Para Tarefas Leves',
    score: '8.7',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Parafusadeira e Furadeira Mondial FPF06M.webp',
  },
  {
    id: 'p12v-7',
    rank: 7,
    productId: 'parafusadeira-black-decker-ld12',
    shortName: 'Black+Decker LD12SP-BR (31 Acessórios)',
    category: 'Mais Leve da Lista (850g)',
    score: '9.0',
    thumbImage: '/images/blog/melhor-parafusadeira/Parafusadeira Furadeira Black & Decker LD12.webp',
  },
  {
    id: 'p12v-8',
    rank: 8,
    productId: 'Bosch ｜ Parafusadeira Furadeira 12 V ｜ GSB 120-LI',
    shortName: 'Bosch GSB 120-LI (Com Impacto)',
    category: 'Melhor Desempenho Profissional Leve',
    score: '9.6',
    thumbImage: '/images/blog/melhor-parafusadeira/Parafusadeira-Furadeira-12-V-｜-GSB-120-LI.webp',
  },
  {
    id: 'p12v-9',
    rank: 9,
    productId: 'Parafusadeira e Furadeira Makita HP333',
    shortName: 'Makita HP333DWYX3 (2 Baterias)',
    category: 'Melhor Autonomia Contínua 12V',
    score: '9.7',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Parafusadeira e Furadeira de Impacto HP333 com 2 Baterias – Makita.webp',
  },
];

const comparativeRows = [
  { model: 'WAP BPF 12K3', torque: '17 Nm (sem impacto)', chuck: '10 mm (3/8")', battery: '1 bateria Lítio 12V', bestFor: 'Reparos casuais e móveis' },
  { model: 'Vonder PFV 012', torque: '23 Nm (18 níveis)', chuck: '10 mm (3/8")', battery: '1 bateria (carga 3-5h)', bestFor: 'Montagem com kit completo' },
  { model: 'Bosch GSR 1000 Smart', torque: '15 Nm (até 600 parafusos)', chuck: '6 mm (1/4")', battery: 'Integrada (carga 1h)', bestFor: 'Agilidade em nichos curtos' },
  { model: 'WAP BPFI 12K4', torque: '30 Nm (com impacto)', chuck: '10 mm (3/8")', battery: '1 bateria Lítio 12V', bestFor: 'Madeira dura e parede leve' },
  { model: 'Vonder PFV 012i', torque: '3 em 1 (com impacto)', chuck: '10 mm (3/8")', battery: '1 bateria 12V Lítio', bestFor: 'Casa + furos eventuais' },
  { model: 'Mondial FPF-06M', torque: '10 Nm (16 posições)', chuck: '10 mm (3/8")', battery: 'Integrada bivolt', bestFor: 'Orçamento mínimo e móveis' },
  { model: 'Black+Decker LD12SP', torque: '15 Nm (850 g)', chuck: '10 mm (3/8")', battery: 'Integrada + 31 peças', bestFor: 'Conforto prolongado no punho' },
  { model: 'Bosch GSB 120-LI', torque: '30 Nm (com impacto)', chuck: '10 mm (3/8")', battery: '2,0 Ah (20 posições)', bestFor: 'Marcenaria e alvenaria leve' },
  { model: 'Makita HP333DWYX3', torque: '30 Nm (com impacto)', chuck: '10 mm (3/8")', battery: '2 baterias 1,5 Ah', bestFor: 'Ritmo contínuo sem pausas' },
];

const reviewsPart1: ReviewItem[] = [
  {
    id: 'p12v-1',
    rank: 1,
    title: '1. WAP Parafusadeira e Furadeira 12V BPF 12K3 (FW008649)',
    productId: 'parafusadeira-wap-bpf-12k3',
    image: '/images/blog/melhor-parafusadeira/Parafusadeira WAP BPF 12K3.webp',
    imageAlt: 'Parafusadeira e Furadeira WAP BPF 12K3 12V com maleta e acessórios',
    paragraphs: [
      'A WAP BPF 12K3 entrega 17 Nm de torque com mandril de aperto rápido de 10 mm, atendendo com folga montagens de móveis, prateleiras e pequenos consertos sem exigir esforço manual.',
      'Sua bateria removível de íons de lítio segura bem a carga parada na maleta e o conjunto já sai com brocas e bits básicos para começar o serviço imediatamente.',
      'Como não traz função impacto e tem recarga mais demorada frente a modelos profissionais, evite forçá-la em alvenaria dura ou perfurações contínuas em chapas grossas.',
    ],
    pros: [
      'Bateria removível de íons de lítio sem efeito memória',
      'Acompanha maleta e kit básico de acessórios',
      'Corpo leve e ergonômico para reparos cotidianos',
      'Mandril de aperto rápido de 10 mm',
    ],
    cons: [
      'Torque limitado de 17 Nm em materiais mais duros',
      'Tempo de recarga mais lento que linhas profissionais',
    ],
    worthIt: 'Excelente porta de entrada para uso doméstico ocasional gastando pouco.',
    avoidIf: 'Se você precisa furar paredes de tijolo duro ou concreto com frequência.',
  },
  {
    id: 'p12v-2',
    rank: 2,
    title: '2. Vonder Parafusadeira Furadeira 12V PFV 012 (60.01.012.000)',
    productId: 'Vonder Parafusadeira/Furadeira PFV 012',
    image: '/images/blog/melhor-furadeira-e-parafusadeira/ParafusadeiraFuradeira-Com-Bateria-PFV-012.webp',
    imageAlt: 'Vonder Parafusadeira e Furadeira 12V PFV 012 com empunhadura soft grip',
    paragraphs: [
      'Com 23 Nm de torque distribuídos em 18 níveis de ajuste, a Vonder PFV 012 oferece controle fino suficiente para montar guarda-roupas e gavetas sem afundar parafusos no MDF.',
      'A empunhadura emborrachada (soft grip) reduz escorregões e o LED frontal ilumina cantos escuros dentro de armários, acompanhado de um estojo prático com bits, brocas e trena.',
      'O ponto de atenção fica na recarga entre 3 e 5 horas e na ausência do modo impacto, exigindo planejamento se você for encaixar muitos parafusos longos em madeira maciça.',
    ],
    pros: [
      'Bom torque de 23 Nm com 18 regulagens de embreagem',
      'Pegada soft grip firme e luz LED integrada',
      'Kit completo com bits, brocas e trena na maleta',
      'Fácil manutenção em rede nacional da marca',
    ],
    cons: [
      'Carregamento lento entre 3 e 5 horas',
      'Não indicada para perfuração em alvenaria ou concreto',
    ],
    worthIt: 'Ótima opção para montagens domésticas de móveis que pedem controle preciso de torque.',
    avoidIf: 'Caso trabalhe em série sem pausa para esperar recarga ou precise furar parede.',
  },
  {
    id: 'p12v-3',
    rank: 3,
    title: '3. Bosch Parafusadeira Furadeira GSR 1000 Smart 12V',
    productId: 'parafusadeira-bosch-gsr-1000',
    image: '/images/blog/melhor-parafusadeira/Parafusadeira Furadeira Bosch GSR 1000.webp',
    imageAlt: 'Bosch GSR 1000 Smart 12V compacta em maleta com acessórios',
    paragraphs: [
      'Projetada para máxima agilidade dentro de gavetas e nichos estreitos, a Bosch GSR 1000 Smart alcança autonomia de até 600 parafusamentos por carga com recarga rápida completa em apenas 1 hora.',
      'O corpo supercompacto favorece quem passa horas apertando dobradiças e corrediças sem cansar o punho, trazendo maleta organizada e seleção básica de pontas.',
      'Fique atento apenas ao mandril limitado a 6 mm e ao torque moderado de 15 Nm, medidas pensadas para parafusamento e furos finos em madeira ou plástico, não para brocas grossas.',
    ],
    pros: [
      'Autonomia de até 600 parafusamentos por ciclo',
      'Carregamento rápido de cerca de 1 hora',
      'Corpo muito curto para espaços confinados',
      'Acompanha maleta rígida e kit inicial Bosch',
    ],
    cons: [
      'Mandril compacto aceita hastes de até 6 mm',
      'Sem função impacto e torque focado em serviços leves',
    ],
    worthIt: 'Campeã para montadores de móveis planejados e eletricistas que priorizam peso baixo e carga rápida.',
    avoidIf: 'Se precisar usar brocas de 8 mm ou 10 mm ou furar alvenaria.',
  },
  {
    id: 'p12v-4',
    rank: 4,
    title: '4. WAP Parafusadeira e Furadeira 12V BPFI 12K4 (FW008914)',
    productId: 'parafusadeira-wap-bpfi-12k4',
    image: '/images/blog/melhor-furadeira/Parafusadeira e Furadeira WAP BPFI 12K4.webp',
    imageAlt: 'Parafusadeira e Furadeira WAP BPFI 12K4 12V com função impacto',
    paragraphs: [
      'Subindo um degrau dentro da linha 12V, a WAP BPFI 12K4 adiciona função impacto e entrega 30 Nm de torque, permitindo alternar entre montagens de móveis e furos em alvenaria leve.',
      'O seletor de duas velocidades mecânicas facilita dosar giros lentos na fixação e maior rotação ao abrir furos com broca de vídea na parede.',
      'Com cerca de 1,1 kg no conjunto, ela é um pouco mais encorpada que modelos básicos sem impacto, mas entrega excelente versatilidade para quem quer uma só máquina em casa.',
    ],
    pros: [
      'Torque forte de 30 Nm aliado à função impacto',
      'Caixa de duas velocidades para furar e parafusar',
      'Acompanha maleta e conjunto amplo de acessórios',
      'Ótimo custo frente a modelos 12V com impacto importados',
    ],
    cons: [
      'Corpo um pouco mais pesado (1,1 kg) que opções sem impacto',
      'Vem com apenas uma bateria no pacote padrão',
    ],
    worthIt: 'Ideal para quem busca uma 12V acessível que já consiga encarar buchas em tijolo e reboco.',
    avoidIf: 'Se você vai atuar diariamente em concreto estrutural armado ou busca duas baterias.',
  },
  {
    id: 'p12v-5',
    rank: 5,
    title: '5. Vonder Parafusadeira/Furadeira de Impacto 12V PFV 012i',
    productId: 'parafusadeira-vonder-pfv-012i',
    image: '/images/blog/melhor-parafusadeira/Parafusadeira Furadeira Vonder Pfv 012i 12 V.webp',
    imageAlt: 'Parafusadeira e Furadeira de Impacto Vonder PFV 012i 12V',
    paragraphs: [
      'A Vonder PFV 012i reúne três modos operacionais — parafusar, furar sem impacto e furar com impacto — somados a duas velocidades mecânicas e 18 posições de ajuste de torque.',
      'O indicador de carga na lateral evita surpresas no meio da instalação e o conjunto sai pronto de fábrica com bits, brocas e carregador bivolt.',
      'Assim como outras máquinas 12V com impacto, ela resolve bem buchas residenciais em tijolo comum, mas não substitui uma furadeira elétrica potente ou martelete em vigas pesadas.',
    ],
    pros: [
      'Três funções operacionais incluindo modo impacto',
      '18 ajustes de embreagem e duas velocidades',
      'Indicador de nível de bateria e luz LED',
      'Kit pronto para uso imediato com assistência acessível',
    ],
    cons: [
      'Limitada para furos contínuos em concreto armado duro',
      'Acompanha apenas uma bateria 12V',
    ],
    worthIt: 'Alternativa equilibrada para ter impacto eventual em parede gastando menos que linhas industriais.',
    avoidIf: 'Para jornadas pesadas em obra civil ou alvenaria maciça todos os dias.',
  },
];

const reviewsPart2: ReviewItem[] = [
  {
    id: 'p12v-6',
    rank: 6,
    title: '6. Mondial Parafusadeira e Furadeira Power Tools FPF-06M',
    productId: 'Parafusadeira e Furadeira Mondial FPF06M',
    image: '/images/blog/melhor-furadeira-e-parafusadeira/Parafusadeira e Furadeira Mondial FPF06M.webp',
    imageAlt: 'Parafusadeira e Furadeira Mondial FPF-06M bivolt com kit de acessórios',
    paragraphs: [
      'Voltada a quem busca o menor investimento possível para pequenos ajustes no apartamento, a Mondial FPF-06M entrega 16 níveis de embreagem, lanterna LED e mandril de aperto rápido.',
      'O kit acompanha brocas básicas e bits variados, poupando uma compra separada para apertar puxadores, montar sapateiras e prender dobradiças soltas.',
      'Seu torque modesto de 10 Nm deixa claro o foco exclusivo em serviços leves: não espere velocidade em parafusos longos ou força para perfurar parede.',
    ],
    pros: [
      'Preço muito acessível com kit inicial de pontas e brocas',
      '16 posições de torque ajudam a não espanar madeira macia',
      'Mandril sem chave e lanterna LED frontal',
      'Leve e fácil de guardar na gaveta',
    ],
    cons: [
      'Torque baixo de 10 Nm limita serviços mais firmes',
      'Bateria interna sem troca rápida em uso contínuo',
    ],
    worthIt: 'Para usos esporádicos dentro de casa com orçamento bem enxuto.',
    avoidIf: 'Se você pretende montar móveis grandes com frequência ou furar alvenaria.',
  },
  {
    id: 'p12v-7',
    rank: 7,
    title: '7. Black+Decker Kit Parafusadeira/Furadeira 12V LD12SP-BR',
    productId: 'parafusadeira-black-decker-ld12',
    image: '/images/blog/melhor-parafusadeira/Parafusadeira Furadeira Black & Decker LD12.webp',
    imageAlt: 'Kit Black+Decker LD12SP-BR 12V com 31 acessórios e maleta',
    paragraphs: [
      'Pesando apenas cerca de 850 gramas, a Black+Decker LD12SP-BR destaca-se pelo conforto em trabalhos acima da cabeça e montagens longas sem cansar o braço.',
      'O conjunto vem completo com maleta plástica e 31 acessórios (entre brocas e bits variados), além de indicador de carga integrado e empunhadura emborrachada.',
      'Com 15 Nm de torque máximo e sem função impacto, ela cumpre perfeitamente reparos residenciais, madeira leve e MDF, ficando de fora apenas de paredes duras e uso profissional intenso.',
    ],
    pros: [
      'Extremamente leve (850 g) e ergonômica',
      'Kit generoso com 31 acessórios e maleta organizadora',
      'Indicador de carga e boa pegada emborrachada',
      'Ótima confiabilidade da rede Stanley Black & Decker',
    ],
    cons: [
      'Torque de 15 Nm e ausência de função impacto',
      'Bateria integrada não permite alternar células reservas',
    ],
    worthIt: 'Excelente presente ou kit residencial completo priorizando leveza máxima.',
    avoidIf: 'Caso precise furar concreto ou trabalhar em marcenaria pesada diariamente.',
  },
  {
    id: 'p12v-8',
    rank: 8,
    title: '8. Bosch Parafusadeira Furadeira 12V GSB 120-LI',
    productId: 'Bosch ｜ Parafusadeira Furadeira 12 V ｜ GSB 120-LI',
    image: '/images/blog/melhor-parafusadeira/Parafusadeira-Furadeira-12-V-｜-GSB-120-LI.webp',
    imageAlt: 'Bosch GSB 120-LI 12V com função impacto e bateria 2.0 Ah',
    paragraphs: [
      'A Bosch GSB 120-LI é referência entre as compactas profissionais por entregar 30 Nm de torque, função impacto e bateria de 2,0 Ah em um corpo curto perto de 900 gramas (sem bateria pesada acoplada).',
      'Suas duas velocidades e 20 ajustes de embreagem permitem perfurar madeira, aço fino e alvenaria leve com precisão consistente no mandril de 10 mm.',
      'Embora utilize motor tradicional com escovas de carvão (exigindo eventual troca após anos de uso pesado) e custe mais que opções hobby, o rendimento diário compensa o investimento.',
    ],
    pros: [
      'Torque de 30 Nm com modo impacto real em corpo compacto',
      'Bateria 12V de 2,0 Ah garante ótima autonomia',
      '20 níveis de torque mais perfuração com e sem impacto',
      'Ergonomia superior para uso frequente em marcenaria',
    ],
    cons: [
      'Motor com escovas de carvão (não é brushless)',
      'Valor maior que marcas populares de entrada',
    ],
    worthIt: 'Melhor equilíbrio profissional em 12V para instaladores, marceneiros e reparos exigentes.',
    avoidIf: 'Se busca apenas parafusadeira simples para duas montagens por ano.',
  },
  {
    id: 'p12v-9',
    rank: 9,
    title: '9. Makita Parafusadeira/Furadeira de Impacto HP333DWYX3',
    productId: 'Parafusadeira e Furadeira Makita HP333',
    image: '/images/blog/melhor-furadeira-e-parafusadeira/Parafusadeira e Furadeira de Impacto HP333 com 2 Baterias – Makita.webp',
    imageAlt: 'Makita HP333DWYX3 12V de Impacto com duas baterias e maleta',
    paragraphs: [
      'A Makita HP333DWYX3 resolve o maior gargalo de qualquer obra longe da tomada ao sair de fábrica com duas baterias 12V de 1,5 Ah, permitindo trabalhar continuamente enquanto a reserva recarrega.',
      'Seus 30 Nm de torque e sistema de impacto entregam rotações ágeis para atravessar madeira, chapas metálicas e tijolo leve com controle fino no gatilho.',
      'Assim como a GSB 120-LI, traz motor com escovas de carvão e preço mais alto na vitrine, mas oferece durabilidade mecânica de mandril feita para durar anos na oficina.',
    ],
    pros: [
      'Duas baterias 12V inclusas garantem trabalho sem pausas',
      '30 Nm com impacto e alta rotação mecânica',
      'Mandril firme e excelente durabilidade da caixa de engrenagens',
      'Maleta rígida pronta para transporte em campo',
    ],
    cons: [
      'Preço mais elevado da categoria 12V',
      'Motor com escovas exige verificação após uso intenso',
    ],
    worthIt: 'Escolha definitiva para quem trabalha fora da oficina e não pode esperar recarga no meio do dia.',
    avoidIf: 'Se você precisa apenas de reparos simples em casa com orçamento limitado.',
  },
];

const crossSellProducts = {
  kitTitanio103: {
    name: 'Kit Maleta Titânio 103 Peças Bosch',
    tag: 'Upgrade de Brocas',
    description:
      'Substitui brocas simples de fábrica por pontas de titânio, aço rápido e vídea que duram muito mais sem perder o fio.',
    link: products['bosch-kit-maleta-titanio-103-pecas']?.link || 'https://meli.la/2enDio3',
    image: '/images/blog/1/kit brocas de titanio.webp',
  },
  kitBits25: {
    name: 'Bosch Kit Mini X-Line 25 Pontas',
    tag: 'Bits Sem Espanar',
    description:
      'Conjunto magnético compacto com pontas Phillips, Pozidriv e Torx essenciais para não estragar parafusos de móveis.',
    link: products['BOSCH Kit de Pontas para Parafusar Mini X-Line com 25 Peças ｜ 2 607 017 400']?.link || '#',
    image: '/images/blog/melhor-furadeira/Kit-de-Pontas-para-Parafusar-Mini-X-Line-com-25-Pecas-｜-2-607-017-400.webp',
  },
  kitEpi: {
    name: 'Óculos de Proteção Antiembaçante',
    tag: 'Segurança na Bancada',
    description:
      'Evita serragem, cavacos de metal e poeira de reboco nos olhos ao furar acima da altura da cabeça.',
    link: products['Óculos de proteção']?.link || 'https://meli.la/1XUZWGd',
    image: '/images/blog/1/Kit de Acessórios.webp',
  },
};

const faqItems = [
  {
    question: 'Parafusadeira 12V dá conta de furar parede de alvenaria?',
    answer:
      'Apenas modelos 12V que possuem função impacto selecionável (como Bosch GSB 120-LI, Makita HP333, WAP BPFI 12K4 e Vonder PFV 012i) conseguem furar tijolo e reboco com broca de vídea; modelos 12V sem impacto devem ser usados apenas em madeira, MDF, plástico e metal fino.',
  },
  {
    question: 'Qual torque mínimo vale buscar em uma parafusadeira 12V?',
    answer:
      'Para uso versátil além de parafusos pequenos em móveis, mirar entre 20 Nm e 30 Nm evita que a máquina trave em madeiras mais densas ou parafusos compridos sem pré-furo.',
  },
  {
    question: 'Vale mais pagar por 12V com 2 baterias ou ir direto para 20V?',
    answer:
      'Se o foco principal é montagem de móveis, elétrica leve e praticidade acima da cabeça, duas baterias 12V trazem mais conforto no punho; já para furação frequente em vigas de concreto e parafusos estruturais longos, a linha 20V faz mais sentido.',
  },
  {
    question: 'Mandril de 3/8" (10 mm) é melhor que o de 6 mm?',
    answer:
      'O mandril de 10 mm aceita maior variedade de brocas para madeira, metal e parede além dos bits comuns, enquanto modelos compactos de 6 mm priorizam tamanho reduzido apenas para parafusamento e furos finos.',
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

export const MelhorParafusadeira12v: React.FC = () => {
  const [quizProfile, setQuizProfile] = useState<'moveis' | 'parede' | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <article className="bg-white">
      {/* Hero Section */}
      <header className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blog/melhor-parafusadeira-custo-beneficio/melhor-parafusadeira-12v.webp"
            alt="Melhores parafusadeiras 12V comparadas na bancada"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-20 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-[#FFD700]/20 text-[#FFD700] border border-[#FFD700]/40 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
            Guia Comparativo 12V
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            Melhores Parafusadeiras 12V em 2026:
            <span className="text-[#FFD700] block mt-2">Top 9 Para Móveis, Casa e Marcenaria</span>
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-4 text-gray-300 text-sm md:text-base">
            <a
              href="/author/severino-torquato/"
              className="flex items-center gap-2 hover:text-[#FFD700] transition-colors font-semibold"
            >
              <img
                src="/images/autores/severino-torquato-small.webp"
                alt=""
                aria-hidden="true"
                width={32}
                height={32}
                className="w-8 h-8 rounded-full border-2 border-[#FFD700] object-cover"
              />
              Por Severino Torquato
            </a>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Introdução Direta */}
        <section className="max-w-none text-gray-700 mb-12">
          <p className="mb-5 leading-relaxed text-lg sm:text-xl font-medium text-gray-800">
            Escolher a melhor parafusadeira 12V garante leveza no punho para montar móveis, instalar dobradiças e resolver reparos em casa sem o peso das máquinas maiores de obra.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Reunimos nove modelos que vão de opções econômicas de entrada (WAP 12K3, Mondial FPF-06M e Black+Decker LD12) até versões com função impacto e duas baterias (Bosch GSB 120-LI e Makita HP333DWYX3).
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Se o seu foco for pagar o menor valor possível em kits intermediários, vale cruzar esta seleção com o ranking de{' '}
            <a href="/melhor-parafusadeira-custo-beneficio/" className="text-[#854d0e] font-semibold hover:underline">
              melhores parafusadeiras custo-benefício
            </a>
            .
          </p>
        </section>

        {/* Simulador Rápido Compacto */}
        <section className="my-10 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
          <h2 className="text-xl sm:text-2xl font-bold text-[#FFD700] mb-2">
            Simulador Rápido: Qual 12V Combina com Sua Rotina?
          </h2>
          <p className="text-gray-300 text-sm mb-5">
            Selecione seu tipo de uso principal para ver a indicação direta:
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setQuizProfile('moveis')}
              className={`py-3.5 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center cursor-pointer ${
                quizProfile === 'moveis'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Montagem de Móveis e Reparos Leves</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => setQuizProfile('parede')}
              className={`py-3.5 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center cursor-pointer ${
                quizProfile === 'parede'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Madeira Densa e Furos em Parede (Impacto)</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>
          </div>

          {quizProfile && (
            <div className="mt-5 p-4 bg-gray-800/80 border border-gray-700 rounded-xl text-sm text-gray-200 leading-relaxed">
              {quizProfile === 'moveis' ? (
                <p>
                  Recomendação direta: a{' '}
                  <a href="#p12v-3" className="text-[#FFD700] font-bold underline">
                    Bosch GSR 1000 Smart
                  </a>{' '}
                  entrega recarga em 1 hora para montagens contínuas, enquanto a{' '}
                  <a href="#p12v-2" className="text-[#FFD700] font-bold underline">
                    Vonder PFV 012
                  </a>{' '}
                  soma 23 Nm com kit completo gastando menos.
                </p>
              ) : (
                <p>
                  Recomendação direta: escolha entre a{' '}
                  <a href="#p12v-9" className="text-[#FFD700] font-bold underline">
                    Makita HP333DWYX3
                  </a>{' '}
                  com duas baterias, a{' '}
                  <a href="#p12v-8" className="text-[#FFD700] font-bold underline">
                    Bosch GSB 120-LI
                  </a>{' '}
                  ou a{' '}
                  <a href="#p12v-4" className="text-[#FFD700] font-bold underline">
                    WAP BPFI 12K4
                  </a>{' '}
                  como opção mais acessível com impacto.
                </p>
              )}
            </div>
          )}
        </section>

        {/* Vitrine / Tabela Resumo Mobile-First */}
        <section id="vitrine" className="mb-16 max-w-[850px] mx-auto bg-white p-3 rounded-2xl sm:p-6 border border-gray-200 shadow-sm">
          <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
            Top 9 Melhores Parafusadeiras 12V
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
            Comparativo Técnico Entre as Parafusadeiras 12V
          </h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full border-collapse text-sm text-left">
              <thead className="bg-[#1a1a1a] text-white text-xs uppercase font-bold">
                <tr>
                  <th className="p-3.5">Modelo</th>
                  <th className="p-3.5">Torque / Função</th>
                  <th className="p-3.5">Mandril</th>
                  <th className="p-3.5">Alimentação</th>
                  <th className="p-3.5">Indicação</th>
                </tr>
              </thead>
              <tbody>
                {comparativeRows.map((row) => (
                  <tr key={row.model} className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50">
                    <th className="p-3.5 font-bold text-[#1a1a1a] whitespace-nowrap">{row.model}</th>
                    <td className="p-3.5 text-gray-700">{row.torque}</td>
                    <td className="p-3.5 text-gray-700">{row.chuck}</td>
                    <td className="p-3.5 text-gray-700">{row.battery}</td>
                    <td className="p-3.5 text-gray-700">{row.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Reviews 1 a 5 */}
        <div className="space-y-16 mb-12">
          {reviewsPart1.map((item) => (
            <ProductReviewBlock key={item.id} item={item} />
          ))}
        </div>

        {/* Banner do Meio */}
        <BunnerDoMeio />

        {/* Reviews 6 a 9 */}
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
              Acessórios Que Evitam Espanar Parafusos na Sua 12V
            </h2>
          </div>
          <p className="text-gray-700 mb-6 text-sm sm:text-base">
            Mesmo uma ótima máquina perde rendimento com pontas moles ou brocas sem fio; conferir nossa seleção de{' '}
            <a href="/melhor-bits-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
              melhores bits para parafusadeira
            </a>{' '}
            ou incluir estes complementos garante acabamento profissional.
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

        {/* Guia de Compra 12V */}
        <section className="space-y-10 text-gray-700 mb-16">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
              Parafusadeira 12V ou 20V: O Que Muda na Prática?
            </h2>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              A categoria 12V prioriza peso enxuto e manuseio ágil em armários, nichos e prateleiras, enquanto a faixa de 20V foca força bruta para madeira maciça espessa e alvenaria exigente.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Se ainda estiver em dúvida entre as duas voltagens para sua oficina, compare cenários reais no guia{' '}
              <a href="/qual-a-melhor-parafusadeira-12v-ou-20v/" className="text-[#854d0e] font-semibold hover:underline">
                parafusadeira 12V ou 20V: qual é melhor
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
              Torque Mínimo, RPM, Impacto e Mandril 3/8&quot;
            </h2>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Para não faltar fôlego em parafusos maiores, busque modelos perto ou acima de 20 Nm de torque (como Vonder PFV 012, WAP BPFI 12K4, Bosch GSB 120-LI e Makita HP333) e rotações a partir de 1.000 RPM, ajustando sempre a embreagem conforme explicamos em{' '}
              <a href="/qual-o-melhor-torque-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                torque para parafusadeira
              </a>
              .
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Prefira mandril de 3/8&quot; (10 mm) se pretende usar brocas variadas, escolha baterias de íons de lítio pela praticidade de carga, confira empunhadura emborrachada e avalie se precisa da função impacto para furos eventuais em parede.
            </p>
          </div>

          {/* Dica do Especialista */}
          <div className="bg-amber-50 border-l-4 border-[#FFD700] p-6 rounded-r-xl">
            <h3 className="font-bold text-[#1a1a1a] text-lg mb-2 flex items-center gap-2">
              <Info className="text-[#854d0e]" /> Dica do Especialista na Bancada
            </h3>
            <p className="text-gray-800 text-sm sm:text-base leading-relaxed">
              Evite guardar a bateria 12V de lítio totalmente zerada por vários meses após terminar uma reforma, pois deixar cerca de meia carga no estojo preserva as células por muito mais tempo.
            </p>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 flex items-center gap-2">
            <HelpCircle className="text-[#854d0e]" /> Perguntas Frequentes Sobre Parafusadeiras 12V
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
            Conclusão: Qual Parafusadeira 12V Comprar?
          </h2>
          <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
            <p className="leading-relaxed">
              Para autonomia sem paradas e durabilidade superior com função impacto, a Makita HP333DWYX3 (duas baterias) e a Bosch GSB 120-LI (bateria de 2,0 Ah) lideram a faixa 12V.
            </p>
            <p className="leading-relaxed">
              Se procura ótimo equilíbrio financeiro sem abrir mão do modo impacto ou de kits completos, a WAP BPFI 12K4 e a Vonder PFV 012i resolvem muito bem casa e pequenos reparos.
            </p>
            <p className="leading-relaxed">
              Já para montagem pura de móveis com máxima leveza, vá na Bosch GSR 1000 Smart pela carga de 1 hora ou na Vonder PFV 012 — e confira critérios extras em{' '}
              <a href="/como-escolher-parafusadeira/" className="text-[#FFD700] font-semibold hover:underline">
                como escolher parafusadeira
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
