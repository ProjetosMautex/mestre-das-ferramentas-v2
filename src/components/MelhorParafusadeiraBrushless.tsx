import React, { useState } from 'react';
import { BunnerDoMeio } from './BunnerDoMeio';
import { AffiliateCard } from './AffiliateCard';
import { ExitIntentPopup } from './ExitIntentPopup';
import { products, type ProductId } from '../data/products';

interface BrushlessShowcaseItem {
  id: ProductId;
  anchorId: string;
  shortName: string;
  category: string;
  score: string;
  thumbSrc: string;
}

const showcaseItems: BrushlessShowcaseItem[] = [
  {
    id: 'DEWALT Parafusadeira Furadeira 1/2″ 13 mm 20 V ｜ DCD7771D2-BR',
    anchorId: 'dewalt-dcd7771d2',
    shortName: 'DeWALT DCD7771D2 20V MAX* Brushless',
    category: 'Melhor Força Bruta 20V',
    score: '9.8 / 10',
    thumbSrc: '/images/blog/melhor-furadeira-e-parafusadeira/Parafusadeira-Furadeira-12-13-mm-20-V-｜-DCD7771D2-BR-1.webp',
  },
  {
    id: 'Furadeira-e-Parafusadeira-Dewalt-DCD710D2',
    anchorId: 'dewalt-dcd710d2',
    shortName: 'DeWALT 12V DCD710D2 Compacta',
    category: 'Agilidade em Marcenaria Fina',
    score: '9.2 / 10',
    thumbSrc: '/images/blog/melhor-parafusadeira/Furadeira e Parafusadeira Dewalt DCD710D2.webp',
  },
  {
    id: 'Parafusadeira/Furadeira Impacto GBS 18V50',
    anchorId: 'bosch-gsb-18v-50',
    shortName: 'Bosch GSB 18V-50 Brushless',
    category: 'Robustez e Impacto em Obra',
    score: '9.7 / 10',
    thumbSrc: '/images/blog/melhor-furadeira-e-parafusadeira/ParafusadeiraFuradeira-Impacto-GBS-18v50.webp',
  },
  {
    id: 'Parafusadeira Stanley 20V Brushless SBD710C2K',
    anchorId: 'stanley-sbd710c2k',
    shortName: 'Stanley 20V Brushless SBD710C2K',
    category: 'Custo-Benefício 20V V20',
    score: '9.4 / 10',
    thumbSrc: '/images/blog/melhor-parafusadeira-custo-beneficio/Parafusadeira Stanley 20V Brushless SBD710C2K.webp',
  },
  {
    id: 'parafusadeira-bosch-gsb-185-li',
    anchorId: 'bosch-gsb-185-li',
    shortName: 'Bosch GSB 185-LI (Kit 300 Peças)',
    category: 'Melhor Conjunto Compacto 18V',
    score: '9.8 / 10',
    thumbSrc: '/images/blog/melhor-parafusadeira/Bosch GSB 185-LI e Kit 300 Pecas-thumb.webp',
  },
];

const crossSellProducts = {
  'kit-brocas-bits': {
    name: 'Kit Maleta Titânio 103 Peças Bosch',
    link: products['bosch-kit-maleta-titanio-103-pecas']?.link || 'https://meli.la/2enDio3',
    image: '/images/blog/1/kit brocas de titanio.webp',
  },
  'jogo-bits-31': {
    name: 'Kit de Bits Cromo Vanádio 31 Peças EDA',
    link:
      products['BOSCH Kit de Pontas para Parafusar Mini X-Line com 25 Peças ｜ 2 607 017 400']?.link ||
      'https://meli.la/12a1c1R',
    image: '/images/blog/melhor-furadeira/EDA-Bits-Para-Furadeira-Cromo-Vanadio-Com-31-Pecas-Eda.webp',
  },
  'kit-epi': {
    name: 'Óculos de Proteção Antiembaçante',
    link: products['Óculos de proteção']?.link || 'https://meli.la/1XUZWGd',
    image: '/images/blog/1/Kit de Acessórios.webp',
  },
};

const Check = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const X = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const ArrowRight = ({ size = 18, className = '' }: { size?: number; className?: string }) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const ChevronDown = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const ChevronUp = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="18 15 12 9 6 15" />
  </svg>
);

const Sparkles = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
    <path d="M20 3v4" />
    <path d="M22 5h-4" />
    <path d="M4 17v2" />
    <path d="M5 18H3" />
  </svg>
);

const HelpCircle = ({ size = 24, className = '' }: { size?: number; className?: string }) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const ShoppingBag = ({ size = 28, className = '' }: { size?: number; className?: string }) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);

