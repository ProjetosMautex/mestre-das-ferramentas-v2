import React, { useState } from 'react';
import { products } from '../data/products';
import { AffiliateCard } from './AffiliateCard';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface DrillShowcaseItem {
  id: string;
  productId: keyof typeof products;
  shortName: string;
  category: string;
  score: string;
  thumbImage: string;
}

const drillShowcaseItems: DrillShowcaseItem[] = [
  {
    id: 'makita-34-pecas',
    productId: 'Conjunto de Brocas e Bits Makita – 34 Peças',
    shortName: 'Makita 34 Peças (Misto + Escareador)',
    category: 'Uso Geral / Melhor Equilíbrio',
    score: '9.7',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Conjunto de Brocas e Bits Makita – 34 Peças.webp',
  },
  {
    id: 'bosch-15-pecas',
    productId: 'Jogo de Brocas mistas 15 peças – Bosch',
    shortName: 'Bosch Mini X-Line 15 Peças',
    category: 'Reparos Residenciais Compacto',
    score: '9.5',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Brocas-mistas-15-psecas-Bosch.webp',
  },
  {
    id: 'tramontina-110-pecas',
    productId: 'Jogo de Brocas e Bits Tramontina com Maleta – 110 Peças',
    shortName: 'Tramontina 110 Peças (Com Maleta)',
    category: 'Mais Completo com Catraca e Trena',
    score: '9.4',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Jogo de Brocas e Bits Tramontina com Maleta – 110 Peças.webp',
  },
  {
    id: 'bosch-titanio-100',
    productId: 'Kit de Pontas e Brocas em Titânio Bosch X-Line',
    shortName: 'Bosch X-Line Titânio (100 Peças)',
    category: 'Oficina Completa + Serra Copo',
    score: '9.8',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Kit-de-Pontas-e-Brocas-em-Titanio-Bosch-X-Line.webp',
  },
  {
    id: 'eda-16-pecas',
    productId: 'Jogo de Brocas mistas 16 peças – Eda',
    shortName: 'Eda Misto 16 Peças',
    category: 'Econômico / Emergências em Casa',
    score: '8.8',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Brocas-mistas-16-pecas-–-Eda.webp',
  },
  {
    id: 'tramontina-concreto-4',
    productId: 'Jogo de Brocas para Concreto – Tramontina',
    shortName: 'Tramontina Concreto 4 Peças (Vídea)',
    category: 'Dedicado para Parede (4 a 8 mm)',
    score: '9.2',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Brocas-para-Concreto-Tramontina.webp',
  },
  {
    id: 'bosch-33-pecas',
    productId: 'Jogo de Brocas mistas 33 peças – Bosch',
    shortName: 'Bosch X-Line 33 Peças',
    category: 'Misto + Bits + Soquetes',
    score: '9.5',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Brocas-mistas-33-pecas-–-Bosch.webp',
  },
  {
    id: 'vonder-madeira-7',
    productId: 'Jogo de Brocas para madeira 7 peças – Vonder',
    shortName: 'Vonder Brocas Chatas 7 Peças',
    category: 'Marcenaria e Furos Largos',
    score: '9.1',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Brocas-para-madeira-7-pecas-Vonder.webp',
  },
  {
    id: 'mtx-ferro-13',
    productId: 'Jogo de Brocas para Ferro 13 peças – MTX',
    shortName: 'MTX Ferro HSS Titânio 13 Peças',
    category: 'Metais Finos (1,5 a 6,5 mm)',
    score: '9.0',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Brocas-para-Ferro-13-pecas-MTX.webp',
  },
];

