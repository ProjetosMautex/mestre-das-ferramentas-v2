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
    id: 'titanium-5657',
    rank: 1,
    productId: 'Parafusadeira Titanium Carbon 5657',
    shortName: 'Titanium Carbon 5657 (21V)',
    category: 'Melhor Custo-Benefício (2 Baterias + 35 Peças)',
    score: '8.9',
    thumbImage:
      '/images/blog/melhores-marcas-de-furadeira/Parafusadeira-de-21V-Titanium-Carbon-_5657-Melhor-custo-beneficio-da-marca.webp',
  },
  {
    id: 'titanium-12v',
    rank: 2,
    productId: 'Parafusadeira e Furadeira 12V com Maleta – Titanium',
    shortName: 'Titanium Platina 12V (Kit 300 Peças)',
    category: 'Mais Completa Para Casa (1 kg)',
    score: '8.8',
    thumbImage:
      '/images/blog/melhores-marcas-de-furadeira/Parafusadeira e Furadeira 12V com Maleta – Titanium.webp',
  },
  {
    id: 'titanium-500w',
    rank: 3,
    productId: 'Furadeira de Impacto 500W 3/8” Platina – Titanium',
    shortName: 'Titanium Force Plus 500W',
    category: 'Com Fio e 48.000 IPM em Parede',
    score: '8.7',
    thumbImage:
      '/images/blog/melhores-marcas-de-furadeira/Furadeira de Impacto 500W 38” Platina – Titanium.webp',
  },
  {
    id: 'alt-tm500',
    rank: 4,
    productId: 'Furadeira de Impacto Black & Decker 500W TM-500',
    shortName: 'Alternativa: Black+Decker TM500',
    category: 'Confiável com Fio (560W / 47.400 IPM)',
    score: '9.1',
    thumbImage:
      '/images/blog/melhores-marcas-de-furadeira/Furadeira-de-Impacto-Black-Decker-500W-TM-500.webp',
  },
  {
    id: 'alt-gsb450',
    rank: 5,
    productId: 'Bosch ｜ Furadeira de Impacto Profissional ｜ GSB 450',
    shortName: 'Alternativa: Bosch GSB 450 RE',
    category: 'Qualidade Profissional (450W + 41 Peças)',
    score: '9.3',
    thumbImage:
      '/images/blog/melhor-furadeira-e-parafusadeira/Furadeira-de-Impacto-Profissional-｜-GSB-450.webp',
  },
  {
    id: 'alt-fsv450',
    rank: 6,
    productId: 'Furadeira Vonder 450W FSV-450',
    shortName: 'Alternativa: Vonder FSV-450',
    category: 'Sem Impacto Para Madeira e Metal',
    score: '8.9',
    thumbImage:
      '/images/blog/melhor-parafusadeira/Furadeira-Vonder-450W-FSV-450.webp',
  },
];

const comparativeRows = [
  { model: 'Titanium Carbon 5657', spec: '21V / 32 Nm (2 baterias)', impact: 'Com impacto leve', kit: 'Maleta + 35 acessórios' },
  { model: 'Titanium Platina 12V (09250)', spec: '12V / 23 Nm (1,3 Ah, 1 kg)', impact: 'Sem impacto', kit: 'Kit Max Drill 300 peças' },
  { model: 'Titanium Force Plus 500W', spec: '500W elétrica (cabo 1,2 m)', impact: '48.000 IPM', kit: 'Trava contínua + empunhadura' },
  { model: 'Black+Decker TM500', spec: '560W elétrica (cabo 1,5 m)', impact: '47.400 IPM', kit: 'Soft Grip + trava contínua' },
  { model: 'Bosch GSB 450 RE', spec: '450W elétrica (1,6 kg)', impact: 'Até 49.600 IPM', kit: 'Kit V-Line 41 peças' },
  { model: 'Vonder FSV-450', spec: '450W elétrica (cabo 2,0 m)', impact: 'Sem impacto', kit: 'Punho auxiliar + reversão' },
];

