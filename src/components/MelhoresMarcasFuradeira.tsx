import React, { useState } from 'react';
import { products } from '../data/products';
import { AffiliateCard } from './AffiliateCard';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface BrandShowcaseItem {
  id: string;
  productId: keyof typeof products;
  brand: string;
  category: string;
  score: string;
  thumbImage: string;
  flagshipModel: string;
}

const brandShowcaseItems: BrandShowcaseItem[] = [
  {
    id: 'makita',
    productId: 'Principais furadeiras Makita',
    brand: 'Makita',
    category: 'Obras Pesadas / Indústria',
    score: '9.8',
    thumbImage: '/images/blog/melhor-parafusadeira/furadeiras-makita.webp',
    flagshipModel: 'Makita HP1640 (760W)',
  },
  {
    id: 'bosch',
    productId: 'Principais furadeiras Bosch',
    brand: 'Bosch',
    category: 'Precisão / Marcenaria e Obra',
    score: '9.8',
    thumbImage: '/images/blog/melhor-parafusadeira/Furadeira de Impacto 850W – Bosch.webp',
    flagshipModel: 'Bosch GSB 16 RE (850W)',
  },
  {
    id: 'dewalt',
    productId: 'Principais furadeiras Dewalt',
    brand: 'DeWalt',
    category: 'Canteiros / Concreto Armado',
    score: '9.6',
    thumbImage: '/images/blog/melhor-parafusadeira/DeWalt DWD502.webp',
    flagshipModel: 'DeWalt DWD502 (750W)',
  },
  {
    id: 'black-decker',
    productId: 'Principais Black & Decker',
    brand: 'Black & Decker',
    category: 'Uso Doméstico / Bricolagem',
    score: '9.1',
    thumbImage: '/images/blog/melhor-parafusadeira/Furadeira-de-Impacto-Black-Decker-500W-TM-500.webp',
    flagshipModel: 'Black & Decker TM500 (560W)',
  },
  {
    id: 'vonder',
    productId: 'Principais Furadeiras Vonder',
    brand: 'Vonder',
    category: 'Custo-Benefício / Manutenção',
    score: '9.0',
    thumbImage: '/images/blog/melhor-parafusadeira/Furadeira-Vonder-450W-FSV-450.webp',
    flagshipModel: 'Vonder FIV 550N (550W)',
  },
  {
    id: 'mondial',
    productId: 'Principais Furadeiras Mondial',
    brand: 'Mondial',
    category: 'Economia / Kits em Maleta',
    score: '8.9',
    thumbImage: '/images/blog/melhor-parafusadeira/Furadeiras Mondial.webp',
    flagshipModel: 'Mondial FI-09 (550W)',
  },
  {
    id: 'skil',
    productId: 'Principais Furadeiras Skil',
    brand: 'Skil',
    category: 'Reformas / Profissional Leve',
    score: '9.1',
    thumbImage: '/images/blog/melhor-parafusadeira/Furadeira de Impacto 570W – Skil.webp',
    flagshipModel: 'Skil 6600 / 6060 (570W-700W)',
  },
  {
    id: 'tramontina',
    productId: 'Principais Furadeiras Tramontina',
    brand: 'Tramontina',
    category: 'Iniciantes / Kits Residenciais',
    score: '8.8',
    thumbImage: '/images/blog/melhores-marcas-de-furadeira/Furadeira-De-Impacto-Tramontina-500-W-220-V-38-Polegada.webp',
    flagshipModel: 'Tramontina Master 500W-600W',
  },
];

const comparativeBrandRows = [
  {
    brand: 'Makita',
    focus: 'Resistência mecânica e concreto',
    powerRange: '700W a 850W / 12V-18V',
    warranty: '1 ano padrão',
    support: 'Ampla rede nacional',
    reference: 'HP1640 (760W)',
  },
  {
    brand: 'Bosch',
    focus: 'Controle eletrônico e precisão',
    powerRange: '450W a 900W / 12V-18V',
    warranty: '1 a 2 anos (app)',
    support: 'Excelente capilaridade',
    reference: 'GSB 16 RE (850W)',
  },
  {
    brand: 'DeWalt',
    focus: 'Dissipação térmica e obra bruta',
    powerRange: '700W a 800W / 20V MAX',
    warranty: '3 anos fábrica',
    support: 'Forte em capitais e polos',
    reference: 'DWD502 (750W)',
  },
  {
    brand: 'Black & Decker',
    focus: 'Praticidade e reparos do lar',
    powerRange: '500W a 650W',
    warranty: '1 ano padrão',
    support: 'Rede unificada Stanley/DeWalt',
    reference: 'TM500 (560W)',
  },
  {
    brand: 'Vonder',
    focus: 'Equilíbrio nacional e leveza',
    powerRange: '450W a 750W / 12V-20V',
    warranty: '1 ano legal/contratual',
    support: 'Boa presença regional',
    reference: 'FIV 550N (550W)',
  },
  {
    brand: 'Mondial',
    focus: 'Preço baixo com kits completos',
    powerRange: '550W a 700W',
    warranty: '1 ano padrão',
    support: 'Centros de pós-venda populares',
    reference: 'FI-09 (550W)',
  },
  {
    brand: 'Skil',
    focus: 'Engenharia Bosch com preço enxuto',
    powerRange: '520W a 700W',
    warranty: '1 a 2 anos',
    support: 'Assistências autorizadas Bosch',
    reference: 'Linha 570W / 6060',
  },
  {
    brand: 'Tramontina',
    focus: 'Kits organizados para iniciantes',
    powerRange: '500W a 600W',
    warranty: '1 ano padrão',
    support: 'Rede nacional consolidada',
    reference: 'Master 500W',
  },
];

