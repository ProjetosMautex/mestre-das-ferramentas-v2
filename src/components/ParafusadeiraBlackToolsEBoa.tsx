import React, { useState } from 'react';
import { products } from '../data/products';
import { AffiliateCard } from './AffiliateCard';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface ShowcaseRow {
  id: string;
  productId: keyof typeof products;
  name: string;
  category: string;
  score: string;
  thumbImage: string;
}

const showcaseRows: ShowcaseRow[] = [
  {
    id: 'tb-21px',
    productId: 'Parafusadeira-The-Black-Tools-TB-21PX',
    name: 'The Black Tools TB-21PX (21V)',
    category: 'Hobby / Custo-Benefício',
    score: '9.4',
    thumbImage: '/images/blog/melhor-parafusadeira/Parafusadeira-The-Black-Tools-TB-21PX.webp',
  },
  {
    id: 'bosch-gsb-183-li',
    productId: 'Bosch GSB 183-LI',
    name: 'Bosch GSB 183-LI (18V)',
    category: 'Profissional / Pesado',
    score: '9.8',
    thumbImage: '/images/blog/melhor-parafusadeira/Bosch GSB 183-LI.webp',
  },
  {
    id: 'wap-bpf-12k3',
    productId: 'parafusadeira-wap-bpf-12k3',
    name: 'WAP BPF 12K3 (12V)',
    category: 'Montagens Leves em Casa',
    score: '9.0',
    thumbImage: '/images/blog/melhor-parafusadeira/Parafusadeira WAP BPF 12K3-thumb.webp',
  },
];

const comparativeRows = [
  {
    model: 'The Black Tools TB-21PX',
    power: '21V Lítio (2 Baterias)',
    torque: 'Uso médio + impacto',
    chuck: '10 mm (3/8")',
    impact: 'Sim (mecânico)',
    ideal: 'Casa, móveis e parede comum',
  },
  {
    model: 'The Black Tools TB-12E / TB12A',
    power: '12V Lítio',
    torque: '19 Nm aprox.',
    chuck: '10 mm (3/8")',
    impact: 'Não',
    ideal: 'MDF, dobradiças e reparo leve',
  },
  {
    model: 'Bosch GSB 183-LI',
    power: '18V Lítio',
    torque: '60 Nm',
    chuck: '13 mm (1/2") metálico',
    impact: 'Sim (alto rendimento)',
    ideal: 'Obra, madeira dura e metal',
  },
  {
    model: 'WAP BPF 12K3',
    power: '12V Lítio (1,3 Ah)',
    torque: '17 Nm',
    chuck: '10 mm (3/8")',
    impact: 'Não',
    ideal: 'Apartamento e móveis planos',
  },
];

const faqItems = [
  {
    question: 'The Black Tools é a mesma coisa que Black+Decker?',
    paragraphs: [
      'Não, são duas fabricantes totalmente distintas e sem vínculo comercial entre si.',
      'A Black+Decker é uma marca norte-americana ligada ao mesmo grupo da DeWalt e da Stanley.',
      'Já a The Black Tools atua focada em ferramentas elétricas de entrada e kits completos para uso doméstico com preço acessível.',
    ],
  },
  {
    question: 'As ferramentas The Black Tools são duráveis?',
    paragraphs: [
      'Para montagem de móveis, pequenos reparos e bricolagem de fim de semana, elas entregam boa vida útil quando usadas dentro do limite técnico.',
      'O desgaste acelera se a parafusadeira for forçada todos os dias em concreto estrutural ou obras contínuas.',
      'Respeitar pausas em furos duros e usar brocas afiadas evita aquecimento excessivo das escovas e das engrenagens.',
    ],
  },
  {
    question: 'Onde encontrar assistência técnica e peças de reposição?',
    paragraphs: [
      'O atendimento de garantia e suporte da The Black Tools funciona pelos canais digitais oficiais e pelos portais de venda onde a loja atua.',
      'Antes de comprar, guarde a nota fiscal e o código exato do kit para agilizar eventual troca de bateria ou carregador.',
    ],
  },
  {
    question: 'Vale mais a pena a parafusadeira The Black Tools 12V ou a 21V?',
    paragraphs: [
      'Para quem quer uma máquina única em casa, a versão de 21V vale mais por trazer função impacto para buchas em parede.',
      'Os modelos de 12V atendem melhor quem só monta móveis em madeira e MDF e prioriza peso baixo no pulso.',
    ],
  },
  {
    question: 'A parafusadeira The Black Tools 21V fura parede?',
    paragraphs: [
      'Sim, em tijolo baiano, bloco cerâmico e reboco comum ela fura bem quando usada no modo impacto com broca de vídea de 6 mm ou 8 mm.',
      'Para colunas de concreto armado muito denso ou demolição, o correto é passar direto para o martelete elétrico.',
    ],
  },
  {
    question: 'Quantas baterias vêm no kit e preciso comprar outra?',
    paragraphs: [
      'A maioria dos kits populares da TB-21PX já acompanha duas baterias de 21V e carregador bivolt dentro da maleta.',
      'Esse formato permite trabalhar com uma bateria enquanto a reserva carrega, evitando comprar células extras logo no início.',
    ],
  },
  {
    question: 'A ferramenta vem pronta para usar?',
    paragraphs: [
      'Sim, os kits saem de fábrica com carregador, bits e brocas básicas para iniciar reparos leves assim que abrir a maleta.',
      'Faça apenas uma carga completa nas baterias antes do primeiro uso intenso para estabilizar a autonomia.',
    ],
  },
];

const CheckIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const XIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const ChevronDownIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const ChevronLeftIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polyline points="15 18 9 12 15 6" />
  </svg>
);

const ChevronRightIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const ArrowRightIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const WrenchIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  </svg>
);

const AlertTriangleIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const LightbulbIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M9 18h6" />
    <path d="M10 22h4" />
    <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
  </svg>
);