const titaniumReviews: ReviewItem[] = [
  {
    id: 'titanium-5657',
    title: '1. Parafusadeira Titanium Carbon 21V (Modelo 5657)',
    productId: 'Parafusadeira Titanium Carbon 5657',
    image:
      '/images/blog/melhores-marcas-de-furadeira/Parafusadeira-de-21V-Titanium-Carbon-_5657-Melhor-custo-beneficio-da-marca.webp',
    imageAlt: 'Parafusadeira Titanium Carbon 21V modelo 5657 com duas baterias e maleta',
    paragraphs: [
      'A Titanium Carbon 5657 entrega 32 Nm de torque em duas velocidades mecânicas acompanhada de duas baterias de 21V, permitindo revezar a carga durante montagens de móveis e prateleiras sem interromper o serviço.',
      'O pacote inclui maleta e 35 acessórios entre bits, brocas e soquetes, dispensando compras imediatas na loja de ferragens para quem está equipando a casa do zero.',
      'Apesar de contar com função impacto para pequenos furos em reboco leve, o conjunto foi dimensionado para uso residencial moderado — forçá-la diariamente em concreto estrutural denso acelera o desgaste do motor.',
    ],
    pros: [
      'Vem com 2 baterias 21V que evitam pausas longas',
      'Kit de 35 acessórios e maleta pronta para uso doméstico',
      'Torque de 32 Nm com duas velocidades e aperto rápido',
      'Bom equilíbrio financeiro na faixa de entrada',
    ],
    cons: [
      'Não aguenta jornada profissional intensa em canteiro',
      'Desempenho limitado em concreto pesado e vigas',
    ],
    worthIt: 'Melhor escolha dentro da Titanium para quem quer mobilidade sem fio, duas baterias e kit pronto em casa.',
    avoidIf: 'Se você precisa trabalhar profissionalmente todos os dias ou perfurar concreto estrutural grosso.',
  },
  {
    id: 'titanium-12v',
    title: '2. Parafusadeira e Furadeira 12V com Maleta – Titanium (Platina 09250)',
    productId: 'Parafusadeira e Furadeira 12V com Maleta – Titanium',
    image:
      '/images/blog/melhores-marcas-de-furadeira/Parafusadeira e Furadeira 12V com Maleta – Titanium.webp',
    imageAlt: 'Kit Titanium Platina 12V com maleta e 300 acessórios Max Drill',
    paragraphs: [
      'Pesando apenas 1 kg com 23 Nm de torque, a Titanium 12V Platina 09250 aposta na conveniência máxima: sai de fábrica acompanhada do kit Max Drill com 300 peças incluindo brocas e grande variedade de buchas.',
      'Essa organização resolve rapidamente montagens de armários, instalações de suportes leves e reparos corriqueiros em apartamento sem deixar o operador procurando parafusos avulsos.',
      'Sua bateria de 1,3 Ah atende muito bem tarefas ocasionais em madeira e metal fino, mas pede recarga em projetos longos e não tem vocação para alvenaria densa.',
    ],
    pros: [
      'Kit Max Drill completo com 300 peças e maleta organizadora',
      'Corpo leve de 1 kg reduz fadiga no punho',
      'Torque de 23 Nm adequado para móveis em MDF e madeira',
      'Mandril de aperto rápido facilita trocas de pontas',
    ],
    cons: [
      'Bateria de 1,3 Ah tem autonomia modesta para séries longas',
      'Não indicada para perfurar paredes de concreto duro',
    ],
    worthIt: 'Excelente solução doméstica para ter ferramentas, brocas e buchas organizadas em uma só maleta.',
    avoidIf: 'Caso você busque bateria de longa duração para obras ou furos frequentes em alvenaria.',
  },
  {
    id: 'titanium-500w',
    title: '3. Furadeira de Impacto 500W 3/8" Platina – Titanium (Force Plus)',
    productId: 'Furadeira de Impacto 500W 3/8” Platina – Titanium',
    image:
      '/images/blog/melhores-marcas-de-furadeira/Furadeira de Impacto 500W 38” Platina – Titanium.webp',
    imageAlt: 'Furadeira de Impacto Titanium Force Plus 500W com mandril 3/8 polegadas',
    paragraphs: [
      'Quem não quer depender da autonomia de baterias encontra na Titanium Force Plus de 500W alimentação contínua via tomada aliada a 48.000 impactos por minuto para vencer alvenaria comum e madeira.',
      'O gatilho com velocidade variável e botão trava para uso contínuo ajuda a iniciar furos sem que a broca escorregue no reboco, somando empunhadura antiderrapante firme.',
      'Como o cabo elétrico possui apenas 1,2 metro e o corpo pesa mais que os modelos 12V portáteis, vale deixar uma extensão compatível por perto ao furar pontos altos da parede.',
    ],
    pros: [
      'Força constante na tomada sem depender de recarga',
      'Alta taxa de 48.000 IPM facilita furos em parede',
      'Velocidade variável no gatilho e trava para uso contínuo',
      'Empunhadura ergonômica antiderrapante',
    ],
    cons: [
      'Cabo curto de 1,2 m pede extensão elétrica',
      'Mais pesada e menos ágil que parafusadeiras 12V',
    ],
    worthIt: 'Boa alternativa barata com fio para instalar prateleiras, cortinas e suportes na parede.',
    avoidIf: 'Se precisar de mobilidade em locais sem tomada ou uso diário em reforma pesada.',
  },
];

