import React, { useState } from 'react';
import { products } from '../data/products';
import { AffiliateCard } from './AffiliateCard';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface BitShowcaseItem {
  id: string;
  productId: keyof typeof products;
  shortName: string;
  category: string;
  score: string;
  thumbImage: string;
}

const bitShowcaseItems: BitShowcaseItem[] = [
  {
    id: 'eda-8zp-31',
    productId: 'Bits Cromo Vanádio 31 Peças ｜ 8ZP',
    shortName: 'EDA 8ZP (31 Peças Cr-V)',
    category: 'Custo-Benefício / Uso Geral',
    score: '9.0',
    thumbImage: '/images/blog/melhor-furadeira/EDA-Bits-Para-Furadeira-Cromo-Vanadio-Com-31-Pecas-Eda.webp',
  },
  {
    id: 'bosch-46-pecas',
    productId: 'BOSCH Kit de Pontas e Soquetes para Parafusar com 46 Peças ｜ 2 607 017 399',
    shortName: 'Bosch 46 Peças (Com Catraca)',
    category: 'Kit Completo + Soquetes',
    score: '9.6',
    thumbImage: '/images/blog/melhor-furadeira/Kit-de-Pontas-e-Soquetes-para-Parafusar-com-46-Pecas-｜-2-607-017-399.webp',
  },
  {
    id: 'dewalt-dwmtcir20',
    productId: 'Jogo de 20 Pontas Para Parafusar Com Estojo DEWALT-DWMTCIR20',
    shortName: 'DeWalt DWMTCIR20 (20 Peças Impact)',
    category: 'Impacto / Alto Torque',
    score: '9.7',
    thumbImage: '/images/blog/melhor-furadeira/20-Pontas-Para-Parafusar-Com-Estojo-DEWALT-DWMTCIR20.webp',
  },
  {
    id: 'nove54-bp384',
    productId: 'NOVE54 Jogo de Bits/Ponteiras de Precisão 31 Peças ｜ BP 384',
    shortName: 'Nove54 BP 384 (31 Peças Precisão)',
    category: 'Eletrônicos e Mecânica Fina',
    score: '9.1',
    thumbImage: '/images/blog/melhor-furadeira/Jogo-de-BitsPonteiras-de-Precisao-31-Pecas-｜-BP-384.webp',
  },
  {
    id: 'dewalt-dw2163',
    productId: 'DEWALT Jogo 37 Peças para Parafusar com Estojo ｜ DW2163',
    shortName: 'DeWalt DW2163 (37 Peças Tough Case)',
    category: 'Marcenaria e Obra',
    score: '9.5',
    thumbImage: '/images/blog/melhor-furadeira/Jogo-37-Pecas-para-Parafusar-com-Estojo-｜-DW2163.webp',
  },
  {
    id: 'bosch-mini-xline-25',
    productId: 'BOSCH Kit de Pontas para Parafusar Mini X-Line com 25 Peças ｜ 2 607 017 400',
    shortName: 'Bosch Mini X-Line (25 Peças)',
    category: 'Móveis e Oficina Compacta',
    score: '9.3',
    thumbImage: '/images/blog/melhor-furadeira/Kit-de-Pontas-para-Parafusar-Mini-X-Line-com-25-Pecas-｜-2-607-017-400.webp',
  },
  {
    id: 'bosch-impact-control-8',
    productId: 'BOSCH Jogo de Pontas para Parafusar Impact Control 25 mm 8 Peças ｜ 2 608 522 323',
    shortName: 'Bosch Impact Control (8 Peças S2)',
    category: 'Chave de Impacto Pesada',
    score: '9.8',
    thumbImage: '/images/blog/melhor-furadeira/Jogo-de-Pontas-para-Parafusar-Impact-Control-25-mm-8-Pecas-｜-2-608-522-323.webp',
  },
  {
    id: 'gamma-g19530ac',
    productId: 'GAMMA Jogo de Ponteiras e Soquetes com 45 Peças ｜ G19530AC',
    shortName: 'Gamma G19530AC (45 Peças + Soquetes)',
    category: 'Automotivo e Casa',
    score: '9.0',
    thumbImage: '/images/blog/melhor-furadeira/Jogo-de-Ponteiras-e-Soquetes-com-45-Pecas-｜-G19530AC.webp',
  },
];