const comparativeDrillRows = [
  {
    kit: 'Makita 34 Peças',
    pieces: '34',
    materials: 'Madeira, Metal e Alvenaria',
    highlights: '7 HSS + 5 concreto + 5 madeira + escareador + 3 soquetes',
    warranty: '3 meses',
  },
  {
    kit: 'Bosch Mini X-Line 15',
    pieces: '15',
    materials: 'Madeira, Metal e Alvenaria',
    highlights: 'Diâmetros até 8 mm em estojo rígido compacto',
    warranty: '12 meses',
  },
  {
    kit: 'Tramontina 110 Peças',
    pieces: '110',
    materials: 'Madeira, Metal e Alvenaria',
    highlights: 'Chave catraca, trena e bits variados na maleta',
    warranty: '12 meses',
  },
  {
    kit: 'Bosch X-Line Titânio 100',
    pieces: '100',
    materials: 'Madeira, Metal (TiN) e Alvenaria',
    highlights: 'Brocas revestidas em titânio + serras copo e soquetes',
    warranty: '6 a 12 meses',
  },
  {
    kit: 'Eda Misto 16',
    pieces: '16',
    materials: 'Madeira, Metal e Alvenaria',
    highlights: 'Conjunto básico de entrada bem barato para casa',
    warranty: '3 meses',
  },
  {
    kit: 'Tramontina Concreto 4',
    pieces: '4',
    materials: 'Alvenaria e Concreto',
    highlights: 'Ponta de carboneto de tungstênio de 4 a 8 mm (DIN 8039)',
    warranty: '12 meses',
  },
  {
    kit: 'Bosch X-Line 33',
    pieces: '33',
    materials: 'Madeira, Metal e Alvenaria',
    highlights: 'Inclui bits, 3 soquetes, escareador e guia magnética',
    warranty: '6 meses',
  },
  {
    kit: 'Vonder Chata 7 Peças',
    pieces: '7',
    materials: 'Madeira e Compensados',
    highlights: 'Medidas em polegadas de 1/4" a 1" com ponta guia',
    warranty: 'Legal / 3 meses',
  },
  {
    kit: 'MTX Ferro 13 Peças',
    pieces: '13',
    materials: 'Metais Ferrosos e Não Ferrosos',
    highlights: 'Aço rápido HSS com nitreto de titânio (1,5 a 6,5 mm)',
    warranty: '3 meses',
  },
];

const coatingRows = [
  {
    type: 'Aço Carbono / Três Pontas',
    surface: 'Madeira macia, MDF, compensado e plásticos',
    advantage: 'Ponta centralizadora que evita caminhar na marcação',
  },
  {
    type: 'Aço Rápido (HSS)',
    surface: 'Ferro, aço comum, alumínio e perfis metálicos',
    advantage: 'Boa tenacidade sem quebrar fácil no giro da oficina',
  },
  {
    type: 'Revestimento Titânio (TiN)',
    surface: 'Metais em furação frequente',
    advantage: 'Menor atrito e aquecimento, mantendo o corte afiado por mais tempo',
  },
  {
    type: 'Cobalto (HSS-Co)',
    surface: 'Aço inox e ligas metálicas duras',
    advantage: 'Suporta calor extremo onde aço comum perde têmpera rápido',
  },
  {
    type: 'Vídea / Carboneto de Tungstênio',
    surface: 'Tijolo, reboco, bloco e concreto',
    advantage: 'Pastilha dura na ponta feita para trabalhar sob percussão',
  },
];

