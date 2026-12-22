import React, { useState } from 'react';
import { products } from '../data/products';
import { AffiliateCard } from './AffiliateCard';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface MandrilShowcaseItem {
  id: string;
  productId: keyof typeof products;
  shortName: string;
  category: string;
  score: string;
  thumbImage: string;
}

const mandrilShowcaseItems: MandrilShowcaseItem[] = [
  {
    id: 'mtx-13mm-chave',
    productId: 'MTX Mandril P/ Furadeira Com Rosca 13mm 1/2 Pol e Chave de Aperto',
    shortName: 'MTX 13 mm (1/2") com Chave',
    category: 'Uso Pesado / Máximo Aperto',
    score: '9.6',
    thumbImage: '/images/blog/1/MTX Mandril P Furadeira Com Rosca 13mm 12 Pol e Chave de Aperto.webp',
  },
  {
    id: 'eda-38-aperto-rapido',
    productId: 'Mandril-com-rosca-aperto-rapido-38″-–-Eda',
    shortName: 'Eda Aperto Rápido 3/8"',
    category: 'Troca Rápida em Marcenaria',
    score: '9.2',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Mandril-com-rosca-aperto-rapido-38″-–-Eda.webp',
  },
  {
    id: 'eda-2wu-chave',
    productId: 'Mandril 3/8″ com Chave (1.5 a 10mm) – Eda 2WU',
    shortName: 'Eda 2WU 3/8" com Chave (DIN 6349)',
    category: 'Precisão e Reposição Robusta',
    score: '9.4',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Mandril 38″ com Chave (1.5 a 10mm) – Eda 2WU.webp',
  },
  {
    id: 'bosch-13mm-original',
    productId: 'Mandril-13mm-para-parafusadeira-bosch-gsb-18v-50',
    shortName: 'Bosch Original 13 mm (1600A027W8)',
    category: 'Reposição GSB 18V-50 / 185-LI',
    score: '9.8',
    thumbImage: '/images/blog/1/Mandril 13mm (12\'\') Para Parafusadeira Bosch Gsb 18v-50.webp',
  },
  {
    id: 'vonder-38-aperto-rapido',
    productId: 'Mandril-38-aperto-rapido-10mm-vonder',
    shortName: 'Vonder 3/8" Aperto Rápido 10 mm',
    category: 'Custo-Benefício Leve (Sem Impacto)',
    score: '9.3',
    thumbImage: '/images/blog/1/Mandril 38 Aperto Rápido 10mm Muito Forte E Pratico Vonder.webp',
  },
];

const comparativeRows = [
  {
    model: 'MTX 13 mm com Chave',
    capacity: '1,5 a 13 mm',
    thread: '1/2"-24UNF',
    closure: 'Chave dentada',
    material: 'Aço tratado termicamente',
    bestFor: 'Alvenaria, aço e alto torque',
  },
  {
    model: 'Eda Aperto Rápido 3/8"',
    capacity: '0,8 a 10 mm',
    thread: '3/8"-24UNF',
    closure: 'Aperto rápido manual',
    material: 'Aço carbono',
    bestFor: 'Marcenaria e trocas ágeis',
  },
  {
    model: 'Eda 2WU 3/8" com Chave',
    capacity: '1,5 a 10 mm',
    thread: '3/8"-24UNF',
    closure: 'Chave dentada',
    material: 'Aço estampado + castanhas temperadas',
    bestFor: 'Furadeiras de bancada e precisão',
  },
  {
    model: 'Bosch 13 mm (GSB 18V-50)',
    capacity: '1,5 a 13 mm',
    thread: 'Padrão Bosch 18V',
    closure: 'Aperto rápido metálico',
    material: 'Metal de alta resistência',
    bestFor: 'GSB 18V-50 e GSB 185-LI originais',
  },
  {
    model: 'Vonder 3/8" Aperto Rápido',
    capacity: '0,8 a 10 mm',
    thread: '3/8"-24UNF',
    closure: 'Aperto rápido manual',
    material: 'Plástico de engenharia + garras em aço',
    bestFor: 'Parafusadeiras e uso sem impacto',
  },
];

