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
    id: 'impacto-1',
    rank: 1,
    productId: 'Parafusadeira/Furadeira Impacto GBS 18V50',
    shortName: 'Bosch GSB 18V-50 (18V Brushless)',
    category: 'Profissional Equilibrada (70 Nm)',
    score: '9.5',
    thumbImage:
      '/images/Parafusadeira Furadeira Gsb18v-50 2 Bateria kit Cor Azul Frequência 60Hz Bosch teste-thumb.webp',
  },
  {
    id: 'impacto-2',
    rank: 2,
    productId: 'Parafusadeira E Furadeira De Impacto 18v Gsb185 Li Com Trena Azul teste',
    shortName: 'Bosch GSB 185-LI (Kit 300 Peças)',
    category: 'Melhor Custo-Benefício Profissional',
    score: '9.6',
    thumbImage: '/images/blog/melhor-parafusadeira/Bosch GSB 185-LI e Kit 300 Pecas-small.webp',
  },
  {
    id: 'impacto-3',
    rank: 3,
    productId: 'Parafusadeira Furadeira Dcd996 20v',
    shortName: 'DeWalt DCD996 20V MAX XR',
    category: 'Referência Obra Pesada (2x 5,0 Ah)',
    score: '9.8',
    thumbImage: '/images/blog/2/Kit Furadeira Dcd996 20v Brushless Com Carregador Dewalt.webp',
  },
  {
    id: 'impacto-4',
    rank: 4,
    productId: 'furadeira e parafusadeira Makita DHP485RF1J',
    shortName: 'Makita DHP485 18V (Tecnologia XPT)',
    category: 'Dia Inteiro e Recarga em 22 Min',
    score: '9.4',
    thumbImage: '/images/blog/1/Parafusadeira e Furadeira de Impacto Makita ｜ DHP485RF1J.webp',
  },
  {
    id: 'impacto-5',
    rank: 5,
    productId: 'parafusadeira-dewalt-dcd7781d2',
    shortName: 'DeWalt DCD7781D2 (2 Baterias 2,0 Ah)',
    category: 'Compra Racional em Kit (65 Nm)',
    score: '9.5',
    thumbImage: '/images/blog/melhor-parafusadeira/Parafusadeira DeWalt DCD7781D2.webp',
  },
  {
    id: 'impacto-6',
    rank: 6,
    productId: 'Furadeira e Parafusadeira Stanley SCD711C1K',
    shortName: 'Stanley SCD711C1K-BR 20V',
    category: 'Manutenção Predial (50 Nm)',
    score: '9.0',
    thumbImage:
      '/images/blog/melhores-marcas-de-furadeira/Furadeira e Parafusadeira de Impacto Stanley 20V – SCD711C1K.webp',
  },
  {
    id: 'impacto-7',
    rank: 7,
    productId: 'Hanabi NW-6003',
    shortName: 'Hanabi NW-6003 Brushless',
    category: 'Entrada Econômica (2x 4,0 Ah)',
    score: '8.5',
    thumbImage: '/images/blog/melhor-parafusadeira/Hanabi NW-6003.webp',
  },
];

const comparativeRows = [
  { model: 'Bosch GSB 18V-50', torque: '70 Nm (Brushless)', battery: '2 baterias 2,0 Ah', chuck: '13 mm', bestFor: 'Marcenaria e obra média' },
  { model: 'Bosch GSB 185-LI', torque: '60 Nm (Brushless)', battery: '1 bateria + 300 peças', chuck: '13 mm', bestFor: 'Montadores autônomos' },
  { model: 'DeWalt DCD996', torque: '820 UWO / 38.250 IPM', battery: '2 baterias XR 5,0 Ah', chuck: '13 mm (3 vel.)', bestFor: 'Concreto armado e aço' },
  { model: 'Makita DHP485', torque: '50 Nm (XPT selada)', battery: 'Recarga rápida 22 min', chuck: '13 mm', bestFor: 'Jornada contínua em campo' },
  { model: 'DeWalt DCD7781D2', torque: '65 Nm (Brushless)', battery: '2 baterias 2,0 Ah (1,3 kg)', chuck: '13 mm', bestFor: 'Instalações e telhados' },
  { model: 'Stanley SCD711C1K', torque: '50 Nm / 25.500 IPM', battery: '1 bateria 20V V20', chuck: '13 mm (22 pos.)', bestFor: 'Reformas com teto de gasto' },
  { model: 'Hanabi NW-6003', torque: '70 Nm (Brushless)', battery: '2 baterias 4,0 Ah', chuck: '13 mm metálico', bestFor: 'Entrada econômica em oficina' },
];