const comparativeBitRows = [
  {
    kit: 'EDA 8ZP',
    pieces: '31',
    steel: 'Cromo-Vanádio (Cr-V)',
    impactReady: 'Não',
    extras: 'Estojo plástico + adaptador magnético',
  },
  {
    kit: 'Bosch 2 607 017 399',
    pieces: '46',
    steel: 'Aço tratado termicamente',
    impactReady: 'Não',
    extras: 'Chave catraca manual + soquetes',
  },
  {
    kit: 'DeWalt DWMTCIR20',
    pieces: '20',
    steel: 'Liga de impacto endurecida',
    impactReady: 'Sim',
    extras: 'Estojo magnético + guia Pivot Holder',
  },
  {
    kit: 'Nove54 BP 384',
    pieces: '31',
    steel: 'Cromo-Vanádio (Cr-V)',
    impactReady: 'Não (precisão)',
    extras: 'Cabo anatômico com apoio giratório',
  },
  {
    kit: 'DeWalt DW2163',
    pieces: '37',
    steel: 'Aço tratado + guia magnética',
    impactReady: 'Médio torque',
    extras: 'Estojo modular Tough Case + soquetes',
  },
  {
    kit: 'Bosch Mini X-Line 25',
    pieces: '25',
    steel: 'Aço de precisão Bosch',
    impactReady: 'Não',
    extras: 'Pontas de 25 mm e 50 mm + suporte magnético',
  },
  {
    kit: 'Bosch Impact Control 8',
    pieces: '8',
    steel: 'Aço S2 modificado',
    impactReady: 'Sim (zona de torção)',
    extras: 'Alta resistência a picos de chave de impacto',
  },
  {
    kit: 'Gamma G19530AC',
    pieces: '45',
    steel: 'Aço 50BV30 e Cr-V',
    impactReady: 'Não',
    extras: '14 soquetes sextavados + extensão',
  },
];

const bitTypesRows = [
  {
    code: 'PH1 / PH2 / PH3',
    type: 'Phillips',
    use: 'Parafusos comuns de madeira, drywall e móveis (PH2 é o padrão mais usado)',
  },
  {
    code: 'PZ1 / PZ2 / PZ3',
    type: 'Pozidriv',
    use: 'Parafusos com ranhuras diagonais extras, comuns em ferragens europeias e móveis planejados',
  },
  {
    code: 'SL4 / SL6',
    type: 'Fenda Reta',
    use: 'Terminais elétricos, tomadas, dobradiças antigas e ferragens simples',
  },
  {
    code: 'T15 / T20 / T25',
    type: 'Torx (Estrela)',
    use: 'Marcenaria estrutural, decks, eletrodomésticos e peças automotivas sem deslizar da fenda',
  },
  {
    code: 'H3 / H4 / H5 / H6',
    type: 'Hexagonal (Allen)',
    use: 'Móveis modulados, camas, bicicletas e máquinas industriais',
  },
];