export const ParafusadeiraBlackToolsEBoa: React.FC = () => {
  const [quizAnswer, setQuizAnswer] = useState<'custo' | 'profissional' | null>(null);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const carouselProducts = [
    {
      title: 'Parafusadeira Furadeira 21V TB-21PX',
      image: '/images/blog/melhor-parafusadeira/Parafusadeira-The-Black-Tools-TB-21PX.webp',
      description: 'Modelo mais completo da linha com 21V, modo impacto para tijolo comum e duas baterias na maleta.',
      link: products['Parafusadeira-The-Black-Tools-TB-21PX']?.link || '#',
      badge: 'Recomendado',
    },
    {
      title: 'Chave de Impacto TB-21I',
      image: '/images/blog/1/Chave de Impacto The Black Tools TB-21I.webp',
      description: 'Voltada a parafusos sextavados, rodas e montagens metálicas onde o torque rotativo comum trava.',
      link: products['Chave-de-Impacto-The-Black-Tools-TB-21I']?.link || '#',
      badge: 'Torque Alto',
    },
    {
      title: 'Martelete TRM1000',
      image: '/images/blog/1/Martelete The Black Tools TRM1000.webp',
      description: 'Indicada para abrir canaletas, remover azulejo e furar vigas de concreto denso com percussão real.',
      link: products['Martelete-The-Black-Tools-TRM1000']?.link || '#',
      badge: 'Alvenaria Pesada',
    },
    {
      title: 'Plaina Elétrica BFP780',
      image: '/images/blog/1/Plaina Elétrica The Black Tools BFP780.webp',
      description: 'Acerta portas emperradas, caibros e tábuas de madeira bruta com corte contínuo.',
      link: products['Plaina-Eletrica-The-Black-Tools-BFP780']?.link || '#',
      badge: 'Marcenaria',
    },
  ];

  const activeCarousel = carouselProducts[carouselIndex];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <div className="flex-grow">
        {/* Hero Section */}
        <section className="relative bg-[#1a1a1a] text-white py-16 md:py-24 overflow-hidden">
          <img
            src="/images/blog/parafusadeira-black-tools-e-boa/parafusadeira-black-tools-e-boa.webp"
            alt="Parafusadeira The Black Tools em bancada de testes"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Review Técnico e Duelo de Marcas
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight tracking-tight text-white">
              Parafusadeira The Black Tools é Boa? Teste na Bancada vs Bosch e WAP
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Avaliamos a TB-21PX 21V, os modelos compactos de 12V e os outros equipamentos da fabricante frente à Bosch e WAP.
            </p>
            <div className="inline-flex items-center justify-center gap-3 bg-white/10 border border-white/15 px-4 py-2 rounded-full">
              <a
                href="/author/severino-torquato/"
                className="inline-flex items-center gap-2.5 text-sm font-semibold text-white hover:text-[#FFD700] transition-colors"
              >
                <img
                  src="/images/autores/severino-torquato.webp"
                  alt=""
                  aria-hidden="true"
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full object-cover border border-[#FFD700]/60"
                />
                <span>Por Severino Torquato</span>
              </a>
            </div>
          </div>
        </section>

        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Introdução direta de bancada */}
          <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-12">
            <p className="leading-relaxed">
              Se você está pesquisando ferramentas com preço acessível, certamente já esbarrou nos modelos amarelos e pretos da The Black Tools.
            </p>
            <p className="leading-relaxed">
              A dúvida que sempre chega na minha bancada é direta: essa marca realmente aguenta o tranco ou o barato sai caro?
            </p>
            <p className="leading-relaxed">
              No dia a dia com parafusadeiras e furadeiras, sei bem que números bonitos no anúncio nem sempre refletem força real na madeira ou na alvenaria.
            </p>
            <p className="leading-relaxed">
              Por isso, coloquei a linha da The Black Tools lado a lado com gigantes consolidadas como Bosch e WAP para avaliar desempenho, bateria e durabilidade.
            </p>
            <p className="leading-relaxed">
              Neste guia completo, você descobre a verdade sem rodeios para decidir se vale a pena investir na marca ou partir para outra opção.
            </p>
          </div>

          {/* Simulador Rápido */}
          <section className="mb-14 bg-[#1a1a1a] p-6 md:p-8 rounded-2xl shadow-lg border border-gray-800 text-white">
            <div className="text-center max-w-2xl mx-auto mb-6">
              <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider mb-3 inline-block">
                Simulador Rápido de Escolha
              </span>
              <h2 className="text-2xl font-bold text-white mb-2">
                Qual será o uso principal da sua nova ferramenta?
              </h2>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                Escolha o cenário mais próximo da sua rotina para evitar gastar em máquina fraca ou pesada demais.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
              <button
                type="button"
                onClick={() => setQuizAnswer('custo')}
                className={`py-4 px-5 rounded-xl font-bold border-2 transition-all text-left flex justify-between items-center ${
                  quizAnswer === 'custo'
                    ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                    : 'bg-gray-800 text-white border-gray-600 hover:border-[#FFD700]'
                }`}
              >
                <span className="flex flex-col">
                  <span className="text-base">Uso em Casa e Bricolagem</span>
                  <span className={`text-xs font-normal mt-0.5 ${quizAnswer === 'custo' ? 'text-[#1a1a1a]' : 'text-gray-300'}`}>
                    Móveis, prateleiras e reparos semanais
                  </span>
                </span>
                <ArrowRightIcon className={`w-5 h-5 shrink-0 ${quizAnswer === 'custo' ? 'text-[#1a1a1a]' : 'text-[#FFD700]'}`} />
              </button>

              <button
                type="button"
                onClick={() => setQuizAnswer('profissional')}
                className={`py-4 px-5 rounded-xl font-bold border-2 transition-all text-left flex justify-between items-center ${
                  quizAnswer === 'profissional'
                    ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                    : 'bg-gray-800 text-white border-gray-600 hover:border-[#FFD700]'
                }`}
              >
                <span className="flex flex-col">
                  <span className="text-base">Obra e Marcenaria Diária</span>
                  <span className={`text-xs font-normal mt-0.5 ${quizAnswer === 'profissional' ? 'text-[#1a1a1a]' : 'text-gray-300'}`}>
                    Carga pesada por várias horas seguidas
                  </span>
                </span>
                <ArrowRightIcon className={`w-5 h-5 shrink-0 ${quizAnswer === 'profissional' ? 'text-[#1a1a1a]' : 'text-[#FFD700]'}`} />
              </button>
            </div>

            {quizAnswer === 'custo' && (
              <div className="mt-5 p-4 rounded-xl bg-gray-800 border border-[#FFD700]/60 text-sm text-gray-200 leading-relaxed max-w-2xl mx-auto">
                A <a href="#tb-21px" className="text-[#FFD700] font-bold underline">The Black Tools TB-21PX</a> entrega duas baterias, função impacto e kit completo gastando menos que linhas industriais.
              </div>
            )}

            {quizAnswer === 'profissional' && (
              <div className="mt-5 p-4 rounded-xl bg-gray-800 border border-[#FFD700]/60 text-sm text-gray-200 leading-relaxed max-w-2xl mx-auto">
                Para jornadas de 8 horas em concreto ou madeira maciça, vale subir direto para a <a href="#bosch-gsb-183-li" className="text-[#FFD700] font-bold underline">Bosch GSB 183-LI</a> com mandril metálico de 13 mm.
              </div>
            )}
          </section>

          {/* Vitrine: Black Tools vs Gigantes (3 colunas mobile) */}
          <div className="mb-14 max-w-[850px] mx-auto bg-white p-3 rounded-2xl sm:p-6 border border-gray-200 shadow-sm">
            <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-3 text-center">
              A Verdade: Black Tools vs Gigantes
            </h2>
            <p className="text-gray-700 text-sm sm:text-base text-center mb-6 leading-relaxed">
              Comparativo direto entre o kit principal da The Black Tools e dois concorrentes fortes de Bosch e WAP.
            </p>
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
                  {showcaseRows.map((item) => {
                    const prod = products[item.productId];
                    const affiliateUrl = prod?.link || '#';
                    return (
                      <tr
                        key={item.id}
                        className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50/80 transition-colors"
                      >
                        <td className="p-2 align-middle text-center">
                          <div className="w-[45px] h-[45px] sm:w-[60px] sm:h-[60px] border border-gray-200 rounded flex items-center justify-center p-0.5 bg-white mx-auto">
                            <img
                              src={item.thumbImage}
                              alt={item.name}
                              title={item.name}
                              width={60}
                              height={60}
                              loading="lazy"
                              className="w-full h-full object-contain mix-blend-multiply"
                            />
                          </div>
                        </td>
                        <td className="p-2 align-middle text-left">
                          <a
                            href={`#${item.id}`}
                            className="text-sm sm:text-base font-bold text-[#1a1a1a] hover:text-[#854d0e] hover:underline leading-tight block"
                          >
                            {item.name}
                          </a>
                          <div className="text-[11px] text-gray-600 mt-1 md:hidden">{item.category}</div>
                          <div className="text-[11px] font-bold text-[#854d0e] mt-0.5 sm:hidden">
                            Nota: {item.score} / 10
                          </div>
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
          </div>

          {/* Tabela Comparativa Técnica (Information Gain) */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">Ficha Comparativa: 12V, 18V e 21V</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-8">
              <p className="leading-relaxed">
                Antes de entrar nos testes individuais, vale colocar as principais voltagens lado a lado para entender o que realmente muda na prática.
              </p>
              <p className="leading-relaxed">
                Confira na comparação abaixo como os modelos de 12V, 18V e 21V se comportam em torque, autonomia e tipo de uso recomendado.
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-[#1a1a1a] text-white text-xs uppercase">
                  <tr>
                    <th className="p-3 font-bold">Modelo</th>
                    <th className="p-3 font-bold">Alimentação</th>
                    <th className="p-3 font-bold">Torque</th>
                    <th className="p-3 font-bold">Mandril</th>
                    <th className="p-3 font-bold">Impacto</th>
                    <th className="p-3 font-bold">Uso Ideal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  {comparativeRows.map((row) => (
                    <tr key={row.model} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#1a1a1a] whitespace-nowrap">{row.model}</td>
                      <td className="p-3 whitespace-nowrap">{row.power}</td>
                      <td className="p-3 font-semibold text-[#854d0e] whitespace-nowrap">{row.torque}</td>
                      <td className="p-3 whitespace-nowrap">{row.chuck}</td>
                      <td className="p-3 whitespace-nowrap">{row.impact}</td>
                      <td className="p-3">{row.ideal}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Categorias Principais */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">Categorias Principais: A Linha The Black Tools em Foco</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-10">
              <p className="leading-relaxed">
                A linha da The Black Tools se divide basicamente em duas propostas bem claras para o consumidor brasileiro.
              </p>
              <p className="leading-relaxed">
                De um lado, temos opções de 21V com impacto focadas em mais força e versatilidade.
              </p>
              <p className="leading-relaxed">
                Do outro, modelos compactos de 12V ideais para montagens leves e reparos rápidos em casa.
              </p>
            </div>

            {/* 1. TB-21PX */}
            <div id="tb-21px" className="mb-16 scroll-mt-24">
              <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                1. The Black Tools TB-21PX (21V com Impacto)
              </h3>
              <div className="bg-white rounded-xl p-6 mb-6 flex justify-center border border-gray-200 shadow-sm">
                <img
                  src="/images/blog/melhor-parafusadeira/Parafusadeira-The-Black-Tools-TB-21PX.webp"
                  alt="Parafusadeira e Furadeira The Black Tools TB-21PX 21V"
                  width={800}
                  height={533}
                  className="max-h-72 object-contain mix-blend-multiply w-auto"
                  loading="lazy"
                />
              </div>

              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
                <p className="leading-relaxed">
                  A Parafusadeira e Furadeira de Impacto The Black Tools TB-21PX é o carro-chefe da marca para quem quer versatilidade em casa.
                </p>
                <p className="leading-relaxed">
                  Equipada com bateria de íons de lítio de 21V e 2Ah, entrega torque de 35 Nm, 18 ajustes e duas velocidades variáveis de até 1.400 rpm.
                </p>
                <p className="leading-relaxed">
                  Traz três modos, impacto de até 17.000 ipm, mandril rápido de 10 mm, reversão, LED, indicador de carga e empunhadura Soft Grip.
                </p>
                <p className="leading-relaxed">
                  Pesando 1,5 kg, vem com maleta, duas baterias, carregador bivolt de 2 horas, brocas, bits, soquetes, adaptadores e garantia de 180 dias para madeira, metal e plástico.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-green-50/70 p-6 rounded-xl border border-green-200">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2 text-base">
                    <CheckIcon className="w-5 h-5 text-green-700 shrink-0" /> Prós
                  </h4>
                  <ul className="space-y-2 text-green-900 text-sm sm:text-base">
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Acompanha duas baterias de 21V (2Ah) e carregador bivolt.</span></li>
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Maleta completa com brocas, bits, soquetes e adaptadores.</span></li>
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Conta com função impacto, luz LED e indicador de carga.</span></li>
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Leve (1,5 kg) e ergonômica com empunhadura Soft Grip.</span></li>
                  </ul>
                </div>
                <div className="bg-red-50/70 p-6 rounded-xl border border-red-200">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
                    <XIcon className="w-5 h-5 text-red-700 shrink-0" /> Contras
                  </h4>
                  <ul className="space-y-2 text-red-900 text-sm sm:text-base">
                    <li className="flex items-start gap-2"><span className="text-red-700 font-bold" aria-hidden="true">•</span><span>Garantia de fábrica curta de apenas 180 dias.</span></li>
                    <li className="flex items-start gap-2"><span className="text-red-700 font-bold" aria-hidden="true">•</span><span>Tempo de carregamento de 2 horas é mais lento que o de linhas profissionais.</span></li>
                  </ul>
                </div>
              </div>

              <AffiliateCard id="Parafusadeira-The-Black-Tools-TB-21PX" />
            </div>

            {/* 2 & 3. TB-12E e TB12A */}
            <div id="tb-12v" className="mb-16 scroll-mt-24">
              <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                2. Parafusadeiras The Black Tools TB-12E e TB12A (12V)
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="rounded-xl border border-gray-200 bg-white p-5 flex flex-col items-center shadow-sm">
                  <img
                    src="/images/blog/melhor-parafusadeira/Parafusadeira-e-furadeira-The-Black-Tools-TB-12E.webp"
                    alt="Parafusadeira e Furadeira The Black Tools TB-12E 12V"
                    width={800}
                    height={533}
                    loading="lazy"
                    className="w-full h-48 object-contain mix-blend-multiply mb-4"
                  />
                  <h4 className="font-bold text-[#1a1a1a] text-base mb-3 text-center">The Black Tools TB-12E (12V)</h4>
                  <a
                    href={products['Parafusadeira-e-furadeira-The-Black-Tools-TB-12E']?.link || '#'}
                    target="_blank"
                    rel="noopener noreferrer sponsored nofollow"
                    className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] font-bold no-underline text-sm py-2.5 px-6 rounded-lg text-center w-full transition-colors"
                  >
                    Ver Preço TB-12E
                  </a>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-5 flex flex-col items-center shadow-sm">
                  <img
                    src="/images/blog/melhor-parafusadeira/Parafusadeira-e-furadeira-The-Black-Tools-TB12A.webp"
                    alt="Parafusadeira e Furadeira The Black Tools TB12A 12V"
                    width={800}
                    height={533}
                    loading="lazy"
                    className="w-full h-48 object-contain mix-blend-multiply mb-4"
                  />
                  <h4 className="font-bold text-[#1a1a1a] text-base mb-3 text-center">The Black Tools TB12A (12V)</h4>
                  <a
                    href={products['Parafusadeira-e-furadeira-The-Black-Tools-TB12A']?.link || '#'}
                    target="_blank"
                    rel="noopener noreferrer sponsored nofollow"
                    className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] font-bold no-underline text-sm py-2.5 px-6 rounded-lg text-center w-full transition-colors"
                  >
                    Ver Preço TB12A
                  </a>
                </div>
              </div>

              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
                <p className="leading-relaxed">
                  Na linha 12V de 1,3Ah, a The Black Tools traz duas opções sem impacto com mandril rápido de 10 mm, LED e reversão.
                </p>
                <p className="leading-relaxed">
                  A TB-12E entrega 28 Nm de torque, duas velocidades de até 1.350 rpm, 18+1 ajustes, Soft Grip e recarga em 1 hora.
                </p>
                <p className="leading-relaxed">
                  Pesando 1 kg, vem com maleta, brocas e bits, furando até 25 mm em madeira e 10 mm em aço.
                </p>
                <p className="leading-relaxed">
                  Já a TB12A pesa 1,09 kg e traz 19 Nm, até 350 rpm, um bit PH2, recarga em 2 horas e 180 dias de garantia.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-green-50/70 p-6 rounded-xl border border-green-200">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2 text-base">
                    <CheckIcon className="w-5 h-5 text-green-700 shrink-0" /> Prós
                  </h4>
                  <ul className="space-y-2 text-green-900 text-sm sm:text-base">
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Leves (cerca de 1 kg) e muito práticas para montar móveis e pequenos reparos.</span></li>
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>A TB-12E oferece duas velocidades, maleta com acessórios e recarga rápida de 1 hora.</span></li>
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Ambas contam com mandril de aperto rápido de 10 mm e iluminação LED.</span></li>
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Ótimo custo-benefício para tarefas domésticas leves.</span></li>
                  </ul>
                </div>
                <div className="bg-red-50/70 p-6 rounded-xl border border-red-200">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
                    <XIcon className="w-5 h-5 text-red-700 shrink-0" /> Contras
                  </h4>
                  <ul className="space-y-2 text-red-900 text-sm sm:text-base">
                    <li className="flex items-start gap-2"><span className="text-red-700 font-bold" aria-hidden="true">•</span><span>Não possuem função impacto para perfurações em alvenaria.</span></li>
                    <li className="flex items-start gap-2"><span className="text-red-700 font-bold" aria-hidden="true">•</span><span>Acompanham apenas uma bateria de 1,3Ah no kit.</span></li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <BunnerDoMeio />

          {/* Força Pesada - Outros equipamentos Black Tools (sem Lixadeira) */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">Se o projeto pedir força pesada…</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-10">
              <p className="leading-relaxed">
                Quando a parafusadeira chega ao limite, forçar o serviço só vai queimar o motor.
              </p>
              <p className="leading-relaxed">
                Para cortes, demolição em concreto, aperto pesado ou madeira, a The Black Tools também tem máquinas específicas.
              </p>
              <p className="leading-relaxed">
                Veja a seguir se esses modelos mais robustos dão conta do recado na prática.
              </p>
            </div>

            {/* Esmerilhadeira */}
            <div className="mb-14">
              <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                Esmerilhadeira The Black Tools é boa?
              </h3>
              <div className="bg-white rounded-xl p-6 mb-6 flex justify-center border border-gray-200 shadow-sm">
                <img
                  src="/images/blog/1/Esmerilhadeira The Black Tools é boa.webp"
                  alt="Esmerilhadeira The Black Tools"
                  width={800}
                  height={533}
                  className="max-h-72 object-contain mix-blend-multiply w-auto"
                  loading="lazy"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
                <p className="leading-relaxed">
                  A Esmerilhadeira Angular a Bateria The Black Tools TCA21B surpreende por trazer motor Brushless e boa mobilidade sem fio.
                </p>
                <p className="leading-relaxed">
                  Com bateria de 21V (4.000 mAh anunciados), oferece regulagem até 9.000 rpm e aceita discos de 115 mm e 125 mm.
                </p>
                <p className="leading-relaxed">
                  Indicada para cortes, desbastes e acabamento em metais — nunca em madeira —, traz proteção contra sobrecarga, indicador de carga, protetor e cabo lateral.
                </p>
                <p className="leading-relaxed">
                  Acompanha bateria, carregador bivolt e 180 dias de garantia.
                </p>
              </div>
              <AffiliateCard id="Esmerilhadeira-The-Black-Tools" />
            </div>

            {/* Martelete TRM1000 */}
            <div className="mb-14">
              <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                Martelete The Black Tools TRM1000
              </h3>
              <div className="bg-white rounded-xl p-6 mb-6 flex justify-center border border-gray-200 shadow-sm">
                <img
                  src="/images/blog/1/Martelete The Black Tools TRM1000.webp"
                  alt="Martelete The Black Tools TRM1000"
                  width={800}
                  height={533}
                  className="max-h-72 object-contain mix-blend-multiply w-auto"
                  loading="lazy"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
                <p className="leading-relaxed">
                  O Martelete Perfurador Rompedor The Black Tools TRM1000 entrega motor de 1.000 W, encaixe SDS Plus e 5 joules de força para concreto e demolições em reformas.
                </p>
                <p className="leading-relaxed">
                  Com fio em 110 V, atinge até 1.000 rpm e 4.250 impactos por minuto, trazendo embreagem de segurança e três modos: furar, percutir e cinzelar.
                </p>
                <p className="leading-relaxed">
                  O kit acompanha maleta, três brocas, ponteira, talhadeira, graxa lubrificante, manual e 180 dias de garantia.
                </p>
              </div>
              <AffiliateCard id="Martelete-The-Black-Tools-TRM1000" />
            </div>

            {/* Chave de Impacto TB-21I */}
            <div className="mb-14">
              <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                Chave de Impacto The Black Tools TB-21I
              </h3>
              <div className="bg-white rounded-xl p-6 mb-6 flex justify-center border border-gray-200 shadow-sm">
                <img
                  src="/images/blog/1/Chave de Impacto The Black Tools TB-21I.webp"
                  alt="Chave de Impacto The Black Tools TB-21I"
                  width={800}
                  height={533}
                  className="max-h-72 object-contain mix-blend-multiply w-auto"
                  loading="lazy"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
                <p className="leading-relaxed">
                  A Chave de Impacto The Black Tools TB-21I traz motor brushless, bateria 21V de 4,0Ah e encaixe de 1/2&quot; para porcas, parafusos e troca de rodas.
                </p>
                <p className="leading-relaxed">
                  Com torque declarado de 430 Nm, oferece duas velocidades até 2.400 rpm, 3.000 ipm, reversão, LED e empunhadura emborrachada.
                </p>
                <p className="leading-relaxed">
                  Pesando 2,8 kg, acompanha maleta, bateria, carregador bivolt, adaptador, quatro soquetes (17 a 22 mm) e 180 dias de garantia.
                </p>
              </div>
              <AffiliateCard id="Chave-de-Impacto-The-Black-Tools-TB-21I" />
            </div>

            {/* Plaina Elétrica BFP780 */}
            <div className="mb-14">
              <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                Plaina Elétrica The Black Tools BFP780
              </h3>
              <div className="bg-white rounded-xl p-6 mb-6 flex justify-center border border-gray-200 shadow-sm">
                <img
                  src="/images/blog/1/Plaina Elétrica The Black Tools BFP780.webp"
                  alt="Plaina Elétrica The Black Tools BFP780"
                  width={800}
                  height={533}
                  className="max-h-72 object-contain mix-blend-multiply w-auto"
                  loading="lazy"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
                <p className="leading-relaxed">
                  A Plaina Elétrica The Black Tools BFP780 entrega motor de 780W e 16.500 rpm para desbastar, aplainar e fazer rebaixos em madeira.
                </p>
                <p className="leading-relaxed">
                  Com estrutura 100% rolamentada e empunhadura ergonômica, traz corte de 82 mm, profundidade ajustável de 0 a 2 mm e rebaixo até 20 mm.
                </p>
                <p className="leading-relaxed">
                  Com fio em 127V ou 220V, acompanha guia lateral, chave fixa e escovas de carvão.
                </p>
              </div>
              <AffiliateCard id="Plaina-Eletrica-The-Black-Tools-BFP780" />
            </div>

            {/* Carrossel Equipamentos em Destaque */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm">
              <h3 className="text-2xl font-bold text-[#1a1a1a] mb-2 text-center">Equipamentos em Destaque</h3>
              <p className="text-gray-600 text-sm sm:text-base text-center max-w-2xl mx-auto mb-6 leading-relaxed">
                Navegue entre os principais aparelhos do catálogo compartilhando bateria ou foco em oficina residencial.
              </p>

              <div className="flex flex-col md:flex-row items-center gap-6 bg-gray-50 p-5 rounded-xl border border-gray-200">
                <div className="w-full md:w-1/2 bg-white rounded-xl p-4 flex justify-center border border-gray-200">
                  <img
                    src={activeCarousel.image}
                    alt={activeCarousel.title}
                    width={800}
                    height={533}
                    loading="lazy"
                    className="max-h-56 w-auto object-contain mix-blend-multiply"
                  />
                </div>
                <div className="w-full md:w-1/2 space-y-4">
                  <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-3 py-1 rounded-full">
                    {activeCarousel.badge}
                  </span>
                  <h4 className="text-xl font-bold text-[#1a1a1a]">{activeCarousel.title}</h4>
                  <p className="text-gray-700 text-sm sm:text-base leading-relaxed">{activeCarousel.description}</p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={activeCarousel.link}
                      target="_blank"
                      rel="noopener noreferrer sponsored nofollow"
                      className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] font-bold text-sm px-6 py-3 rounded-lg transition-colors"
                    >
                      Ver Preço
                    </a>
                    <div className="flex items-center gap-2 ml-auto">
                      <button
                        type="button"
                        onClick={() =>
                          setCarouselIndex((prev) => (prev === 0 ? carouselProducts.length - 1 : prev - 1))
                        }
                        aria-label="Equipamento anterior"
                        className="p-2.5 rounded-lg border border-gray-300 bg-white hover:bg-gray-100 text-[#1a1a1a]"
                      >
                        <ChevronLeftIcon className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setCarouselIndex((prev) => (prev === carouselProducts.length - 1 ? 0 : prev + 1))
                        }
                        aria-label="Próximo equipamento"
                        className="p-2.5 rounded-lg border border-gray-300 bg-white hover:bg-gray-100 text-[#1a1a1a]"
                      >
                        <ChevronRightIcon className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Confiabilidade & Pós-venda */}
          <section className="mb-14 space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">A The Black Tools é confiável? Olhe os números</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Antes de investir em uma marca econômica, sempre olho além da ficha técnica e das promessas de anúncio.
                </p>
                <p className="leading-relaxed">
                  No Brasil, a The Black Tools cresceu rápido com alto volume de vendas e boas notas nos marketplaces.
                </p>
                <p className="leading-relaxed">
                  Mas, para saber se ela responde quando a máquina falha, precisamos olhar os números reais de pós-venda.
                </p>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Histórico no Reclame Aqui e Pós-Venda</h3>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  No Reclame Aqui, a The Black Tools mantém um histórico positivo, com alto índice de respostas e resolução de problemas.
                </p>
                <p className="leading-relaxed">
                  Mesmo sendo uma marca econômica, o pós-venda costuma atender bem acionamentos de garantia, trocas e suporte.
                </p>
                <p className="leading-relaxed">
                  Isso traz mais segurança na hora da compra.
                </p>
              </div>
            </div>
          </section>

          {/* Alvenaria, Bateria e Especificações */}
          <section className="mb-14 space-y-10">
            <div>
              <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">Desempenho na Prática: Alvenaria e Concreto</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Na prática, a The Black Tools 21V com impacto fura tijolo baiano, reboco e paredes comuns sem grandes sustos.
                </p>
                <p className="leading-relaxed">
                  Para instalar suportes, cortinas e prateleiras com buchas de 6 mm ou 8 mm, ela resolve bem usando uma boa{' '}
                  <a href="/o-que-e-broca-de-videa/" className="text-[#854d0e] font-semibold hover:underline">
                    broca de vídea
                  </a>
                  .
                </p>
                <p className="leading-relaxed">
                  Porém, quando encontra concreto estrutural, vigas ou colunas muito duras, a limitação aparece rápido e o motor perde fôlego.
                </p>
                <p className="leading-relaxed">
                  Para esses serviços mais pesados, o caminho certo é usar um{' '}
                  <a href="/qual-a-diferenca-entre-furadeira-de-impacto-e-martelete/" className="text-[#854d0e] font-semibold hover:underline">
                    martelete
                  </a>
                  .
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">A Bateria e as Especificações Traduzidas</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
                <p className="leading-relaxed">
                  Muitos compradores se confundem com números como 21V, 2Ah e 35 Nm ao escolher uma parafusadeira.
                </p>
                <p className="leading-relaxed">
                  Na prática, esses dados mostram a autonomia da bateria e a força real que a máquina entrega no aperto.
                </p>
                <p className="leading-relaxed">
                  Veja abaixo o que cada número realmente significa na sua bancada.
                </p>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-4">Especificações Traduzidas para a Bancada</h3>
                <ul className="space-y-3 text-gray-700 text-sm sm:text-base">
                  <li className="flex items-start gap-2.5">
                    <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                    <span>
                      <a href="/qual-o-melhor-mandril-1-2-ou-3-8/" className="text-[#854d0e] font-semibold hover:underline">
                        Mandril de 10 mm (3/8&quot;)
                      </a>
                      : aceita as brocas domésticas mais usadas em casa e pontas hexagonais padrão.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                    <span>Rotação até 1.400 RPM: garante avanço ágil em madeira sem queimar o corte.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                    <span>Anel de controle de torque: desarma o aperto antes de espanar o parafuso ou rachar o MDF.</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Balanço Final: Prós e Contras da Marca */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6 text-center">O Balanço Final: Vantagens e Limitações</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-green-50/70 p-6 rounded-2xl border border-green-200">
                <h3 className="font-bold text-green-900 text-lg mb-4 flex items-center gap-2">
                  <CheckIcon className="w-5 h-5 text-green-700 shrink-0" /> O que Convence (Prós)
                </h3>
                <ul className="space-y-2.5 text-green-900 text-sm sm:text-base">
                  <li className="flex items-start gap-2"><span className="font-bold" aria-hidden="true">•</span><span>Excelente custo-benefício para uso doméstico, montagem de móveis e pequenos reparos.</span></li>
                  <li className="flex items-start gap-2"><span className="font-bold" aria-hidden="true">•</span><span>Kits completos com maleta, acessórios básicos e, na linha 21V, duas baterias inclusas.</span></li>
                  <li className="flex items-start gap-2"><span className="font-bold" aria-hidden="true">•</span><span>Boa ergonomia, peso equilibrado, iluminação LED e empunhadura emborrachada Soft Grip.</span></li>
                  <li className="flex items-start gap-2"><span className="font-bold" aria-hidden="true">•</span><span>Desempenho honesto em madeira, MDF, metais finos e paredes de tijolo comum ou reboco.</span></li>
                  <li className="flex items-start gap-2"><span className="font-bold" aria-hidden="true">•</span><span>Pós-venda e índice de resolução bem avaliados no Reclame Aqui dentro da categoria econômica.</span></li>
                </ul>
              </div>

              <div className="bg-red-50/70 p-6 rounded-2xl border border-red-200">
                <h3 className="font-bold text-red-900 text-lg mb-4 flex items-center gap-2">
                  <XIcon className="w-5 h-5 text-red-700 shrink-0" /> Limitações Críticas (Contras)
                </h3>
                <ul className="space-y-2.5 text-red-900 text-sm sm:text-base">
                  <li className="flex items-start gap-2"><span className="font-bold" aria-hidden="true">•</span><span>Garantia de fábrica curta (180 dias), abaixo do padrão de 12 meses ou mais das grandes marcas.</span></li>
                  <li className="flex items-start gap-2"><span className="font-bold" aria-hidden="true">•</span><span>Não foi feita para rotina profissional pesada nem para furar concreto estrutural ou vigas.</span></li>
                  <li className="flex items-start gap-2"><span className="font-bold" aria-hidden="true">•</span><span>Os bits e brocas que acompanham a maleta são simples e desgastam rápido sob esforço.</span></li>
                  <li className="flex items-start gap-2"><span className="font-bold" aria-hidden="true">•</span><span>Tempo de carregamento mais lento em vários modelos (até 2 horas) e rede física de assistência menor que a de gigantes como Bosch e Makita.</span></li>
                </ul>
              </div>
            </div>
          </section>

          {/* Alternativas Importantes: Bosch e WAP */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">Procurando outras saídas? Alternativas Importantes</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-10">
              <p className="leading-relaxed">
                Se as limitações da The Black Tools acenderam um alerta para o seu tipo de projeto, vale olhar para alternativas mais consolidadas no mercado.
              </p>
              <p className="leading-relaxed">
                Dependendo do seu orçamento e da frequência de uso, marcas tradicionais entregam mais garantia, precisão e ampla rede de assistência técnica.
              </p>
              <p className="leading-relaxed">
                A seguir, destaco duas opções certeiras da{' '}
                <a href="/melhor-parafusadeira-bosch/" className="text-[#854d0e] font-semibold hover:underline">
                  Bosch
                </a>{' '}
                e da{' '}
                <a href="/parafusadeira-wap-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                  WAP
                </a>{' '}
                para perfis diferentes.
              </p>
            </div>

            {/* Bosch GSB 183-LI */}
            <div id="bosch-gsb-183-li" className="mb-16 scroll-mt-24">
              <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                Bosch GSB 183-LI (18V Profissional)
              </h3>
              <div className="bg-white rounded-xl p-6 mb-6 flex justify-center border border-gray-200 shadow-sm">
                <img
                  src="/images/blog/melhor-parafusadeira/Bosch GSB 183-LI.webp"
                  alt="Furadeira e Parafusadeira de Impacto Bosch GSB 183-LI 18V"
                  width={800}
                  height={533}
                  className="max-h-72 object-contain mix-blend-multiply w-auto"
                  loading="lazy"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
                <p className="leading-relaxed">
                  A Bosch GSB 183-LI é a escolha certa para quem precisa de força profissional e alta durabilidade.
                </p>
                <p className="leading-relaxed">
                  Com bateria 18V de 2,0Ah, entrega 60 Nm de torque, duas velocidades até 1.650 rpm, LED e função impacto.
                </p>
                <p className="leading-relaxed">
                  Seu mandril metálico rápido de 13 mm perfura madeira (35 mm), aço (10 mm) e alvenaria.
                </p>
                <p className="leading-relaxed">
                  Acompanha maleta, carregador bivolt GAL 18V-20, uma bateria e 1 ano de garantia.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-green-50/70 p-6 rounded-xl border border-green-200">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2 text-base">
                    <CheckIcon className="w-5 h-5 text-green-700 shrink-0" /> Prós
                  </h4>
                  <ul className="space-y-2 text-green-900 text-sm sm:text-base">
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Alto torque de 60 Nm e rotação de até 1.650 rpm para serviços exigentes.</span></li>
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Mandril metálico de aperto rápido de 13 mm, muito mais resistente que os de plástico.</span></li>
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Garantia de 1 ano e ampla rede de assistência técnica Bosch no Brasil.</span></li>
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Acompanha maleta de transporte e carregador bivolt GAL 18V-20.</span></li>
                  </ul>
                </div>
                <div className="bg-red-50/70 p-6 rounded-xl border border-red-200">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
                    <XIcon className="w-5 h-5 text-red-700 shrink-0" /> Contras
                  </h4>
                  <ul className="space-y-2 text-red-900 text-sm sm:text-base">
                    <li className="flex items-start gap-2"><span className="text-red-700 font-bold" aria-hidden="true">•</span><span>Acompanha apenas uma bateria de 2,0Ah no kit.</span></li>
                    <li className="flex items-start gap-2"><span className="text-red-700 font-bold" aria-hidden="true">•</span><span>Investimento bem mais alto que o de modelos econômicos.</span></li>
                  </ul>
                </div>
              </div>
              <AffiliateCard id="Bosch GSB 183-LI" />
            </div>

            {/* WAP BPF 12K3 */}
            <div id="wap-bpf-12k3" className="mb-12 scroll-mt-24">
              <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                WAP BPF 12K3 (12V Compacta)
              </h3>
              <div className="bg-white rounded-xl p-6 mb-6 flex justify-center border border-gray-200 shadow-sm">
                <img
                  src="/images/blog/melhor-parafusadeira/Parafusadeira WAP BPF 12K3.webp"
                  alt="Parafusadeira e Furadeira WAP BPF 12K3 12V"
                  width={800}
                  height={533}
                  className="max-h-72 object-contain mix-blend-multiply w-auto"
                  loading="lazy"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
                <p className="leading-relaxed">
                  A WAP BPF 12K3 é uma alternativa compacta e confiável para reparos domésticos de baixa ou média dificuldade.
                </p>
                <p className="leading-relaxed">
                  Com bateria de lítio 12V, entrega 17 Nm de torque, até 740 rpm e mandril de aperto rápido de 10 mm para parafusar e furar.
                </p>
                <p className="leading-relaxed">
                  Pesando cerca de 1,1 kg, acompanha maleta, bateria, carregador, bits e brocas.
                </p>
                <p className="leading-relaxed">
                  Porém, o anúncio não informa amperagem, tempo de recarga nem a quantidade exata de acessórios.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-green-50/70 p-6 rounded-xl border border-green-200">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2 text-base">
                    <CheckIcon className="w-5 h-5 text-green-700 shrink-0" /> Prós
                  </h4>
                  <ul className="space-y-2 text-green-900 text-sm sm:text-base">
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Estrutura bem compacta e leve (cerca de 1,1 kg), fácil de manusear.</span></li>
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Acompanha maleta, bateria, carregador, bits e brocas prontos para uso.</span></li>
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Mandril de aperto rápido de 10 mm facilita a troca de acessórios.</span></li>
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Ótima opção de marca tradicional para montagens e pequenos reparos em casa.</span></li>
                  </ul>
                </div>
                <div className="bg-red-50/70 p-6 rounded-xl border border-red-200">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
                    <XIcon className="w-5 h-5 text-red-700 shrink-0" /> Contras
                  </h4>
                  <ul className="space-y-2 text-red-900 text-sm sm:text-base">
                    <li className="flex items-start gap-2"><span className="text-red-700 font-bold" aria-hidden="true">•</span><span>Torque de 17 Nm e rotação de 740 rpm limitam o uso a tarefas leves.</span></li>
                    <li className="flex items-start gap-2"><span className="text-red-700 font-bold" aria-hidden="true">•</span><span>O anúncio não informa a capacidade da bateria (Ah) nem o tempo de recarga.</span></li>
                  </ul>
                </div>
              </div>
              <AffiliateCard id="parafusadeira-wap-bpf-12k3" />
            </div>
          </section>

          {/* Cross-Sell */}
          <div className="my-16 p-6 md:p-8 bg-gray-100 rounded-2xl border border-gray-200">
            <h2 className="text-2xl font-bold text-center text-[#1a1a1a] mb-3">
              Turbine o Kit com Acessórios Mais Resistentes
            </h2>
            <div className="space-y-3 text-gray-700 text-center max-w-2xl mx-auto mb-8 leading-relaxed">
              <p className="leading-relaxed">
                As brocas e pontas que vêm nos kits econômicos servem para testes iniciais, mas desgastam rápido em madeira dura ou tijolo.
              </p>
              <p className="leading-relaxed">
                Garanta furos limpos escolhendo um{' '}
                <a href="/melhor-jogo-de-brocas/" className="text-[#854d0e] font-semibold hover:underline">
                  jogo de brocas durável
                </a>{' '}
                e{' '}
                <a href="/melhor-bits-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  bits de aço resistente
                </a>{' '}
                para não espanar parafusos.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow text-center flex flex-col items-center">
                <div className="h-24 flex items-center justify-center mb-4">
                  <img
                    src="/images/blog/melhor-furadeira/Kit-de-Pontas-para-Parafusar-Mini-X-Line-com-25-Pecas-｜-2-607-017-400.webp"
                    alt="Kit de Pontas Bosch Mini X-Line 25 Peças"
                    width={200}
                    height={200}
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  Não Espana Fenda
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Kit de Pontas Bosch 25 Peças</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Pontas endurecidas e extensor magnético muito acima dos bits de entrada.
                </p>
                <a
                  href={products['BOSCH Kit de Pontas para Parafusar Mini X-Line com 25 Peças ｜ 2 607 017 400']?.link || '#'}
                  target="_blank"
                  rel="noopener noreferrer sponsored nofollow"
                  className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-sm font-bold px-5 py-2.5 rounded-lg transition-colors mt-auto w-full"
                >
                  Ver Preço
                </a>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow text-center flex flex-col items-center">
                <div className="h-24 flex items-center justify-center mb-4">
                  <img
                    src="/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Brocas-mistas-15-psecas-Bosch.webp"
                    alt="Jogo de Brocas Mistas Bosch 15 Peças"
                    width={200}
                    height={200}
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  Madeira, Metal e Parede
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Jogo de Brocas Mistas 15 Peças Bosch</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Brocas de vídea e aço rápido que não forçam a embreagem da parafusadeira.
                </p>
                <a
                  href={products['Jogo de Brocas mistas 15 peças – Bosch']?.link || '#'}
                  target="_blank"
                  rel="noopener noreferrer sponsored nofollow"
                  className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-sm font-bold px-5 py-2.5 rounded-lg transition-colors mt-auto w-full"
                >
                  Ver Preço
                </a>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow text-center flex flex-col items-center">
                <div className="h-24 flex items-center justify-center mb-4">
                  <img
                    src="/images/blog/1/Óculos de proteção incolor segurança epi supermedy.webp"
                    alt="Óculos de proteção incolor"
                    width={200}
                    height={200}
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  EPI Obrigatório
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Óculos de Proteção Incolor</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Protege os olhos contra cavacos ao furar paredes, madeira ou usar esmerilhadeira.
                </p>
                <a
                  href={products['Óculos de proteção']?.link || '#'}
                  target="_blank"
                  rel="noopener noreferrer sponsored nofollow"
                  className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-sm font-bold px-5 py-2.5 rounded-lg transition-colors mt-auto w-full"
                >
                  Ver Preço
                </a>
              </div>
            </div>
          </div>

          {/* Erros Comuns + Dica Prática do Especialista (Information Gain) */}
          <section className="mt-14 space-y-8">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2.5">
                <AlertTriangleIcon className="w-6 h-6 text-[#854d0e] shrink-0" />
                <span>Erros que Reduzem a Vida Útil da Parafusadeira Econômica</span>
              </h2>
              <ul className="space-y-3 text-gray-700 text-sm sm:text-base">
                <li className="flex items-start gap-2.5">
                  <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>
                    Usar a marcha rápida (2) para puxar parafusos longos em caibros aquece o motor com escovas em segundos.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>
                    Insistir com a TB-21PX em coluna de concreto estrutural em vez de usar martelete gasta a engrenagem de impacto cedo.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>
                    Guardar a bateria totalmente zerada dentro da maleta por meses reduz a capacidade de carga das células de lítio.
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-yellow-50 border-l-4 border-[#FFD700] rounded-r-2xl p-6 md:p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <img
                  src="/images/autores/severino-torquato.webp"
                  alt="Severino Torquato, especialista em ferramentas elétricas"
                  width={128}
                  height={128}
                  loading="lazy"
                  className="w-20 h-20 rounded-full object-cover border-2 border-[#FFD700] shrink-0"
                />
                <div className="space-y-3">
                  <h2 className="text-xl font-bold text-[#1a1a1a] flex items-center gap-2">
                    <LightbulbIcon className="w-5 h-5 text-[#854d0e] shrink-0" />
                    <span>Dica Prática do Especialista na Bancada</span>
                  </h2>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Quem compra a The Black Tools TB-21PX para uso residencial aproveita o melhor do kit ao investir junto em um jogo básico de brocas de vídea e bits de marca reconhecida.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Com ponta boa furando sem patinar, a máquina trabalha leve e dura anos sem sofrer sobrecarga no motor.
                  </p>
                  <p className="text-xs text-[#713f12] font-semibold">
                    Assinado por{' '}
                    <a href="/author/severino-torquato/" className="underline hover:text-[#1a1a1a]">
                      Severino Torquato
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </section>

          <BunnerDoMeio />

          {/* FAQ Acordeão */}
          <section className="my-16">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-8 text-center">Dúvidas Comuns antes da Compra (FAQ)</h2>
            <div className="space-y-4">
              {faqItems.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors"
                    >
                      <span className="flex items-center gap-3 font-bold text-[#1a1a1a] text-base sm:text-lg">
                        <span className="w-7 h-7 rounded-full bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <span>{item.question}</span>
                      </span>
                      <ChevronDownIcon
                        className={`w-5 h-5 text-gray-600 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-gray-100 space-y-3 text-gray-700 leading-relaxed text-sm sm:text-base">
                        {item.paragraphs.map((p, pIdx) => (
                          <p key={pIdx} className="leading-relaxed">
                            {p}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Veredito Final */}
          <section className="mt-14 bg-[#1a1a1a] text-white p-8 md:p-10 rounded-2xl shadow-lg text-center">
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#FFD700] mb-5">
              O Veredito Final: Afinal, Vale a Pena?
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg max-w-3xl mx-auto mb-8 text-left">
              <p className="leading-relaxed">
                A resposta curta é sim: a The Black Tools vale a pena se você respeitar seus limites.
              </p>
              <p className="leading-relaxed">
                Para montar móveis, fazer reparos domésticos e furar paredes comuns gastando pouco, a TB-21PX e a linha 12V entregam excelente custo-benefício.
              </p>
              <p className="leading-relaxed">
                Porém, se você precisa de uso profissional pesado, concreto duro ou garantia maior, vá direto de Bosch.
              </p>
              <p className="leading-relaxed">
                Já para reparos leves com uma marca consolidada no Brasil, a WAP é a escolha mais segura.
              </p>
            </div>

            <a
              href={products['Parafusadeira-The-Black-Tools-TB-21PX']?.link || '#'}
              target="_blank"
              rel="noopener noreferrer sponsored nofollow"
              className="inline-flex items-center justify-center gap-3 bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] font-extrabold px-8 md:px-12 py-4 rounded-xl text-base md:text-lg transition-colors shadow-md no-underline"
            >
              VER PREÇO DO KIT THE BLACK TOOLS 21V <ArrowRightIcon className="w-5 h-5" />
            </a>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