const reviewsPart1: ReviewItem[] = [
  {
    id: 'impacto-1',
    title: '1. Bosch GSB 18V-50: Equilíbrio Profissional Para o Dia a Dia',
    productId: 'Parafusadeira/Furadeira Impacto GBS 18V50',
    image:
      '/images/Parafusadeira Furadeira Gsb18v-50 2 Bateria kit Cor Azul Frequência 60Hz Bosch teste-thumb.webp',
    imageAlt: 'Bosch GSB 18V-50 Brushless com duas baterias e maleta',
    paragraphs: [
      'Equipada com motor brushless e 70 Nm de torque, a Bosch GSB 18V-50 entrega força estável tanto para apertar parafusos estruturais em madeira densa quanto para abrir furos em alvenaria sem exigir troca constante de escovas.',
      'O mandril metálico de 13 mm segura firme brocas largas sem patinar sob carga e o revestimento Soft Grip reduz vibrações no pulso durante jornadas prolongadas.',
      'Considere apenas que o conjunto com baterias de 2,0 Ah (1,45 kg no corpo) pede alternância frequente de carga caso você passe o turno inteiro usando serras copo grandes.',
    ],
    pros: [
      'Motor brushless durável com 70 Nm de torque real',
      'Mandril metálico de 13 mm firme sob carga pesada',
      'Acabamento Soft Grip confortável em longas jornadas',
      'Excelente equilíbrio entre potência e controle eletrônico',
    ],
    cons: [
      'Baterias de 2,0 Ah pedem trocas mais frequentes em furos largos',
      'Peso de 1,45 kg acima de linhas ultracompactas de 12V',
    ],
    worthIt: 'Para instaladores e marceneiros que querem uma 18V brushless confiável para quase toda tarefa de obra.',
    avoidIf: 'Se você precisa de 5,0 Ah de fábrica para furos pesados o dia todo sem trocar bateria.',
  },
  {
    id: 'impacto-2',
    title: '2. Bosch GSB 185-LI (18V): Melhor Custo-Benefício Profissional',
    productId: 'Parafusadeira E Furadeira De Impacto 18v Gsb185 Li Com Trena Azul teste',
    image: '/images/blog/melhor-parafusadeira/Bosch GSB 185-LI e Kit 300 Pecas-small.webp',
    imageAlt: 'Bosch GSB 185-LI 18V Brushless com maleta e 300 peças',
    paragraphs: [
      'Combinando 60 Nm de torque com motor brushless em um corpo curto e ágil, a Bosch GSB 185-LI entra em vãos apertados de armários onde máquinas maiores acabam travando.',
      'O pacote com kit de 300 acessórios evita gastos imediatos com brocas e pontas, somando garantia que pode chegar a dois anos mediante registro no aplicativo BeConnected.',
      'Como o conjunto traz apenas uma bateria e foco em montadores ou instaladores autônomos, não é a ferramenta certa para perfuração pesada contínua em concreto estrutural.',
    ],
    pros: [
      'Motor sem escovas com ótima relação preço-entrega',
      'Corpo compacto facilita trabalho em nichos e armários',
      'Kit amplo com 300 peças pronto para começar',
      'Garantia de até 2 anos via registro BeConnected',
    ],
    cons: [
      'Traz somente uma bateria no kit de entrada',
      'Limitada para concreto armado denso em uso contínuo',
    ],
    worthIt: 'Compra certeira para autônomos e instaladores entrando na plataforma profissional 18V da Bosch.',
    avoidIf: 'Se a sua rotina exige duas baterias de imediato longe de tomadas.',
  },
  {
    id: 'impacto-3',
    title: '3. DeWalt DCD996 20V MAX XR: Referência Para Obra e Uso Pesado',
    productId: 'Parafusadeira Furadeira Dcd996 20v',
    image: '/images/blog/2/Kit Furadeira Dcd996 20v Brushless Com Carregador Dewalt.webp',
    imageAlt: 'DeWalt DCD996 20V Brushless com duas baterias XR 5.0 Ah',
    paragraphs: [
      'Com 820 UWO de saída, caixa mecânica totalmente metálica de três velocidades e 38.250 impactos por minuto, a DeWalt DCD996 enfrenta concreto armado, mourões grossos e perfis de aço sem perder giro.',
      'As duas baterias XR de 5,0 Ah incluídas sustentam um turno pesado inteiro e o sistema LED frontal oferece excelente iluminação no canteiro.',
      'O compromisso está no peso superior a 2,1 kg, tornando o uso demorado acima da altura dos ombros ou em ajustes delicados cansativo para o braço.',
    ],
    pros: [
      'Motor brushless extremo de 820 UWO e 38.250 IPM',
      'Três velocidades mecânicas em caixa de aço robusta',
      'Duas baterias XR 5,0 Ah com autonomia de obra pesada',
      'LED de alta intensidade com ótimo alcance',
    ],
    cons: [
      'Peso acima de 2,1 kg cansa em aplicações aéreas prolongadas',
      'Exagero de força e tamanho para marcenaria leve',
    ],
    worthIt: 'Indispensável para serralheria pesada, carpintaria estrutural e serras copo grandes.',
    avoidIf: 'Para montagem fina de móveis planejados ou reparos leves em apartamento.',
  },
  {
    id: 'impacto-4',
    title: '4. Makita DHP485 18V: Ergonomia e Tecnologia XPT Para o Dia Todo',
    productId: 'furadeira e parafusadeira Makita DHP485RF1J',
    image: '/images/blog/1/Parafusadeira e Furadeira de Impacto Makita ｜ DHP485RF1J.webp',
    imageAlt: 'Makita DHP485 18V Brushless com proteção XPT contra poeira e umidade',
    paragraphs: [
      'Construída com vedação XPT contra poeira e respingos, a Makita DHP485 aguenta canteiros empoeirados e áreas externas onde placas eletrônicas comuns sofrem oxidação precoce.',
      'Seu motor brushless de 50 Nm privilegia constância e conforto no punho o dia inteiro, somado ao carregador rápido que recupera a bateria em cerca de 22 minutos.',
      'Com torque de 50 Nm e preço elevado na vitrine, ela brilha mais em durabilidade contínua e montagens técnicas do que em perfurações extremas em vigas densas.',
    ],
    pros: [
      'Proteção XPT blinda o interior contra poeira e água',
      'Recarga ultrarrápida em torno de 22 minutos',
      'Corpo leve, compacto e confortável para uso contínuo',
      'Motor brushless confiável para jornadas longas',
    ],
    cons: [
      'Torque de 50 Nm menor que DCD996 e GSB 18V-50 em carga pesada',
      'Investimento alto frente a kits de custo-benefício',
    ],
    worthIt: 'Melhor escolha para quem trabalha em campo aberto, manutenção industrial e ambientes com poeira ou umidade.',
    avoidIf: 'Se precisar do máximo torque disponível para brocas muito grossas em concreto.',
  },
];