const faqItems = [
  {
    question: 'Como saber se o mandril é compatível com a rosca da minha furadeira?',
    paragraphs: [
      'Confira no manual técnico da máquina ou medindo a ponta do eixo roscado: furadeiras e parafusadeiras leves costumam usar rosca 3/8"-24UNF, enquanto modelos de impacto maiores utilizam 1/2"-20UNF ou 1/2"-24UNF.',
      'Também observe modelos de coluna e bancada que usam encaixe cônico (como B16) sem rosca interna, além do sentido do parafuso trava central que tem rosca esquerda.',
    ],
  },
  {
    question: 'Mandril de aperto rápido segura bem na função impacto ou solta a broca?',
    paragraphs: [
      'Modelos metálicos reforçados com catraca de travamento interno (como o original Bosch 13 mm de 18V) seguram impactos moderados sem soltar.',
      'Já mandris de aperto rápido econômicos com corpo em plástico ou sem catraca travante devem operar apenas em rotação convencional, reservando alvenaria pesada para versões metálicas com chave.',
    ],
  },
  {
    question: 'Quais sinais indicam que chegou a hora de trocar o mandril antigo?',
    paragraphs: [
      'Quando a broca patina no meio do furo mesmo após apertar forte, quando o furo sai visivelmente largo ou quando a broca gira bambolêando fora do eixo, as três castanhas já gastaram de forma desigual.',
      'Em mandris com chave, dentes da coroa gastos ou estalos metálicos ao girar a capa também indicam substituição.',
    ],
  },
  {
    question: 'Como limpar e conservar o mandril novo para evitar travamentos?',
    paragraphs: [
      'Ao terminar cortes em gesso, concreto ou madeira, escove ou sopre com ar comprimido a poeira que entra pelos trilhos das castanhas.',
      'Evite deixar a ferramenta em locais úmidos e passe uma gota mínima de óleo fino apenas nas partes móveis se sentir a rosca pesada, secando bem o excesso.',
    ],
  },
];

const CheckIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const XIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const LightbulbIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M9 18h6" />
    <path d="M10 22h4" />
    <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
  </svg>
);

const ChevronDownIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const ArrowRightIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