const faqItems = [
  {
    question: 'Qual o bit mais resistente para parafusadeira?',
    paragraphs: [
      'Os bits fabricados em aço S2 modificado com tratamento térmico e zona de torção são os mais resistentes para parafusadeiras e chaves de impacto.',
      'Enquanto ligas comuns quebram ou arredondam no primeiro pico de força, a zona de torção absorve o tranco seco sem fraturar a ponta.',
      'Para uso geral sem impacto pesado, o aço Cromo-Vanádio bem temperado já entrega ótima vida útil por um valor mais baixo.',
    ],
  },
  {
    question: 'Qual a melhor potência para parafusadeira ao usar bits?',
    paragraphs: [
      'Para montagens de móveis, MDF e pequenos reparos, máquinas de 12V trabalham com giro mais previsível e preservam tanto o bit quanto o parafuso.',
      'Em madeira maciça, caibros e chapas metálicas, parafusadeiras de 18V ou 20V entregam o torque necessário sem travar o eixo.',
      'Mais importante do que a voltagem é ajustar o anel de embreagem para parar o giro no momento exato antes de espanar a fenda.',
    ],
  },
  {
    question: 'Quais tipos e tamanhos de bits são essenciais em um jogo?',
    paragraphs: [
      'Um kit versátil precisa cobrir ao menos pontas Phillips (PH1 e PH2), fenda reta (SL4 e SL6), Torx (T20 e T25) e chaves Allen mais usadas em móveis.',
      'Misture bits curtos de 25 mm com suporte magnético e ponteiras longas de 50 mm para alcançar parafusos recuados dentro de dobradiças.',
    ],
  },
  {
    question: 'Como evitar que o parafuso espane em furadeiras e parafusadeiras fortes?',
    paragraphs: [
      'Mantenha o eixo da máquina perfeitamente alinhado a 90 graus com a cabeça do parafuso antes de pressionar o gatilho.',
      'Comece em rotação baixa na marcha 1, faça pré-furo em madeiras duras e confira se está usando PH2 ou PZ2 conforme a cabeça do parafuso.',
      'Descarte imediatamente qualquer bit com aresta arredondada, pois uma ponta gasta destrói dezenas de parafusos em sequência.',
    ],
  },
  {
    question: 'Como conservar os bits em bom estado por mais tempo?',
    paragraphs: [
      'Após terminar o serviço, passe um pano seco nos bits para tirar umidade, pó metálico e serragem antes de devolver ao estojo.',
      'Guarde todas as ponteiras nas cavidades originais longe de umidade para evitar ferrugem nas estrias de encaixe.',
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

interface BitReviewBlockProps {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
  pros: string[];
  cons: string[];
  idealFor: string;
  avoidIf: string;
  productId: keyof typeof products;
}

const BitReviewBlock: React.FC<BitReviewBlockProps> = ({
  id,
  title,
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
    <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">{title}</h3>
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

    <AffiliateCard id={productId} />
  </div>
);

export const MelhorBitsParaParafusadeira: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <div className="flex-grow">
        {/* Hero */}
        <section className="relative bg-[#1a1a1a] text-white py-16 md:py-24 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira/melhor-bits-para-parafusadeira.webp"
            alt="Jogos de bits para parafusadeira organizados em bancada"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Guia Prático de Acessórios
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight tracking-tight text-white">
              Os 8 Melhores Bits para Parafusadeira de 2026: Aço S2, Cr-V e Impacto
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Comparamos oito kits de Bosch, DeWalt, Nove54, Gamma e EDA por resistência ao torque, imantação e compatibilidade com impacto.
            </p>
            <div className="inline-flex items-center justify-center gap-3 bg-white/10 border border-white/15 px-4 py-2 rounded-full">
              <a
                href="/author/andre-carvalho/"
                className="inline-flex items-center gap-2.5 text-sm font-semibold text-white hover:text-[#FFD700] transition-colors"
              >
                <img
                  src="/images/autores/andre-carvalho-thumb.webp"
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

        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Introdução direta */}
          <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-12">
            <p className="leading-relaxed">
              Ter uma parafusadeira forte na bancada não resolve nada se a ponteira patina na primeira pressão e mastiga a cabeça do parafuso no meio da montagem.
            </p>
            <p className="leading-relaxed">
              A folga entre a ponta e a fenda acontece quase sempre por liga metálica mole ou por confundir padrão Phillips PH2 com Pozidriv PZ2.
            </p>
            <p className="leading-relaxed">
              Selecionamos os melhores bits para parafusadeira entre conjuntos econômicos de aço cromo-vanádio e kits em aço S2 preparados para{' '}
              <a href="/melhor-parafusadeira-de-impacto/" className="text-[#854d0e] font-semibold hover:underline">
                parafusadeira de impacto
              </a>
              .
            </p>
            <p className="leading-relaxed">
              Para acertar cada medida na sua maleta, confira também nosso guia rápido sobre{' '}
              <a href="/como-saber-qual-bit-usar-para-cada-parafuso/" className="text-[#854d0e] font-semibold hover:underline">
                qual bit usar para cada parafuso
              </a>
              .
            </p>
          </div>

          {/* Vitrine 3 Colunas Mobile */}
          <div className="mb-14 max-w-[850px] mx-auto bg-white p-3 rounded-2xl sm:p-6 border border-gray-200 shadow-sm">
            <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
              Resumo Rápido: 8 Jogos de Bits Analisados
            </h2>
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold border-b border-gray-200">
                  <tr>
                    <th className="p-3 text-center w-[70px] sm:w-[90px]">Foto</th>
                    <th className="p-3 text-left">Modelo / Kit</th>
                    <th className="p-3 text-left hidden md:table-cell">Perfil Indicado</th>
                    <th className="p-3 text-center hidden sm:table-cell">Nota</th>
                    <th className="p-3 text-center w-[100px] sm:w-[150px]">Ação</th>
                  </tr>
                </thead>
                <tbody>
                  {bitShowcaseItems.map((item) => {
                    const prod = products[item.productId];
                    const displayName = prod?.name || item.shortName;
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
                              alt={displayName}
                              title={displayName}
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
                            {item.shortName}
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

          {/* O que são bits + Tabela comparativa */}
          <section className="mb-14 space-y-10">
            <div>
              <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">O Que São Bits para Parafusadeira?</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Os bits são pontas intercambiáveis de aço encaixadas no mandril ou no suporte hexagonal de 1/4 de polegada para transferir o torque do motor ao parafuso.
                </p>
                <p className="leading-relaxed">
                  Se quiser entender melhor medidas e encaixes básicos antes de comprar, veja nossa explicação completa sobre{' '}
                  <a href="/o-que-e-bits-de-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    o que são bits de parafusadeira
                  </a>
                  .
                </p>
                <p className="leading-relaxed">
                  Peças curtas de 25 mm trabalham melhor junto ao extensor magnético, enquanto ponteiras de 50 mm alcançam parafusos dentro de cavidades fundas.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">Comparativo Técnico dos 8 Kits Avaliados</h2>
              <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm mb-8">
                <table className="w-full text-left border-collapse text-sm">
                  <thead className="bg-[#1a1a1a] text-white text-xs uppercase">
                    <tr>
                      <th className="p-3 font-bold">Kit</th>
                      <th className="p-3 font-bold">Peças</th>
                      <th className="p-3 font-bold">Liga / Material</th>
                      <th className="p-3 font-bold">Impacto</th>
                      <th className="p-3 font-bold">Diferenciais</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 text-gray-700">
                    {comparativeBitRows.map((row) => (
                      <tr key={row.kit} className="hover:bg-gray-50">
                        <td className="p-3 font-bold text-[#1a1a1a] whitespace-nowrap">{row.kit}</td>
                        <td className="p-3 whitespace-nowrap">{row.pieces}</td>
                        <td className="p-3">{row.steel}</td>
                        <td className="p-3 font-semibold text-[#854d0e] whitespace-nowrap">{row.impactReady}</td>
                        <td className="p-3">{row.extras}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h3 className="text-2xl font-bold text-[#1a1a1a] mb-4">Os Tipos de Bits para Parafusadeira: Qual a Diferença?</h3>
              <p className="text-gray-700 leading-relaxed text-base sm:text-lg mb-5">
                Cada cabeça de parafuso pede uma geometria própria para que as paredes do encaixe não cedam sob pressão do torque.
              </p>
              <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
                <table className="w-full text-left border-collapse text-sm">
                  <thead className="bg-gray-100 text-gray-800 text-xs uppercase border-b border-gray-200">
                    <tr>
                      <th className="p-3 font-bold">Padrão</th>
                      <th className="p-3 font-bold">Código Comum</th>
                      <th className="p-3 font-bold">Aplicação Típica</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 text-gray-700">
                    {bitTypesRows.map((row) => (
                      <tr key={row.type} className="hover:bg-gray-50">
                        <td className="p-3 font-bold text-[#1a1a1a] whitespace-nowrap">{row.type}</td>
                        <td className="p-3 font-semibold text-[#854d0e] whitespace-nowrap">{row.code}</td>
                        <td className="p-3">{row.use}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Análises individuais dos 8 kits */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-8">Análise dos 8 Jogos de Bits</h2>

            <BitReviewBlock
              id="eda-8zp-31"
              title="1. EDA Bits Cromo-Vanádio 31 Peças (8ZP)"
              image="/images/blog/melhor-furadeira/EDA-Bits-Para-Furadeira-Cromo-Vanadio-Com-31-Pecas-Eda.webp"
              imageAlt="Jogo de Bits Cromo Vanádio EDA 8ZP com 31 Peças"
              productId="Bits Cromo Vanádio 31 Peças ｜ 8ZP"
              paragraphs={[
                'O conjunto EDA 8ZP de 31 peças entrega aço cromo-vanádio com preço baixo para resolver montagens domésticas variadas.',
                'Ele reúne pontas Phillips, fenda, Pozidriv, Torx e hexagonais dentro de um estojo compacto fácil de guardar na gaveta.',
                'Para parafusadeiras de 12V e apertos leves no lar, o aço aguenta bem sem oxidar com facilidade.',
                'Evite apenas colocá-lo em chaves de impacto de alto torque, onde ponteiras de aço S2 com zona de torção são mais seguras.',
              ]}
              pros={[
                'Boa variedade cobrindo cinco padrões de encaixe',
                'Aço cromo-vanádio com proteção básica contra corrosão',
                'Estojo pequeno e organizado com adaptador',
                'Custo bem baixo para uso eventual em casa',
              ]}
              cons={[
                'Não foi projetado para chaves de impacto profissionais',
                'Porta-bits pode criar folga após uso contínuo',
              ]}
              idealFor="Reparos esporádicos em apartamento, montagem de móveis e quem quer gastar pouco sem comprar bits avulsos."
              avoidIf="Você trabalha o dia inteiro com chave de impacto pesada ou parafusos estruturais longos."
            />

            <BitReviewBlock
              id="bosch-46-pecas"
              title="2. Bosch Kit de Pontas e Soquetes 46 Peças (2 607 017 399)"
              image="/images/blog/melhor-furadeira/Kit-de-Pontas-e-Soquetes-para-Parafusar-com-46-Pecas-｜-2-607-017-399.webp"
              imageAlt="Bosch Kit de Pontas e Soquetes com 46 Peças"
              productId="BOSCH Kit de Pontas e Soquetes para Parafusar com 46 Peças ｜ 2 607 017 399"
              paragraphs={[
                'O kit Bosch de 46 peças funciona como um conjunto completo para casa e oficina porque junta bits variados, soquetes sextavados e uma chave manual com catraca.',
                'Todas as pontas passam por tratamento térmico para manter as arestas firmes na cabeça do parafuso por mais tempo.',
                'A chave catraca manual ainda salva o aperto final em cantos onde a parafusadeira elétrica não cabe ou exige tato delicado.',
                'O único ponto a considerar é que a maleta ocupa um pouco mais de espaço do que estojos enxutos só de bits.',
              ]}
              pros={[
                'Inclui soquetes sextavados além das pontas tradicionais',
                'Chave manual com catraca útil em apertos delicados',
                'Aço com tratamento térmico durável e suporte magnético',
                'Acabamento preciso típico dos acessórios Bosch',
              ]}
              cons={[
                'Maleta mais larga que estojos minimalistas de bolso',
                'Pode sobrar peças se você só usa PH2 em casa',
              ]}
              idealFor="Quem quer um conjunto versátil único para parafusadeira e também para apertos manuais com catraca e soquete."
              avoidIf="Seu foco está apenas em bits curtos para chave de impacto ou em um estojo de bolso."
            />

            <BitReviewBlock
              id="dewalt-dwmtcir20"
              title="3. DeWalt Impact Ready 20 Pontas (DWMTCIR20)"
              image="/images/blog/melhor-furadeira/20-Pontas-Para-Parafusar-Com-Estojo-DEWALT-DWMTCIR20.webp"
              imageAlt="Jogo de 20 Pontas DeWalt DWMTCIR20 Impact Ready"
              productId="Jogo de 20 Pontas Para Parafusar Com Estojo DEWALT-DWMTCIR20"
              paragraphs={[
                'O kit DeWalt DWMTCIR20 foi desenhado para aguentar o tranco seco de parafusadeiras e chaves de impacto sem quebrar a ponta no meio do aperto.',
                'Seu conjunto de 20 peças traz pontas Phillips, quadradas, fenda e soquetes principais acompanhados da extensão Pivot Holder.',
                'Um detalhe prático excelente é a base magnética da própria caixa, que gruda em bancadas metálicas, escadas ou quadros de aço durante o serviço.',
                'Embora cobre mais que conjuntos simples de supermercado, compensa na vida útil quando a máquina tem torque alto.',
              ]}
              pros={[
                'Linha Impact Ready preparada para alto torque e golpes',
                'Estojo magnético que fixa em superfícies de metal',
                'Acompanha guia retrátil Pivot Holder para alinhar o parafuso',
                'Alta resistência contra torção e quebra da ponta',
              ]}
              cons={[
                'Sortimento enxuto sem foco em pontas especiais de eletrônica',
                'Preço superior a kits convencionais de Cr-V',
              ]}
              idealFor="Instaladores, montadores e profissionais com máquinas de impacto 18V ou 20V."
              avoidIf="Você só precisa de chaves minúsculas para notebooks ou quer um kit grande com catraca manual."
            />

            <BunnerDoMeio />

            <BitReviewBlock
              id="nove54-bp384"
              title="4. Nove54 Jogo de Bits de Precisão 31 Peças (BP 384)"
              image="/images/blog/melhor-furadeira/Jogo-de-BitsPonteiras-de-Precisao-31-Pecas-｜-BP-384.webp"
              imageAlt="Nove54 Jogo de Bits de Precisão 31 Peças BP 384"
              productId="NOVE54 Jogo de Bits/Ponteiras de Precisão 31 Peças ｜ BP 384"
              paragraphs={[
                'O conjunto Nove54 BP 384 muda totalmente o foco para eletrônicos, notebooks, óculos, brinquedos e placas onde uma parafusadeira comum espanaria tudo.',
                'Ele reúne 30 micro pontas em aço cromo-vanádio ao lado de um cabo anatômico com topo giratório que facilita girar apenas com os dedos.',
                'O estojo mantém todas as hastes finas presas na vertical para identificar cada medida rapidamente sobre a bancada.',
                'Lembre apenas que essas ponteiras de precisão não servem para parafusadeiras de obra nem para torque pesado.',
              ]}
              pros={[
                'Cabo ergonômico com apoio giratório na palma da mão',
                'Grande variedade de micro pontas Torx, Phillips, fenda e triângulo',
                'Aço cromo-vanádio com bom acabamento contra oxidação',
                'Estojo compacto ideal para gaveta ou mochila',
              ]}
              cons={[
                'Incompatível com chaves de impacto e máquinas de alto torque',
                'Hastes finas entortam se forem forçadas em parafusos travados',
              ]}
              idealFor="Manutenção de notebooks, consoles, eletrônicos, óculos e pequenos reparos manuais de bancada."
              avoidIf="Você procura bits de 1/4 para montar móveis ou perfurar e fixar madeiras."
            />

            <BitReviewBlock
              id="dewalt-dw2163"
              title="5. DeWalt Jogo 37 Peças com Estojo Modular (DW2163)"
              image="/images/blog/melhor-furadeira/Jogo-37-Pecas-para-Parafusar-com-Estojo-｜-DW2163.webp"
              imageAlt="DeWalt Jogo 37 Peças DW2163 com Estojo Tough Case"
              productId="DEWALT Jogo 37 Peças para Parafusar com Estojo ｜ DW2163"
              paragraphs={[
                'O conjunto DeWalt DW2163 combina 37 peças bem distribuídas com o sistema de estojo modular Tough Case que encaixa em outras maletas da marca.',
                'Além de bits curtos e médios nos padrões mais comuns, entrega guia magnética retrátil que mantém parafusos longos alinhados sem precisar segurar com os dedos.',
                'As pontas recebem tratamento térmico firme para marcenaria, instalações elétricas e montagens pesadas.',
                'Só vale checar o espaço na sua caixa de ferramentas porque o estojo reforçado é mais robusto que estojos finos.',
              ]}
              pros={[
                'Estojo Tough Case empilhável e muito resistente a quedas',
                'Guia magnética retrátil que estabiliza parafusos longos',
                'Boa combinação de bits curtos, médios e soquetes',
                'Aço durável para uso frequente em obra e marcenaria',
              ]}
              cons={[
                'Ocupa mais volume que estojos compactos de 20 ou 25 peças',
                'Menor resistência extrema que linhas S2 dedicadas só a impacto',
              ]}
              idealFor="Marceneiros, eletricistas e entusiastas organizados que querem um estojo rígido durável para tudo."
              avoidIf="Você prefere algo minúsculo para levar no bolso em reparos rápidos."
            />

            <BitReviewBlock
              id="bosch-mini-xline-25"
              title="6. Bosch Kit Mini X-Line 25 Peças (2 607 017 400)"
              image="/images/blog/melhor-furadeira/Kit-de-Pontas-para-Parafusar-Mini-X-Line-com-25-Pecas-｜-2-607-017-400.webp"
              imageAlt="Bosch Kit Mini X-Line 25 Peças"
              productId="BOSCH Kit de Pontas para Parafusar Mini X-Line com 25 Peças ｜ 2 607 017 400"
              paragraphs={[
                'O Bosch Mini X-Line de 25 peças é um dos kits mais fáceis de carregar junto à parafusadeira de 12V por misturar pontas de 25 mm e 50 mm na mesma caixa estreita.',
                'Essa mistura resolve tanto apertos próximos ao mandril com o suporte magnético quanto parafusos escondidos em dobradiças e gabinetes.',
                'O encaixe preciso das ponteiras Bosch reduz bastante aquela sensação de folga que mastiga a fenda em parafusos de móveis novos.',
                'Ele não traz cabo manual nem foi feito para chaves de impacto brutas, mas domina a faixa de montagem leve e marcenaria fina.',
              ]}
              pros={[
                'Combina pontas de 25 mm e ponteiras longas de 50 mm',
                'Suporte universal magnético com boa retenção',
                'Caixa compacta e leve com visor transparente',
                'Precisão dimensional consistente no encaixe PH e PZ',
              ]}
              cons={[
                'Não acompanha cabo manual nem soquetes sextavados',
                'Não indicado para chaves de impacto de altíssimo torque',
              ]}
              idealFor="Donos de parafusadeiras de 12V, montadores de móveis e usuários domésticos que querem pontas confiáveis sem volume."
              avoidIf="Você trabalha com chave de impacto pesada ou precisa de soquetes sextavados."
            />

            <BitReviewBlock
              id="bosch-impact-control-8"
              title="7. Bosch Impact Control 25 mm 8 Peças (2 608 522 323)"
              image="/images/blog/melhor-furadeira/Jogo-de-Pontas-para-Parafusar-Impact-Control-25-mm-8-Pecas-｜-2-608-522-323.webp"
              imageAlt="Bosch Jogo de Pontas Impact Control 8 Peças em Aço S2"
              productId="BOSCH Jogo de Pontas para Parafusar Impact Control 25 mm 8 Peças ｜ 2 608 522 323"
              paragraphs={[
                'O Bosch Impact Control de 8 peças foi construído especificamente para quem quebra pontas comuns usando parafusadeira de impacto 18V ou 20V.',
                'Fabricado em aço S2 modificado com zona de torção alongada, ele flexiona milimetricamente durante os golpes para absorver picos de carga.',
                'Em vez de encher a caixa com medidas raras que ninguém usa, concentra as pontas Phillips, Pozidriv e Torx mais exigidas na obra.',
                'Por trazer apenas bits curtos de 25 mm, funciona melhor acompanhado de um porta-bits de impacto ou em kit complementar.',
              ]}
              pros={[
                'Aço S2 modificado com zona de torção para alto impacto',
                'Seleção enxuta focada nas medidas que realmente quebram na obra',
                'Excelente ajuste contra espanamento sob pressão alta',
                'Estojo pequeno muito resistente',
              ]}
              cons={[
                'Apenas 8 bits curtos de 25 mm sem ponteiras de 50 mm',
                'Pouca variedade se você precisa de Allen ou fenda reta',
              ]}
              idealFor="Profissionais que usam chave de impacto ou parafusadeira forte em madeira dura, metal e decks."
              avoidIf="Você quer um único kit completo para todos os tipos de parafusos da casa."
            />

            <BitReviewBlock
              id="gamma-g19530ac"
              title="8. Gamma Jogo de Ponteiras e Soquetes 45 Peças (G19530AC)"
              image="/images/blog/melhor-furadeira/Jogo-de-Ponteiras-e-Soquetes-com-45-Pecas-｜-G19530AC.webp"
              imageAlt="Gamma Jogo de Ponteiras e Soquetes 45 Peças G19530AC"
              productId="GAMMA Jogo de Ponteiras e Soquetes com 45 Peças ｜ G19530AC"
              paragraphs={[
                'O kit Gamma G19530AC fecha a seleção como uma alternativa versátil para quem alterna entre madeira, manutenção em casa e pequenos apertos automotivos.',
                'O grande diferencial do conjunto está nos 14 soquetes fabricados em aço 50BV30, cobrindo medidas em milímetros e polegadas junto aos bits convencionais.',
                'Para ter uma maleta única no carro ou na oficina doméstica resolvendo parafusos comuns e porcas médias, entrega boa relação custo-benefício.',
                'Apenas lembre que a liga não foi otimizada para chaves de impacto industriais contínuas e a garantia informada costuma ser de três meses.',
              ]}
              pros={[
                'Traz 14 soquetes sextavados além de bits variados',
                'Construção em aço 50BV30 resistente para uso geral',
                'Atende desde móveis até manutenções leves na garagem',
                'Estojo prático para levar no carro ou na caixa',
              ]}
              cons={[
                'Não indicado para uso pesado em chave de impacto',
                'Garantia mais curta frente às linhas Bosch e DeWalt',
              ]}
              idealFor="Quem precisa de bits e soquetes variados no mesmo estojo gastando menos para tarefas gerais."
              avoidIf="Você exige peças em aço S2 para trabalho profissional pesado diário."
            />
          </section>

          {/* Cross-Sell */}
          <div className="my-16 p-6 md:p-8 bg-gray-100 rounded-2xl border border-gray-200">
            <h2 className="text-2xl font-bold text-center text-[#1a1a1a] mb-3">
              Complete o Conjunto com Máquina e Brocas
            </h2>
            <p className="text-gray-700 text-center max-w-2xl mx-auto mb-8 leading-relaxed">
              Combine um bom jogo de bits com a parafusadeira na faixa de torque certa e um{' '}
              <a href="/melhor-jogo-de-brocas/" className="text-[#854d0e] font-semibold hover:underline">
                jogo de brocas mistas
              </a>{' '}
              para fazer pré-furos sem forçar as pontas.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow text-center flex flex-col items-center">
                <div className="h-24 flex items-center justify-center mb-4">
                  <img
                    src="/images/blog/melhor-parafusadeira/Bosch GSB 185-LI e Kit 300 Pecas.webp"
                    alt="Furadeira Parafusadeira Bosch GSB 185-LI"
                    width={200}
                    height={200}
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  Motor Brushless 18V
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Bosch GSB 185-LI (60 Nm)</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Força profissional para tirar máximo proveito dos kits Impact Control.
                </p>
                <a
                  href={products['parafusadeira-bosch-gsb-185-li']?.link || '#'}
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
                    src="/images/blog/melhor-parafusadeira/Parafusadeira WAP BPF 12K3.webp"
                    alt="Parafusadeira WAP BPF 12K3 12V"
                    width={200}
                    height={200}
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  Montagens em Casa
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">WAP BPF 12K3 (12V)</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Par leve e econômico para usar com os bits Bosch Mini X-Line ou EDA.
                </p>
                <a
                  href={products['parafusadeira-wap-bpf-12k3']?.link || '#'}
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
                  Pré-Furo Sem Tranco
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Jogo de Brocas Mistas 15 Peças</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Evita quebrar bits fazendo pré-furos limpos em madeiras duras.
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
            </div>
          </div>

          {/* Guia de Compra */}
          <section className="mt-16 pt-12 border-t border-gray-200">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6">Como escolher o melhor jogo de bits?</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-8">
              <p className="leading-relaxed">
                Comprar apenas pela quantidade de peças estampada na caixa costuma encher a oficina de bits repetidos de aço mole.
              </p>
              <p className="leading-relaxed">
                Avalie os critérios abaixo antes de fechar o pedido para garantir encaixe firme e longa vida útil das pontas.
              </p>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Quantidade de Peças e Variedade Real</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Para uso variado em casa e marcenaria, conjuntos entre 25 e 46 peças costumam trazer Phillips, Pozidriv, fenda, Torx e Allen sem sobrar lixo na maleta.
                  </p>
                  <p className="leading-relaxed">
                    Já quem opera chave de impacto na obra ganha mais comprando estojos menores de 8 a 20 peças com aço superior e várias pontas PH2 de reposição.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Comprimento (25 mm vs 50 mm) e Encaixe 1/4&quot;</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    O padrão hexagonal de 1/4 de polegada serve praticamente em todas as parafusadeiras sem fio e suportes magnéticos do mercado.
                  </p>
                  <p className="leading-relaxed">
                    Misture bits curtos de 25 mm com ponteiras longas de 50 mm para alcançar parafusos em cantos estreitos de dobradiças sem o mandril raspar na madeira.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Aço Cromo-Vanádio vs Aço S2 de Impacto</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    O aço cromo-vanádio atende muito bem montagens domésticas e máquinas de 12V sem enferrujar facilmente.
                  </p>
                  <p className="leading-relaxed">
                    Já o aço S2 temperado com zona de torção absorve os impactos de ferramentas de 18V e 20V sem partir a ponta no meio do aperto.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Extensor Imantado e Cabo Manual</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Um bom prolongador magnético segura o parafuso na horizontal para você guiar com uma só mão sobre a escada.
                  </p>
                  <p className="leading-relaxed">
                    Kits que trazem cabo manual com catraca ainda permitem finalizar o aperto na mão quando a chapa de MDF for muito fina.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Preço, Marcas e Manutenção Básica</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Bits baratos demais arredondam cedo e fazem você perder mais tempo tirando{' '}
                    <a href="/como-tirar-parafuso-espanado-com-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                      parafuso espanado
                    </a>{' '}
                    do que montando o móvel.
                  </p>
                  <p className="leading-relaxed">
                    Após usar, passe um pano seco nas ponteiras, guarde sempre no estojo fechado e descarte na hora qualquer ponta com estria torcida.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Erros Comuns + Dica Prática do Especialista */}
          <section className="mt-14 space-y-8">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2.5">
                <AlertTriangleIcon className="w-6 h-6 text-[#854d0e] shrink-0" />
                <span>Erros Comuns que Destroem Pontas e Parafusos</span>
              </h2>
              <ul className="space-y-3 text-gray-700 text-sm sm:text-base">
                <li className="flex items-start gap-2.5">
                  <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>
                    Usar bit Phillips PH2 em parafuso Pozidriv PZ2 faz a ponta saltar da fenda e arredondar os dois lados.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>
                    Colocar bits comuns de Cr-V ou de precisão em chave de impacto de alto torque parte o aço na hora.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>
                    Entortar a parafusadeira fora do ângulo de 90 graus durante o aperto mastiga as abas do parafuso em segundos.
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-yellow-50 border-l-4 border-[#FFD700] rounded-r-2xl p-6 md:p-8 shadow-sm">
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
                    Tenha sempre duas ou três ponteiras PH2 de reserva separadas no estojo, porque essa medida responde por mais de dois terços do trabalho em madeira e drywall.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Quando sentir a primeira patinada leve na cabeça do parafuso, troque o bit na hora em vez de insistir até estragar a peça.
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
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-8 text-center">Perguntas Frequentes sobre Jogos de Bits</h2>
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
              Conclusão: Qual Jogo de Bits Escolher?
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Para quem usa parafusadeira ou chave de impacto forte todo dia, o Bosch Impact Control em aço S2 e o DeWalt DWMTCIR20 entregam a maior resistência contra torção.
              </p>
              <p className="leading-relaxed">
                Se você quer um estojo completo para casa e oficina, o Bosch de 46 peças com catraca e o DeWalt DW2163 com 37 peças resolvem praticamente tudo.
              </p>
              <p className="leading-relaxed">
                Para montagens leves em 12V, vá de Bosch Mini X-Line 25 ou EDA 8ZP; para eletrônicos delicados, escolha o Nove54 BP 384; e ainda sem máquina escolhida, confira nossa lista principal de{' '}
                <a href="/melhor-parafusadeira/" className="text-[#FFD700] font-semibold underline">
                  melhor parafusadeira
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