const reviewsPart2: ReviewItem[] = [
  {
    id: 'impacto-5',
    title: '5. DeWalt DCD7781D2 20V: Compra Racional em Kit Completo',
    productId: 'parafusadeira-dewalt-dcd7781d2',
    image: '/images/blog/melhor-parafusadeira/Parafusadeira DeWalt DCD7781D2.webp',
    imageAlt: 'DeWalt DCD7781D2 20V com duas baterias e maleta',
    paragraphs: [
      'Entrega 65 Nm de torque em motor brushless pesando cerca de 1,3 kg, combinação ideal para quem instala telhados metálicos, fachadas e estruturas de madeira acima da cabeça sem drenar o braço.',
      'O kit sai pronto com duas baterias de 2,0 Ah e maleta resistente por um preço bem abaixo da irmã maior DCD996.',
      'Com apenas duas velocidades mecânicas e carregamento médio de uma hora, pede atenção extra ao regular a embreagem em madeiras muito macias.',
    ],
    pros: [
      'Ótima relação peso-torque (1,3 kg e 65 Nm brushless)',
      'Acompanha duas baterias 2,0 Ah e maleta rígida',
      'Mandril de 13 mm pronto para brocas profissionais',
      'Custo bem mais racional que linhas XR topo de gama',
    ],
    cons: [
      'Caixa de apenas duas velocidades mecânicas',
      'Carregamento em média de 60 minutos por célula',
    ],
    worthIt: 'Excelente equilíbrio financeiro na plataforma 20V MAX para equipes e instaladores.',
    avoidIf: 'Caso enfrente perfuração contínua em vigas de concreto armado todos os dias.',
  },
  {
    id: 'impacto-6',
    title: '6. Stanley SCD711C1K-BR 20V: Opção Honesta Com Orçamento Curto',
    productId: 'Furadeira e Parafusadeira Stanley SCD711C1K',
    image:
      '/images/blog/melhores-marcas-de-furadeira/Furadeira e Parafusadeira de Impacto Stanley 20V – SCD711C1K.webp',
    imageAlt: 'Stanley SCD711C1K 20V de impacto com mandril de 13 mm',
    paragraphs: [
      'Para quem precisa fugir de máquinas genéricas mantendo o investimento controlado, a Stanley SCD711C1K entrega 50 Nm, 25.500 IPM, mandril de 13 mm e 22 posições de torque em um corpo de 1,3 kg.',
      'Ela encara reformas prediais, montagens e furos moderados em alvenaria apoiada por dois anos de garantia oficial do fabricante.',
      'Seu principal limite está no kit de entrada vir com apenas uma bateria, exigindo compra posterior de célula extra V20 se a rotina for ininterrupta.',
    ],
    pros: [
      '22 posições de ajuste e mandril metálico de 13 mm',
      'Peso enxuto de 1,3 kg com boa pegada emborrachada',
      'Garantia oficial de 2 anos e suporte consolidado',
      'Preço mais acessível que Bosch, DeWalt e Makita',
    ],
    cons: [
      'Acompanha somente uma bateria no conjunto padrão',
      'Menor reserva de autonomia em serviços externos longos',
    ],
    worthIt: 'Escolha pragmática para manutenção predial e profissionais iniciando com orçamento ajustado.',
    avoidIf: 'Se precisar trabalhar sem pausas para recarga desde o primeiro dia.',
  },
  {
    id: 'impacto-7',
    title: '7. Hanabi NW-6003: Entrada Econômica Brushless Com 2 Baterias 4,0 Ah',
    productId: 'Hanabi NW-6003',
    image: '/images/blog/melhor-parafusadeira/Hanabi NW-6003.webp',
    imageAlt: 'Hanabi NW-6003 Brushless com duas baterias de 4.0 Ah',
    paragraphs: [
      'A Hanabi NW-6003 chama atenção pela ficha técnica agressiva pelo preço cobrado: motor brushless, 70 Nm declarados, mandril metálico de 13 mm e duas baterias de 4,0 Ah na caixa.',
      'Em oficina leve e montagens eventuais ela garante longa autonomia por ciclo sem pesar no capital inicial de quem está começando.',
      'Vale manter expectativas realistas quanto à assistência técnica limitada no Brasil e menor resistência mecânica sob estresse industrial diário frente ao trio Bosch, DeWalt e Makita.',
    ],
    pros: [
      'Motor brushless com pacote robusto de 2 baterias 4,0 Ah',
      'Mandril metálico de 13 mm e três funções operacionais',
      'Alto custo-benefício inicial para equipar oficina própria',
    ],
    cons: [
      'Assistência técnica e reposição de peças muito limitadas',
      'Durabilidade inferior sob abuso intenso de obra civil',
    ],
    worthIt: 'Porta de entrada econômica para oficina caseira ou uso semiprofissional leve sabendo das limitações de pós-venda.',
    avoidIf: 'Se você depende da máquina todos os dias na obra e não pode arriscar ficar sem assistência.',
  },
];