const alternativeReviews: ReviewItem[] = [
  {
    id: 'alt-tm500',
    title: 'Alternativa 1: Furadeira de Impacto Black & Decker TM-500',
    productId: 'Furadeira de Impacto Black & Decker 500W TM-500',
    image:
      '/images/blog/melhores-marcas-de-furadeira/Furadeira-de-Impacto-Black-Decker-500W-TM-500.webp',
    imageAlt: 'Furadeira de Impacto Black & Decker TM-500 com empunhadura Soft Grip',
    paragraphs: [
      'Clássica para uso residencial, a linha Black+Decker TM500 entrega motor de 560W com até 47.400 impactos por minuto e 2.800 rpm, atravessando paredes comuns, madeira e metais leves até 20 mm / 10 mm com firmeza.',
      'Seu acabamento Soft Grip, trava para uso contínuo e porta-chave integrado no cabo tornam o manuseio mais estável do que opções genéricas, embora o cabo de 1,5 m também peça extensão em ambientes amplos.',
    ],
    pros: [
      'Motor consolidado com boa durabilidade residencial',
      'Empunhadura Soft Grip confortável e trava contínua',
      'Boa precisão e força em alvenaria doméstica',
      'Porta-chave integrado no cabo evita perder a chave do mandril',
    ],
    cons: [
      'Cabo de 1,5 m limita alcance sem extensão',
      'Peso maior que opções 12V básicas para móveis',
    ],
    worthIt: 'Ótimo upgrade com fio se você prefere marca tradicional na faixa de entrada.',
    avoidIf: 'Para montagem exclusiva de móveis delicados sem necessidade de impacto.',
  },
  {
    id: 'alt-gsb450',
    title: 'Alternativa 2: Furadeira de Impacto Bosch 450W GSB 450 RE',
    productId: 'Bosch ｜ Furadeira de Impacto Profissional ｜ GSB 450',
    image:
      '/images/blog/melhor-furadeira-e-parafusadeira/Furadeira-de-Impacto-Profissional-｜-GSB-450.webp',
    imageAlt: 'Furadeira de Impacto Bosch GSB 450 RE com kit de 41 acessórios',
    paragraphs: [
      'Se você quer sair da categoria hobby e investir em engenharia profissional de entrada, a Bosch GSB 450 RE combina 450W, até 49.600 impactos por minuto, reversão e velocidade variável até 2.600 rpm.',
      'Muitas ofertas vêm com maleta V-Line/X-Line de 41 peças e trazem qualidade construtiva claramente superior no mandril de chave de 10 mm — veja também nossa análise completa em melhores furadeiras Bosch.',
    ],
    pros: [
      'Kit de 41 peças pronto para diversos materiais',
      'Alta frequência de impacto (até 49.600 IPM) para o porte',
      'Botão comutador, reversão e controle eletrônico no gatilho',
      'Durabilidade e rede técnica Bosch em todo o país',
    ],
    cons: [
      'Mandril de 10 mm exige chave para troca das brocas',
      'Cabo curto pede extensão em locais afastados da tomada',
    ],
    worthIt: 'Escolha segura se você pode esticar um pouco o orçamento buscando maior vida útil mecânica.',
    avoidIf: 'Se quer apenas parafusadeira sem fio ultracompacta.',
  },
  {
    id: 'alt-fsv450',
    title: 'Alternativa 3: Furadeira Vonder 450W FSV-450',
    productId: 'Furadeira Vonder 450W FSV-450',
    image:
      '/images/blog/melhor-parafusadeira/Furadeira-Vonder-450W-FSV-450.webp',
    imageAlt: 'Furadeira Vonder FSV-450 de 450W com cabo de 2 metros',
    paragraphs: [
      'Focada em furos limpos em madeira e chapas metálicas sem a vibração do sistema de martelo, a Vonder FSV-450 oferece 450W, peso enxuto de 1,55 kg, punho auxiliar e controle de 0 a 2.800 rpm com giro reversível.',
      'O cabo de 2 metros dá mais folga na bancada do que concorrentes de entrada, lembrando apenas que a ausência de função impacto torna a máquina inadequada para paredes de alvenaria e concreto.',
    ],
    pros: [
      'Ótima estabilidade e precisão em madeira e metal',
      'Cabo mais longo com 2 metros de alcance',
      'Leve (1,55 kg) com empunhadura Soft Grip e punho auxiliar',
      'Gatilho com controle sensível de rotação e reversão',
    ],
    cons: [
      'Não possui função impacto para concreto ou tijolo',
      'Mandril tradicional de 3/8" com chave',
    ],
    worthIt: 'Indicada para marcenaria, serralheria leve e oficina que não envolve perfuração em parede.',
    avoidIf: 'Se você precisa instalar buchas em alvenaria ou reboco.',
  },
];