const faqItems: { question: string; answer: React.ReactNode[] }[] = [
  {
    question: 'Qual a vantagem real de pagar mais por uma parafusadeira brushless?',
    answer: [
      'A ausência de escovas de carvão elimina o atrito interno no rotor, convertendo mais carga da bateria em torque efetivo de aperto e furação.',
      'Além de esquentar menos em montagens repetitivas, o motor não pede troca periódica de carvões ao longo da vida útil.',
    ],
  },
  {
    question: 'Qual modelo desta lista atende melhor quem também precisa furar parede?',
    answer: [
      'Para alvenaria e tijolo, dê preferência aos modelos com função impacto e mandril de 13 mm, como a Bosch GSB 185-LI ou a Bosch GSB 18V-50.',
      <>
        Se a sua rotina envolve concreto estrutural pesado com frequência, vale conferir também nossa seleção dedicada de{' '}
        <a href="/melhor-parafusadeira-de-impacto/" className="text-[#854d0e] font-semibold hover:underline">
          melhores parafusadeiras de impacto profissionais
        </a>
        .
      </>,
    ],
  },
  {
    question: 'A DeWALT DCD710D2 de 12V dá conta de móveis planejados e MDF?',
    answer: [
      'Sim, os 15 ajustes de embreagem e o formato curto facilitam o acesso dentro de nichos estreitos de cozinha e guarda-roupas sem espanar dobradiças.',
      'Ela só não substitui uma máquina 18V ou 20V com martelete quando você precisa abrir furos largos em alvenaria ou madeira maciça.',
    ],
  },
  {
    question: 'Como preservar as baterias de uma parafusadeira sem escovas?',
    answer: [
      'Recarregue os packs de íon-lítio antes de descarregarem por completo e armazene sempre longe de umidade ou sol direto na caçamba.',
      <>
        Para acertar no momento exato de tirar da tomada, confira o passo a passo de{' '}
        <a
          href="/como-saber-se-a-parafusadeira-esta-carregada/"
          className="text-[#854d0e] font-semibold hover:underline"
        >
          como saber se a parafusadeira está carregada
        </a>
        .
      </>,
    ],
  },
];