const crossSellProducts = {
  kitBits25: {
    name: 'Bosch Kit Mini X-Line 25 Pontas',
    tag: 'Pontas Para Alto Torque',
    description:
      'Bits comuns espanam rápido com 50 Nm a 70 Nm; este jogo reforçado inclui extensor magnético para fixações firmes.',
    link: products['BOSCH Kit de Pontas para Parafusar Mini X-Line com 25 Peças ｜ 2 607 017 400']?.link || '#',
    image: '/images/blog/melhor-furadeira/Kit-de-Pontas-para-Parafusar-Mini-X-Line-com-25-Pecas-｜-2-607-017-400.webp',
  },
  brocasCyl1: {
    name: 'Jogo de Brocas para Concreto Bosch CYL-1',
    tag: 'Alvenaria Com Impacto',
    description:
      'Espiral dupla em "U" para tirar pó rapidamente e aproveitar o mandril de 13 mm em tijolo e reboco sem superaquecer.',
    link: products['Jogo de Broca para Concreto – Bosch']?.link || 'https://meli.la/19bjqfn',
    image: '/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Broca-para-Concreto-Bosch.webp',
  },
  kitEpi: {
    name: 'Óculos de Proteção Antiembaçante',
    tag: 'Segurança no Canteiro',
    description:
      'Protege os olhos contra limalha metálica, lascas de madeira e poeira fina durante furos acima da cabeça.',
    link: products['Óculos de proteção']?.link || 'https://meli.la/1XUZWGd',
    image: '/images/blog/1/Kit de Acessórios.webp',
  },
};