const crossSellProducts = {
  kitTitanio103: {
    name: 'Kit Maleta Titânio 103 Peças Bosch',
    tag: 'Upgrade de Brocas',
    description:
      'Eleva o rendimento tanto da Titanium 500W quanto das alternativas com fio com brocas de vídea, madeira e aço rápido de maior dureza.',
    link: products['bosch-kit-maleta-titanio-103-pecas']?.link || 'https://meli.la/2enDio3',
    image: '/images/blog/1/kit brocas de titanio.webp',
  },
  kitBits25: {
    name: 'Bosch Kit Mini X-Line 25 Pontas',
    tag: 'Bits Sem Espanar',
    description:
      'Pontas de aço tratado e extensor magnético para substituir bits simples em montagens de móveis com a 5657 ou a 12V.',
    link: products['BOSCH Kit de Pontas para Parafusar Mini X-Line com 25 Peças ｜ 2 607 017 400']?.link || '#',
    image: '/images/blog/melhor-furadeira/Kit-de-Pontas-para-Parafusar-Mini-X-Line-com-25-Pecas-｜-2-607-017-400.webp',
  },
  kitEpi: {
    name: 'Óculos de Proteção Antiembaçante',
    tag: 'Segurança na Bancada',
    description:
      'Indispensável para proteger os olhos contra pó de parede, limalhas e cavacos ao usar o modo impacto.',
    link: products['Óculos de proteção']?.link || 'https://meli.la/1XUZWGd',
    image: '/images/blog/1/Kit de Acessórios.webp',
  },
};