export const QualMelhorMandrilParaFuradeira: React.FC = () => {
  const [quizProfile, setQuizProfile] = useState<'chave' | 'rapido' | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira-e-parafusadeira/qual-melhor-mandril-para-furadeira.webp"
            alt="Seleção dos melhores mandris com chave e aperto rápido para furadeira"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 via-[#1a1a1a]/95 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Guia de Reposição e Upgrade
            </span>
            <h1 className="text-3xl md:text-5xl font-black mb-6 leading-tight tracking-tight text-white">
              Os 5 Melhores Mandris para Furadeira em 2026:{' '}
              <span className="text-[#FFD700]">Aperto Rápido ou Com Chave?</span>
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Avaliamos opções de 3/8" e 1/2" da Bosch, MTX, Eda e Vonder para eliminar brocas patinando, conferir compatibilidade de rosca e acertar na troca.
            </p>
            <div className="inline-flex items-center justify-center gap-3 bg-white/10 border border-white/15 px-4 py-2 rounded-full">
              <a
                href="/author/andre-carvalho/"
                className="inline-flex items-center gap-2.5 text-sm font-semibold text-white hover:text-[#FFD700] transition-colors"
              >
                <img
                  src="/images/autores/andre-carvalho.webp"
                  alt=""
                  aria-hidden="true"
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full object-cover border border-[#FFD700]/60"
                />
                <span>Por André Carvalho</span>
              </a>
            </div>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Introdução direta de bancada */}
          <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-10">
            <p className="leading-relaxed">
              Quando a broca começa a escorregar dentro do encaixe ou o furo sai alargado na madeira e na parede, quase sempre o culpado na bancada não é o motor da máquina, mas um mandril com castanhas gastas ou mal dimensionado.
            </p>
            <p className="leading-relaxed">
              Escolher entre os melhores mandris para furadeira exige cruzar três dados antes da compra: o tipo de fechamento (com chave ou aperto rápido), a capacidade em milímetros (10 mm ou 13 mm) e o padrão exato da rosca do eixo.
            </p>
            <p className="leading-relaxed">
              Se você também precisa remover a peça antiga travada antes de instalar o componente novo, confira nosso passo a passo de{' '}
              <a href="/como-trocar-o-mandril-da-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                como trocar o mandril da furadeira
              </a>
              .
            </p>
          </div>

          {/* Simulador Rápido */}
          <section className="my-10 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FFD700] mb-2">
              Simulador Rápido: Qual Mandril Resolve Sua Rotina?
            </h2>
            <p className="text-gray-300 text-sm mb-5">
              Escolha o tipo de serviço predominante para ver nossa indicação direta na lista abaixo:
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setQuizProfile('chave')}
                className={`py-3.5 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center ${
                  quizProfile === 'chave'
                    ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                    : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
                }`}
              >
                <span>Aperto Firme / Metal e Alvenaria Pesada</span>
                <ArrowRightIcon className="w-4 h-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => setQuizProfile('rapido')}
                className={`py-3.5 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center ${
                  quizProfile === 'rapido'
                    ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                    : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
                }`}
              >
                <span>Troca Ágil Sem Chave / Marcenaria e Casa</span>
                <ArrowRightIcon className="w-4 h-4 shrink-0" />
              </button>
            </div>

            {quizProfile && (
              <div className="mt-5 p-4 bg-gray-800/80 border border-gray-700 rounded-xl text-sm text-gray-200 leading-relaxed">
                {quizProfile === 'chave' ? (
                  <p>
                    Recomendação na bancada: se a máquina aceita rosca 1/2&quot;, vá de{' '}
                    <a href="#mtx-13mm-chave" className="text-[#FFD700] font-bold underline">
                      MTX 13 mm com Chave
                    </a>{' '}
                    para máxima pressão; em eixos de 3/8&quot;, o{' '}
                    <a href="#eda-2wu-chave" className="text-[#FFD700] font-bold underline">
                      Eda 2WU DIN 6349
                    </a>{' '}
                    mantém castanhas temperadas sem folga.
                  </p>
                ) : (
                  <p>
                    Recomendação na bancada: para reposição oficial 18V Bosch escolha o{' '}
                    <a href="#bosch-13mm-original" className="text-[#FFD700] font-bold underline">
                      Bosch 13 mm Original
                    </a>
                    ; para furadeiras leves 3/8&quot; sem impacto, o{' '}
                    <a href="#vonder-38-aperto-rapido" className="text-[#FFD700] font-bold underline">
                      Vonder 3/8&quot; Aperto Rápido
                    </a>{' '}
                    e o{' '}
                    <a href="#eda-38-aperto-rapido" className="text-[#FFD700] font-bold underline">
                      Eda 3/8&quot; Aço Carbono
                    </a>{' '}
                    aceleram a troca de bits e brocas.
                  </p>
                )}
              </div>
            )}
          </section>

          {/* Vitrine Resumo */}
          <section className="mb-14 bg-white p-4 sm:p-6 rounded-2xl border border-gray-200 shadow-sm">
            <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
              Melhores Mandris para Comprar Online
            </h2>
            <div className="overflow-x-auto rounded-xl border border-gray-200">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold border-b border-gray-200">
                  <tr>
                    <th className="p-3 text-center w-[70px] sm:w-[90px]">Foto</th>
                    <th className="p-3 text-left">Modelo</th>
                    <th className="p-3 text-left hidden md:table-cell">Indicação</th>
                    <th className="p-3 text-center hidden sm:table-cell">Nota</th>
                    <th className="p-3 text-center w-[105px] sm:w-[140px]">Oferta</th>
                  </tr>
                </thead>
                <tbody>
                  {mandrilShowcaseItems.map((item) => {
                    const registered = products[item.productId];
                    return (
                      <tr key={item.id} className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50/80 transition-colors">
                        <td className="p-2 text-center align-middle">
                          <div className="w-[48px] h-[48px] sm:w-[60px] sm:h-[60px] border border-gray-200 rounded flex items-center justify-center p-0.5 bg-white mx-auto">
                            <img
                              src={item.thumbImage}
                              alt={registered?.name || item.shortName}
                              width={60}
                              height={60}
                              loading="lazy"
                              className="max-w-full max-h-full block object-contain mix-blend-multiply"
                            />
                          </div>
                        </td>
                        <td className="p-2 align-middle">
                          <a href={`#${item.id}`} className="text-sm sm:text-base font-bold text-[#1a1a1a] hover:text-[#854d0e] hover:underline leading-tight block">
                            {item.shortName}
                          </a>
                          <div className="text-[11px] text-gray-600 mt-0.5 md:hidden">{item.category}</div>
                          <div className="text-[11px] font-bold text-[#854d0e] mt-0.5 sm:hidden">Nota: {item.score} / 10</div>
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
                            href={registered?.link || '#'}
                            target="_blank"
                            rel="noopener noreferrer sponsored nofollow"
                            className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] font-bold no-underline text-xs py-2 px-3 rounded-lg whitespace-nowrap inline-block transition-all sm:py-2.5 sm:px-5 shadow-sm"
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
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
              Comparativo Técnico dos 5 Mandris Selecionados
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Confira capacidade de abertura, rosca de conexão e construção antes de comparar os detalhes individuais de cada peça.
            </p>
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-[#1a1a1a] text-white">
                  <tr>
                    <th className="p-3 font-bold">Modelo</th>
                    <th className="p-3 font-bold">Abertura</th>
                    <th className="p-3 font-bold">Rosca</th>
                    <th className="p-3 font-bold">Fechamento</th>
                    <th className="p-3 font-bold">Material</th>
                    <th className="p-3 font-bold">Melhor Para</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  {comparativeRows.map((row) => (
                    <tr key={row.model} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#1a1a1a]">{row.model}</td>
                      <td className="p-3">{row.capacity}</td>
                      <td className="p-3">{row.thread}</td>
                      <td className="p-3">{row.closure}</td>
                      <td className="p-3">{row.material}</td>
                      <td className="p-3">{row.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Análise Detalhada dos 5 Produtos */}
          <div className="space-y-14">
            <h2 className="text-3xl font-extrabold text-[#1a1a1a] border-b-4 border-[#FFD700] pb-2">
              Análise Detalhada dos Melhores Mandris
            </h2>

            {/* Produto 1: MTX 13mm */}
            <section id="mtx-13mm-chave" className="scroll-mt-24 pt-4">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #1 Melhor para Alto Torque
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,6 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                1. MTX Mandril P/ Furadeira Com Rosca 13mm 1/2 Pol e Chave de Aperto
              </h3>

              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/1/MTX Mandril P Furadeira Com Rosca 13mm 12 Pol e Chave de Aperto.webp"
                  alt="MTX Mandril P/ Furadeira Com Rosca 13mm 1/2 Pol e Chave de Aperto"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>

              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  O mandril MTX de 13 mm (1/2 polegada) com chave foi projetado para quem enfrenta perfurações pesadas em aço ou alvenaria e não pode arriscar a broca escorregando sob vibração intensa.
                </p>
                <p className="leading-relaxed">
                  Sua estrutura recebe tratamento térmico no corpo e na coroa dentada em liga de aço, mantendo o aperto firme nas três castanhas mesmo após trocas frequentes com a chave.
                </p>
                <p className="leading-relaxed">
                  A faixa de abertura de 1,5 mm até 13 mm cobre desde brocas finas de furo-guia até serras copo e hastes grossas de uso profissional na mesma máquina.
                </p>
                <p className="leading-relaxed">
                  Apenas confirme antes da compra se o eixo da sua furadeira segue a rosca 1/2&quot;-24UNF, pois equipamentos menores de 3/8&quot; ou marteletes SDS exigirão adaptador compatível.
                </p>
              </div>

              <div className="overflow-x-auto mt-6">
                <table className="min-w-full border-collapse bg-white rounded-lg shadow-sm border border-gray-200 text-sm">
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <th className="px-4 py-3 bg-gray-50 text-left font-semibold text-gray-700">Capacidade / Rosca</th>
                      <td className="px-4 py-3 text-gray-700">1,5 mm a 13 mm / 1/2&quot;-24UNF</td>
                    </tr>
                    <tr>
                      <th className="px-4 py-3 bg-gray-50 text-left font-semibold text-gray-700">Sistema de Fechamento</th>
                      <td className="px-4 py-3 text-gray-700">Chave de aperto manual inclusa</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>Pressão mecânica firme que trava a broca em esforço bruto</li>
                    <li>Corpo e coroa em aço resistente com tratamento térmico</li>
                    <li>Ampla faixa de fixação de 1,5 mm até 13 mm</li>
                    <li>Excelente custo-benefício para reposição pesada</li>
                  </ul>
                </div>

                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Exige sempre o uso da chave para apertar e soltar</li>
                    <li>Eixos de 3/8&quot; precisam de adaptador para encaixar</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: para furadeiras de impacto robustas acima de 700W usadas em alvenaria, chapas grossas e brocas até 13 mm.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: se você usa parafusadeira leve e troca de bit ou broca várias vezes por minuto.
                </p>
              </div>

              <AffiliateCard id="MTX Mandril P/ Furadeira Com Rosca 13mm 1/2 Pol e Chave de Aperto" />
            </section>

            {/* Produto 2: Eda Aperto Rápido 3/8 */}
            <section id="eda-38-aperto-rapido" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #2 Agilidade em Marcenaria
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,2 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                2. Mandril com Rosca Aperto Rápido 3/8&quot; – Eda
              </h3>

              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-furadeira-e-parafusadeira/Mandril-com-rosca-aperto-rapido-38″-–-Eda.webp"
                  alt="Mandril com rosca aperto rápido 3/8″ – Eda"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>

              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Para quem alterna toda hora entre broca de furo piloto e ponteira Phillips em montagens de móveis ou reparos em casa, eliminar a chave do mandril economiza bastante tempo.
                </p>
                <p className="leading-relaxed">
                  O modelo Eda de aperto rápido com rosca 3/8&quot; aceita acessórios de 0,8 mm a 10 mm com aperto manual direto no corpo texturizado, mantendo boa firmeza sem exigir ferramentas auxiliares.
                </p>
                <p className="leading-relaxed">
                  A construção em aço carbono combina resistência estrutural com peso equilibrado, reduzindo vibrações incômodas em madeiras, MDF e plásticos.
                </p>
                <p className="leading-relaxed">
                  Como todo aperto rápido manual voltado a custo baixo, ele deve ficar restrito a serviços leves e médios, evitando esforço industrial extremo em metais grossos.
                </p>
              </div>

              <div className="overflow-x-auto mt-6">
                <table className="min-w-full border-collapse bg-white rounded-lg shadow-sm border border-gray-200 text-sm">
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <th className="px-4 py-3 bg-gray-50 text-left font-semibold text-gray-700">Capacidade / Rosca</th>
                      <td className="px-4 py-3 text-gray-700">0,8 mm a 10 mm / 3/8&quot;-24UNF</td>
                    </tr>
                    <tr>
                      <th className="px-4 py-3 bg-gray-50 text-left font-semibold text-gray-700">Material</th>
                      <td className="px-4 py-3 text-gray-700">Aço carbono ergonômico de aperto rápido</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>Troca manual ágil sem depender de chave</li>
                    <li>Aceita brocas bem finas a partir de 0,8 mm até 10 mm</li>
                    <li>Estrutura em aço carbono com bom equilíbrio de peso</li>
                    <li>Compatível com a maioria das máquinas 3/8&quot;</li>
                  </ul>
                </div>

                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Limitado a hastes de até 10 mm</li>
                    <li>Menor aperto final do que modelos dentados com chave</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: em oficinas domésticas de marcenaria e montagens constantes onde agilidade na troca de broca pesa mais que força extrema.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: em furadeiras pesadas de impacto ou serviços contínuos em aço espesso.
                </p>
              </div>

              <AffiliateCard id="Mandril-com-rosca-aperto-rapido-38″-–-Eda" />
            </section>

            <BunnerDoMeio />

            {/* Produto 3: Eda 2WU com Chave */}
            <section id="eda-2wu-chave" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #3 Precisão Norma DIN 6349
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,4 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                3. Mandril 3/8&quot; com Chave (1.5 a 10mm) – Eda 2WU
              </h3>

              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-furadeira-e-parafusadeira/Mandril 38″ com Chave (1.5 a 10mm) – Eda 2WU.webp"
                  alt="Mandril 3/8″ com Chave (1.5 a 10mm) – Eda 2WU"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>

              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Para repor o mandril original gasto de furadeiras manuais, pneumáticas ou pequenas furadeiras de bancada com rosca 3/8&quot; x 24UNF, o Eda 2WU entrega estabilidade acima da média da categoria econômica.
                </p>
                <p className="leading-relaxed">
                  Construído seguindo a norma DIN 6349 com capa de aço estampada e castanhas temperadas, ele segura brocas entre 1,5 mm e 10 mm com concentricidade firme, reduzindo trepidações em metal, plástico e madeira.
                </p>
                <p className="leading-relaxed">
                  A chave dentada que acompanha a peça garante travamento sólido para que a broca não patine ao encontrar resistência em chapas ferrosas.
                </p>
                <p className="leading-relaxed">
                  Como todo mandril tradicional de chave, pede alguns segundos extras na troca de acessórios e limpeza periódica de pó fino nos trilhos das garras.
                </p>
              </div>

              <div className="overflow-x-auto mt-6">
                <table className="min-w-full border-collapse bg-white rounded-lg shadow-sm border border-gray-200 text-sm">
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <th className="px-4 py-3 bg-gray-50 text-left font-semibold text-gray-700">Capacidade / Rosca</th>
                      <td className="px-4 py-3 text-gray-700">1,5 mm a 10 mm / 3/8&quot;-24UNF</td>
                    </tr>
                    <tr>
                      <th className="px-4 py-3 bg-gray-50 text-left font-semibold text-gray-700">Padrão Técnico</th>
                      <td className="px-4 py-3 text-gray-700">Norma DIN 6349 com castanhas temperadas</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>Construção dentro da norma DIN 6349 para alinhamento firme</li>
                    <li>Castanhas temperadas resistentes a desgaste prematuro</li>
                    <li>Capa em aço estampado durável contra impactos na bancada</li>
                    <li>Compatível com furadeiras manuais, de bancada e pneumáticas</li>
                  </ul>
                </div>

                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Exige chave manual em toda troca de broca</li>
                    <li>Abertura máxima limitada a 10 mm</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: se você busca precisão de centro em furadeiras de 3/8&quot; para metais, madeira e plásticos sem folgas.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: caso sua máquina use rosca 1/2&quot; ou brocas acima de 10 mm.
                </p>
              </div>

              <AffiliateCard id="Mandril 3/8″ com Chave (1.5 a 10mm) – Eda 2WU" />
            </section>

            {/* Produto 4: Bosch Original 13mm */}
            <section id="bosch-13mm-original" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #4 Melhor Reposição Original 18V
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,8 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                4. Mandril 13mm (1/2&quot;) Para Parafusadeira Bosch GSB 18V-50
              </h3>

              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/1/Mandril 13mm (12'') Para Parafusadeira Bosch Gsb 18v-50.webp"
                  alt="Mandril 13mm (1/2'') Para Parafusadeira Bosch Gsb 18v-50"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>

              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Quando o mandril de uma máquina profissional de 18V começa a oscilar após milhares de furos, instalar uma peça genérica costuma sacrificar justamente a precisão da caixa de redução.
                </p>
                <p className="leading-relaxed">
                  Este mandril de reposição original Bosch (código 1600A027W8) de 13 mm (1/2&quot;) foi desenhado nativamente para os modelos GSB 18V-50 e GSB 185-LI, devolvendo concentricidade exata de fábrica.
                </p>
                <p className="leading-relaxed">
                  Todo em metal reforçado com aperto rápido manual, ele aguenta o torque elevado e o impacto dos motores brushless da linha sem deslizar brocas nem bits durante instalações intensas.
                </p>
                <p className="leading-relaxed">
                  Seu preço fica acima de opções universais e a compatibilidade é específica para a família Bosch indicada, mas preserva integralmente o desempenho da parafusadeira.
                </p>
              </div>

              <div className="overflow-x-auto mt-6">
                <table className="min-w-full border-collapse bg-white rounded-lg shadow-sm border border-gray-200 text-sm">
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <th className="px-4 py-3 bg-gray-50 text-left font-semibold text-gray-700">Código / Capacidade</th>
                      <td className="px-4 py-3 text-gray-700">1600A027W8 / 1,5 mm a 13 mm (1/2&quot;)</td>
                    </tr>
                    <tr>
                      <th className="px-4 py-3 bg-gray-50 text-left font-semibold text-gray-700">Compatibilidade Principal</th>
                      <td className="px-4 py-3 text-gray-700">Bosch GSB 18V-50 e GSB 185-LI</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>Peça original Bosch com concentricidade exata de fábrica</li>
                    <li>Corpo metálico preparado para alto torque e impacto 18V</li>
                    <li>Aperto rápido firme sem precisar carregar chave</li>
                    <li>Preserva engrenagens e rolamento das GSB compatíveis</li>
                  </ul>
                </div>

                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Valor mais alto que mandris universais paralelos</li>
                    <li>Restrito a máquinas Bosch compatíveis com a rosca</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: para restaurar o padrão original em sua Bosch GSB 18V-50 ou GSB 185-LI sem perder precisão em furos críticos.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: se sua ferramenta for de outra marca ou de rosca 3/8&quot; convencional.
                </p>
              </div>

              <AffiliateCard id="Mandril-13mm-para-parafusadeira-bosch-gsb-18v-50" />
            </section>

            {/* Produto 5: Vonder 3/8 Aperto Rápido */}
            <section id="vonder-38-aperto-rapido" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #5 Melhor Custo-Benefício Leve
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,3 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                5. Mandril 3/8&quot; Aperto Rápido 10mm Prático – Vonder
              </h3>

              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/1/Mandril 38 Aperto Rápido 10mm Muito Forte E Pratico Vonder.webp"
                  alt="Mandril 3/8 Aperto Rápido 10mm Muito Forte E Pratico Vonder"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>

              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Entre as opções mais vendidas para atualizar furadeiras manuais leves e parafusadeiras sem fio de 3/8&quot;, o mandril de aperto rápido da Vonder equilibra praticidade imediata com preço baixo.
                </p>
                <p className="leading-relaxed">
                  Com capacidade de 0,8 mm a 10 mm e rosca padrão 3/8&quot;-24UNF, ele permite trocar ponteiras e brocas em poucos segundos usando apenas as mãos.
                </p>
                <p className="leading-relaxed">
                  Sua capa em plástico de engenharia mantém a frente da ferramenta bem leve, diminuindo o cansaço no pulso em montagens longas de móveis e prateleiras.
                </p>
                <p className="leading-relaxed">
                  Tenha atenção a uma limitação clara de projeto: este modelo não foi feito para função impacto nem marteletes, devendo trabalhar somente em perfurações e parafusamentos convencionais.
                </p>
              </div>

              <div className="overflow-x-auto mt-6">
                <table className="min-w-full border-collapse bg-white rounded-lg shadow-sm border border-gray-200 text-sm">
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <th className="px-4 py-3 bg-gray-50 text-left font-semibold text-gray-700">Capacidade / Rosca</th>
                      <td className="px-4 py-3 text-gray-700">0,8 mm a 10 mm / 3/8&quot;-24UNF</td>
                    </tr>
                    <tr>
                      <th className="px-4 py-3 bg-gray-50 text-left font-semibold text-gray-700">Construção</th>
                      <td className="px-4 py-3 text-gray-700">Plástico de engenharia leve (somente sem impacto)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>Troca rápida sem chave em parafusadeiras e furadeiras leves</li>
                    <li>Peso reduzido que melhora o conforto em armários</li>
                    <li>Ampla compatibilidade doméstica com rosca 3/8&quot;-24UNF</li>
                    <li>Ótimo custo-benefício para reparos diários</li>
                  </ul>
                </div>

                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Não indicado para marteletes nem modo impacto</li>
                    <li>Corpo externo em plástico pede cuidado contra quedas</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: para substituir mandris simples em máquinas sem impacto dedicadas a madeira, MDF, plástico e montagem de móveis.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: se você perfura paredes de alvenaria e concreto usando a função impacto.
                </p>
              </div>

              <AffiliateCard id="Mandril-38-aperto-rapido-10mm-vonder" />
            </section>
          </div>

          {/* Cross-Sell Complementar */}
          <section className="my-16 p-6 md:p-8 bg-gray-100 rounded-2xl border border-gray-200">
            <h2 className="text-2xl font-bold text-center text-[#1a1a1a] mb-3">
              Acessórios e Máquina Para Aproveitar Seu Mandril Novo
            </h2>
            <p className="text-gray-700 text-center max-w-2xl mx-auto mb-8 leading-relaxed">
              Um mandril alinhado extrai muito mais rendimento quando trabalha com brocas retas, bits magnéticos de qualidade e torque bem regulado.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow text-center flex flex-col items-center">
                <div className="h-24 flex items-center justify-center mb-4">
                  <img
                    src="/images/blog/melhor-furadeira-e-parafusadeira/Conjunto de Brocas e Bits Makita – 34 Peças.webp"
                    alt="Conjunto de Brocas e Bits Makita 34 Peças"
                    width={200}
                    height={200}
                    loading="lazy"
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  Kit Misto 34 Peças
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Makita Brocas e Bits (34 Peças)</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Brocas para madeira, metal e parede junto com porta-bits magnético.
                </p>
                <a
                  href={products['Conjunto de Brocas e Bits Makita – 34 Peças']?.link || '#'}
                  target="_blank"
                  rel="noopener noreferrer sponsored nofollow"
                  className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-sm font-bold px-5 py-2.5 rounded-lg transition-colors mt-auto w-full uppercase no-underline"
                >
                  Ver Preço
                </a>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow text-center flex flex-col items-center">
                <div className="h-24 flex items-center justify-center mb-4">
                  <img
                    src="/images/blog/melhor-furadeira/Jogo-37-Pecas-para-Parafusar-com-Estojo-｜-DW2163.webp"
                    alt="DeWalt Jogo 37 Peças para Parafusar DW2163"
                    width={200}
                    height={200}
                    loading="lazy"
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  Guia Magnética
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">DeWalt Jogo 37 Peças DW2163</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Pontas tratadas e guia retrátil para apertos sem folga no mandril.
                </p>
                <a
                  href={products['DEWALT Jogo 37 Peças para Parafusar com Estojo ｜ DW2163']?.link || '#'}
                  target="_blank"
                  rel="noopener noreferrer sponsored nofollow"
                  className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-sm font-bold px-5 py-2.5 rounded-lg transition-colors mt-auto w-full uppercase no-underline"
                >
                  Ver Preço
                </a>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow text-center flex flex-col items-center">
                <div className="h-24 flex items-center justify-center mb-4">
                  <img
                    src="/images/blog/melhor-parafusadeira/Bosch GSB 185-LI e Kit 300 Pecas.webp"
                    alt="Bosch GSB 185-LI 18V Brushless"
                    width={200}
                    height={200}
                    loading="lazy"
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  Mandril 13 mm Metálico
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Bosch GSB 185-LI (18V)</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Para quem prefere atualizar logo a máquina inteira com motor brushless.
                </p>
                <a
                  href={products['parafusadeira-bosch-gsb-185-li']?.link || '#'}
                  target="_blank"
                  rel="noopener noreferrer sponsored nofollow"
                  className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-sm font-bold px-5 py-2.5 rounded-lg transition-colors mt-auto w-full uppercase no-underline"
                >
                  Ver Preço
                </a>
              </div>
            </div>
          </section>

          {/* Guia Técnico de Compra */}
          <section className="my-14 space-y-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
                Para Que Serve o Mandril e Quais São os Tipos
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
                <p className="leading-relaxed">
                  O mandril funciona como uma pinça de precisão responsável por centralizar a haste da broca ou do bit e transmitir todo o torque do motor sem deslizamentos nem vibrações laterais.
                </p>
                <p className="leading-relaxed">
                  Quando as castanhas perdem alinhamento ou ficam travadas por acúmulo de pó, o furo sai ovalado e a ferramenta desperdiça energia — se o seu travou, veja{' '}
                  <a href="/como-destravar-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    como destravar o mandril da parafusadeira
                  </a>
                  .
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
                  <h3 className="text-xl font-bold text-[#1a1a1a]">
                    Mandril com Chave de Aperto
                  </h3>
                  <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                    Utiliza uma chave dentada engrenada na coroa externa para aplicar aperto mecânico bem superior sobre as três castanhas.
                  </p>
                  <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                    É o sistema clássico recomendado para furações contínuas em aço, vigas de concreto e uso pesado onde a broca não pode ceder sob vibração.
                  </p>
                </div>

                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
                  <h3 className="text-xl font-bold text-[#1a1a1a]">
                    Mandril de Aperto Rápido
                  </h3>
                  <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                    Permite abrir e fechar as garras girando a capa com as próprias mãos em segundos, eliminando o risco de perder a chave na obra.
                  </p>
                  <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                    Brilha em marcenaria, montagens de móveis e parafusamentos onde você alterna constantemente entre várias medidas de broca e pontas.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
                Como Escolher o Melhor Mandril Sem Errar na Rosca
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 space-y-2">
                  <h3 className="text-lg font-bold text-[#1a1a1a]">Diâmetro (3/8&quot; vs. 1/2&quot;)</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    O padrão 3/8&quot; abre até 10 mm e atende parafusadeiras e furos domésticos; o padrão 1/2&quot; chega a 13 mm e suporta brocas grossas — compare os dois em{' '}
                    <a href="/qual-o-melhor-mandril-1-2-ou-3-8/" className="text-[#854d0e] font-semibold hover:underline">
                      mandril 1/2 ou 3/8
                    </a>
                    .
                  </p>
                </div>

                <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 space-y-2">
                  <h3 className="text-lg font-bold text-[#1a1a1a]">Material das Castanhas e Corpo</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Para trabalhos com impacto e metal, exija corpo e castanhas em aço carbono temperado; capas plásticas funcionam apenas em tarefas leves sem percussão.
                  </p>
                </div>

                <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 space-y-2">
                  <h3 className="text-lg font-bold text-[#1a1a1a]">Compatibilidade e Rosca (UNF)</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Verifique antes se o eixo da furadeira usa rosca 3/8&quot;-24UNF ou 1/2&quot;-20UNF / 24UNF — rosca parecida não serve e estraga o eixo por vibração.
                  </p>
                </div>

                <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 space-y-2">
                  <h3 className="text-lg font-bold text-[#1a1a1a]">Encaixe Cônico (B16) vs. Roscado</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Furadeiras manuais e a bateria usam mandril roscado com parafuso trava central, enquanto furadeiras de coluna costumam usar encaixe cônico por pressão (como B16).
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Dica Prática do Especialista */}
          <section className="mb-16">
            <div className="bg-yellow-50 border border-[#FFD700] rounded-2xl p-6 sm:p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <img
                  src="/images/autores/andre-carvalho.webp"
                  alt="André Carvalho, especialista em ferramentas elétricas"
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
                    Ao apertar uma broca fina em um mandril com chave, gire a chave igualmente nos três furos da coroa externa em vez de forçar só em um ponto — isso distribui a pressão nas três castanhas e reduz a chance de a haste rodar torta.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    E se for usar bits curtos de 25 mm em mandris grandes de 13 mm, prefira acoplar um extensor porta-bits magnético no mandril para evitar que a ponteira curta caia fundo demais e trave atrás dos dentes.
                  </p>
                  <p className="text-xs text-[#713f12] font-semibold">
                    Assinado por{' '}
                    <a href="/author/andre-carvalho/" className="underline hover:text-[#1a1a1a]">
                      André Carvalho
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </section>

          <BunnerDoMeio />

          {/* FAQ Acordeão */}
          <section className="my-16">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-8 text-center">
              Perguntas Frequentes Sobre Mandril de Furadeira
            </h2>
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
              Conclusão: Qual Mandril Comprar?
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Para força máxima em metal espesso, alvenaria e brocas largas de 1/2&quot;, o MTX 13 mm com Chave segue imbatível pela construção em aço tratado; em máquinas de 3/8&quot; com foco em precisão e norma DIN 6349, o Eda 2WU entrega estabilidade firme.
              </p>
              <p className="leading-relaxed">
                Já para trocar brocas e bits sem chave em marcenaria leve, o Vonder 3/8&quot; e o Eda Aperto Rápido oferecem excelente custo-benefício, enquanto donos de máquinas 18V Bosch encontram no mandril original 13 mm (1600A027W8) a reposição exata de fábrica.
              </p>
            </div>
          </section>
        </div>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