const faqItems = [
  {
    question: 'Qual é a melhor furadeira para uso doméstico?',
    paragraphs: [
      'Para reparos dentro de casa, a prioridade deve ser o equilíbrio entre peso reduzido, boa empunhadura e mandril funcional.',
      'Modelos entre 500W e 650W com função impacto e mandril de 10 mm ou 13 mm resolvem quase todas as instalações de prateleiras, cortinas e móveis.',
      'Marcas como Black & Decker, Mondial, Vonder e Tramontina entregam kits em maleta bem completos sem cobrar pelo peso extra das máquinas de obra.',
    ],
  },
  {
    question: 'Qual a potência boa para furadeira?',
    paragraphs: [
      'De 450W a 550W atendem madeira macia, gesso, plásticos e furos esporádicos em parede comum.',
      'A faixa entre 600W e 750W oferece o melhor meio-termo para encarar tijolo, reboco firme e metais sem superaquecer o motor.',
      'Acima de 800W é o padrão indicado para pedreiros, instaladores e perfurações frequentes em concreto denso ou vigas.',
    ],
  },
  {
    question: 'Furadeira ou parafusadeira: qual comprar primeiro?',
    paragraphs: [
      'Se o seu serviço principal envolve furar paredes de alvenaria, reboco e tijolo para buchas, a furadeira de impacto deve vir primeiro.',
      'Já para quem monta móveis em MDF ou instala dobradiças, a parafusadeira com anel de torque evita espanar parafusos e protege o acabamento.',
      'Uma alternativa prática hoje é começar por uma furadeira e parafusadeira de impacto a bateria em 12V ou 20V para unir as duas tarefas.',
    ],
  },
  {
    question: 'Qual é a diferença entre furadeira de impacto e comum?',
    paragraphs: [
      'A furadeira comum realiza apenas rotação contínua, entregando mais controle e menos vibração em madeira, alumínio, chapas e acrílico.',
      'A furadeira de impacto soma golpes axiais rápidos ao giro da broca para triturar tijolo e concreto com muito menos esforço no braço.',
      'Na maioria dos modelos atuais basta virar a chave seletora superior entre o ícone de broca e o de martelo conforme o material.',
    ],
  },
  {
    question: 'Furadeira a bateria é potente o suficiente?',
    paragraphs: [
      'Sim, especialmente nos conjuntos com baterias de íons de lítio entre 18V e 20V equipados com motores sem escovas de carvão.',
      'Essas máquinas entregam torques entre 50 Nm e 80 Nm, acompanhando furadeiras com fio em montagens pesadas e furos estruturais.',
      'Em marcas consolidadas como Makita, Bosch e DeWalt você ainda aproveita as mesmas baterias em diversas outras ferramentas da linha.',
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

const HelpCircleIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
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
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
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

interface BrandReviewBlockProps {
  id: string;
  title: string;
  badge: string;
  image: string;
  imageAlt: string;
  paragraphs: React.ReactNode[];
  pros: string[];
  cons: string[];
  idealFor: string;
  avoidIf: string;
  productId: keyof typeof products;
}

const BrandReviewBlock: React.FC<BrandReviewBlockProps> = ({
  id,
  title,
  badge,
  image,
  imageAlt,
  paragraphs,
  pros,
  cons,
  idealFor,
  avoidIf,
  productId,
}) => (
  <div id={id} className="mb-16 scroll-mt-24">
    <div className="flex flex-wrap items-center justify-between gap-3 mb-6 border-l-4 border-[#FFD700] pl-4">
      <h3 className="text-2xl font-bold text-[#1a1a1a]">{title}</h3>
      <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold uppercase tracking-wide px-3 py-1 rounded-full">
        {badge}
      </span>
    </div>

    <div className="bg-white rounded-xl p-6 mb-6 flex justify-center border border-gray-200 shadow-sm">
      <img
        src={image}
        alt={imageAlt}
        width={800}
        height={533}
        className="max-h-72 object-contain mix-blend-multiply w-auto"
        loading="lazy"
      />
    </div>

    <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
      {paragraphs.map((p, idx) => (
        <p key={idx} className="leading-relaxed">
          {p}
        </p>
      ))}
    </div>

    <div className="grid md:grid-cols-2 gap-6 mb-6">
      <div className="bg-green-50/70 p-6 rounded-xl border border-green-200">
        <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2 text-base">
          <CheckIcon className="w-5 h-5 text-green-700 shrink-0" /> Prós
        </h4>
        <ul className="space-y-2 text-green-900 text-sm sm:text-base">
          {pros.map((pro, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="text-green-700 font-bold" aria-hidden="true">•</span>
              <span>{pro}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-red-50/70 p-6 rounded-xl border border-red-200">
        <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
          <XIcon className="w-5 h-5 text-red-700 shrink-0" /> Contras
        </h4>
        <ul className="space-y-2 text-red-900 text-sm sm:text-base">
          {cons.map((con, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="text-red-700 font-bold" aria-hidden="true">•</span>
              <span>{con}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>

    <div className="grid md:grid-cols-2 gap-4 mb-6">
      <div className="bg-yellow-50/70 border border-[#FFD700]/60 rounded-xl p-4">
        <h4 className="font-bold text-[#713f12] text-sm uppercase tracking-wide mb-1.5">Quando Vale a Pena</h4>
        <p className="text-gray-800 text-sm leading-relaxed">{idealFor}</p>
      </div>
      <div className="bg-gray-100 border border-gray-200 rounded-xl p-4">
        <h4 className="font-bold text-[#1a1a1a] text-sm uppercase tracking-wide mb-1.5">Quando Evitar</h4>
        <p className="text-gray-700 text-sm leading-relaxed">{avoidIf}</p>
      </div>
    </div>

    <AffiliateCard id={productId} buttonText="VER OFERTAS DA MARCA" />
  </div>
);

export const MelhoresMarcasFuradeira: React.FC = () => {
  const [quizResult, setQuizResult] = useState<'premium' | 'cost-benefit' | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <div className="flex-grow">
        {/* Hero */}
        <section className="relative bg-[#1a1a1a] text-white py-16 md:py-24 overflow-hidden">
          <img
            src="/images/blog/melhores-marcas-de-furadeira/melhores-marcas-de-furadeira.webp"
            alt="Bancada com furadeiras de diferentes marcas em teste comparativo"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Comparativo Técnico de Fabricantes
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight tracking-tight text-white">
              As 8 Melhores Marcas de Furadeira em 2026: Da Obra Pesada ao Uso em Casa
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Analisamos durabilidade mecânica, assistência técnica, garantia e faixa de potência para separar o que aguenta canteiro do que serve melhor ao lar.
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
          <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-10">
            <p className="leading-relaxed">
              Na hora de furar uma viga de concreto ou montar um painel na sala, a diferença entre duas furadeiras aparentemente iguais aparece na qualidade das engrenagens, na dissipação térmica e no atendimento quando uma peça desgasta.
            </p>
            <p className="leading-relaxed">
              Escolher entre as melhores marcas de furadeira evita comprar uma carcaça frágil que esquenta no terceiro furo ou carregar peso industrial sem necessidade para serviços leves.
            </p>
            <p className="leading-relaxed">
              Se você já sabe a faixa de potência e quer comparar máquinas avulsas prontas para o carrinho, confira também nossa seleção de{' '}
              <a href="/melhor-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                melhores furadeiras do mercado
              </a>
              .
            </p>
          </div>

          {/* Simulador Rápido de 1 Clique */}
          <div className="mb-14 p-6 sm:p-8 bg-[#1a1a1a] text-white rounded-2xl shadow-lg border border-gray-800">
            <div className="flex items-center gap-3 mb-3">
              <span className="p-2 bg-[#FFD700] text-[#1a1a1a] rounded-lg flex items-center justify-center shrink-0">
                <HelpCircleIcon className="w-5 h-5" />
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                Simulador Rápido de Escolha
              </h2>
            </div>
            <p className="text-gray-300 text-sm sm:text-base mb-6 leading-relaxed">
              Selecione o cenário que mais combina com a sua rotina para ir direto às fabricantes recomendadas.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setQuizResult('premium')}
                className={`py-4 px-5 rounded-xl font-bold border-2 transition-all text-left flex justify-between items-center ${
                  quizResult === 'premium'
                    ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                    : 'bg-gray-800 text-white border-gray-600 hover:border-[#FFD700]'
                }`}
              >
                <span className="flex flex-col">
                  <span className="text-base">Durabilidade para Obra</span>
                  <span className={`text-xs font-normal mt-0.5 ${quizResult === 'premium' ? 'text-[#1a1a1a]' : 'text-gray-300'}`}>
                    Concreto denso, marcenaria e uso contínuo
                  </span>
                </span>
                <ArrowRightIcon className={`w-5 h-5 shrink-0 ${quizResult === 'premium' ? 'text-[#1a1a1a]' : 'text-[#FFD700]'}`} />
              </button>

              <button
                type="button"
                onClick={() => setQuizResult('cost-benefit')}
                className={`py-4 px-5 rounded-xl font-bold border-2 transition-all text-left flex justify-between items-center ${
                  quizResult === 'cost-benefit'
                    ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                    : 'bg-gray-800 text-white border-gray-600 hover:border-[#FFD700]'
                }`}
              >
                <span className="flex flex-col">
                  <span className="text-base">Custo-Benefício em Casa</span>
                  <span className={`text-xs font-normal mt-0.5 ${quizResult === 'cost-benefit' ? 'text-[#1a1a1a]' : 'text-gray-300'}`}>
                    Instalações leves, reparos e bricolagem
                  </span>
                </span>
                <ArrowRightIcon className={`w-5 h-5 shrink-0 ${quizResult === 'cost-benefit' ? 'text-[#1a1a1a]' : 'text-[#FFD700]'}`} />
              </button>
            </div>

            {quizResult === 'premium' && (
              <div className="mt-5 p-4 rounded-xl bg-gray-800 border border-[#FFD700]/60 text-sm text-gray-200 leading-relaxed">
                Para trabalho pesado e rotina de canteiro, foque no trio profissional: <a href="#makita" className="text-[#FFD700] font-bold underline">Makita</a>, <a href="#bosch" className="text-[#FFD700] font-bold underline">Bosch</a> e <a href="#dewalt" className="text-[#FFD700] font-bold underline">DeWalt</a>.
              </div>
            )}

            {quizResult === 'cost-benefit' && (
              <div className="mt-5 p-4 rounded-xl bg-gray-800 border border-[#FFD700]/60 text-sm text-gray-200 leading-relaxed">
                Para reparos residenciais sem gastar além do necessário, avalie <a href="#black-decker" className="text-[#FFD700] font-bold underline">Black &amp; Decker</a>, <a href="#vonder" className="text-[#FFD700] font-bold underline">Vonder</a>, <a href="#mondial" className="text-[#FFD700] font-bold underline">Mondial</a>, <a href="#skil" className="text-[#FFD700] font-bold underline">Skil</a> e <a href="#tramontina" className="text-[#FFD700] font-bold underline">Tramontina</a>.
              </div>
            )}
          </div>

          {/* Vitrine / Tabela Resumo (3 colunas no mobile, sem scroll lateral) */}
          <div className="mb-14 max-w-[850px] mx-auto bg-white p-3 rounded-2xl sm:p-6 border border-gray-200 shadow-sm">
            <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
              Resumo Rápido: 8 Marcas Analisadas
            </h2>
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold border-b border-gray-200">
                  <tr>
                    <th className="p-3 text-center w-[70px] sm:w-[90px]">Foto</th>
                    <th className="p-3 text-left">Marca / Modelo</th>
                    <th className="p-3 text-left hidden md:table-cell">Perfil Indicado</th>
                    <th className="p-3 text-center hidden sm:table-cell">Nota</th>
                    <th className="p-3 text-center w-[100px] sm:w-[150px]">Ação</th>
                  </tr>
                </thead>
                <tbody>
                  {brandShowcaseItems.map((item) => {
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
                              alt={`Furadeira ${item.brand} (${item.flagshipModel})`}
                              title={item.flagshipModel}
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
                            {item.brand}
                          </a>
                          <div className="text-[11px] text-gray-600 mt-0.5">{item.flagshipModel}</div>
                          <div className="text-[11px] text-gray-600 mt-0.5 md:hidden">{item.category}</div>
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

          {/* Seção 1 + Tabela Comparativa Técnica */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">Quais as melhores marcas de furadeira?</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-8">
              <p className="leading-relaxed">
                Filtramos as oito fabricantes mais presentes nas lojas e oficinas brasileiras considerando resistência mecânica, disponibilidade de peças de reposição e custo real do kit.
              </p>
              <p className="leading-relaxed">
                Em vez de olhar apenas para a etiqueta de preço, a tabela abaixo resume o perfil técnico de cada marca para orientar sua decisão logo de início.
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-[#1a1a1a] text-white text-xs uppercase">
                  <tr>
                    <th className="p-3 font-bold">Marca</th>
                    <th className="p-3 font-bold">Foco Principal</th>
                    <th className="p-3 font-bold">Faixa Típica</th>
                    <th className="p-3 font-bold">Garantia</th>
                    <th className="p-3 font-bold">Assistência</th>
                    <th className="p-3 font-bold">Referência</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  {comparativeBrandRows.map((row) => (
                    <tr key={row.brand} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#1a1a1a] whitespace-nowrap">{row.brand}</td>
                      <td className="p-3">{row.focus}</td>
                      <td className="p-3 whitespace-nowrap">{row.powerRange}</td>
                      <td className="p-3 font-semibold text-[#854d0e] whitespace-nowrap">{row.warranty}</td>
                      <td className="p-3">{row.support}</td>
                      <td className="p-3 whitespace-nowrap">{row.reference}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* TOP 3 Profissional e Pesada */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">TOP 3 As Gigantes do Mercado (Linha Profissional e Pesada)</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-10">
              <p className="leading-relaxed">
                Quando a furadeira encara concreto duro, vigas metálicas e jornadas longas todo dia, motores de entrada perdem força e aquecem rápido.
              </p>
              <p className="leading-relaxed">
                As três fabricantes abaixo lideram os canteiros por entregarem rolamentos reforçados, boa vedação contra pó e engrenagens feitas para abuso contínuo.
              </p>
            </div>

            <BrandReviewBlock
              id="makita"
              title="1. Makita"
              badge="Robustez em Obra"
              image="/images/blog/melhor-parafusadeira/furadeiras-makita.webp"
              imageAlt="Furadeira de Impacto Makita HP1640"
              productId="Principais furadeiras Makita"
              paragraphs={[
                'A Makita ganhou fama nos canteiros brasileiros pela durabilidade mecânica de modelos como a HP1640, que soma 760W e até 44.800 impactos por minuto.',
                'Com corpo de cerca de 2 kg e empunhadura emborrachada bem balanceada, a linha profissional mantém firmeza mesmo em furos repetidos em concreto e alvenaria estrutural.',
                'Como ponto de atenção, o valor de entrada é mais alto que o das marcas residenciais, além de focar mais na força bruta do que em kits cheios de acessórios.',
                <>
                  Para conhecer os modelos mais fortes da fabricante, confira também nossa análise de{' '}
                  <a href="/melhor-furadeira-makita/" className="text-[#854d0e] font-semibold hover:underline">
                    melhor furadeira Makita
                  </a>
                  .
                </>,
              ]}
              pros={[
                'Alta resistência mecânica para concreto e alvenaria pesada',
                'Pegada emborrachada confortável que reduz a fadiga no punho',
                'Forte disponibilidade de peças de reposição em autorizadas',
                'Velocidade variável precisa no gatilho',
              ]}
              cons={[
                'Preço superior às linhas voltadas ao público doméstico',
                'Foco industrial sem foco em kits completos baratos',
              ]}
              idealFor="Pedreiros, eletricistas, instaladores e serralheiros que furam concreto e metal diariamente."
              avoidIf="Você só precisa pendurar quadros ou montar móveis poucas vezes no ano."
            />

            <BrandReviewBlock
              id="bosch"
              title="2. Bosch"
              badge="Precisão Alemã"
              image="/images/blog/melhor-parafusadeira/Furadeira de Impacto 850W – Bosch.webp"
              imageAlt="Furadeira de Impacto Bosch GSB 16 RE 850W"
              productId="Principais furadeiras Bosch"
              paragraphs={[
                'A Bosch se destaca pelo controle eletrônico preciso no gatilho, representado muito bem pela GSB 16 RE de 850W na linha com cabo.',
                'Essa sensibilidade ajuda bastante a iniciar furos em superfícies lisas como azulejo e porcelanato sem que a broca escorregue e risque a peça.',
                'A linha profissional também traz botão de trava para trabalho contínuo e punho auxiliar firme para segurar o tranco em perfurações pesadas.',
                'Vale observar que modelos cabeados clássicos ainda usam escovas de carvão e não trazem luz LED, exigindo atenção periódica com o desgaste natural.',
                <>
                  Para comparar outras opções da linha azul e verde, acesse nosso guia sobre a{' '}
                  <a href="/melhor-furadeira-bosch/" className="text-[#854d0e] font-semibold hover:underline">
                    melhor furadeira Bosch
                  </a>
                  .
                </>,
              ]}
              pros={[
                'Motores fortes e muito estáveis sob carga contínua',
                'Gatilho eletrônico preciso para iniciar furos delicados',
                'Ampla rede de assistências técnicas em todo o país',
                'Mandris firmes e boa ergonomia do punho auxiliar',
              ]}
              cons={[
                'Modelos cabeados tradicionais exigem troca periódica de carvão',
                'Ausência de LED nos modelos com fio de entrada',
              ]}
              idealFor="Profissionais de acabamento, instaladores, marceneiros e quem valoriza precisão de gatilho com excelente pós-venda."
              avoidIf="Você busca o menor custo possível para uso eventual de fim de semana."
            />

            <BrandReviewBlock
              id="dewalt"
              title="3. DeWalt"
              badge="Força em Canteiro"
              image="/images/blog/melhor-parafusadeira/DeWalt DWD502.webp"
              imageAlt="Furadeira de Impacto DeWalt DWD502 750W"
              productId="Principais furadeiras Dewalt"
              paragraphs={[
                'A DeWalt projeta suas ferramentas para aguentar tranco intenso e altas temperaturas, caso da DWD502 de 750W com até 47.600 impactos por minuto.',
                'O sistema de ventilação eficiente protege o estator e permite trabalhar em sequência sem quedas bruscas de rendimento em concreto resistente.',
                'Outro ponto forte da marca no Brasil é a garantia de fábrica de três anos em várias linhas profissionais, trazendo mais segurança ao investimento.',
                'Em troca dessa carcaça reforçada, várias máquinas amarelas parecem mais brutas e pesadas em espaços estreitos ou fixações delicadas em casa.',
              ]}
              pros={[
                'Altíssima cadência de impacto para perfurar alvenaria densa',
                'Ótima dissipação térmica sob uso prolongado',
                'Garantia de fábrica de 3 anos nas linhas elegíveis',
                'Construção robusta resistente a quedas no canteiro',
              ]}
              cons={[
                'Peso e volume maiores em locais apertados',
                'Custo mais elevado para quem faz apenas reparos domésticos',
              ]}
              idealFor="Obras pesadas, instaladores industriais e serralheiros que priorizam torque bruto e garantia estendida."
              avoidIf="Seu foco está em leveza extrema para montagens delicadas dentro de armários."
            />
          </section>

          <BunnerDoMeio />

          {/* TOP 4 ao 8 Custo-Benefício */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">TOP 4 ao 8 As Campeãs do Custo-Benefício e Bricolagem</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-10">
              <p className="leading-relaxed">
                Para manutenção residencial, pequenas reformas e projetos de fim de semana, investir em uma máquina industrial costuma gerar peso e gasto desnecessários.
              </p>
              <p className="leading-relaxed">
                As cinco fabricantes deste bloco equilibram preço acessível, kits práticos e potência suficiente para madeira, metal fino e parede comum.
              </p>
            </div>

            <BrandReviewBlock
              id="black-decker"
              title="4. Black & Decker"
              badge="Clássica do Lar"
              image="/images/blog/melhor-parafusadeira/Furadeira-de-Impacto-Black-Decker-500W-TM-500.webp"
              imageAlt="Furadeira de Impacto Black & Decker TM500 560W"
              productId="Principais Black & Decker"
              paragraphs={[
                'A Black & Decker conversa diretamente com o público doméstico em modelos como a TM500 de 560W, oferecendo gatilho simples e empunhadura leve.',
                'Quem nunca operou uma furadeira sente firmeza rápido no corpo compacto, facilitando instalar suportes de cortina, quadros e prateleiras.',
                'Como integra o mesmo grupo da DeWalt e Stanley, encontra suporte técnico com certa facilidade nas principais cidades do país.',
                'Apenas respeite o limite da faixa residencial, evitando exigir perfuração diária em vigas de concreto armado e lembrando de usar extensão para o cabo de 1,5 m.',
              ]}
              pros={[
                'Manuseio simples e leve para iniciantes em casa',
                'Boa ergonomia e equilíbrio em furos rápidos',
                'Preço competitivo com rede de suporte nacional',
                'Versátil para madeira, metal leve e tijolo comum',
              ]}
              cons={[
                'Não aguenta uso contínuo em concreto estrutural pesado',
                'Cabo curto nos modelos de entrada exige extensão elétrica',
              ]}
              idealFor="Moradores que querem uma primeira furadeira confiável para reparos eventuais no apartamento ou em casa."
              avoidIf="Você trabalha profissionalmente em obras todos os dias."
            />

            <BrandReviewBlock
              id="vonder"
              title="5. Vonder"
              badge="Custo-Benefício Nacional"
              image="/images/blog/melhor-parafusadeira/Furadeira-Vonder-450W-FSV-450.webp"
              imageAlt="Furadeira Vonder de Impacto"
              productId="Principais Furadeiras Vonder"
              paragraphs={[
                'A Vonder ganhou espaço por oferecer catálogo amplo no Brasil com bom equilíbrio entre preço, controle de velocidade e acabamento honesto.',
                'Em versões de 550W como a FIV 550N, a marca entrega peso em torno de 1,8 kg e boa ergonomia para alternar entre reparos de madeira e furos pontuais em reboco.',
                'Muitos conjuntos saem de fábrica com limitador de profundidade e empunhadura auxiliar, ajudando quem precisa controlar melhor o avanço da broca.',
                'Como nos demais modelos intermediários, respeite pausas em concreto muito rígido para não sobrecarregar o motor elétrico.',
              ]}
              pros={[
                'Bom equilíbrio entre preço justo e construção sólida',
                'Leve e fácil de controlar em posições incômodas',
                'Muitas versões trazem limitador de profundidade e empunhadura',
                'Fácil de encontrar em lojas físicas e online no Brasil',
              ]}
              cons={[
                'Potência de entrada limitada para concreto duro contínuo',
                'Comprimento do cabo pode pedir extensão em ambientes amplos',
              ]}
              idealFor="Hobbistas, prestadores de manutenção predial leve e moradores que querem bom acabamento sem pagar preço premium."
              avoidIf="Você busca alto rendimento em demolição leve ou vigas grossas de concreto diariamente."
            />

            <BrandReviewBlock
              id="mondial"
              title="6. Mondial"
              badge="Kits Acessíveis"
              image="/images/blog/melhor-parafusadeira/Furadeiras Mondial.webp"
              imageAlt="Furadeira de Impacto Mondial com Maleta e Acessórios"
              productId="Principais Furadeiras Mondial"
              paragraphs={[
                'A Mondial aposta forte na economia para o público residencial, entregando modelos de 550W como a FI-09 com peso enxuto perto de 1,27 kg.',
                'Seu grande atrativo são os kits com maleta, brocas, bits e trena inclusos, permitindo resolver pequenas instalações logo após abrir a caixa.',
                'Com seletor de impacto simples, ela dá conta de perfurar paredes de tijolo comum e madeiras leves com tranquilidade dentro da rotina doméstica.',
                'Apenas tenha clareza de que o motor de entrada e o mandril de 10 mm não foram pensados para abuso profissional nem para concreto estrutural.',
              ]}
              pros={[
                'Excelente preço de entrada em kits completos com maleta',
                'Corpo muito leve que facilita furos ocasionais',
                'Assistência técnica popular fácil de acionar no país',
                'Função impacto suficiente para paredes comuns de tijolo',
              ]}
              cons={[
                'Baixa tolerância para ritmo contínuo de obra',
                'Mandril de 10 mm limita o uso de brocas mais largas',
              ]}
              idealFor="Quem quer gastar o mínimo possível levando maleta com acessórios para reparos eventuais no lar."
              avoidIf="Você pretende fazer reformas pesadas ou perfurar concreto duro com frequência."
            />

            <BrandReviewBlock
              id="skil"
              title="7. Skil"
              badge="Engenharia Acessível"
              image="/images/blog/melhor-parafusadeira/Furadeira de Impacto 570W – Skil.webp"
              imageAlt="Furadeira de Impacto Skil 570W"
              productId="Principais Furadeiras Skil"
              paragraphs={[
                'A Skil carrega forte tradição na engenharia de ferramentas elétricas e atua por décadas ligada aos padrões técnicos do grupo Bosch.',
                'Por isso suas furadeiras entre 570W e 700W ocupam um espaço interessante entre o público doméstico exigente e o profissional autônomo que controla o orçamento.',
                'Seus motores sustentam furos firmes em alvenaria, madeira e chapas metálicas com seletor direto entre rotação simples e impacto percutor.',
                'Embora os kits variem bastante conforme a versão anunciada e o desenho seja bem funcional, a durabilidade costuma surpreender na faixa de preço.',
                <>
                  Para ver testes detalhados da linha intermediária, confira se a{' '}
                  <a href="/furadeira-skil-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                    furadeira Skil é boa
                  </a>
                  .
                </>,
              ]}
              pros={[
                'Projeto elétrico confiável com respaldo de engenharia tradicional',
                'Boa entrega de força em reformas residenciais',
                'Atendimento integrado à rede autorizada em muitas regiões',
                'Preço bem abaixo das linhas industriais topo de linha',
              ]}
              cons={[
                'Quantidade de acessórios muda bastante entre versões do kit',
                'Visual mais simples e menos refinamento emborrachado',
              ]}
              idealFor="Autônomos em começo de atividade e donos de casa que fazem reformas frequentes buscando durabilidade por preço justo."
              avoidIf="Você precisa obrigatoriamente de maleta cheia de bits ou uso pesado em obra industrial."
            />

            <BrandReviewBlock
              id="tramontina"
              title="8. Tramontina"
              badge="Organização Residencial"
              image="/images/blog/melhores-marcas-de-furadeira/Furadeira-De-Impacto-Tramontina-500-W-220-V-38-Polegada.webp"
              imageAlt="Furadeira de Impacto Tramontina 500W"
              productId="Principais Furadeiras Tramontina"
              paragraphs={[
                'A Tramontina fecha a lista focada em praticidade para quem quer montar uma caixa de ferramentas residencial sem complicação.',
                'Seus modelos entre 500W e 600W costumam vir acompanhados de maletas bem organizadas com brocas básicas, bits e chaves manuais para emergências do dia a dia.',
                'Para pendurar quadros, montar prateleiras e apertar dobradiças, a entrega de potência é calibrada e passa segurança para quem usa pouco.',
                'A presença da fabricante em praticamente todo o Brasil facilita tanto a garantia quanto a reposição básica quando necessária.',
                <>
                  Veja os detalhes técnicos da linha nacional no nosso review sobre se a{' '}
                  <a href="/furadeira-tramontina-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                    furadeira Tramontina é boa
                  </a>
                  .
                </>,
              ]}
              pros={[
                'Kits muito completos para quem ainda não tem ferramentas em casa',
                'Calibragem segura entre 500W e 600W para reparos leves',
                'Marca consolidada com garantia confiável no país inteiro',
                'Fácil de guardar e transportar na maleta original',
              ]}
              cons={[
                'Não indicada para concreto pesado ou uso profissional intenso',
                'Menor variedade de modelos avançados acima de 800W',
              ]}
              idealFor="Quem está equipando a primeira casa e prefere um kit organizado pronto para pequenas tarefas."
              avoidIf="Sua rotina exige perfuração contínua em alvenaria estrutural ou metal grosso."
            />
          </section>

          {/* Cross-Sell */}
          <div className="my-16 p-6 md:p-8 bg-gray-100 rounded-2xl border border-gray-200">
            <h2 className="text-2xl font-bold text-center text-[#1a1a1a] mb-3">
              Aviso do Especialista: A Furadeira é Só o Motor
            </h2>
            <div className="space-y-3 text-gray-700 text-center max-w-2xl mx-auto mb-8 leading-relaxed">
              <p className="leading-relaxed">
                Usar broca cega ou inadequada para o material faz até o melhor motor aquecer, queimar madeira ou lascar porcelanato caro na primeira tentativa.
              </p>
              <p className="leading-relaxed">
                Garanta furos limpos combinando a sua máquina com um{' '}
                <a href="/melhor-jogo-de-brocas/" className="text-[#854d0e] font-semibold hover:underline">
                  jogo de brocas resistente
                </a>{' '}
                para madeira, metal e concreto.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                  Uso Misto
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Jogo de Brocas Mistas 15 Peças Bosch</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Brocas de aço rápido, vídea e três pontas com estojo prático.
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
                    src="/images/blog/melhor-furadeira-e-parafusadeira/Conjunto de Brocas e Bits Makita – 34 Peças.webp"
                    alt="Conjunto de Brocas e Bits Makita 34 Peças"
                    width={200}
                    height={200}
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  Linha Profissional
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Conjunto de Brocas e Bits Makita 34 Peças</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Kit versátil com brocas, pontas magnéticas e escareador em maleta.
                </p>
                <a
                  href={products['Conjunto de Brocas e Bits Makita – 34 Peças']?.link || '#'}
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
                    src="/images/blog/melhor-furadeira-e-parafusadeira/Jogo de Brocas e Bits Tramontina com Maleta – 110 Peças.webp"
                    alt="Jogo de Brocas e Bits Tramontina 110 Peças"
                    width={200}
                    height={200}
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  Kit Completo
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Kit Brocas e Bits Tramontina 110 Peças</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Maleta completa para reparos variados em casa sem faltar medidas.
                </p>
                <a
                  href={products['Jogo de Brocas e Bits Tramontina com Maleta – 110 Peças']?.link || '#'}
                  target="_blank"
                  rel="noopener noreferrer sponsored nofollow"
                  className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-sm font-bold px-5 py-2.5 rounded-lg transition-colors mt-auto w-full"
                >
                  Ver Preço
                </a>
              </div>
            </div>
          </div>

          {/* Dicas técnicas para escolher a marca */}
          <section className="mt-16 pt-12 border-t border-gray-200">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6">Dicas técnicas para escolher a melhor marca de furadeira</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-8">
              <p className="leading-relaxed">
                Avaliar uma marca apenas pelo preço da máquina na vitrine costuma esconder o custo real de manutenção e a falta de peças após o primeiro ano.
              </p>
              <p className="leading-relaxed">
                Observe os seis pontos práticos abaixo antes de escolher a fabricante que vai acompanhar sua caixa de ferramentas.
              </p>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">1. História e Tradição da Marca</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Fabricantes com décadas de mercado ajustaram seus projetos elétricos e sistemas de refrigeração a partir do desgaste real em milhões de obras.
                  </p>
                  <p className="leading-relaxed">
                    Essa maturidade aparece em detalhes que não vão na etiqueta, como qualidade dos rolamentos, vedação contra poeira e firmeza das castanhas do mandril.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">2. Reputação Prática dos Compradores</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Antes de fechar a compra, vale checar avaliações de quem colocou aquele código exato de máquina em concreto, aço e madeira por vários meses.
                  </p>
                  <p className="leading-relaxed">
                    Comentários recorrentes sobre folga no mandril, botão de reversão travando ou cheiro de queimado cedo revelam falhas de lote que o catálogo esconde.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">3. Oferta de Garantia de Fábrica</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Prazos de garantia de 1 a 3 anos mostram o quanto a empresa confia na resistência de seus induzidos, engrenagens e baterias sob esforço.
                  </p>
                  <p className="leading-relaxed">
                    Desconfie de modelos sem suporte claro ou com apenas 90 dias legais quando a intenção é enfrentar trabalho pesado contínuo.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">4. Suporte Técnico e Capilaridade de Peças</h3>
                <img
                  src="/images/blog/melhor-furadeira/Suporte técnico com furadeira.webp"
                  alt="Bancada de assistência técnica realizando manutenção em furadeira"
                  width={800}
                  height={533}
                  className="w-full max-w-3xl mx-auto rounded-xl shadow-sm my-6 object-cover aspect-[3/2]"
                  loading="lazy"
                />
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Até furadeiras caras desgastam escovas de carvão, cabo de força ou mandril depois de alguns anos de poeira e impacto.
                  </p>
                  <p className="leading-relaxed">
                    Confirmar se existem oficinas autorizadas na sua cidade garante reparo rápido com peças originais em vez de transformar a máquina em sucata.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">5. O Verdadeiro Custo-Benefício no Dia a Dia</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Comprar máquina industrial de 850W para instalar quatro quadros por ano só traz peso extra no braço e dinheiro parado na gaveta.
                  </p>
                  <p className="leading-relaxed">
                    O acerto financeiro está em casar a faixa de potência e o tipo de engrenagem com a frequência semanal real do seu serviço.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">6. Logística Reversa e Ciclo de Baterias</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Marcas bem estruturadas mantêm plataformas de baterias compatíveis por vários anos e oferecem pontos de descarte seguro para células gastas.
                  </p>
                  <p className="leading-relaxed">
                    Essa continuidade evita que você perca todo o investimento quando precisar comprar apenas uma bateria nova no futuro.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Aplicações na prática */}
          <section className="mt-16 pt-12 border-t border-gray-200">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6">Melhores furadeiras para cada tipo de aplicação na prática</h2>
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Uso doméstico ocasional</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Priorize máquinas leves até 1,8 kg na faixa de 500W a 650W com controle progressivo no gatilho.
                  </p>
                  <p className="leading-relaxed">
                    Black &amp; Decker, Mondial, Vonder e Tramontina entregam kits em maleta prontos para montar móveis e instalar prateleiras em minutos.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Construção civil e reformas</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Em canteiros de obra, modelos entre 750W e 850W com caixa de engrenagens metálica, punho auxiliar e limitador de profundidade fazem toda a diferença.
                  </p>
                  <p className="leading-relaxed">
                    Makita, Bosch e DeWalt sustentam perfurações repetidas em alvenaria e concreto duro sem perder giro por aquecimento precoce.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Marcenaria e perfurações precisas</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Na madeira e no MDF, partida suave no gatilho e mandril bem centrado evitam que a broca deslize ou lasque a borda da chapa.
                  </p>
                  <p className="leading-relaxed">
                    Para escolher o conjunto certo para cada etapa da oficina, veja também nosso guia de{' '}
                    <a href="/como-escolher-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                      como escolher furadeira
                    </a>
                    .
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Mobilidade sem fio a bateria</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Motores sem escovas aliados a baterias de 18V ou 20V eliminaram a dependência de extensões em andaimes, telhados e montagens externas.
                  </p>
                  <p className="leading-relaxed">
                    Se o seu foco envolve apertar e soltar parafusos em série além de furar, avalie diretamente uma{' '}
                    <a href="/melhor-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                      parafusadeira e furadeira a bateria
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Potência vs Velocidade */}
          <section className="mt-16 pt-12 border-t border-gray-200">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6">Potência e velocidade: o que muda na prática?</h2>
            <img
              src="/images/blog/melhor-parafusadeira/Potencia-e-velocidade.webp"
              alt="Comparativo visual entre potência em Watts e rotação em RPM"
              width={800}
              height={533}
              className="w-full max-w-3xl mx-auto rounded-xl shadow-sm my-6 object-cover aspect-[3/2]"
              loading="lazy"
            />
            <div className="space-y-8 mt-6">
              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Potência (Watts): a força do motor</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Máquinas abaixo de 500W atendem bem madeira macia, gesso e furos eventuais em paredes pouco resistentes.
                  </p>
                  <p className="leading-relaxed">
                    Modelos entre 550W e 750W cobrem a maioria das paredes brasileiras de tijolo e reboco com boa margem de segurança.
                  </p>
                  <p className="leading-relaxed">
                    Acima de 800W você ganha reserva de força para concreto denso e perfurações de diâmetro maior sem travar o eixo.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Velocidade (RPM): controle do corte</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Em metais e concreto duro, manter rotação moderada permite que a ponta da broca remova cavaco e pó sem queimar o aço rápido.
                  </p>
                  <p className="leading-relaxed">
                    Em madeira macia e plástico, giros mais altos produzem bordas limpas sem arrancar farpas na saída do furo, bastando desligar o modo impacto conforme explicamos em{' '}
                    <a href="/furadeira-com-ou-sem-impacto/" className="text-[#854d0e] font-semibold hover:underline">
                      furadeira com ou sem impacto
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Erros Comuns + Dica do Especialista (Information Gain) */}
          <section className="mt-14 space-y-8">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2.5">
                <AlertTriangleIcon className="w-6 h-6 text-[#854d0e] shrink-0" />
                <span>Erros Comuns que Estragam Qualquer Marca de Furadeira</span>
              </h2>
              <ul className="space-y-3 text-gray-700 text-sm sm:text-base">
                <li className="flex items-start gap-2.5">
                  <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>
                    Forçar a furadeira contra a parede quando a broca perdeu o fio esquenta as bobinas e queima o induzido mesmo em marcas profissionais.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>
                    Ligar uma furadeira com fio em extensão fina e enrolada causa queda de tensão que rouba torque e aquece o motor.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>
                    Deixar o impacto ligado para furar metal ou azulejo quebra a ponta da broca e trinca o revestimento na hora.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>
                    Apertar apenas um furo do mandril dentado em vez dos três pontos deixa a haste torta e gera folga permanente nas castanhas.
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
                    <span>Dica Prática do Especialista na Obra</span>
                  </h2>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Antes de escolher entre uma marca cara e uma de entrada, confirme onde fica a assistência autorizada mais próxima da sua casa e quanto custa um jogo de escovas de carvão ou bateria reserva.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    No dia a dia de oficina, ter peça fácil e broca afiada economiza muito mais dinheiro do que pagar só pela logomarca na maleta.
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
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-8 text-center">Perguntas Frequentes sobre Furadeiras (FAQ)</h2>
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

          {/* Conclusão */}
          <section className="mt-14 bg-[#1a1a1a] text-white p-8 md:p-10 rounded-2xl shadow-lg">
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#FFD700] mb-5">
              Conclusão: Qual Marca Levar para a Sua Bancada?
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Para trabalho contínuo em obra, alvenaria pesada e metal grosso, Makita, Bosch e DeWalt entregam resistência mecânica e pós-venda que se pagam com o uso diário.
              </p>
              <p className="leading-relaxed">
                Se o objetivo é equilibrar força em reformas ocasionais sem pagar preço industrial, Skil e Vonder oferecem ótimo rendimento nessa faixa intermediária.
              </p>
              <p className="leading-relaxed">
                Já para reparos eventuais em casa, Black &amp; Decker, Mondial e Tramontina resolvem instalações leves com kits completos e investimento enxuto — além de opções de entrada como a{' '}
                <a href="/furadeira-titanium-e-boa/" className="text-[#FFD700] font-semibold hover:underline">
                  furadeira Titanium
                </a>
                .
              </p>
            </div>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