export const MelhorParafusadeiraBrushless: React.FC = () => {
  const [quizProfile, setQuizProfile] = useState<'obra' | 'marcenaria' | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="font-sans bg-gray-50 text-[#1a1a1a]">
      {/* 1. HERO ESCURO */}
      <div className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            fetchPriority="high"
            src="/images/blog/melhor-parafusadeira-custo-beneficio/melhor-parafusadeira-brushless-capa.webp"
            alt="Comparativo entre as principais parafusadeiras brushless sem escovas na bancada"
            title="Melhor Parafusadeira Brushless: Comparativo de Modelos"
            width={800}
            height={533}
            className="w-full h-full object-cover opacity-20 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 via-[#1a1a1a]/95 to-[#1a1a1a]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-5xl font-black mb-6 leading-tight text-white tracking-tight">
            Melhor Parafusadeira Brushless em 2026:
            <span className="block text-[#FFD700] mt-1">Top 5 Modelos Sem Escovas</span>
          </h1>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-gray-300 text-sm md:text-base">
            <div className="flex items-center gap-2">
              <span>Por</span>
              <a
                href="/author/andre-carvalho/"
                className="flex items-center gap-2 hover:text-[#FFD700] transition-colors font-semibold group"
              >
                <img
                  src="/images/autores/andre-carvalho-small.webp"
                  alt=""
                  aria-hidden="true"
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full border-2 border-[#FFD700] group-hover:scale-110 transition-transform object-cover"
                />
                André Carvalho
              </a>
              <span className="text-gray-500">•</span>
              <span className="text-gray-400 text-xs sm:text-sm">Especialista em Ferramentas</span>
            </div>
          </div>
        </div>
      </div>

      {/* Container Central */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <ExitIntentPopup />

        {/* 2. INTRODUÇÃO CURTA */}
        <div className="space-y-4 prose prose-lg max-w-none text-gray-700 mb-10">
          <p className="mb-5 leading-relaxed">
            Quem aperta parafusos longos em madeira maciça ou fura alvenaria todos os dias logo percebe a diferença quando o motor para de perder força por aquecimento.
          </p>
          <p className="mb-5 leading-relaxed">
            Escolher a melhor parafusadeira brushless significa levar um equipamento sem escovas de carvão, capaz de converter mais carga da bateria em torque útil com menor desgaste interno.
          </p>
          <p className="mb-5 leading-relaxed">
            Filtramos esta seleção para manter cinco modelos realmente testados e alinhados ao seu uso, analisando força em Nm, controle de embreagem, autonomia de baterias e durabilidade na bancada.
          </p>
        </div>

        {/* 3. SIMULADOR RÁPIDO DE ESCOLHA */}
        <div className="my-8 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
          <div className="flex items-center gap-3 mb-4">
            <HelpCircle className="text-[#FFD700] w-6 h-6 shrink-0" />
            <h2 className="text-xl font-bold">Simulador Rápido: Qual modelo brushless combina com o seu uso?</h2>
          </div>
          <p className="text-gray-300 text-sm mb-4">
            Escolha abaixo a sua rotina predominante para ir direto ao modelo mais indicado:
          </p>

          <div className="grid sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setQuizProfile('obra')}
              className={`py-3 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center ${
                quizProfile === 'obra'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Obra, Madeira Maciça e Impacto 18V/20V</span>
              <ArrowRight size={18} />
            </button>

            <button
              type="button"
              onClick={() => setQuizProfile('marcenaria')}
              className={`py-3 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center ${
                quizProfile === 'marcenaria'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Marcenaria, Móveis e Cantos Estreitos</span>
              <ArrowRight size={18} />
            </button>
          </div>

          {quizProfile && (
            <div className="mt-6 p-4 bg-gray-800/80 border border-gray-700 rounded-xl">
              {quizProfile === 'obra' ? (
                <p className="text-sm leading-relaxed text-gray-200">
                  Recomendação Direta: Para força bruta e duas baterias na caixa, vá de{' '}
                  <a href="#dewalt-dcd7771d2" className="text-[#FFD700] underline font-bold">
                    DeWALT DCD7771D2 20V MAX*
                  </a>
                  {' '}ou garanta corpo compacto 18V com pacote completo na{' '}
                  <a href="#bosch-gsb-185-li" className="text-[#FFD700] underline font-bold">
                    Bosch GSB 185-LI
                  </a>
                  .
                </p>
              ) : (
                <p className="text-sm leading-relaxed text-gray-200">
                  Recomendação Direta: Para leveza absoluta dentro de armários sem fadiga no punho, confira a{' '}
                  <a href="#dewalt-dcd710d2" className="text-[#FFD700] underline font-bold">
                    DeWALT 12V DCD710D2
                  </a>
                  {' '}ou o equilíbrio da{' '}
                  <a href="#stanley-sbd710c2k" className="text-[#FFD700] underline font-bold">
                    Stanley 20V SBD710C2K
                  </a>
                  .
                </p>
              )}
            </div>
          )}
        </div>

        {/* 4. VITRINE MISTA COM TABELA RESUMO */}
        <div className="mb-16 max-w-[850px] mx-auto bg-white p-3 rounded-2xl sm:p-6 border border-gray-200 shadow-sm">
          <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
            Lista das 5 Melhores Parafusadeiras Brushless
          </h2>

          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
            <table className="w-full border-collapse">
              <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold border-b border-gray-200">
                <tr>
                  <th className="p-3 text-center w-[70px] sm:w-[90px]">Foto</th>
                  <th className="p-3 text-left">Modelo Analisado</th>
                  <th className="p-3 text-left hidden md:table-cell">Destaque</th>
                  <th className="p-3 text-center hidden sm:table-cell">Nota</th>
                  <th className="p-3 text-center w-[100px] sm:w-[150px]">Ação</th>
                </tr>
              </thead>
              <tbody>
                {showcaseItems.map((item) => {
                  const product = products[item.id];
                  if (!product) return null;

                  return (
                    <tr key={item.id} className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50/80 transition-colors">
                      <td className="p-2 align-middle text-center">
                        <div className="w-[45px] h-[45px] sm:w-[60px] sm:h-[60px] border border-gray-200 rounded flex items-center justify-center p-0.5 bg-white mx-auto">
                          <img
                            src={item.thumbSrc}
                            alt={product.name}
                            title={product.name}
                            width={60}
                            height={60}
                            className="max-w-full max-h-full block object-contain mix-blend-multiply"
                            loading="lazy"
                          />
                        </div>
                      </td>
                      <td className="p-2 align-middle">
                        <a
                          href={`#${item.anchorId}`}
                          className="text-sm sm:text-base font-bold text-[#1a1a1a] hover:text-[#854d0e] hover:underline leading-tight block"
                        >
                          {item.shortName}
                        </a>
                        <div className="text-[11px] text-gray-500 mt-1 md:hidden">{item.category}</div>
                        <div className="text-[11px] font-bold text-[#854d0e] mt-0.5 sm:hidden">Nota: {item.score}</div>
                      </td>
                      <td className="p-2 align-middle text-gray-600 text-xs sm:text-sm hidden md:table-cell">
                        {item.category}
                      </td>
                      <td className="p-2 align-middle text-center hidden sm:table-cell">
                        <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap">
                          {item.score}
                        </span>
                      </td>
                      <td className="p-2 align-middle text-center">
                        <a
                          href={product.link}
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

        {/* 5. ANÁLISE DETALHADA DOS 5 MODELOS */}
        <div className="space-y-16">
          <h2 className="text-3xl font-extrabold text-[#1a1a1a] border-b-4 border-[#FFD700] pb-2 mt-12">
            Análise Detalhada das 5 Campeãs Selecionadas
          </h2>

          {/* MODELO 1: DEWALT DCD7771D2 */}
          <section id="dewalt-dcd7771d2" className="scroll-mt-24 pt-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              1. Parafusadeira e Furadeira 1/2&quot; DeWALT 20V MAX* Brushless DCD7771D2
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-furadeira-e-parafusadeira/Parafusadeira-Furadeira-12-13-mm-20-V-｜-DCD7771D2-BR-1.webp"
                alt="Parafusadeira e Furadeira 1/2 DEWALT 20V MAX Brushless DCD7771D2-BR"
                title="DEWALT DCD7771D2-BR 20V Brushless"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-4 leading-relaxed">
                A DeWALT DCD7771D2 entrega o equilíbrio entre controle fino e força bruta que profissionais exigem em montagens estruturais e carpintaria pesada.
              </p>
              <p className="mb-4 leading-relaxed">
                Equipada com motor brushless 20V MAX* e mandril metálico de 1/2 polegada (13 mm), ela sustenta até 65 Nm de torque máximo sem aquecer excessivamente em séries longas de parafusamento.
              </p>
              <p className="mb-4 leading-relaxed">
                Os 15 ajustes no anel de embreagem impedem que a cabeça do parafuso afunde no MDF, enquanto as duas baterias de 2,0 Ah inclusas mantêm o ritmo sem pausas longas na tomada.
              </p>
            </div>

            <div className="overflow-x-auto mt-6">
              <table className="min-w-full border-collapse bg-white rounded-lg shadow-sm border border-gray-200">
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <th className="px-4 py-3 bg-gray-50 text-left text-sm font-semibold text-gray-700">Plataforma / Torque</th>
                    <td className="px-4 py-3 text-sm text-gray-600">20V MAX* Brushless / Até 65 Nm</td>
                  </tr>
                  <tr>
                    <th className="px-4 py-3 bg-gray-50 text-left text-sm font-semibold text-gray-700">Mandril / Velocidades</th>
                    <td className="px-4 py-3 text-sm text-gray-600">13 mm (1/2&quot;) aperto rápido / 2 marchas (0-500 e 0-1.750 rpm)</td>
                  </tr>
                  <tr>
                    <th className="px-4 py-3 bg-gray-50 text-left text-sm font-semibold text-gray-700">Pacote Incluso</th>
                    <td className="px-4 py-3 text-sm text-gray-600">2 baterias 2,0 Ah, carregador bivolt e bolsa de transporte</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <AffiliateCard id="DEWALT Parafusadeira Furadeira 1/2″ 13 mm 20 V ｜ DCD7771D2-BR" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Motor brushless robusto com 65 Nm de torque real.</li>
                  <li>Duas baterias de 2,0 Ah reduzem paradas durante o serviço.</li>
                  <li>Mandril de 13 mm firme para brocas largas e serras-copo.</li>
                  <li>Empunhadura equilibrada com excelente controle no gatilho.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Investimento inicial mais alto frente a kits de entrada.</li>
                  <li>Sem função impacto dedicada para alvenaria dura frequente.</li>
                </ul>
              </div>
            </div>

            <div className="mt-8 overflow-x-auto rounded-xl border border-gray-200 bg-white">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Critério Avaliado</th>
                    <th className="px-4 py-3 text-center text-xs font-bold text-gray-500 uppercase tracking-wider w-[100px]">Nota</th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Comportamento na Prática</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-sm text-gray-700">
                  <tr>
                    <td className="px-4 py-3 font-semibold">Torque e Constância</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.9 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Avança em madeira maciça e ferragens sem engasgos.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Autonomia do Kit</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.7 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Par de baterias 2,0 Ah cobre turnos completos de montagem.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* MODELO 2: DEWALT DCD710D2 */}
          <section id="dewalt-dcd710d2" className="scroll-mt-24 pt-10 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              2. Parafusadeira e Furadeira DeWALT 12V DCD710D2
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-parafusadeira/Furadeira e Parafusadeira Dewalt DCD710D2.webp"
                alt="Parafusadeira e Furadeira DeWALT 12V DCD710D2 compacta"
                title="DeWALT DCD710D2 12V"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-4 leading-relaxed">
                A DeWALT DCD710D2 de 12V mira diretamente marceneiros, montadores e hobbistas que trabalham o dia todo dentro de nichos de armários ou acima da linha dos ombros.
              </p>
              <p className="mb-4 leading-relaxed">
                Mais curta e leve do que qualquer máquina de 20V, ela evita fadiga no punho em montagens delicadas e alcança dobradiças em cantos apertados sem bater na lateral do móvel.
              </p>
              <p className="mb-4 leading-relaxed">
                Apesar do porte compacto, seus 15 ajustes de torque e duas velocidades mecânicas oferecem controle sensível no gatilho junto com duas baterias de 2,0 Ah inclusas.
              </p>
            </div>

            <div className="overflow-x-auto mt-6">
              <table className="min-w-full border-collapse bg-white rounded-lg shadow-sm border border-gray-200">
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <th className="px-4 py-3 bg-gray-50 text-left text-sm font-semibold text-gray-700">Plataforma / Torque</th>
                    <td className="px-4 py-3 text-sm text-gray-600">12V MAX / Até 24 Nm (15 posições de embreagem)</td>
                  </tr>
                  <tr>
                    <th className="px-4 py-3 bg-gray-50 text-left text-sm font-semibold text-gray-700">Mandril / Velocidades</th>
                    <td className="px-4 py-3 text-sm text-gray-600">10 mm (3/8&quot;) aperto rápido / 2 marchas (0-400 e 0-1.500 rpm)</td>
                  </tr>
                  <tr>
                    <th className="px-4 py-3 bg-gray-50 text-left text-sm font-semibold text-gray-700">Pacote Incluso</th>
                    <td className="px-4 py-3 text-sm text-gray-600">2 baterias 2,0 Ah, carregador e bolsa resistente</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <AffiliateCard id="Furadeira-e-Parafusadeira-Dewalt-DCD710D2" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Corpo muito leve e equilibrado para marcenaria fina.</li>
                  <li>Gatilho progressivo preciso evita espanar parafusos pequenos.</li>
                  <li>Acompanha duas baterias de 2,0 Ah prontas para revezamento.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Sem função impacto para perfurar concreto ou alvenaria densa.</li>
                  <li>Mandril de 10 mm limita brocas grossas de obra.</li>
                </ul>
              </div>
            </div>
          </section>

          <BunnerDoMeio />

          {/* MODELO 3: BOSCH GSB 18V-50 */}
          <section id="bosch-gsb-18v-50" className="scroll-mt-24 pt-10 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              3. Parafusadeira e Furadeira Bosch GSB 18V-50 Brushless
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-furadeira-e-parafusadeira/ParafusadeiraFuradeira-Impacto-GBS-18v50.webp"
                alt="Parafusadeira e Furadeira de Impacto Bosch GSB 18V-50 Brushless"
                title="Bosch GSB 18V-50 Brushless"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-4 leading-relaxed">
                A Bosch GSB 18V-50 foi projetada para quem alterna madeira densa, chapas metálicas e alvenaria leve em um ritmo profissional constante.
              </p>
              <p className="mb-4 leading-relaxed">
                Seu motor brushless combinado ao mandril metálico de 13 mm entrega 50 Nm de torque contínuo com 20 posições de embreagem para ajustar a força exata de cada fixação.
              </p>
              <p className="mb-4 leading-relaxed">
                Além da função impacto integrada, o sistema eletrônico ECP protege as duas baterias de 2,0 Ah contra sobrecarga térmica e descarga profunda.
              </p>
            </div>

            <div className="overflow-x-auto mt-6">
              <table className="min-w-full border-collapse bg-white rounded-lg shadow-sm border border-gray-200">
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <th className="px-4 py-3 bg-gray-50 text-left text-sm font-semibold text-gray-700">Motor / Torque</th>
                    <td className="px-4 py-3 text-sm text-gray-600">Brushless 18V / 50 Nm (20+1 níveis com impacto)</td>
                  </tr>
                  <tr>
                    <th className="px-4 py-3 bg-gray-50 text-left text-sm font-semibold text-gray-700">Mandril / Proteção</th>
                    <td className="px-4 py-3 text-sm text-gray-600">13 mm metálico / Sistema ECP contra superaquecimento</td>
                  </tr>
                  <tr>
                    <th className="px-4 py-3 bg-gray-50 text-left text-sm font-semibold text-gray-700">Pacote Incluso</th>
                    <td className="px-4 py-3 text-sm text-gray-600">2 baterias 18V 2,0 Ah, carregador bivolt e maleta</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <AffiliateCard id="Parafusadeira/Furadeira Impacto GBS 18V50" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Mandril totalmente metálico de 13 mm resistente a trancos.</li>
                  <li>Função impacto abre furos rápidos em tijolo e parede comum.</li>
                  <li>Proteção eletrônica ECP preserva células e motor sob esforço.</li>
                  <li>20 ajustes finos garantem precisão até em compensados finos.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Cabeçote mais volumoso que modelos compactos em cantos fundos.</li>
                  <li>Peso cansa mais rápido em montagens prolongadas acima da cabeça.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* MODELO 4: STANLEY SBD710C2K */}
          <section id="stanley-sbd710c2k" className="scroll-mt-24 pt-10 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              4. Parafusadeira Stanley 20V Brushless SBD710C2K
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-parafusadeira-custo-beneficio/Parafusadeira Stanley 20V Brushless SBD710C2K.webp"
                alt="Parafusadeira Stanley 20V Brushless SBD710C2K da linha V20"
                title="Stanley 20V Brushless SBD710C2K"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-4 leading-relaxed">
                A Stanley SBD710C2K entra como a alternativa mais atraente em custo-benefício para quem quer entrar na tecnologia brushless de 20V sem pagar preço de linha industrial topo.
              </p>
              <p className="mb-4 leading-relaxed">
                Integrada à plataforma intercambiável V20 da marca, entrega até 60 Nm de torque, mandril de aperto rápido de 13 mm e 16 posições de embreagem para evitar danos em madeira ou metal.
              </p>
              <p className="mb-4 leading-relaxed">
                Suas duas baterias de 1,5 Ah pedem recargas mais frequentes em serviços pesados contínuos, mas garantem peso equilibrado e troca rápida na bancada.
              </p>
            </div>

            <div className="overflow-x-auto mt-6">
              <table className="min-w-full border-collapse bg-white rounded-lg shadow-sm border border-gray-200">
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <th className="px-4 py-3 bg-gray-50 text-left text-sm font-semibold text-gray-700">Plataforma / Torque</th>
                    <td className="px-4 py-3 text-sm text-gray-600">20V V20 Brushless / 60 Nm (16 posições de torque)</td>
                  </tr>
                  <tr>
                    <th className="px-4 py-3 bg-gray-50 text-left text-sm font-semibold text-gray-700">Mandril / Baterias</th>
                    <td className="px-4 py-3 text-sm text-gray-600">13 mm sem chave / 2 baterias 1,5 Ah + carregador e maleta</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <AffiliateCard id="Parafusadeira Stanley 20V Brushless SBD710C2K" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>60 Nm de torque brushless com valor bem competitivo no segmento 20V.</li>
                  <li>Compatível com todo o ecossistema de baterias Stanley V20.</li>
                  <li>Acompanha duas baterias na maleta desde a compra inicial.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Baterias de 1,5 Ah esgotam mais rápido em sequências pesadas.</li>
                  <li>Versão voltada a madeira e metal sem percussão para concreto duro.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* MODELO 5: BOSCH GSB 185-LI */}
          <section id="bosch-gsb-185-li" className="scroll-mt-24 pt-10 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              5. Parafusadeira de Impacto Bosch 18V GSB 185-LI + Kit 300 Peças
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-parafusadeira/Bosch GSB 185-LI e Kit 300 Pecas.webp"
                alt="Parafusadeira de Impacto Bosch 18V GSB 185-LI Brushless com Kit 300 Peças"
                title="Bosch GSB 185-LI Brushless 18V"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-4 leading-relaxed">
                A Bosch GSB 185-LI reúne o melhor dos dois mundos para quem quer equipar a oficina de uma vez só: corpo curto quase do tamanho de uma 12V aliado a motor brushless 18V de alta eficiência.
              </p>
              <p className="mb-4 leading-relaxed">
                Entregando até 50 Nm de torque em trabalho pesado, 1.900 rpm e mandril metálico de 13 mm com função impacto, entra em nichos estreitos sem perder potência na alvenaria ou na madeira.
              </p>
              <p className="mb-4 leading-relaxed">
                O kit acompanha bateria 18V de 2,0 Ah, carregador bivolt e maleta completa com 300 acessórios prontos para uso, exigindo apenas atenção se você preferir comprar uma segunda bateria depois.
              </p>
            </div>

            <div className="overflow-x-auto mt-6">
              <table className="min-w-full border-collapse bg-white rounded-lg shadow-sm border border-gray-200">
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <th className="px-4 py-3 bg-gray-50 text-left text-sm font-semibold text-gray-700">Motor / Velocidade</th>
                    <td className="px-4 py-3 text-sm text-gray-600">Brushless 18V / Até 1.900 rpm e 20+1 posições com impacto</td>
                  </tr>
                  <tr>
                    <th className="px-4 py-3 bg-gray-50 text-left text-sm font-semibold text-gray-700">Mandril / Pacote</th>
                    <td className="px-4 py-3 text-sm text-gray-600">13 mm metálico / 1 bateria 2,0 Ah + maleta com 300 acessórios</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <AffiliateCard id="parafusadeira-bosch-gsb-185-li" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Corpo ultracompacto com força 18V brushless e função impacto.</li>
                  <li>Maleta com 300 brocas, bits e buchas elimina gastos extras imediatos.</li>
                  <li>Excelente ergonomia e visibilidade em locais apertados.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Inclui apenas uma bateria de fábrica neste pacote promocional.</li>
                  <li>Maleta grande ocupa mais espaço no porta-malas ou armário.</li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        {/* 6. BANNER DE CROSS-SELL */}
        <div className="my-16 p-8 bg-gray-50 border border-gray-200 rounded-2xl shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <ShoppingBag className="text-[#854d0e] shrink-0" size={28} />
            <h3 className="text-2xl font-bold text-[#1a1a1a]">
              Acessórios Recomendados para Completar Sua Parafusadeira Brushless
            </h3>
          </div>
          <p className="text-gray-600 mb-6 text-base leading-relaxed">
            Para aproveitar o torque extra de motores sem escovas sem espanar fendas ou queimar pontas comuns, vale separar acessórios compatíveis e proteção básica:
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-5 rounded-xl border border-gray-200 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <span className="text-xs font-bold bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 py-1 px-3 rounded-full uppercase tracking-wider mb-3 inline-block">
                  Essencial
                </span>
                <div className="h-44 w-full flex items-center justify-center p-3 mb-4 bg-gray-50 rounded-lg border border-gray-100 overflow-hidden">
                  <img
                    src={crossSellProducts['kit-brocas-bits'].image}
                    alt="Kit Maleta Titânio 103 Peças Bosch com brocas e pontas"
                    width={300}
                    height={300}
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <h4 className="text-lg font-bold text-[#1a1a1a] mb-2">
                  {crossSellProducts['kit-brocas-bits'].name}
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  Reúne brocas de titânio para metal, madeira e alvenaria junto com pontas variadas organizadas em maleta rígida.
                </p>
              </div>
              <a
                href={crossSellProducts['kit-brocas-bits'].link}
                target="_blank"
                rel="noopener noreferrer sponsored nofollow"
                className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-center font-bold text-sm py-2.5 px-4 rounded-lg block mt-4 transition-all no-underline shadow-sm"
              >
                VER PREÇO
              </a>
            </div>

            <div className="bg-white p-5 rounded-xl border border-gray-200 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <span className="text-xs font-bold bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 py-1 px-3 rounded-full uppercase tracking-wider mb-3 inline-block">
                  Precisão
                </span>
                <div className="h-44 w-full flex items-center justify-center p-3 mb-4 bg-gray-50 rounded-lg border border-gray-100 overflow-hidden">
                  <img
                    src={crossSellProducts['jogo-bits-31'].image}
                    alt="Jogo de Bits de Precisão para Parafusadeira"
                    width={300}
                    height={300}
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <h4 className="text-lg font-bold text-[#1a1a1a] mb-2">
                  Jogo de Pontas Mini X-Line 25 Peças
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  Estojo compacto com bits Phillips, Pozidriv e Torx de aço resistente mais prolongador magnético firme.
                </p>
              </div>
              <a
                href={crossSellProducts['jogo-bits-31'].link}
                target="_blank"
                rel="noopener noreferrer sponsored nofollow"
                className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-center font-bold text-sm py-2.5 px-4 rounded-lg block mt-4 transition-all no-underline shadow-sm"
              >
                VER PREÇO
              </a>
            </div>

            <div className="bg-white p-5 rounded-xl border border-gray-200 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <span className="text-xs font-bold bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 py-1 px-3 rounded-full uppercase tracking-wider mb-3 inline-block">
                  Segurança
                </span>
                <div className="h-44 w-full flex items-center justify-center p-3 mb-4 bg-gray-50 rounded-lg border border-gray-100 overflow-hidden">
                  <img
                    src={crossSellProducts['kit-epi'].image}
                    alt="Óculos de proteção para uso com parafusadeiras e furadeiras"
                    width={300}
                    height={300}
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <h4 className="text-lg font-bold text-[#1a1a1a] mb-2">
                  {crossSellProducts['kit-epi'].name}
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  Protege os olhos contra lascas de madeira, cavacos metálicos e pó fino durante perfurações acima da altura do rosto.
                </p>
              </div>
              <a
                href={crossSellProducts['kit-epi'].link}
                target="_blank"
                rel="noopener noreferrer sponsored nofollow"
                className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-center font-bold text-sm py-2.5 px-4 rounded-lg block mt-4 transition-all no-underline shadow-sm"
              >
                VER PREÇO
              </a>
            </div>
          </div>
        </div>

        {/* 7. GUIA TÉCNICO: MOTOR BRUSHLESS, VOLTAGEM E RECURSOS */}
        <section className="mt-16 pt-12 border-t border-gray-200 space-y-10">
          <div>
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6">
              Mais Informações Sobre Parafusadeiras Brushless
            </h2>
            <div className="w-full flex justify-center mb-8">
              <img
                src="/images/blog/melhor-parafusadeira-custo-beneficio/parafusadeiras-brushless.webp"
                alt="Componentes internos e aplicação prática de parafusadeiras com motor sem escovas"
                title="Tecnologia Brushless em Parafusadeiras"
                width={800}
                height={533}
                className="rounded-2xl shadow-md border border-gray-100 max-w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
            <div className="space-y-4 prose prose-lg max-w-none text-gray-700">
              <p className="mb-4 leading-relaxed">
                Migrar para máquinas com motor sem escovas representa um ganho prático imediato em autonomia, menor aquecimento da carcaça e vida útil estendida na oficina.
              </p>
              <p className="mb-4 leading-relaxed">
                Sem o atrito mecânico das escovas de carvão no coletor, uma parcela muito maior da carga da bateria se transforma em força real na ponta do mandril em vez de virar calor.
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-4">
              O Que É Motor Brushless e Como Ele Funciona?
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-4 leading-relaxed">
                No motor tradicional, duas peças de grafite chamadas escovas deslizam constantemente contra um eixo giratório metálico para passar corrente elétrica, gerando faíscas e desgaste gradual.
              </p>
              <p className="mb-4 leading-relaxed">
                Já na engenharia sem escovas, sensores e uma placa eletrônica alternam o campo magnético diretamente nas bobinas ao redor de ímãs permanentes, girando o eixo sem contato físico.
              </p>
              <p className="mb-4 leading-relaxed">
                Se quiser conhecer em detalhes cada peça desse conjunto eletrônico, leia nosso artigo completo explicando{' '}
                <a
                  href="/o-que-e-uma-parafusadeira-brushless/"
                  className="text-[#854d0e] font-semibold hover:underline"
                >
                  o que é uma parafusadeira brushless
                </a>
                .
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-4">
              Quais as Vantagens Práticas dos Motores Sem Escovas?
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-4 leading-relaxed">
                A primeira vantagem perceptível na bancada é o ganho de rendimento por carga, permitindo apertar mais parafusos antes de precisar trocar o pack de bateria.
              </p>
              <p className="mb-4 leading-relaxed">
                Como o motor trabalha bem mais frio e não acumula pó de grafite no interior, a máquina suporta rotinas pesadas com menos quedas de rotação e quase nenhuma manutenção corretiva.
              </p>
              <p className="mb-4 leading-relaxed">
                Além disso, a resposta do gatilho fica mais imediata e linear, facilitando iniciar furos delicados sem que o bit escape da cabeça do parafuso.
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a]">
              Potência vs. Portabilidade: 12V ou 18V/20V?
            </h3>
            <p className="mb-4 leading-relaxed text-gray-700">
              Para montagens de móveis planejados, dobradiças e serviços demorados dentro de armários, modelos compactos de 12V poupam os braços sem abrir mão de precisão.
            </p>
            <p className="mb-4 leading-relaxed text-gray-700">
              Por outro lado, quem fura paredes, madeira maciça e perfis metálicos grossos precisa da reserva extra de torque das plataformas 18V e 20V.
            </p>
            <p className="leading-relaxed text-gray-700">
              Ainda está em dúvida entre as duas faixas de tensão? Veja nosso comparativo direto sobre{' '}
              <a
                href="/qual-a-melhor-parafusadeira-12v-ou-20v/"
                className="text-[#854d0e] font-semibold hover:underline"
              >
                parafusadeira 12V ou 20V
              </a>
              .
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-4">
              Durabilidade das Marcas e Recursos Essenciais
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-4 leading-relaxed">
                Priorize fabricantes com plataforma de baterias consolidada e fácil acesso a peças de reposição no Brasil, garantindo que o investimento continue útil por muitos anos.
              </p>
              <p className="mb-4 leading-relaxed">
                No momento da compra, confira se a máquina conta com mandril metálico de 13 mm para uso pesado, controle progressivo no gatilho e luz LED voltada direto para o ponto de furo.
              </p>
              <p className="mb-4 leading-relaxed">
                Combine a máquina com ponteiras imantadas de aço resistente escolhendo corretamente na lista dos{' '}
                <a
                  href="/melhor-bits-para-parafusadeira/"
                  className="text-[#854d0e] font-semibold hover:underline"
                >
                  melhores bits para parafusadeira
                </a>
                .
              </p>
            </div>
          </div>

          {/* Avatar E-E-A-T */}
          <div className="w-full flex justify-center my-6">
            <a href="/author/andre-carvalho/" aria-label="Perfil de André Carvalho">
              <img
                src="/images/autores/andre-carvalho.webp"
                alt="André Carvalho"
                width={128}
                height={128}
                className="w-32 h-32 rounded-full object-cover border-4 border-[#FFD700] hover:scale-105 transition-transform duration-200 shadow-md"
                loading="lazy"
              />
            </a>
          </div>

          {/* Box Dica do Especialista */}
          <div className="my-8 p-6 bg-yellow-50 border-l-4 border-[#FFD700] rounded-r-xl shadow-sm text-gray-800">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="text-[#854d0e] shrink-0" size={20} />
              <h3 className="text-lg font-bold text-[#713f12]">
                Dica Prática do Especialista
              </h3>
            </div>
            <p className="text-base leading-relaxed font-medium text-gray-800">
              Parafusadeiras brushless respondem melhor quando você usa a marcha 1 ao apertar parafusos longos em madeira maciça e deixa a marcha 2 apenas para brocas finas em furação rápida.
            </p>
          </div>
        </section>

        <BunnerDoMeio />

        {/* 8. PERGUNTAS FREQUENTES */}
        <section className="mt-16 bg-white p-6 md:p-8 rounded-2xl border border-gray-200 shadow-sm">
          <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4 text-center">
            Perguntas Frequentes Sobre Parafusadeiras Brushless
          </h2>
          <p className="text-gray-600 text-center mb-8 max-w-2xl mx-auto">
            Tire as dúvidas finais sobre motores sem escovas, escolha de voltagem e cuidados com as baterias.
          </p>

          <div className="space-y-4">
            {faqItems.map((faq, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left px-5 py-4 flex items-center justify-between font-bold text-gray-900 hover:bg-gray-100/80 transition-colors focus:outline-none"
                >
                  <span className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#FFD700] text-[#1a1a1a] flex items-center justify-center font-bold text-xs shrink-0">
                      {index + 1}
                    </span>
                    {faq.question}
                  </span>
                  {openFaq === index ? (
                    <ChevronUp className="text-gray-600 shrink-0" />
                  ) : (
                    <ChevronDown className="text-gray-600 shrink-0" />
                  )}
                </button>

                {openFaq === index && (
                  <div className="px-5 pb-5 pt-2 text-gray-700 border-t border-gray-200 space-y-3 bg-white">
                    {faq.answer.map((paragraph, pIndex) => (
                      <p key={pIndex} className="leading-relaxed text-sm mb-3">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 9. CONCLUSÃO DE ALTO CONTRASTE */}
        <section className="mt-16 bg-[#1a1a1a] text-white p-8 md:p-12 rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#FFD700] opacity-10 rounded-full blur-3xl -mr-32 -mt-32" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#FFD700] opacity-10 rounded-full blur-3xl -ml-32 -mb-32" />

          <div className="relative z-10 space-y-4">
            <h2 className="text-3xl font-black mb-6 text-[#FFD700] tracking-tight">
              Conclusão: Qual Parafusadeira Brushless Escolher?
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed">
              Para quem precisa de força bruta com duas baterias 2,0 Ah em carpintaria ou montagens pesadas, a DeWALT DCD7771D2 assume a ponta com 65 Nm de torque constante.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Se você busca impacto para alvenaria em pacote moderno e compacto, a Bosch GSB 185-LI (Kit 300 Peças) entrega a bancada completa, enquanto a Bosch GSB 18V-50 atende rotinas profissionais intensas com duas baterias.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Já para economizar na plataforma 20V sem abrir mão do motor sem escovas, a Stanley SBD710C2K resolve com folga, e a DeWALT DCD710D2 continua imbatível em leveza nos móveis planejados.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default MelhorParafusadeiraBrushless;
