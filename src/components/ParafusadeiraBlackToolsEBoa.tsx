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
              Quem precisa montar móveis de MDF, instalar suportes na parede e resolver manutenções em casa sempre esbarra na mesma dúvida entre pagar mais caro por uma marca industrial ou apostar em um kit econômico.
            </p>
            <p className="leading-relaxed">
              Os kits da The Black Tools ganharam espaço justamente por entregar duas baterias, maleta rígida e função impacto cobrando bem menos que linhas profissionais tradicionais.
            </p>
            <p className="leading-relaxed">
              Para saber se a parafusadeira The Black Tools é boa na prática, separamos onde o conjunto de 21V e os modelos de 12V funcionam bem e onde ficam atrás de Bosch e WAP.
            </p>
            <p className="leading-relaxed">
              Se você quiser comparar essa linha com outras marcas populares antes de decidir, veja também nosso ranking completo de{' '}
              <a href="/melhor-parafusadeira-custo-beneficio/" className="text-[#854d0e] font-semibold hover:underline">
                parafusadeira custo-benefício
              </a>
              .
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
                Enquanto marcas industriais cobram por engrenagens de alta resistência e baterias intercambiáveis de longa vida, a The Black Tools foca em kits prontos para o lar.
              </p>
              <p className="leading-relaxed">
                Para entender melhor essa diferença de categoria por voltagem, vale consultar nosso comparativo sobre{' '}
                <a href="/qual-a-melhor-parafusadeira-12v-ou-20v/" className="text-[#854d0e] font-semibold hover:underline">
                  parafusadeira 12V ou 20V
                </a>
                .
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
                A estratégia da marca gira em torno de maletas com acessórios completos para quem quer resolver manutenções em casa sem gastar com peças avulsas.
              </p>
              <p className="leading-relaxed">
                Abaixo detalhamos primeiro as parafusadeiras de 21V e 12V e depois as ferramentas mais pesadas da mesma marca para reforma e oficina.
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
                  A TB-21PX é o carro-chefe da marca para uso residencial porque combina 21V de força, modo impacto mecânico e duas baterias na mesma maleta.
                </p>
                <p className="leading-relaxed">
                  Em madeiras densas e na furação ocasional de paredes de tijolo, o modo impacto economiza esforço físico e evita travamentos comuns de modelos simples de 12V.
                </p>
                <p className="leading-relaxed">
                  O pacote também acompanha soquetes, brocas e bits básicos que ajudam a iniciar montagens imediatamente sem correr até a ferragem.
                </p>
                <p className="leading-relaxed">
                  Tenha apenas cuidado com furos seguidos em paredes muito duras porque o motor usa escovas de carvão e esquenta se for exigido sem pausas.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-green-50/70 p-6 rounded-xl border border-green-200">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2 text-base">
                    <CheckIcon className="w-5 h-5 text-green-700 shrink-0" /> Prós
                  </h4>
                  <ul className="space-y-2 text-green-900 text-sm sm:text-base">
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Kit completo com maleta, bits, brocas e soquetes</span></li>
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Duas baterias de 21V inclusas na caixa</span></li>
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Bom torque para madeira e montagens domésticas</span></li>
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Função impacto funcional para tijolo comum</span></li>
                  </ul>
                </div>
                <div className="bg-red-50/70 p-6 rounded-xl border border-red-200">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
                    <XIcon className="w-5 h-5 text-red-700 shrink-0" /> Contras
                  </h4>
                  <ul className="space-y-2 text-red-900 text-sm sm:text-base">
                    <li className="flex items-start gap-2"><span className="text-red-700 font-bold" aria-hidden="true">•</span><span>Motor com escovas tem menor durabilidade que linhas brushless</span></li>
                    <li className="flex items-start gap-2"><span className="text-red-700 font-bold" aria-hidden="true">•</span><span>Corpo mais pesado no punho que modelos de 12V</span></li>
                  </ul>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="bg-yellow-50/70 border border-[#FFD700]/60 rounded-xl p-4">
                  <h4 className="font-bold text-[#713f12] text-sm uppercase tracking-wide mb-1.5">Quando Vale a Pena</h4>
                  <p className="text-gray-800 text-sm leading-relaxed">
                    Para quem precisa de uma máquina única em casa que monte móveis e também fure parede comum de tijolo nos fins de semana.
                  </p>
                </div>
                <div className="bg-gray-100 border border-gray-200 rounded-xl p-4">
                  <h4 className="font-bold text-[#1a1a1a] text-sm uppercase tracking-wide mb-1.5">Quando Evitar</h4>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Se você trabalha diariamente em obra pesada furando vigas de concreto armado.
                  </p>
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
                  Quando o foco está na montagem de móveis ou reparos rápidos em apartamento, as versões de 12V (TB-12E e TB12A) ganham vantagem pela leveza próxima de 1 kg.
                </p>
                <p className="leading-relaxed">
                  Com torque na casa dos 19 Nm e ajuste de embreagem sensível, elas apertam dobradiças e corrediças sem esmagar chapas de MDF.
                </p>
                <p className="leading-relaxed">
                  A luz LED frontal ainda facilita enxergar parafusos no fundo escuro de gaveteiros e gabinetes de cozinha.
                </p>
                <p className="leading-relaxed">
                  Apenas lembre que essa linha atende apenas madeira, plástico e chapa fina, deixando furos em parede para a versão de 21V.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-yellow-50/70 border border-[#FFD700]/60 rounded-xl p-4">
                  <h4 className="font-bold text-[#713f12] text-sm uppercase tracking-wide mb-1.5">Quando Vale a Pena</h4>
                  <p className="text-gray-800 text-sm leading-relaxed">
                    Para montar guarda-roupas, estantes em MDF e fazer ajustes leves sem cansar o punho.
                  </p>
                </div>
                <div className="bg-gray-100 border border-gray-200 rounded-xl p-4">
                  <h4 className="font-bold text-[#1a1a1a] text-sm uppercase tracking-wide mb-1.5">Quando Evitar</h4>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Se você precisa furar paredes de alvenaria com frequência ou puxar parafusos grossos em madeira maciça.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <BunnerDoMeio />

          {/* Força Pesada - Outros equipamentos Black Tools (sem Lixadeira) */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">Se o projeto pedir força pesada...</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-10">
              <p className="leading-relaxed">
                O catálogo da fabricante vai além das parafusadeiras domésticas e inclui máquinas específicas para corte de metal, demolição leve, torque automotivo e nivelamento de madeira.
              </p>
              <p className="leading-relaxed">
                Separamos abaixo os quatro equipamentos de apoio da marca que complementam uma oficina caseira sem cobrar o preço de linhas industriais.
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
                  Para cortar vergalhões, desbastar cordões de solda e aparar perfis metálicos na garagem, a esmerilhadeira da marca entrega rotação estável para serviços de bancada.
                </p>
                <p className="leading-relaxed">
                  As versões a bateria dão mobilidade em telhados e portões longe da tomada, enquanto os modelos com fio sustentam sessões contínuas sem queda de energia.
                </p>
                <p className="leading-relaxed">
                  A guarda de proteção ajustável e o gatilho de fácil alcance ajudam o operador hobbista a manter segurança e firmeza no corte.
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
                  Quando a reforma exige remover azulejo antigo, abrir canaleta elétrica ou perfurar vigas rígidas, uma parafusadeira comum não dá conta do recado.
                </p>
                <p className="leading-relaxed">
                  O martelete TRM1000 entra exatamente nessa faixa de rompimento e concreto duro, oferecendo sistema de percussão bem superior ao impacto mecânico leve.
                </p>
                <p className="leading-relaxed">
                  Seu punho com controle de vibração reduz o desgaste nos braços em reformas residenciais próprias sem exigir investimento em linha industrial pesada.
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
                  Voltada a manutenção automotiva e estruturas metálicas, a TB-21I aplica golpes rotativos que soltam porcas travadas e parafusos de roda rapidamente.
                </p>
                <p className="leading-relaxed">
                  Ao contrário das parafusadeiras com mandril de 10 mm, a chave de impacto usa encaixe quadrado robusto para soquetes de alta resistência.
                </p>
                <p className="leading-relaxed">
                  Para quem mexe no próprio carro na garagem ou monta estantes de aço com parafusos grandes, ela poupa muito esforço manual.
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
                  A plaina BFP780 ajuda a ajustar portas raspando no batente, nivelar caibros e preparar tábuas brutas antes de lixar.
                </p>
                <p className="leading-relaxed">
                  Com condução estável sobre a peça e ajuste de profundidade de corte, ela acelera trabalhos de marcenaria artesanal que levariam horas na plaina manual.
                </p>
                <p className="leading-relaxed">
                  Basta manter passadas uniformes e lâminas bem afiadas para obter superfícies niveladas gastando pouco na oficina doméstica.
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
                  Um receio comum ao comprar ferramenta econômica pela internet é ficar sem resposta caso a bateria ou o carregador apresentem defeito logo nos primeiros meses.
                </p>
                <p className="leading-relaxed">
                  Os números de vendas e a avaliação dos compradores mostram que a marca entrega desempenho honesto dentro da categoria doméstica quando não é submetida a abuso de obra pesada.
                </p>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Histórico no Reclame Aqui e Pós-Venda</h3>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Nas plataformas de atendimento ao consumidor, a empresa mantém histórico positivo de resposta e alto índice de resolução em trocas de garantia.
                </p>
                <p className="leading-relaxed">
                  O contato centralizado por canais digitais e pelo próprio marketplace agiliza a reposição de carregadores ou peças quando há falha de fábrica.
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
                  Em paredes comuns de tijolo baiano, bloco cerâmico e reboco interno, a TB-21PX no modo impacto avança sem dificuldade usando brocas de vídea de 6 mm ou 8 mm.
                </p>
                <p className="leading-relaxed">
                  Já em pilares e vigas de concreto armado denso, o mecanismo mecânico da parafusadeira sente resistência e esquenta rápido se for forçado por vários minutos.
                </p>
                <p className="leading-relaxed">
                  Nesses pontos estruturais pesados, poupe o motor da parafusadeira e passe a tarefa para o martelete elétrico dedicado.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">A Bateria e as Especificações Traduzidas</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
                <p className="leading-relaxed">
                  A vantagem prática dos kits de 21V não está apenas na voltagem nominal, mas no envio de duas baterias de íons de lítio na caixa.
                </p>
                <p className="leading-relaxed">
                  Enquanto uma célula trabalha na máquina, a outra permanece carregando para manter a montagem contínua sem pausas no meio do serviço.
                </p>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-4">Especificações Traduzidas para a Bancada</h3>
                <ul className="space-y-3 text-gray-700 text-sm sm:text-base">
                  <li className="flex items-start gap-2.5">
                    <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                    <span>Mandril de 10 mm (3/8&quot;): aceita as brocas domésticas mais usadas em casa e pontas hexagonais padrão.</span>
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
                  <li className="flex items-start gap-2"><span className="font-bold" aria-hidden="true">•</span><span>Maletas completas com duas baterias e carregador bivolt</span></li>
                  <li className="flex items-start gap-2"><span className="font-bold" aria-hidden="true">•</span><span>Preço acessível para quem está equipando a casa do zero</span></li>
                  <li className="flex items-start gap-2"><span className="font-bold" aria-hidden="true">•</span><span>Boa ergonomia e peso equilibrado em reparos domésticos</span></li>
                  <li className="flex items-start gap-2"><span className="font-bold" aria-hidden="true">•</span><span>Pós-venda ágil nas plataformas de atendimento online</span></li>
                </ul>
              </div>

              <div className="bg-red-50/70 p-6 rounded-2xl border border-red-200">
                <h3 className="font-bold text-red-900 text-lg mb-4 flex items-center gap-2">
                  <XIcon className="w-5 h-5 text-red-700 shrink-0" /> Limitações Críticas (Contras)
                </h3>
                <ul className="space-y-2.5 text-red-900 text-sm sm:text-base">
                  <li className="flex items-start gap-2"><span className="font-bold" aria-hidden="true">•</span><span>Não suporta ritmo contínuo de obra profissional diária</span></li>
                  <li className="flex items-start gap-2"><span className="font-bold" aria-hidden="true">•</span><span>Brocas e bits que acompanham o kit são básicos e desgastam cedo</span></li>
                  <li className="flex items-start gap-2"><span className="font-bold" aria-hidden="true">•</span><span>Pode surgir pequena folga no mandril após anos de uso pesado</span></li>
                </ul>
              </div>
            </div>
          </section>

          {/* Alternativas Importantes: Bosch e WAP */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">Procurando outras saídas? Alternativas Importantes</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-10">
              <p className="leading-relaxed">
                Se você prefere investir em uma linha industrial para durar anos na obra ou quer uma opção compacta de entrada de marca nacional, vale comparar os dois modelos abaixo.
              </p>
              <p className="leading-relaxed">
                Para ver outras opções da marca alemã e comparar concorrentes de entrada e nacionais, confira nossas análises de{' '}
                <a href="/melhor-parafusadeira-bosch/" className="text-[#854d0e] font-semibold hover:underline">
                  melhor parafusadeira Bosch
                </a>
                ,{' '}
                <a href="/parafusadeira-wap-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                  parafusadeira WAP é boa
                </a>{' '}
                e{' '}
                <a href="/parafusadeira-nakasaki-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                  parafusadeira Nakasaki é boa
                </a>
                .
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
                  A Bosch GSB 183-LI entrega 60 Nm de torque em plataforma de 18V, encarando concreto leve, vigas de madeira e chapas metálicas sem perder fôlego.
                </p>
                <p className="leading-relaxed">
                  Seu mandril metálico de 13 mm segura brocas largas com firmeza superior, eliminando a folga comum em máquinas puramente residenciais.
                </p>
                <p className="leading-relaxed">
                  Em contrapartida, o conjunto pesa mais no braço e cobra preço de equipamento profissional frente aos kits de entrada.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-green-50/70 p-6 rounded-xl border border-green-200">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2 text-base">
                    <CheckIcon className="w-5 h-5 text-green-700 shrink-0" /> Prós
                  </h4>
                  <ul className="space-y-2 text-green-900 text-sm sm:text-base">
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Torque forte de 60 Nm para obra e marcenaria pesada</span></li>
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Mandril metálico de 13 mm muito resistente</span></li>
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Excelente desempenho em alvenaria com função impacto</span></li>
                  </ul>
                </div>
                <div className="bg-red-50/70 p-6 rounded-xl border border-red-200">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
                    <XIcon className="w-5 h-5 text-red-700 shrink-0" /> Contras
                  </h4>
                  <ul className="space-y-2 text-red-900 text-sm sm:text-base">
                    <li className="flex items-start gap-2"><span className="text-red-700 font-bold" aria-hidden="true">•</span><span>Mais pesada para montagens longas em móveis planos</span></li>
                    <li className="flex items-start gap-2"><span className="text-red-700 font-bold" aria-hidden="true">•</span><span>Investimento bem acima da faixa da The Black Tools</span></li>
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
                  Com apenas 1,1 kg e 17 Nm de torque, a WAP BPF 12K3 foca em quem precisa montar móveis, apertar dobradiças e resolver ajustes leves em apartamento.
                </p>
                <p className="leading-relaxed">
                  A maleta já inclui bits, brocas e prolongador básicos com boa assistência em território nacional.
                </p>
                <p className="leading-relaxed">
                  Apenas lembre que ela não possui modo impacto e leva de 3 a 5 horas para carregar, não competindo com a TB-21PX em paredes de alvenaria.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-green-50/70 p-6 rounded-xl border border-green-200">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2 text-base">
                    <CheckIcon className="w-5 h-5 text-green-700 shrink-0" /> Prós
                  </h4>
                  <ul className="space-y-2 text-green-900 text-sm sm:text-base">
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Leve e fácil de guardar no armário de casa</span></li>
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>18 níveis de torque seguros para MDF</span></li>
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Maleta completa com bom custo inicial</span></li>
                  </ul>
                </div>
                <div className="bg-red-50/70 p-6 rounded-xl border border-red-200">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
                    <XIcon className="w-5 h-5 text-red-700 shrink-0" /> Contras
                  </h4>
                  <ul className="space-y-2 text-red-900 text-sm sm:text-base">
                    <li className="flex items-start gap-2"><span className="text-red-700 font-bold" aria-hidden="true">•</span><span>Sem função impacto para parede rígida</span></li>
                    <li className="flex items-start gap-2"><span className="text-red-700 font-bold" aria-hidden="true">•</span><span>Carregamento lento de 3 a 5 horas</span></li>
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
                Para quem quer montar móveis, instalar suportes em tijolo comum e manter uma oficina caseira sem pagar caro em linhas industriais, a resposta é sim.
              </p>
              <p className="leading-relaxed">
                A The Black Tools TB-21PX entrega duas baterias, boa força e função impacto pagando menos que as concorrentes profissionais, desde que não seja exigida em rotina diária de canteiro.
              </p>
              <p className="leading-relaxed">
                Para comparar todo o mercado antes de decidir, veja também o nosso guia principal de{' '}
                <a href="/melhor-parafusadeira/" className="text-[#FFD700] font-semibold underline">
                  melhor parafusadeira
                </a>
                .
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