const faqItems = [
  {
    question: 'A furadeira Titanium aguenta uso profissional pesado em obra?',
    answer:
      'Não: os modelos Titanium pertencem ao segmento de entrada e hobbyista, rendendo bem em montagens domésticas e reparos moderados, mas sofrendo desgaste rápido sob uso industrial contínuo em concreto armado.',
  },
  {
    question: 'Qual é o tempo de garantia e suporte da Titanium no Brasil?',
    answer:
      'Os produtos oferecem garantia de até 12 meses contra defeitos de fabricação (incluindo os 90 dias legais pelo CDC a partir da nota fiscal) e atendimento técnico via portal e SAC oficial do fabricante.',
  },
  {
    question: 'Vale escolher a Titanium Carbon 5657 ou a 12V com 300 peças?',
    answer:
      'A Carbon 5657 (21V) leva vantagem pela dupla bateria, 32 Nm e modo impacto leve para furos eventuais em parede; já a 12V 09250 é mais leve (1 kg) e vence na organização de buchas e parafusos graças ao kit de 300 peças.',
  },
  {
    question: 'Quando vale trocar a Titanium por Bosch GSB 450 ou Black+Decker TM500?',
    answer:
      'Se o uso em alvenaria for frequente ou você preferir suporte técnico mais capilarizado no país, Bosch GSB 450 RE e Black+Decker TM500 oferecem motores com tolerância maior a perfurações repetidas.',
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

export const FuradeiraTitaniumEBoa: React.FC = () => {
  const [quizProfile, setQuizProfile] = useState<'bateria' | 'concreto' | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <article className="bg-white">
      {/* Hero Section */}
      <header className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blog/melhores-marcas-de-furadeira/furadeira titanium é boa.webp"
            alt="Furadeira e parafusadeira Titanium avaliada na bancada"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-20 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-[#FFD700]/20 text-[#FFD700] border border-[#FFD700]/40 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
            Análise Técnica de Marca
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            Furadeira Titanium é Boa em 2026?
            <span className="text-[#FFD700] block mt-2">Análise das Linhas 21V, 12V, 500W e Alternativas</span>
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
            Saber se a furadeira Titanium é boa depende de entender seu posicionamento direto no mercado: entregar kits completos de entrada (com brocas, bits e maleta) gastando bem menos que marcas industriais.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Presente desde 1989, a fabricante aposta em modelos como a Carbon 5657 de 21V (com duas baterias), a Platina 12V com 300 peças e a furadeira de impacto Force Plus de 500W para reparos residenciais.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Abaixo analisamos o desempenho real de cada máquina, sua garantia e quando compensa ir para alternativas clássicas do guia de{' '}
            <a href="/melhor-parafusadeira-custo-beneficio/" className="text-[#854d0e] font-semibold hover:underline">
              melhores parafusadeiras custo-benefício
            </a>
            .
          </p>
        </section>

        {/* Simulador Rápido Compacto */}
        <section className="my-10 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
          <h2 className="text-xl sm:text-2xl font-bold text-[#FFD700] mb-2">
            Simulador Rápido: Titanium Resolve Seu Projeto?
          </h2>
          <p className="text-gray-300 text-sm mb-5">
            Escolha a sua demanda principal para ver a resposta direta:
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setQuizProfile('bateria')}
              className={`py-3.5 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center cursor-pointer ${
                quizProfile === 'bateria'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Montagens em Casa e Kits Completos</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => setQuizProfile('concreto')}
              className={`py-3.5 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center cursor-pointer ${
                quizProfile === 'concreto'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Paredes Frequentes ou Uso Intenso</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>
          </div>

          {quizProfile && (
            <div className="mt-5 p-4 bg-gray-800/80 border border-gray-700 rounded-xl text-sm text-gray-200 leading-relaxed">
              {quizProfile === 'bateria' ? (
                <p>
                  Recomendação direta: a{' '}
                  <a href="#titanium-5657" className="text-[#FFD700] font-bold underline">
                    Titanium Carbon 5657 (21V)
                  </a>{' '}
                  entrega duas baterias e 32 Nm para móveis e ajustes leves, enquanto a{' '}
                  <a href="#titanium-12v" className="text-[#FFD700] font-bold underline">
                    Platina 12V
                  </a>{' '}
                  já traz 300 acessórios organizados na maleta.
                </p>
              ) : (
                <p>
                  Recomendação direta: se busca força elétrica barata, avalie a{' '}
                  <a href="#titanium-500w" className="text-[#FFD700] font-bold underline">
                    Titanium Force Plus 500W
                  </a>
                  ; para maior durabilidade em alvenaria repetida, suba para a alternativa{' '}
                  <a href="#alt-gsb450" className="text-[#FFD700] font-bold underline">
                    Bosch GSB 450 RE
                  </a>
                  .
                </p>
              )}
            </div>
          )}
        </section>

        {/* Vitrine / Tabela Resumo Mobile-First */}
        <section id="vitrine" className="mb-16 max-w-[850px] mx-auto bg-white p-3 rounded-2xl sm:p-6 border border-gray-200 shadow-sm">
          <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
            Modelos Titanium e Alternativas Avaliadas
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

        {/* Comparativo Rápido */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
            Comparativo Técnico Entre Titanium e Concorrentes
          </h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full border-collapse text-sm text-left">
              <thead className="bg-[#1a1a1a] text-white text-xs uppercase font-bold">
                <tr>
                  <th className="p-3.5">Modelo</th>
                  <th className="p-3.5">Energia / Torque</th>
                  <th className="p-3.5">Impacto</th>
                  <th className="p-3.5">Diferencial</th>
                </tr>
              </thead>
              <tbody>
                {comparativeRows.map((row) => (
                  <tr key={row.model} className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50">
                    <th className="p-3.5 font-bold text-[#1a1a1a] whitespace-nowrap">{row.model}</th>
                    <td className="p-3.5 text-gray-700">{row.spec}</td>
                    <td className="p-3.5 text-gray-700">{row.impact}</td>
                    <td className="p-3.5 text-gray-700">{row.kit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Reviews dos 3 Modelos Titanium */}
        <div className="space-y-16 mb-12">
          {titaniumReviews.map((item) => (
            <ProductReviewBlock key={item.id} item={item} />
          ))}
        </div>

        {/* Banner do Meio */}
        <BunnerDoMeio />

        {/* Análise Institucional da Marca Titanium */}
        <section className="space-y-10 text-gray-700 my-16">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
              Sobre a Marca Titanium, Construção e Fabricação
            </h2>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Com trajetória iniciada em 1989, a Titanium posiciona-se no segmento de entrada para democratizar ferramentas equipadas com ajustes de torque e kits completos, mantendo parte estratégica da produção e controle técnico voltada ao mercado brasileiro.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Suas carcaças utilizam polímeros leves resistentes a quedas cotidianas e motores calibrados para trabalhos domésticos, entregando bom custo-benefício quando o operador respeita o regime residencial sem exigir ciclos industriais contínuos.
            </p>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
              Assistência Técnica e Garantia da Titanium
            </h2>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Os equipamentos contam com suporte via portal e SAC oficial do fabricante, oferecendo garantia de até 12 meses contra defeitos de fabricação conforme o modelo (já inclusos os 90 dias legais previstos no Código de Defesa do Consumidor).
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Por contar com acessórios em padrões comuns de mercado (mandris 3/8&quot;), você consegue repor facilmente brocas e bits avulsos quando os itens iniciais do kit se desgastarem — tema que detalhamos em{' '}
              <a href="/como-escolher-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                como escolher furadeira
              </a>
              .
            </p>
          </div>
        </section>

        {/* Alternativas às Furadeiras Titanium */}
        <section className="mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4">
            Alternativas às Furadeiras Titanium Para Comparar
          </h2>
          <p className="text-gray-700 mb-10 text-base sm:text-lg leading-relaxed">
            Se você pretende furar paredes duras com maior regularidade ou prefere assistência mais capilarizada, comparar modelos como{' '}
            <a href="/furadeira-bleken-decker-560w-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
              furadeira Black+Decker 560W
            </a>
            , Bosch e Vonder evita arrependimentos — veja também nosso comparativo de{' '}
            <a href="/qual-a-melhor-parafusadeira-bosch-ou-dewalt/" className="text-[#854d0e] font-semibold hover:underline">
              parafusadeira Bosch ou DeWalt
            </a>{' '}
            ou o review da{' '}
            <a href="/furadeira-skil-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
              furadeira Skil
            </a>
            .
          </p>

          <div className="space-y-16">
            {alternativeReviews.map((item) => (
              <ProductReviewBlock key={item.id} item={item} />
            ))}
          </div>
        </section>

        {/* Cross-Sell Estratégico */}
        <section className="my-16 p-6 md:p-8 bg-gradient-to-br from-yellow-50 to-orange-50/70 rounded-2xl border-2 border-[#FFD700]/50 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <ShoppingBag className="text-[#854d0e]" />
            <h2 className="text-2xl font-bold text-[#1a1a1a]">
              Acessórios Que Fazem Diferença no Uso Diário
            </h2>
          </div>
          <p className="text-gray-700 mb-6 text-sm sm:text-base">
            Especialmente se optar pelos modelos com fio sem maleta de acessórios, somar brocas tratadas e pontas firmes evita espanar parafusos logo nos primeiros reparos.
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

        {/* Dica do Especialista */}
        <section className="mb-14">
          <div className="bg-amber-50 border-l-4 border-[#FFD700] p-6 rounded-r-xl">
            <h3 className="font-bold text-[#1a1a1a] text-lg mb-2 flex items-center gap-2">
              <Info className="text-[#854d0e]" /> Dica do Especialista na Bancada
            </h3>
            <p className="text-gray-800 text-sm sm:text-base leading-relaxed">
              Nos kits econômicos com dezenas de peças como o Platina 09250 ou Carbon 5657, guarde as brocas de vídea para parede separadas das pontas de madeira e use sempre uma bucha compatível ao diâmetro do furo para não sobrecarregar a máquina tentando corrigir folgas.
            </p>
          </div>
        </section>

        {/* Resumo Prático da Marca */}
        <section className="grid md:grid-cols-2 gap-6 mb-16">
          <div className="bg-green-50 p-6 rounded-xl border border-green-100">
            <h3 className="font-bold text-green-800 mb-3 flex items-center gap-2 text-lg">
              <Check size={20} /> Pontos Positivos da Titanium
            </h3>
            <ul className="space-y-2 text-green-800 text-sm leading-relaxed">
              <li>Excelente custo-benefício com kits completos de fábrica</li>
              <li>Ergonomia leve para usuários iniciantes e montagens rápidas</li>
              <li>Mobilidade com duas baterias no modelo Carbon 5657</li>
              <li>Compatibilidade simples com brocas e bits padrão 3/8&quot;</li>
            </ul>
          </div>
          <div className="bg-red-50 p-6 rounded-xl border border-red-100">
            <h3 className="font-bold text-red-800 mb-3 flex items-center gap-2 text-lg">
              <X size={20} /> Pontos Negativos da Titanium
            </h3>
            <ul className="space-y-2 text-red-800 text-sm leading-relaxed">
              <li>Desempenho limitado em concreto armado e alvenaria muito dura</li>
              <li>Motores não projetados para turnos profissionais contínuos</li>
              <li>Vida útil cai rapidamente se forçada acima da capacidade hobby</li>
            </ul>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 flex items-center gap-2">
            <HelpCircle className="text-[#854d0e]" /> Perguntas Frequentes Sobre a Furadeira Titanium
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
            Conclusão: A Furadeira Titanium Vale a Pena?
          </h2>
          <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
            <p className="leading-relaxed">
              Sim, para uso residencial eventual e montagens leves: a Titanium entrega kits completos por preço baixo evitando compras extras de bits, buchas e maletas.
            </p>
            <p className="leading-relaxed">
              Dentro da própria marca, a Carbon 5657 (21V com duas baterias) oferece melhor fôlego no dia a dia, a Platina 12V resolve pela organização das 300 peças e a Force Plus 500W atende quem quer energia contínua na tomada.
            </p>
            <p className="leading-relaxed">
              Já se a sua rotina envolver reformas frequentes em concreto ou uso profissional constante, vale investir nas alternativas da linha{' '}
              <a href="/melhor-furadeira-bosch/" className="text-[#FFD700] font-semibold hover:underline">
                Bosch GSB 450 RE
              </a>{' '}
              ou Black+Decker TM-500 para maior longevidade mecânica.
            </p>
          </div>
        </section>
      </div>
      <ExitIntentPopup />
    </article>
  );
};