const faqItems = [
  {
    question: 'Qual a parafusadeira mais forte desta lista?',
    answer:
      'A DeWalt DCD996 (820 UWO, três velocidades metálicas e 38.250 IPM) entrega a maior força bruta da seleção para concreto estrutural e aço grosso, embora seus mais de 2,1 kg cobrem mais esforço do braço em montagens leves.',
  },
  {
    question: 'Parafusadeira profissional realmente precisa ser brushless?',
    answer:
      'Sim: motores sem escovas eliminam atrito interno, reduzem aquecimento, entregam maior autonomia por bateria e dispensam paradas para trocar carvões desgastados no meio da obra.',
  },
  {
    question: 'Qual a diferença real entre ferramentas 18V e 20V MAX?',
    answer:
      'Na prática elétrica não há diferença de potência real, pois ambas usam cinco células de lítio em série: 18V representa a tensão nominal de trabalho (Bosch e Makita) e 20V MAX marca o pico inicial recém-saído do carregador (DeWalt e Stanley).',
  },
  {
    question: 'Furadeira de impacto axial substitui chave de impacto tangencial?',
    answer: (
      <>
        Não: a furadeira/parafusadeira com impacto axial golpeia no eixo frontal para furar alvenaria com vídea, enquanto a chave de impacto tangencial aplica golpes rotacionais para cravar parafusos longos sem torcer o pulso — entenda em detalhe{' '}
        <a
          href="/qual-a-diferenca-entre-chave-de-impacto-e-parafusadeira/"
          className="text-[#854d0e] font-semibold hover:underline"
        >
          qual a diferença entre chave de impacto e parafusadeira
        </a>
        .
      </>
    ),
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

export const MelhorParafusadeiraDeImpacto: React.FC = () => {
  const [quizProfile, setQuizProfile] = useState<'leve' | 'pesado' | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <article className="bg-white">
      {/* Hero Section */}
      <header className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blog/1/melhor-parafusadeira-de-impacto.webp"
            alt="Parafusadeiras de impacto profissionais avaliadas para obra e marcenaria"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-20 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-[#FFD700]/20 text-[#FFD700] border border-[#FFD700]/40 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
            Guia Comparativo Profissional
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            Melhores Parafusadeiras de Impacto em 2026:
            <span className="text-[#FFD700] block mt-2">Top 7 Profissionais (Bosch, DeWalt, Makita e Mais)</span>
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
            Escolher a melhor parafusadeira de impacto profissional significa evitar queda de rotação sob carga, superaquecimento no canteiro e paradas forçadas por bateria fraca.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Nesta seleção comparamos sete modelos testados em cenários reais de obra, marcenaria e manutenção predial — indo da DeWalt DCD996 de 820 UWO e Bosch GSB 18V-50 até a Makita DHP485 com proteção XPT e opções acessíveis como Stanley SCD711C1K e Hanabi NW-6003.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Se também busca comparar modelos da mesma plataforma sem focar apenas em percussão pesada, confira nosso ranking completo de{' '}
            <a href="/melhor-parafusadeira-20v/" className="text-[#854d0e] font-semibold hover:underline">
              melhores parafusadeiras 20V
            </a>
            .
          </p>
        </section>

        {/* Simulador Rápido Compacto */}
        <section className="my-10 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
          <h2 className="text-xl sm:text-2xl font-bold text-[#FFD700] mb-2">
            Simulador Rápido: Qual Máquina Aguenta Seu Turno?
          </h2>
          <p className="text-gray-300 text-sm mb-5">
            Selecione sua demanda principal para ver a indicação direta:
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setQuizProfile('leve')}
              className={`py-3.5 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center cursor-pointer ${
                quizProfile === 'leve'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Marcenaria, Instalações e Montagem</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => setQuizProfile('pesado')}
              className={`py-3.5 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center cursor-pointer ${
                quizProfile === 'pesado'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Concreto Estrutural e Aço Grosso</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>
          </div>

          {quizProfile && (
            <div className="mt-5 p-4 bg-gray-800/80 border border-gray-700 rounded-xl text-sm text-gray-200 leading-relaxed">
              {quizProfile === 'leve' ? (
                <p>
                  Recomendação direta: foque no equilíbrio entre peso e autonomia com a{' '}
                  <a href="#impacto-1" className="text-[#FFD700] font-bold underline">
                    Bosch GSB 18V-50
                  </a>{' '}
                  (70 Nm), a{' '}
                  <a href="#impacto-4" className="text-[#FFD700] font-bold underline">
                    Makita DHP485
                  </a>{' '}
                  (recarga em 22 min) ou a{' '}
                  <a href="#impacto-5" className="text-[#FFD700] font-bold underline">
                    DeWalt DCD7781D2
                  </a>{' '}
                  de 1,3 kg.
                </p>
              ) : (
                <p>
                  Recomendação direta: vá direto na{' '}
                  <a href="#impacto-3" className="text-[#FFD700] font-bold underline">
                    DeWalt DCD996 (820 UWO e 2x 5,0 Ah)
                  </a>
                  , que mantém torque constante sob carga extrema onde máquinas intermediárias perdem rendimento.
                </p>
              )}
            </div>
          )}
        </section>

        {/* Vitrine / Tabela Resumo Mobile-First */}
        <section id="vitrine" className="mb-16 max-w-[850px] mx-auto bg-white p-3 rounded-2xl sm:p-6 border border-gray-200 shadow-sm">
          <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
            Top 7 Melhores Parafusadeiras de Impacto Profissionais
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

        {/* Comparativo Técnico */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
            Comparativo Técnico Entre os 7 Modelos Profissionais
          </h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full border-collapse text-sm text-left">
              <thead className="bg-[#1a1a1a] text-white text-xs uppercase font-bold">
                <tr>
                  <th className="p-3.5">Modelo</th>
                  <th className="p-3.5">Torque / Motor</th>
                  <th className="p-3.5">Bateria / Kit</th>
                  <th className="p-3.5">Mandril</th>
                  <th className="p-3.5">Uso Indicado</th>
                </tr>
              </thead>
              <tbody>
                {comparativeRows.map((row) => (
                  <tr key={row.model} className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50">
                    <th className="p-3.5 font-bold text-[#1a1a1a] whitespace-nowrap">{row.model}</th>
                    <td className="p-3.5 text-gray-700">{row.torque}</td>
                    <td className="p-3.5 text-gray-700">{row.battery}</td>
                    <td className="p-3.5 text-gray-700 whitespace-nowrap">{row.chuck}</td>
                    <td className="p-3.5 text-gray-700">{row.bestFor}</td>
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

        {/* Reviews 5 a 7 */}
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
              Acessórios Que Suportam Torque Profissional
            </h2>
          </div>
          <p className="text-gray-700 mb-6 text-sm sm:text-base">
            De nada adianta ter 65 Nm a 70 Nm no mandril se as pontas espanam na primeira viga; reforce sua maleta com{' '}
            <a href="/melhor-bits-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
              melhores bits para parafusadeira
            </a>{' '}
            e{' '}
            <a href="/melhor-broca-para-concreto/" className="text-[#854d0e] font-semibold hover:underline">
              melhores brocas para concreto
            </a>
            .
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

        {/* Guia Técnico Profissional */}
        <section className="space-y-12 text-gray-700 mb-16">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
              O Que Muda em Uma Parafusadeira Profissional Para Obra
            </h2>
            <div className="my-6 flex justify-center bg-gray-50 rounded-2xl p-4 border border-gray-100">
              <img
                src="/images/blog/melhor-parafusadeira/parafusadeira-profissional-obra.webp"
                alt="Parafusadeira de impacto profissional operando em canteiro de obra"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-72 w-auto object-contain rounded-xl"
              />
            </div>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Enquanto máquinas residenciais usam engrenagens plásticas sujeitas a superaquecimento em séries longas, modelos profissionais adotam caixas de redução em aço, rolamentos reforçados e placas eletrônicas resinadas contra poeira abrasiva.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Também vale separar dois mecanismos confundidos com frequência: o impacto axial da furadeira golpeia frontalmente para vencer alvenaria com vídea, enquanto o impacto tangencial das chaves de impacto aplica golpes rotacionais para cravar parafusos longos sem torcer o punho.
            </p>
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm mt-6">
              <table className="w-full border-collapse text-sm text-left">
                <thead className="bg-gray-50 text-gray-800 text-xs uppercase font-bold border-b border-gray-200">
                  <tr>
                    <th className="p-3.5">Tecnologia</th>
                    <th className="p-3.5">Dinâmica</th>
                    <th className="p-3.5">Aplicação Certa</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100">
                    <th className="p-3.5 font-bold text-[#1a1a1a]">Impacto Axial (Furadeira)</th>
                    <td className="p-3.5">Percussão frontal no eixo</td>
                    <td className="p-3.5">Alvenaria, tijolo e concreto com broca de vídea</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <th className="p-3.5 font-bold text-[#1a1a1a]">Impacto Tangencial (Chave)</th>
                    <td className="p-3.5">Golpes rotacionais laterais</td>
                    <td className="p-3.5">Parafusos longos e estruturais sem tranco no pulso</td>
                  </tr>
                  <tr>
                    <th className="p-3.5 font-bold text-[#1a1a1a]">Rotação Direta (Embreagem)</th>
                    <td className="p-3.5">Torque controlado sem golpe</td>
                    <td className="p-3.5">Móveis, MDF, drywall e acabamentos delicados</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
              Motor Brushless, Mito 18V vs 20V MAX e Critérios de Compra
            </h2>
            <div className="my-6 flex justify-center bg-gray-50 rounded-2xl p-4 border border-gray-100">
              <img
                src="/images/blog/melhor-parafusadeira/motor-brushless-parafusadeira.webp"
                alt="Arquitetura interna de motor brushless sem escovas em parafusadeira"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-72 w-auto object-contain rounded-xl"
              />
            </div>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Na prática elétrica, 18V nominal (Bosch/Makita) e 20V MAX no pico sem carga (DeWalt/Stanley) usam o mesmo banco de cinco células de íons de lítio em série, estabilizando em 18V sob esforço — o ganho real vem do motor brushless, das baterias de maior amperagem, de mandris metálicos de 13 mm e de pelo menos 20.000 IPM na alvenaria.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Sempre avalie se o anúncio traz o kit com duas baterias e carregador (siglas como D2) em vez do corpo nu (Tool Only), mire acima de 60 Nm para estruturas pesadas e regule a embreagem conforme orientamos em{' '}
              <a href="/qual-o-melhor-torque-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                torque para parafusadeira
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
              Bosch, DeWalt ou Makita: Qual Combina com Seu Estilo?
            </h2>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              A Bosch se destaca pela eletrônica ECP/EMP e precisão em marcenaria fina, a DeWalt foca robustez mecânica de obra pesada e a Makita lidera em vedação XPT e ergonomia de jornada inteira — confira detalhes no comparativo{' '}
              <a href="/qual-a-melhor-parafusadeira-bosch-ou-dewalt/" className="text-[#854d0e] font-semibold hover:underline">
                Bosch ou DeWalt
              </a>
              .
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Evite apenas comprar máquina industrial pesada de 2,1 kg para montagens leves em casa ou forçar uma parafusadeira 20V tentando substituir um martelete SDS em concreto usinado contínuo.
            </p>
          </div>

          {/* Dica do Especialista */}
          <div className="bg-amber-50 border-l-4 border-[#FFD700] p-6 rounded-r-xl">
            <h3 className="font-bold text-[#1a1a1a] text-lg mb-2 flex items-center gap-2">
              <Info className="text-[#854d0e]" /> Dica do Especialista no Canteiro
            </h3>
            <p className="text-gray-800 text-sm sm:text-base leading-relaxed">
              Antes de acionar o gatilho com força máxima na marcha 1, verifique se o colar do mandril metálico de 13 mm travou com um clique completo e use marcha baixa (1) para parafusos estruturais longos, preservando os rolamentos do eixo.
            </p>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 flex items-center gap-2">
            <HelpCircle className="text-[#854d0e]" /> Perguntas Frequentes Sobre Parafusadeiras Profissionais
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
            Conclusão: Qual Parafusadeira de Impacto Comprar?
          </h2>
          <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
            <p className="leading-relaxed">
              Para obra pesada, serralheria e furos exigentes, a DeWalt DCD996 domina com folga graças aos 820 UWO e duas baterias de 5,0 Ah.
            </p>
            <p className="leading-relaxed">
              No uso profissional versátil equilibrando peso e produtividade, a Bosch GSB 18V-50 (70 Nm) e a DeWalt DCD7781D2 (1,3 kg com duas baterias) entregam o melhor retorno, enquanto a Makita DHP485 lidera em vedação XPT e recarga de 22 minutos.
            </p>
            <p className="leading-relaxed">
              Se você está montando sua primeira maleta profissional buscando custo controlado, a Bosch GSB 185-LI (com 300 acessórios) e a Stanley SCD711C1K-BR oferecem base mecânica sólida sem inflar o orçamento.
            </p>
          </div>
        </section>
      </div>
      <ExitIntentPopup />
    </article>
  );
};