const faqItems = [
  {
    question: 'Qual a melhor marca de jogo de brocas custo-benefício?',
    paragraphs: [
      'Para kits mistos de uso geral, Bosch (linhas X-Line 15 e 33 peças) e Makita (34 peças) entregam o melhor equilíbrio entre precisão de corte e preço acessível.',
      'Quando o foco é um kit econômico só para emergências leves ou madeira, Eda e Vonder atendem gastando menos.',
    ],
  },
  {
    question: 'Posso usar broca de ferro para furar parede de alvenaria?',
    paragraphs: [
      'Não, tentar furar tijolo ou reboco com broca de aço rápido comum cega o fio na primeira tentativa por atrito e falta de pastilha de vídea.',
      'Para parede e concreto, use sempre brocas específicas de metal duro (vídea) com o modo impacto da furadeira ligado.',
    ],
  },
  {
    question: 'O revestimento de titânio faz diferença real nas brocas?',
    paragraphs: [
      'Sim, em perfurações repetidas em chapas e perfis metálicos o nitreto de titânio reduz o atrito e retarda o superaquecimento da ponta.',
      'Se você fura madeira ou parede eventualmente em casa, brocas comuns bem afiadas já resolvem; em metal frequente, o titânio se paga pela durabilidade.',
    ],
  },
  {
    question: 'Todo jogo de brocas serve em qualquer furadeira ou parafusadeira?',
    paragraphs: [
      'Quase todas as hastes cilíndricas até 10 mm servem em mandris padrão de 3/8" e 1/2", mas brocas de 12 mm ou 13 mm exigem mandril de 1/2 polegada.',
      'Fique atento também ao encaixe SDS-Plus usado exclusivamente em marteletes, que não entra em mandris comuns de aperto rápido.',
    ],
  },
  {
    question: 'Como evitar que as brocas quebrem ou percam o corte cedo?',
    paragraphs: [
      'Use rotação moderada em aço e concreto para não superaquecer a ponta, aplicando fluido de corte em chapas metálicas mais grossas.',
      'Guarde cada broca na própria divisória da maleta após limpar poeira e umidade, evitando choques entre os gumes.',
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

interface DrillBlockProps {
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

const DrillReviewBlock: React.FC<DrillBlockProps> = ({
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

export const MelhorJogoDeBrocas: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <div className="flex-grow">
        {/* Hero */}
        <section className="relative bg-[#1a1a1a] text-white py-16 md:py-24 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira-e-parafusadeira/melhor-jogo-de-brocas.webp"
            alt="Jogos de brocas mistas e dedicadas organizados em bancada"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Guia Técnico de Perfuração
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight tracking-tight text-white">
              Os 9 Melhores Jogos de Brocas de 2026: Madeira, Ferro e Concreto
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Comparamos nove conjuntos de Makita, Bosch, Tramontina, Vonder, Eda e MTX por tipo de aço, diâmetro e resistência ao corte.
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
          {/* Introdução direta */}
          <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-12">
            <p className="leading-relaxed">
              Mesmo com uma furadeira forte na mão, usar broca cega ou com o aço errado esquenta o motor, lasca o MDF e cega a ponta no primeiro furo em parede ou chapa.
            </p>
            <p className="leading-relaxed">
              Escolher o melhor jogo de brocas significa casar o material da haste com a superfície certa — aço rápido para ferro, três pontas para madeira e pastilha de{' '}
              <a href="/o-que-e-broca-de-videa/" className="text-[#854d0e] font-semibold hover:underline">
                broca de vídea
              </a>{' '}
              para alvenaria.
            </p>
            <p className="leading-relaxed">
              Se você ainda fica em dúvida sobre qual medida casa com cada bucha ou parafuso, consulte também nosso guia de{' '}
              <a href="/como-saber-qual-broca-usar-na-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                qual broca usar na furadeira
              </a>
              .
            </p>
          </div>

          {/* Vitrine 3 Colunas Mobile */}
          <div className="mb-14 max-w-[850px] mx-auto bg-white p-3 rounded-2xl sm:p-6 border border-gray-200 shadow-sm">
            <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
              Melhores Jogos de Brocas para Comprar Online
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
                  {drillShowcaseItems.map((item) => {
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

          {/* Tabela Comparativa Técnica */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">Comparativo Técnico dos 9 Conjuntos</h2>
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
              Avalie abaixo quantas peças realmente úteis cada maleta entrega e quais superfícies cada kit cobre sem improvisos.
            </p>
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-[#1a1a1a] text-white text-xs uppercase">
                  <tr>
                    <th className="p-3 font-bold">Conjunto</th>
                    <th className="p-3 font-bold">Peças</th>
                    <th className="p-3 font-bold">Superfícies</th>
                    <th className="p-3 font-bold">Destaques</th>
                    <th className="p-3 font-bold">Garantia</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  {comparativeDrillRows.map((row) => (
                    <tr key={row.kit} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#1a1a1a] whitespace-nowrap">{row.kit}</td>
                      <td className="p-3 whitespace-nowrap">{row.pieces}</td>
                      <td className="p-3">{row.materials}</td>
                      <td className="p-3">{row.highlights}</td>
                      <td className="p-3 font-semibold text-[#854d0e] whitespace-nowrap">{row.warranty}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Análises dos 9 Jogos de Brocas */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-8">Análise Individual dos 9 Jogos de Brocas</h2>

            <DrillReviewBlock
              id="makita-34-pecas"
              title="1. Conjunto de Brocas e Bits Makita – 34 Peças"
              image="/images/blog/melhor-furadeira-e-parafusadeira/Conjunto de Brocas e Bits Makita – 34 Peças.webp"
              imageAlt="Conjunto de Brocas e Bits Makita 34 Peças com Maleta"
              productId="Conjunto de Brocas e Bits Makita – 34 Peças"
              paragraphs={[
                'O conjunto Makita de 34 peças é a escolha mais equilibrada para resolver furos em madeira, metal e parede dentro de uma única maleta compacta.',
                'Ele reúne 7 brocas HSS-R para aço, 5 para alvenaria, 5 para madeira, 12 bits de 25 mm, 3 chaves soquete, escareador e porta-bits magnético.',
                'O escareador incluso ajuda bastante em marcenaria para embutir cabeças de parafusos sem lascar o compensado ou MDF.',
                'Apesar da boa durabilidade das pontas na rotina residencial e de montagem, a garantia curta de três meses e o foco não industrial são os principais limites.',
              ]}
              pros={[
                'Cobre metal, madeira e alvenaria leve no mesmo estojo',
                'Inclui escareador para acabamento limpo e 3 soquetes',
                'Porta-bits magnético reduz queda de parafusos',
                'Maleta firme fácil de encaixar na bolsa de ferramentas',
              ]}
              cons={[
                'Garantia informada de apenas 3 meses',
                'Não voltado a uso pesado contínuo em aço espesso',
              ]}
              idealFor="Montadores de móveis, marceneiros e moradores que querem um kit completo e compacto sem comprar peças soltas."
              avoidIf="Sua rotina exige brocas industriais de cobalto ou diâmetros acima de 10 mm."
            />

            <DrillReviewBlock
              id="bosch-15-pecas"
              title="2. Jogo de Brocas Mistas 15 Peças – Bosch Mini X-Line"
              image="/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Brocas-mistas-15-psecas-Bosch.webp"
              imageAlt="Jogo de Brocas Mistas Bosch Mini X-Line 15 Peças"
              productId="Jogo de Brocas mistas 15 peças – Bosch"
              paragraphs={[
                'O estojo Mini X-Line da Bosch com 15 peças entrega brocas de aço rápido para ferro, metal duro para alvenaria e três pontas para madeira sem ocupar espaço.',
                'Cada medida fica encaixada com firmeza no berço plástico transparente para achar o diâmetro certo em segundos.',
                'O conjunto ainda conta com garantia de 12 meses pela fabricante e excelente precisão de afiação para furos domésticos limpos.',
                'Fique atento apenas ao limite máximo de 8 mm de diâmetro, suficiente para buchas S6 e S8 comuns, mas pequeno para instalações pesadas.',
              ]}
              pros={[
                'Excelente afiação de fábrica com padrão Bosch',
                'Estojo rígido transparente bem organizado',
                'Garantia estendida de 12 meses',
                'Ótima relação entre preço baixo e qualidade do aço',
              ]}
              cons={[
                'Medidas limitadas a até 8 mm de diâmetro',
                'Não acompanha bits para parafusamento',
              ]}
              idealFor="Quem já possui jogo de bits e precisa apenas de brocas confiáveis de 3 mm a 8 mm para casa."
              avoidIf="Você precisa de brocas de 10 mm, 12 mm ou bits incluídos na mesma caixa."
            />

            <DrillReviewBlock
              id="tramontina-110-pecas"
              title="3. Jogo de Brocas e Bits Tramontina com Maleta – 110 Peças"
              image="/images/blog/melhor-furadeira-e-parafusadeira/Jogo de Brocas e Bits Tramontina com Maleta – 110 Peças.webp"
              imageAlt="Jogo de Brocas e Bits Tramontina com Maleta 110 Peças"
              productId="Jogo de Brocas e Bits Tramontina com Maleta – 110 Peças"
              paragraphs={[
                'A maleta de 110 peças da Tramontina funciona como uma caixa de manutenção centralizada para madeira, metal, concreto leve e fixações diversas.',
                'Além das brocas nos três materiais principais e pontas Phillips, Pozidriv, Torx e fenda, ela soma chave manual com catraca e trena.',
                'Isso poupa tempo quando você precisa medir prateleiras, furar a parede e apertar os parafusos na mesma tarefa sem buscar outras ferramentas.',
                'Em contrapartida, a maleta grande ocupa mais espaço no armário e não substitui kits profissionais em ritmo diário de obra.',
              ]}
              pros={[
                'Ampla variedade de brocas e bits no mesmo kit',
                'Acompanha trena e chave manual com catraca',
                'Maleta plástica organiza todas as 110 peças',
                'Bom custo por unidade para quem está equipando o lar',
              ]}
              cons={[
                'Maleta volumosa para levar em bolsas pequenas',
                'Aço voltado a demandas residenciais e hobbistas',
              ]}
              idealFor="Quem está montando a primeira oficina em casa e quer resolver furos, medições e parafusos de uma só vez."
              avoidIf="Você precisa apenas de brocas profissionais de alta resistência em espaço mínimo."
            />

            <BunnerDoMeio />

            <DrillReviewBlock
              id="bosch-titanio-100"
              title="4. Kit de Pontas e Brocas em Titânio Bosch X-Line (100 Peças)"
              image="/images/blog/melhor-furadeira-e-parafusadeira/Kit-de-Pontas-e-Brocas-em-Titanio-Bosch-X-Line.webp"
              imageAlt="Kit de Pontas e Brocas em Titânio Bosch X-Line 100 Peças"
              productId="Kit de Pontas e Brocas em Titânio Bosch X-Line"
              paragraphs={[
                'O kit Bosch X-Line de 100 peças eleva o nível para quem fura chapas metálicas com frequência, trazendo brocas HSS com revestimento de titânio.',
                'Essa camada dourada reduz o atrito e segura o corte afiado por bem mais furos do que aço rápido comum sem tratamento.',
                'A maleta ainda inclui serras-copo para madeira e gesso, soquetes, escareador, gabarito de diâmetros e grande variedade de bits.',
                'Seu preço e o peso da caixa são mais altos, fazendo sentido quando o conjunto fica na bancada ou atende serviços completos.',
              ]}
              pros={[
                'Brocas para metal com revestimento em titânio mais durável',
                'Inclui serras-copo, soquetes e gabarito de medidas',
                'Acabamento preciso e excelente organização na maleta',
                'Cobertura completa para madeira, alvenaria e aço',
              ]}
              cons={[
                'Investimento mais elevado que estojos mistos básicos',
                'Maleta grande e pesada para deslocamentos em escada',
              ]}
              idealFor="Entusiastas avançados, marceneiros e instaladores que querem variedade com brocas de metal revestidas em titânio."
              avoidIf="Seu orçamento é curto ou você só faz furos esporádicos em quadros dentro de casa."
            />

            <DrillReviewBlock
              id="eda-16-pecas"
              title="5. Jogo de Brocas Mistas 16 Peças – Eda"
              image="/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Brocas-mistas-16-pecas-–-Eda.webp"
              imageAlt="Jogo de Brocas Mistas 16 Peças Eda"
              productId="Jogo de Brocas mistas 16 peças – Eda"
              paragraphs={[
                'O estojo Eda de 16 peças atende quem precisa gastar pouco para manter medidas básicas de madeira, metal e parede sempre à mão.',
                'Com diâmetros usuais para buchas domésticas e pequenos projetos, evita improviso na hora de instalar suportes leves.',
                'O estojo plástico mantém as peças separadas por tipo de material para não confundir broca de aço rápido com vídea.',
                'Por ser um jogo de entrada bem acessível, a durabilidade em concreto duro é menor que nas opções da Bosch ou Tramontina.',
              ]}
              pros={[
                'Preço muito baixo para ter os três tipos em casa',
                'Estojo pequeno fácil de guardar em qualquer gaveta',
                'Medidas práticas para reparos simples do cotidiano',
                'Bom para uso eventual sem exigir alto investimento',
              ]}
              cons={[
                'Desgaste mais rápido ao enfrentar alvenaria rígida',
                'Não indicado para ritmo profissional diário',
              ]}
              idealFor="Reparos ocasionais em apartamento, quadros, cortinas e bricolagem leve com orçamento enxuto."
              avoidIf="Você perfura concreto estrutural ou chapas metálicas grossas com frequência."
            />

            <DrillReviewBlock
              id="tramontina-concreto-4"
              title="6. Jogo de Brocas para Concreto 4 Peças – Tramontina"
              image="/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Brocas-para-Concreto-Tramontina.webp"
              imageAlt="Jogo de Brocas para Concreto 4 Peças Tramontina"
              productId="Jogo de Brocas para Concreto – Tramontina"
              paragraphs={[
                'Focado exclusivamente em alvenaria, o jogo Tramontina de 4 peças traz pontas de carboneto de tungstênio fabricadas conforme a norma DIN 8039.',
                'A têmpera no corpo e a pastilha de vídea evitam que a ponta perca o corte logo no segundo furo em reboco firme ou tijolo duro.',
                'Acompanha garantia de 12 meses e foca nos diâmetros mais úteis de 4 mm a 8 mm para buchas S5, S6 e S8.',
                'Como não traz estojo rígido fechado nem medidas acima de 8 mm, funciona melhor como reforço especializado na caixa.',
              ]}
              pros={[
                'Ponta em carboneto de tungstênio bem resistente',
                'Corpo temperado com boa resistência à torção',
                'Garantia de 12 meses pela fabricante',
                'Excelente custo para reforçar a parte de alvenaria',
              ]}
              cons={[
                'Apenas quatro diâmetros (4 a 8 mm)',
                'Embalagem simples sem estojo organizador rígido',
              ]}
              idealFor="Quem já cegou as brocas de parede de kits mistos baratos e quer vídea confiável para buchas até 8 mm."
              avoidIf="Você precisa furar madeira e metal ou precisa de brocas de 10 mm e 12 mm."
            />

            <DrillReviewBlock
              id="bosch-33-pecas"
              title="7. Jogo de Brocas Mistas 33 Peças – Bosch X-Line"
              image="/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Brocas-mistas-33-pecas-–-Bosch.webp"
              imageAlt="Jogo de Brocas Mistas Bosch X-Line 33 Peças"
              productId="Jogo de Brocas mistas 33 peças – Bosch"
              paragraphs={[
                'O Bosch X-Line de 33 peças fica exatamente no meio-termo entre o estojo de 15 peças e a maleta gigante de 100 itens.',
                'Ele traz 7 brocas para metal, 5 para concreto, 6 para madeira, 10 bits de parafusar, 3 soquetes, escareador e suporte magnético universal.',
                'É uma das combinações mais práticas da linha por reunir furação e aperto básico sem cobrar pelo volume excessivo das grandes maletas.',
                'Observe apenas que as maiores brocas do kit chegam a 8 mm para madeira e parede e 5 mm para metal.',
              ]}
              pros={[
                'Equilíbrio ótimo entre brocas, bits, escareador e soquetes',
                'Suporte magnético universal incluso na maleta',
                'Qualidade confiável Bosch com ótimo custo-benefício',
                'Estojo compacto com identificação clara das peças',
              ]}
              cons={[
                'Brocas de metal limitadas a 5 mm e concreto até 8 mm',
                'Garantia mais curta que a linha Mini X-Line em alguns lotes',
              ]}
              idealFor="Quem comprou a primeira furadeira e parafusadeira e quer um único kit completo com bits e brocas."
              avoidIf="Você usa brocas acima de 8 mm em concreto ou metal grosso."
            />

            <DrillReviewBlock
              id="vonder-madeira-7"
              title="8. Jogo de Brocas Chatas para Madeira 7 Peças – Vonder"
              image="/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Brocas-para-madeira-7-pecas-Vonder.webp"
              imageAlt="Jogo de Brocas Chatas para Madeira 7 Peças Vonder"
              productId="Jogo de Brocas para madeira 7 peças – Vonder"
              paragraphs={[
                'Quando uma broca helicoidal comum de 10 mm não basta para passar eletrodutos, fechaduras ou cabos em madeira, o jogo de brocas chatas Vonder resolve o furo largo.',
                'O conjunto em aço carbono reúne sete medidas em polegadas de 1/4" até 1 polegada com ponta guia centralizadora que evita desvios no início do corte.',
                'Ela produz aberturas rápidas e limpas em pinus, compensados e caibros quando operada com firmeza perpendicular.',
                'Por ser aço carbono, controle a rotação e evite forçar sem pausas em madeiras de lei muito secas para não superaquecer e empenar a lâmina.',
              ]}
              pros={[
                'Cobre medidas largas de 1/4" até 1 polegada em madeira',
                'Ponta piloto facilita centralizar o furo na marcação',
                'Bom acabamento com preço acessível na linha Vonder',
                'Compacto para guardar na caixa de marcenaria',
              ]}
              cons={[
                'Uso exclusivo para madeira e derivados',
                'Aço carbono aquece se girar em rotação exagerada em madeira dura',
              ]}
              idealFor="Marceneiros, carpinteiros e instaladores que precisam abrir passagens largas em portas, tábuas e painéis."
              avoidIf="Você procura um jogo de uso misto para metal ou parede."
            />

            <DrillReviewBlock
              id="mtx-ferro-13"
              title="9. Jogo de Brocas para Ferro 13 Peças – MTX"
              image="/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Brocas-para-Ferro-13-pecas-MTX.webp"
              imageAlt="Jogo de Brocas para Ferro 13 Peças MTX"
              productId="Jogo de Brocas para Ferro 13 peças – MTX"
              paragraphs={[
                'O conjunto MTX de 13 peças foca em perfuração precisa de metais ferrosos e não ferrosos com incrementos finos entre 1,5 mm e 6,5 mm.',
                'As brocas usam aço rápido (HSS) revestido com nitreto de titânio, reduzindo o aquecimento e ajudando a escoar cavacos pela canaleta helicoidal.',
                'Essa escala escalonada facilita bastante fazer pré-furos progressivos em perfis de serralheria leve, alumínio e chapas finas.',
                'Por parar em 6,5 mm e atender faixa econômica, use rotação moderada e óleo lubrificante ao trabalhar em aço mais espesso.',
              ]}
              pros={[
                'Aço rápido HSS com nitreto de titânio contra desgaste',
                'Escala detalhada de 1,5 mm a 6,5 mm para pré-furos',
                'Boa saída de cavaco em chapas metálicas e alumínio',
                'Haste cilíndrica compatível com mandris comuns',
              ]}
              cons={[
                'Diâmetro máximo limitado a 6,5 mm',
                'Estojo plástico simples frente às caixas Bosch e Makita',
              ]}
              idealFor="Serralheria leve, reparos em chapas metálicas, alumínio e pré-furos de precisão até 6,5 mm."
              avoidIf="Você precisa furar chapas grossas acima de 8 mm ou trabalhar o dia todo em aço inox."
            />
          </section>

          {/* Cross-Sell */}
          <div className="my-16 p-6 md:p-8 bg-gray-100 rounded-2xl border border-gray-200">
            <h2 className="text-2xl font-bold text-center text-[#1a1a1a] mb-3">
              Ferramentas para Tirar Máximo Corte das Brocas
            </h2>
            <p className="text-gray-700 text-center max-w-2xl mx-auto mb-8 leading-relaxed">
              A broca depende da rotação estável e do{' '}
              <a href="/qual-o-melhor-mandril-1-2-ou-3-8/" className="text-[#854d0e] font-semibold hover:underline">
                mandril adequado
              </a>{' '}
              para não patinar nem entortar; veja opções confiáveis para acompanhar seu kit novo.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow text-center flex flex-col items-center">
                <div className="h-24 flex items-center justify-center mb-4">
                  <img
                    src="/images/blog/melhor-parafusadeira/Bosch GSB 185-LI e Kit 300 Pecas.webp"
                    alt="Bosch GSB 185-LI Brushless 18V"
                    width={200}
                    height={200}
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  Mandril 13 mm Brushless
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Bosch GSB 185-LI (18V)</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Giro firme sem folga no mandril para aproveitar brocas largas e impacto leve.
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
                    src="/images/blog/melhor-parafusadeira/Parafusadeira DeWalt DCD7781D2.webp"
                    alt="Parafusadeira DeWalt DCD7781D2 20V"
                    width={200}
                    height={200}
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  20V + 2 Baterias
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">DeWalt DCD7781D2 (65 Nm)</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Torque elevado para brocas chatas em madeira dura e alvenaria constante.
                </p>
                <a
                  href={products['parafusadeira-dewalt-dcd7781d2']?.link || '#'}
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
                  Proteção Ocular
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Óculos de Proteção Incolor</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Protege os olhos contra limalhas quentes de ferro e estilhaços de broca.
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

          {/* Guia de Compra e Revestimentos */}
          <section className="mt-16 pt-12 border-t border-gray-200 space-y-10">
            <div>
              <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">Como escolher o melhor jogo de brocas</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Mais importante do que contar cem peças na capa da maleta é verificar a liga metálica e se os diâmetros batem com as buchas e parafusos que você realmente usa.
                </p>
                <p className="leading-relaxed">
                  Se você também precisa escolher a máquina que vai girar essas brocas, confira nosso guia sobre{' '}
                  <a href="/como-escolher-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    como escolher uma furadeira
                  </a>{' '}
                  e nossa seleção de{' '}
                  <a href="/melhor-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    melhores furadeiras
                  </a>
                  .
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-[#1a1a1a] mb-3">Quantidade e Diâmetro das Brocas</h3>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Para reparos eventuais em casa, estojos entre 15 e 34 peças já cobrem furos de 3 mm a 8 mm para a maioria das buchas S5, S6 e S8.
                </p>
                <p className="leading-relaxed">
                  Kits acima de 30 peças passam a valer a pena quando incluem soquetes, escareador e pontas magnéticas que saem mais caros comprados avulsos.
                </p>
                <p className="leading-relaxed">
                  Confira sempre o limite do mandril da sua furadeira: máquinas de 3/8&quot; aceitam hastes até 10 mm, enquanto brocas maiores pedem mandril de 1/2&quot; (13 mm).
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-[#1a1a1a] mb-4">Tipos de Brocas e Revestimentos</h3>
              <p className="text-gray-700 leading-relaxed text-base sm:text-lg mb-5">
                Entender a diferença entre{' '}
                <a href="/o-que-e-broca-de-aco-rapido/" className="text-[#854d0e] font-semibold hover:underline">
                  broca de aço rápido HSS
                </a>
                , titânio, cobalto e vídea evita queimar o corte nos primeiros segundos de uso.
              </p>
              <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm mb-6">
                <table className="w-full text-left border-collapse text-sm">
                  <thead className="bg-[#1a1a1a] text-white text-xs uppercase">
                    <tr>
                      <th className="p-3 font-bold">Tipo / Revestimento</th>
                      <th className="p-3 font-bold">Onde Usar</th>
                      <th className="p-3 font-bold">Vantagem Prática</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 text-gray-700">
                    {coatingRows.map((row) => (
                      <tr key={row.type} className="hover:bg-gray-50">
                        <td className="p-3 font-bold text-[#1a1a1a] whitespace-nowrap">{row.type}</td>
                        <td className="p-3">{row.surface}</td>
                        <td className="p-3">{row.advantage}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Um kit revestido em nitreto de titânio custa um pouco mais na compra, mas mantém o fio bem mais íntegro em metais repetidos porque reduz atrito e temperatura.
                </p>
                <p className="leading-relaxed">
                  Caso alguma broca de aço rápido perca o fio após bastante serviço, é possível recuperá-la seguindo os passos de{' '}
                  <a href="/como-afiar-brocas/" className="text-[#854d0e] font-semibold hover:underline">
                    como afiar brocas
                  </a>
                  .
                </p>
              </div>
            </div>
          </section>

          {/* Erros Comuns + Dica Prática do Especialista */}
          <section className="mt-14 space-y-8">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2.5">
                <AlertTriangleIcon className="w-6 h-6 text-[#854d0e] shrink-0" />
                <span>Erros Comuns que Cegam e Quebram Brocas Novas</span>
              </h2>
              <ul className="space-y-3 text-gray-700 text-sm sm:text-base">
                <li className="flex items-start gap-2.5">
                  <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>
                    Furar aço e alumínio na rotação máxima sem lubrificação azulando a ponta por superaquecimento em segundos.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>
                    Deixar o impacto ligado ao furar azulejo ou ferro quebra a pastilha de vídea e estilhaça a ponta da broca.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>
                    Puxar a furadeira torta durante o furo para alargar o buraco faz brocas finas de 2 mm ou 3 mm partirem na hora.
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
                    Ao abrir furos a partir de 8 mm em chapa metálica ou madeira muito dura, faça sempre um furo piloto de 3 mm primeiro para guiar a ponta principal sem forçar o eixo.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Se o seu objetivo é furar paredes de concreto todo fim de semana, some um jogo dedicado de vídea como o Tramontina 4 peças ao seu kit misto principal.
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
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-8 text-center">Perguntas Frequentes sobre Jogos de Brocas</h2>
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
              Conclusão: Qual o Melhor Jogo de Brocas para Sua Bancada?
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Para quem quer o conjunto mais equilibrado entre brocas de aço, madeira, alvenaria e bits na mesma caixa, o Makita de 34 peças e o Bosch X-Line de 33 peças lideram em praticidade.
              </p>
              <p className="leading-relaxed">
                Se você quer apenas brocas compactas sem bits extras, o Bosch Mini X-Line 15 peças entrega corte excelente; para oficina cheia com serras-copo e titânio, vá no Bosch X-Line 100 ou Tramontina 110 peças.
              </p>
              <p className="leading-relaxed">
                E se o seu trabalho foca em um material só, escolha o Tramontina Concreto para paredes, o Vonder Chata para madeira larga ou o MTX HSS Titânio para chapas finas de ferro.
              </p>
            </div>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
