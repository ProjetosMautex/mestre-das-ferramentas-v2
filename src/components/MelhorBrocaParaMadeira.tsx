import React, { useState } from 'react';
import { products } from '../data/products';
import { AffiliateCard } from './AffiliateCard';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface WoodBitShowcaseItem {
  id: string;
  productId: keyof typeof products;
  shortName: string;
  category: string;
  score: string;
  thumbImage: string;
}

const woodBitShowcaseItems: WoodBitShowcaseItem[] = [
  {
    id: 'bosch-mini-xline-madeira-7',
    productId: 'Jogo de Brocas Madeira Mini X-Line 3-10 mm 7 Peças Bosch',
    shortName: 'Bosch Mini X-Line Madeira (7 Peças)',
    category: '3 Pontas / Melhor Controle',
    score: '9.6',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Brocas-Madeira-Mini-X-Line-3-10-mm-7-Pecas-Bosch.webp',
  },
  {
    id: 'sparta-chatas-6',
    productId: 'Jogo de Brocas Chatas para Madeira 6 Peças Sparta',
    shortName: 'Sparta Brocas Chatas (6 Peças)',
    category: 'Furos Largos Custo-Benefício',
    score: '9.2',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Brocas-Chatas-para-Madeira-6-Pecas-Sparta.webp',
  },
  {
    id: 'sparta-forstner-5',
    productId: 'Kit 5 Brocas Forstner 10 a 35 mm Sparta',
    shortName: 'Sparta Kit Forstner (5 Peças)',
    category: 'Dobradiças e Fundo Plano',
    score: '9.4',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Kit-5-Brocas-Forstner-10-a-35-mm-Sparta.webp',
  },
  {
    id: 'vonder-chatas-7',
    productId: 'Jogo de Brocas para madeira 7 peças – Vonder',
    shortName: 'Vonder Brocas Chatas (7 Peças)',
    category: 'Medidas em Polegada (1/4" a 1")',
    score: '9.1',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Brocas-para-madeira-7-pecas-Vonder.webp',
  },
  {
    id: 'eda-carbono-13',
    productId: 'Brocas Aço Carbono 13 Peças ｜ 6XJ',
    shortName: 'EDA Aço Carbono 6XJ (13 Peças)',
    category: 'Diâmetros Finos (1,5 a 6,5 mm)',
    score: '8.9',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Brocas-Aco-Carbono-13-Pecas-｜-6XJ.webp',
  },
  {
    id: 'irwin-marples-forstner-8',
    productId: 'Conjunto de Brocas Marples Forstner 8 Peças Irwin',
    shortName: 'Irwin Marples Forstner (8 Peças)',
    category: 'Marcenaria Fina Profissional',
    score: '9.8',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Conjunto-de-Brocas-Marples-Forstner-8-Pecas-Irwin.webp',
  },
  {
    id: 'bosch-serpentina-13',
    productId: 'Broca Serpentina Pro Wood 13 mm',
    shortName: 'Bosch Serpentina Pro Wood (13 mm)',
    category: 'Vigas Grossas e Furo Profundo',
    score: '9.5',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Broca-Serpentina-Pro-Wood-13-mm.webp',
  },
  {
    id: 'bosch-mini-misto-15',
    productId: 'Jogo brocas – Bosch Mini',
    shortName: 'Bosch Mini X-Line Misto (15 Peças)',
    category: 'Kit Misto para Casa',
    score: '9.3',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Jogo brocas – Bosch Mini.webp',
  },
  {
    id: 'fertak-madeira-8',
    productId: 'Jogo de Brocas – Fertak',
    shortName: 'Fertak 3 Pontas (8 Peças)',
    category: 'Kit Econômico de Entrada',
    score: '8.8',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Brocas-Fertak.webp',
  },
];

const comparativeRows = [
  {
    model: 'Bosch Mini X-Line Madeira',
    type: '3 Pontas (Espiral)',
    pieces: '7 peças',
    diameters: '3 a 10 mm',
    shank: 'Cilíndrica',
    bestFor: 'Móveis, MDF e furos centrados',
  },
  {
    model: 'Sparta Brocas Chatas',
    type: 'Chata (Lâmina)',
    pieces: '6 peças',
    diameters: '10 a 25 mm',
    shank: 'Sextavada',
    bestFor: 'Passagem de cabos e chapas finas',
  },
  {
    model: 'Sparta Kit Forstner',
    type: 'Forstner (Copo)',
    pieces: '5 peças',
    diameters: '10 a 35 mm',
    shank: 'Cilíndrica',
    bestFor: 'Dobradiças caneco e furos cegos',
  },
  {
    model: 'Vonder 53.04.000.141',
    type: 'Chata (Lâmina)',
    pieces: '7 peças',
    diameters: '1/4" a 1" (6,3 a 25,4 mm)',
    shank: 'Cilíndrica / Chata',
    bestFor: 'Carpintaria rápida em polegadas',
  },
  {
    model: 'EDA 6XJ Aço Carbono',
    type: 'Helicoidal 135°',
    pieces: '13 peças',
    diameters: '1,5 a 6,5 mm',
    shank: 'Cilíndrica',
    bestFor: 'Furos piloto para parafusos finos',
  },
  {
    model: 'Irwin Marples Forstner',
    type: 'Forstner Denteada',
    pieces: '8 peças',
    diameters: '6,3 a 34,9 mm',
    shank: 'Reduzida 3/8"',
    bestFor: 'Marcenaria fina e madeiras nobres',
  },
  {
    model: 'Bosch Serpentina Pro Wood',
    type: 'Serpentina (Rosca)',
    pieces: '1 peça',
    diameters: '13 mm',
    shank: 'Hexagonal 1/4"',
    bestFor: 'Caibros, vigas e mourões grossos',
  },
  {
    model: 'Bosch Mini X-Line Misto',
    type: 'Misto (Madeira + Metal + Vídea)',
    pieces: '15 peças',
    diameters: '3 a 8 mm',
    shank: 'Cilíndrica',
    bestFor: 'Reparos variados em apartamento',
  },
  {
    model: 'Fertak Madeira 3 Pontas',
    type: '3 Pontas (Espiral)',
    pieces: '8 peças',
    diameters: '3 a 10 mm',
    shank: 'Cilíndrica',
    bestFor: 'Uso leve e orçamento enxuto',
  },
];

const bitGeometryRows = [
  {
    geometry: '3 Pontas (Espiral)',
    finish: 'Borda limpa sem escorregar',
    speed: 'Rápida com cavaco contínuo',
    idealJob: 'Furos de 3 a 10 mm em MDF, compensado e pinus',
  },
  {
    geometry: 'Chata (Pá)',
    finish: 'Simples (pede apoio na saída)',
    speed: 'Muito rápida em chapas médias',
    idealJob: 'Aberturas largas de 10 a 25 mm para tubos e fios',
  },
  {
    geometry: 'Forstner',
    finish: 'Cirúrgica de fundo plano',
    speed: 'Moderada (rotação baixa)',
    idealJob: 'Dobradiças invisíveis e rebaixos visíveis no móvel',
  },
  {
    geometry: 'Serpentina',
    finish: 'Boa em peças estruturais',
    speed: 'Auto-avanço com pouca força',
    idealJob: 'Perfurações profundas em vigas, dormentes e pergolados',
  },
  {
    geometry: 'Escariadora',
    finish: 'Chanfro cônico perfeito',
    speed: 'Rápida em um só passe',
    idealJob: 'Embutir cabeça de parafuso rente à madeira',
  },
  {
    geometry: 'Pua',
    finish: 'Corte limpo em madeira maciça',
    speed: 'Manual ou baixa rotação',
    idealJob: 'Serviços tradicionais de carpintaria sem eletricidade',
  },
];

const faqItems = [
  {
    question: 'Qual a diferença entre broca de madeira e broca de parede?',
    paragraphs: [
      'A broca de madeira trabalha cortando as fibras vegetais com ponta centralizadora afiada ou lâminas periféricas para evitar lascas na superfície.',
      'Já a broca de parede traz pastilha de metal duro (vídea) na ponta e foi feita para triturar alvenaria e concreto por impacto, o que apenas rasgaria e queimaria a madeira se usada por engano.',
    ],
  },
  {
    question: 'Que tipos de brocas de madeira são essenciais para todo marceneiro?',
    paragraphs: [
      'Um kit completo de marcenaria começa com jogo de 3 pontas de 3 a 10 mm para cavilhas e furos guia, somado a brocas Forstner para dobradiças de armário.',
      'Para obras estruturais ou passagem de conduítes e cabos, brocas chatas e uma serpentina de 13 mm resolvem aberturas largas sem travar o mandril.',
    ],
  },
  {
    question: 'Qual a diferença entre marcenaria e carpintaria na escolha da broca?',
    paragraphs: [
      'Na marcenaria de móveis planejados e acabamento fino, priorizam-se brocas de 3 pontas e Forstner para garantir bordas sem rebarba em MDF e madeira nobre.',
      'Na carpintaria de telhados, decks e pergolados, brocas chatas e serpentinas ganham espaço pela velocidade e alcance em vigas grossas.',
    ],
  },
  {
    question: 'Como conservar e afiar as brocas de madeira por mais tempo?',
    paragraphs: [
      'Após o uso, retire resina e serragem das espirais, guarde as peças secas no estojo e aplique uma película fina de óleo lubrificante para impedir ferrugem no aço carbono.',
      'Quando perceber aquecimento excessivo ou pó fino saindo do furo no lugar de cavacos, vale revisar o ângulo de corte seguindo nosso guia de afiação de brocas.',
    ],
  },
  {
    question: 'Posso usar broca de aço rápido (HSS) no lugar da broca de madeira?',
    paragraphs: [
      'Sim, em emergências e furos pequenos até 6 mm, uma broca HSS perfura madeira com tranquilidade, embora não tenha a ponta guia central para travar o ponto exato.',
      'Para chapas laminadas ou MDF, porém, a broca específica de 3 pontas evita que a lâmina superior lasque ao redor do furo.',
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

const AlertTriangleIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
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
    <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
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

export const MelhorBrocaParaMadeira: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira-e-parafusadeira/melhor-broca-para-madeira_.webp"
            alt="Bancada de marcenaria com diferentes tipos de broca para madeira"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Guia de Marcenaria e Carpintaria
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight tracking-tight text-white">
              Melhores Brocas para Madeira em 2026: 9 Opções para Marcenaria
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Comparamos nove conjuntos de Bosch, Irwin, Sparta, Vonder, EDA e Fertak entre modelos de 3 pontas, chatas, Forstner e serpentina.
            </p>
            <div className="inline-flex items-center justify-center gap-3 bg-white/10 border border-white/15 px-4 py-2 rounded-full">
              <a
                href="/author/mateus-ribeiro/"
                className="inline-flex items-center gap-2.5 text-sm font-semibold text-white hover:text-[#FFD700] transition-colors"
              >
                <img
                  src="/images/autores/mateus-ribeiro.webp"
                  alt=""
                  aria-hidden="true"
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full object-cover border border-[#FFD700]/60"
                />
                <span>Por Mateus Ribeiro</span>
              </a>
            </div>
          </div>
        </section>

        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Introdução direta */}
          <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-12">
            <p className="leading-relaxed">
              Quando a broca patina no laminado, arranca lascas na saída do MDF ou queima a borda do pinus, o problema quase sempre está na geometria da ponta escolhida para a madeira.
            </p>
            <p className="leading-relaxed">
              Selecionar a melhor broca para madeira significa casar o desenho de corte com o tipo de furo — três pontas para cavilhas limpas, broca chata para aberturas rápidas e Forstner para dobradiças de fundo plano.
            </p>
            <p className="leading-relaxed">
              Se você trabalha com máquina sem fio em casa, vale combinar a escolha do kit com a técnica certa para{' '}
              <a href="/como-furar-madeira-com-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                furar madeira com parafusadeira
              </a>{' '}
              sem forçar o motor nem rachar a tábua.
            </p>
          </div>

          {/* Vitrine 3 Colunas Mobile */}
          <div className="mb-14 max-w-[850px] mx-auto bg-white p-3 rounded-2xl sm:p-6 border border-gray-200 shadow-sm">
            <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
              Top 9 Melhores Brocas para Madeira Analisadas
            </h2>
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold border-b border-gray-200">
                  <tr>
                    <th className="p-3 text-center w-[70px] sm:w-[90px]">Foto</th>
                    <th className="p-3 text-left">Modelo / Kit</th>
                    <th className="p-3 text-left hidden md:table-cell">Aplicação Principal</th>
                    <th className="p-3 text-center hidden sm:table-cell">Nota</th>
                    <th className="p-3 text-center w-[100px] sm:w-[150px]">Ação</th>
                  </tr>
                </thead>
                <tbody>
                  {woodBitShowcaseItems.map((item) => {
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
                        <td className="p-2.5 align-middle">
                          <a
                            href={`#${item.id}`}
                            className="font-bold text-[#1a1a1a] hover:text-[#854d0e] text-xs sm:text-sm leading-snug block"
                          >
                            {item.shortName}
                          </a>
                          <div className="md:hidden text-[11px] text-gray-500 mt-0.5">{item.category}</div>
                          <div className="sm:hidden text-[11px] font-bold text-[#713f12] mt-0.5">
                            Nota: {item.score}/10
                          </div>
                        </td>
                        <td className="p-3 align-middle hidden md:table-cell text-xs text-gray-600 font-medium">
                          {item.category}
                        </td>
                        <td className="p-3 align-middle text-center hidden sm:table-cell">
                          <span className="inline-block bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 font-extrabold text-xs px-2.5 py-1 rounded-full">
                            {item.score}
                          </span>
                        </td>
                        <td className="p-2 align-middle text-center">
                          <a
                            href={affiliateUrl}
                            target="_blank"
                            rel="noopener noreferrer sponsored nofollow"
                            aria-label={`Ver preço de ${displayName}`}
                            className="inline-block w-full bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] font-bold text-[11px] sm:text-xs py-2.5 px-2 sm:px-4 rounded-lg shadow-sm transition-colors text-center uppercase tracking-wide"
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
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
              Comparativo Técnico de Geometria, Diâmetros e Encaixe
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Antes de escolher pelo preço do estojo, confira o formato da ponta, o intervalo de diâmetros e o encaixe de mandril de cada modelo analisado.
            </p>
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-[#1a1a1a] text-white">
                  <tr>
                    <th className="p-3 font-bold">Modelo / Kit</th>
                    <th className="p-3 font-bold">Tipo</th>
                    <th className="p-3 font-bold">Peças</th>
                    <th className="p-3 font-bold">Diâmetros</th>
                    <th className="p-3 font-bold">Haste</th>
                    <th className="p-3 font-bold">Melhor Uso</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  {comparativeRows.map((row) => (
                    <tr key={row.model} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#1a1a1a]">{row.model}</td>
                      <td className="p-3">{row.type}</td>
                      <td className="p-3">{row.pieces}</td>
                      <td className="p-3">{row.diameters}</td>
                      <td className="p-3">{row.shank}</td>
                      <td className="p-3">{row.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Reviews Individuais (1 ao 3) */}
          <div className="space-y-16 flex flex-col">
            {/* Produto 1 */}
            <section id="bosch-mini-xline-madeira-7" className="scroll-mt-24 pt-4">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #1 Melhor Conjunto de 3 Pontas
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,6 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                1. Jogo de Brocas Madeira Mini X-Line 3-10 mm 7 Peças Bosch
              </h3>
              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Brocas-Madeira-Mini-X-Line-3-10-mm-7-Pecas-Bosch.webp"
                  alt="Jogo de Brocas Madeira Mini X-Line 3-10 mm 7 Peças Bosch"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Esse estojo compacto da Bosch reúne sete brocas de três pontas entre 3 mm e 10 mm para resolver o problema clássico da ponta que escorrega no início do furo.
                </p>
                <p className="leading-relaxed">
                  A ponta guia central trava na marcação antes que as arestas laterais cortem as fibras, deixando bordas limpas em pinus, compensado e chapas de MDF.
                </p>
                <p className="leading-relaxed">
                  O visor transparente facilita conferir se falta alguma medida na bancada, enquanto o encaixe cilíndrico serve em qualquer furadeira ou parafusadeira de mandril comum.
                </p>
                <p className="leading-relaxed">
                  Em madeiras de lei muito densas sob uso contínuo, porém, o aço sofre desgaste mais rápido e exige pausas para esfriar entre furos profundos.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>Centralização imediata com ponta tripla afiada</li>
                    <li>Estojo compacto com visor para conferir as medidas</li>
                    <li>Corte limpo em compensado, pinus e MDF</li>
                    <li>Compatível com mandris de 3/8" e 1/2"</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Limita-se a 7 medidas entre 3 e 10 mm</li>
                    <li>Desgasta mais rápido em madeiras muito duras</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: indicado para montagem de móveis, artesanato e reparos residenciais que pedem acabamento limpo sem lascas.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: se você precisa abrir furos largos acima de 12 mm ou perfurar vigas de madeira maciça todos os dias.
                </p>
              </div>
              <AffiliateCard id="Jogo de Brocas Madeira Mini X-Line 3-10 mm 7 Peças Bosch" />
            </section>

            {/* Produto 2 */}
            <section id="sparta-chatas-6" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #2 Melhor Chata Custo-Benefício
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,2 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                2. Jogo de Brocas Chatas para Madeira 6 Peças Sparta
              </h3>
              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Brocas-Chatas-para-Madeira-6-Pecas-Sparta.webp"
                  alt="Jogo de Brocas Chatas para Madeira 6 Peças Sparta"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Para abrir furos largos de 10, 12, 16, 18, 20 e 25 mm em chapas finas gastando pouco, o kit de brocas chatas Sparta entrega velocidade acima da média.
                </p>
                <p className="leading-relaxed">
                  A haste sextavada trava firme nas castanhas do mandril, evitando que a peça gire em falso quando a lâmina encontra um nó mais duro da madeira.
                </p>
                <p className="leading-relaxed">
                  Sua ponta central dispensa furo piloto prévio na maioria das tábuas de pinus e MDF, acelerando passagens de fiação e tubulação leve.
                </p>
                <p className="leading-relaxed">
                  Como toda broca chata em aço carbono sem revestimento protetor, ela gera rebarbas na saída se você não apoiar um sarrafo de sacrifício por baixo da peça.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>Preço acessível para seis diâmetros largos até 25 mm</li>
                    <li>Haste sextavada evita patinagem no mandril</li>
                    <li>Ponta guia firme que agiliza a entrada da lâmina</li>
                    <li>Boa opção para passar cabos e encaixes rápidos</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Pode deixar farpas na saída em madeira mole</li>
                    <li>Sem revestimento antioxidante de fábrica</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: para carpintaria leve, passagem de cabos em móveis e furos passantes rápidos onde o verso não fica aparente.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: em rebaixos cegos de fundo plano ou móveis finos que não toleram nenhuma rebarba na saída.
                </p>
              </div>
              <AffiliateCard id="Jogo de Brocas Chatas para Madeira 6 Peças Sparta" />
            </section>

            {/* Produto 3 */}
            <section id="sparta-forstner-5" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #3 Melhor Forstner Custo-Benefício
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,4 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                3. Kit 5 Brocas Forstner 10 a 35 mm Sparta
              </h3>
              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-furadeira-e-parafusadeira/Kit-5-Brocas-Forstner-10-a-35-mm-Sparta.webp"
                  alt="Kit 5 Brocas Forstner 10 a 35 mm Sparta"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Quem instala dobradiças caneco de 35 mm ou faz furos cegos de fundo plano encontra nesse kit Forstner da Sparta uma entrada honesta nos tamanhos de 10, 15, 20, 25 e 35 mm.
                </p>
                <p className="leading-relaxed">
                  O aro cortante risca a fibra antes da remoção do miolo, entregando bordas circulares limpas mesmo quando o furo fica próximo da beirada da porta de MDF.
                </p>
                <p className="leading-relaxed">
                  As lâminas em aço carbono com dureza entre 40 e 43 HRC vêm organizadas em estojo de madeira que protege os gumes durante o transporte na oficina.
                </p>
                <p className="leading-relaxed">
                  Vale dosar a velocidade da máquina em rotações mais baixas e evitar furos passantes profundos em madeiras muito rígidas para não superaquecer a peça de 35 mm.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>Furo cego com fundo reto e borda sem lascas</li>
                    <li>Inclui a medida de 35 mm padrão para dobradiça caneco</li>
                    <li>Estojo de madeira rígido protege os dentes de corte</li>
                    <li>Bom controle de profundidade em MDF e aglomerado</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Pede rotação reduzida e pressão moderada</li>
                    <li>Não acompanha tamanhos intermediários como 22 ou 30 mm</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: para instalar dobradiças invisíveis, embutir ímãs e criar rebaixos decorativos em armários sem gastar com kits importados caros.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: se você faz furos seriados em madeira nobre maciça onde a dureza maior do kit Irwin faz diferença.
                </p>
              </div>
              <AffiliateCard id="Kit 5 Brocas Forstner 10 a 35 mm Sparta" />
            </section>
          </div>

          {/* Banner do Meio após o 3º Produto */}
          <BunnerDoMeio />

          {/* Reviews Individuais (4 ao 9) */}
          <div className="space-y-16 flex flex-col mt-8">
            {/* Produto 4 */}
            <section id="vonder-chatas-7" className="scroll-mt-24 pt-4">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #4 Padrão em Polegadas (1/4" a 1")
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,1 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                4. Jogo de Brocas Chatas com 7 Peças Vonder (1/4" a 1")
              </h3>
              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Brocas-para-madeira-7-pecas-Vonder.webp"
                  alt="Jogo de Brocas para madeira 7 peças – Vonder"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Quem segue medidas em polegadas na carpintaria de telhados e portões aproveita bem esse conjunto da Vonder de 7 peças entre 1/4" e 1" com 6 polegadas de comprimento.
                </p>
                <p className="leading-relaxed">
                  As pontas trazem esporas laterais que riscam a fibra antes da lâmina remover o miolo, reduzindo parte das rebarbas em comparação com brocas chatas lisas.
                </p>
                <p className="leading-relaxed">
                  Forjadas em aço carbono, dão conta com tranquilidade de sarrafos, caibros e tábuas de obra em velocidade moderada.
                </p>
                <p className="leading-relaxed">
                  Em uso forçado sobre nós rígidos ou em ângulo torto com a furadeira, a haste comprida pode sofrer leve empenamento se não houver firmeza nas duas mãos.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>Escala completa de 1/4" até 1" para ferragens e tubulação</li>
                    <li>Esporas laterais melhoram o recorte inicial do furo</li>
                    <li>Comprimento de 6" alcança peças mais espessas</li>
                    <li>Ótimo custo-benefício para caixa de obra</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Haste pode empenar se forçada em ângulo inclinado</li>
                    <li>Não acompanha estojo plástico estruturado</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: para quem compra ferragens, ferrolhos e tubos medidos em polegadas e precisa furar rápido sem gastar alto.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: se todas as suas peças seguem padrão métrico em milímetros para cavilhas de marcenaria.
                </p>
              </div>
              <AffiliateCard id="Jogo de Brocas para madeira 7 peças – Vonder" />
            </section>

            {/* Produto 5 */}
            <section id="eda-carbono-13" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #5 Melhor para Furos Piloto Finos
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 8,9 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                5. Brocas Aço Carbono 13 Peças EDA (6XJ)
              </h3>
              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-furadeira-e-parafusadeira/Brocas-Aco-Carbono-13-Pecas-｜-6XJ.webp"
                  alt="Brocas Aço Carbono 13 Peças ｜ 6XJ"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Quando o serviço exige pré-furos finos para não rachar ripas de madeira ou bordas de MDF, o jogo de 13 peças da EDA cobre um salto completo de 1,5 mm até 6,5 mm.
                </p>
                <p className="leading-relaxed">
                  O intervalo fracionado em meios milímetros permite casar exatamente a espessura da alma do parafuso com a broca guia, evitando folga na rosca.
                </p>
                <p className="leading-relaxed">
                  A ponta em 135° e o estojo plástico compacto ajudam na organização diária de quem faz artesanato, maquetes ou reparos domésticos leves.
                </p>
                <p className="leading-relaxed">
                  Por serem peças delgadas de aço carbono, as brocas abaixo de 3 mm exigem mão firme e retorno periódico do furo para não quebrarem por torção.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>13 medidas com variações finas de meio em meio milímetro</li>
                    <li>Ideal para pré-furo antes de parafusos soberbos e chipboard</li>
                    <li>Estojo leve cabe no bolso da caixa de ferramentas</li>
                    <li>Investimento bem baixo para reposição rápida</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Brocas finas entortam ou partem com facilidade se torcidas</li>
                    <li>Não substitui aço rápido (HSS) para chapas metálicas</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: como kit auxiliar dedicado exclusivamente a furos guia finos em madeira macia, caixotes e montagem leve.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: se você precisa abrir furos a partir de 8 mm para cavilhas grandes ou ferragens pesadas.
                </p>
              </div>
              <AffiliateCard id="Brocas Aço Carbono 13 Peças ｜ 6XJ" />
            </section>

            {/* Produto 6 */}
            <section id="irwin-marples-forstner-8" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #6 Escolha Premium para Marcenaria
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,8 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                6. Conjunto de Brocas Marples Forstner 8 Peças Irwin
              </h3>
              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-furadeira-e-parafusadeira/Conjunto-de-Brocas-Marples-Forstner-8-Pecas-Irwin.webp"
                  alt="Conjunto de Brocas Marples Forstner 8 Peças Irwin"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  A linha Irwin Marples é referência entre marceneiros que precisam de repetibilidade impecável em madeiras nobres, compensado naval e móveis sob medida.
                </p>
                <p className="leading-relaxed">
                  São oito diâmetros precisos — 6,3; 9,5; 12,7; 15,8; 19,0; 22,2; 25,4 e 34,9 mm — com dentes de corte afiados que penetram sem travar ou queimar a fibra.
                </p>
                <p className="leading-relaxed">
                  A haste reduzida encaixa sem dificuldade em mandris de 9,5 mm (3/8") ou maiores, dispensando adaptadores especiais até na furadeira de bancada.
                </p>
                <p className="leading-relaxed">
                  O custo bem mais alto que os kits genéricos só compensa para quem faz desse acabamento limpo parte da rotina de produção, e a broca maior exige torque constante da máquina.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>Fio durável com penetração suave em madeiras duras</li>
                    <li>Oito medidas graduadas cobrem de rebaixos a dobradiças</li>
                    <li>Haste reduzida compatível com mandril de 3/8" ou 1/2"</li>
                    <li>Maleta plástica protege os dentes entre deslocamentos</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Investimento elevado frente aos estojos de entrada</li>
                    <li>Broca maior pode dar leve tranco em máquina fraca</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: para oficinas de marcenaria fina que faturam por acabamento perfeito e querem um kit Forstner definitivo.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: se você instala apenas duas ou três dobradiças por ano em móveis domésticos.
                </p>
              </div>
              <AffiliateCard id="Conjunto de Brocas Marples Forstner 8 Peças Irwin" />
            </section>

            {/* Produto 7 */}
            <section id="bosch-serpentina-13" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #7 Melhor para Vigas e Furos Profundos
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,5 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                7. Broca Serpentina Bosch Pro Wood 13 mm
              </h3>
              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-furadeira-e-parafusadeira/Broca-Serpentina-Pro-Wood-13-mm.webp"
                  alt="Broca Serpentina Pro Wood 13 mm"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Ao atravessar vigas de telhado, mourões de cerca ou pranchões maciços para passar barras roscadas de 1/2", a broca serpentina Bosch Pro Wood de 13 mm trabalha em outro ritmo.
                </p>
                <p className="leading-relaxed">
                  Sua ponta tem uma rosca autoperfurante que puxa a broca para dentro da madeira quase sem esforço no braço, enquanto o canal helicoidal largo joga os cavacos para fora sem entupir.
                </p>
                <p className="leading-relaxed">
                  A haste hexagonal de 1/4" garante transferência de torque firme no mandril e impede giros em falso sob carga alta.
                </p>
                <p className="leading-relaxed">
                  Em madeiras extremamente densas como ipê ou maçaranduba seca, contudo, essa rosca que puxa rápido exige furadeira potente de bom torque para não travar no meio da viga.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>Rosca autoperfurante puxa o avanço com mínimo esforço</li>
                    <li>Espiral aberta limpa os cavacos de furos bem profundos</li>
                    <li>Haste hexagonal de 1/4" trava firme sem patinar</li>
                    <li>Aço resistente preparado para carpintaria pesada</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Unidade avulsa de diâmetro fixo (13 mm)</li>
                    <li>Pede máquina forte para não travar em madeira de lei</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: para carpinteiros e montadores de pergolados, decks e coberturas que atravessam peças acima de 8 cm de espessura.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: em chapas finas de MDF ou aglomerado, onde o auto-avanço atravessa rápido demais e lasca o verso.
                </p>
              </div>
              <AffiliateCard id="Broca Serpentina Pro Wood 13 mm" />
            </section>

            {/* Produto 8 */}
            <section id="bosch-mini-misto-15" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #8 Melhor Kit Misto Residencial
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,3 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                8. Jogo de Brocas Bosch Mini X-Line Misto (15 Peças)
              </h3>
              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-furadeira-e-parafusadeira/Jogo brocas – Bosch Mini.webp"
                  alt="Jogo brocas – Bosch Mini"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Para quem alterna furos em tábuas, suportes metálicos e parede de tijolo no mesmo fim de semana, o Mini X-Line de 15 peças entrega versatilidade sem ocupar espaço na gaveta.
                </p>
                <p className="leading-relaxed">
                  A seleção separa cinco brocas exclusivas de três pontas para madeira nos diâmetros de 3, 4, 5, 6 e 8 mm, acompanhadas das mesmas medidas em aço rápido e vídea.
                </p>
                <p className="leading-relaxed">
                  Você ganha precisão real na madeira sem improvisar com broca de concreto ou metal, mantendo tudo preso no estojo rígido.
                </p>
                <p className="leading-relaxed">
                  O limite fica por conta da ausência da broca de 10 mm para buchas grandes e da trava da caixa, que pede cuidado ao fechar.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>Inclui 5 brocas dedicadas de 3 pontas para madeira</li>
                    <li>Resolve madeira, metal e parede em um único estojo</li>
                    <li>Padrão confiável de afiação em todas as peças</li>
                    <li>Excelente equilíbrio entre qualidade e preço</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Não traz a medida de 10 mm</li>
                    <li>Trava do estojo poderia ser mais robusta</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: se você quer resolver instalações de casa inteira com uma única maleta enxuta, incluindo prateleiras de madeira e suportes na parede.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: caso já possua brocas de metal e alvenaria e queira um kit focado só em madeira até 10 mm — veja também nossa seleção de{' '}
                  <a href="/melhor-jogo-de-brocas/" className="text-[#854d0e] font-semibold hover:underline">
                    melhor jogo de brocas completo
                  </a>
                  .
                </p>
              </div>
              <AffiliateCard id="Jogo brocas – Bosch Mini" />
            </section>

            {/* Produto 9 */}
            <section id="fertak-madeira-8" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #9 Opção Econômica de Entrada
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 8,8 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                9. Jogo de Brocas para Madeira 3 Pontas Fertak (8 Peças)
              </h3>
              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Brocas-Fertak.webp"
                  alt="Jogo de Brocas – Fertak"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Para tarefas pontuais em casa com orçamento apertado, o conjunto Fertak traz oito brocas de três pontas cobrindo milímetro a milímetro de 3 mm até 10 mm.
                </p>
                <p className="leading-relaxed">
                  Ter todas as medidas seguidas — 3, 4, 5, 6, 7, 8, 9 e 10 mm — ajuda bastante quando você trabalha com cavilhas ou parafusos variados sem querer pular de 6 para 8 mm.
                </p>
                <p className="leading-relaxed">
                  O aço carbono simples dá boa fluidez em pinus, cedrinho e MDF em uso esporádico de fim de semana.
                </p>
                <p className="leading-relaxed">
                  Sem revestimento protetor e com tempera mais simples que linhas profissionais, ele pede lubrificação leve ao guardar e rotação controlada para preservar o fio.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>Sequência completa de 3 a 10 mm sem pular os 7 e 9 mm</li>
                    <li>Valor bem abaixo dos conjuntos profissionais</li>
                    <li>Ponta guia tripla facilita o início do furo</li>
                    <li>Conjunto leve e fácil de armazenar</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Durabilidade moderada sob uso frequente</li>
                    <li>Sem tratamento superficial contra oxidação</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: para reparos domésticos eventuais ou quem quer ter medidas intermediárias como 7 mm e 9 mm sem gastar muito.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: em marcenaria profissional ou furos repetidos em madeiras maciças densas.
                </p>
              </div>
              <AffiliateCard id="Jogo de Brocas – Fertak" />
            </section>
          </div>

          {/* Cross-Sell Complementar */}
          <div className="my-16 p-6 md:p-8 bg-gray-100 rounded-2xl border border-gray-200">
            <h2 className="text-2xl font-bold text-center text-[#1a1a1a] mb-3">
              Equipamentos para Extrair Corte Limpo Sem Travar
            </h2>
            <p className="text-gray-700 text-center max-w-2xl mx-auto mb-8 leading-relaxed">
              A broca só entrega borda limpa quando gira no{' '}
              <a href="/qual-o-melhor-mandril-1-2-ou-3-8/" className="text-[#854d0e] font-semibold hover:underline">
                mandril correto
              </a>{' '}
              com controle eletrônico de velocidade e proteção ocular em dia.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow text-center flex flex-col items-center">
                <div className="h-24 flex items-center justify-center mb-4">
                  <img
                    src="/images/blog/melhor-parafusadeira/Bosch GSB 185-LI e Kit 300 Pecas.webp"
                    alt="Bosch GSB 185-LI Brushless 18V"
                    width={200}
                    height={200}
                    loading="lazy"
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  Mandril 13 mm Brushless
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Bosch GSB 185-LI (18V)</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Giro firme de 60 Nm para segurar brocas chatas e Forstner sem folga.
                </p>
                <a
                  href={products['parafusadeira-bosch-gsb-185-li']?.link || '#'}
                  target="_blank"
                  rel="noopener noreferrer sponsored nofollow"
                  aria-label="Ver preço de Bosch GSB 185-LI"
                  className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-sm font-bold px-5 py-2.5 rounded-lg transition-colors mt-auto w-full uppercase"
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
                    loading="lazy"
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  65 Nm + 2 Baterias
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">DeWalt DCD7781D2 (20V)</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Torque constante para tocar serpentinas em caibros e madeiras densas.
                </p>
                <a
                  href={products['parafusadeira-dewalt-dcd7781d2']?.link || '#'}
                  target="_blank"
                  rel="noopener noreferrer sponsored nofollow"
                  aria-label="Ver preço de Parafusadeira DeWalt DCD7781D2"
                  className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-sm font-bold px-5 py-2.5 rounded-lg transition-colors mt-auto w-full uppercase"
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
                    loading="lazy"
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  Proteção Ocular
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Óculos de Proteção Incolor</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Bloqueia serragem fina e lascas projetadas em alta rotação.
                </p>
                <a
                  href={products['Óculos de proteção']?.link || '#'}
                  target="_blank"
                  rel="noopener noreferrer sponsored nofollow"
                  aria-label="Ver preço de Óculos de proteção incolor"
                  className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-sm font-bold px-5 py-2.5 rounded-lg transition-colors mt-auto w-full uppercase"
                >
                  Ver Preço
                </a>
              </div>
            </div>
          </div>

          {/* Guia de Compra e Critérios Técnicos */}
          <section className="space-y-12 mb-16">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
                Qual a Diferença Entre Broca de Madeira e Broca de Parede?
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Brocas para madeira cortam a fibra por cisalhamento, usando ponta guia fina ou lâminas laterais que desenham o círculo antes de remover o miolo.
                </p>
                <p className="leading-relaxed">
                  Já as peças de{' '}
                  <a href="/o-que-e-broca-de-videa/" className="text-[#854d0e] font-semibold hover:underline">
                    broca de vídea
                  </a>{' '}
                  trazem pastilha larga na ponta feita para fragmentar tijolo e concreto por impacto, esmagando a madeira e deixando o furo queimado e irregular.
                </p>
                <p className="leading-relaxed">
                  E se a dúvida for usar a broca metálica de bancada na tábua, confira também quando vale recorrer à{' '}
                  <a href="/o-que-e-broca-de-aco-rapido/" className="text-[#854d0e] font-semibold hover:underline">
                    broca de aço rápido (HSS)
                  </a>{' '}
                  em furos pequenos e onde ela perde para a ponta tripla.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
                Tipos de Brocas para Madeira e Quando Usar Cada Uma
              </h2>
              <p className="text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
                Em vez de tentar fazer todo furo com uma peça só, alinhar o formato da ponta ao tipo de madeira economiza bateria e poupa acabamento.
              </p>
              <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm mb-8">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead className="bg-gray-100 text-[#1a1a1a]">
                    <tr>
                      <th className="p-3 font-bold">Tipo de Broca</th>
                      <th className="p-3 font-bold">Acabamento</th>
                      <th className="p-3 font-bold">Velocidade</th>
                      <th className="p-3 font-bold">Aplicação Ideal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 text-gray-700">
                    {bitGeometryRows.map((row) => (
                      <tr key={row.geometry} className="hover:bg-gray-50">
                        <td className="p-3 font-bold text-[#1a1a1a]">{row.geometry}</td>
                        <td className="p-3">{row.finish}</td>
                        <td className="p-3">{row.speed}</td>
                        <td className="p-3">{row.idealJob}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Broca de 3 Pontas e Escariadora</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    A broca de 3 pontas é a principal aliada na montagem de móveis porque trava no ponto exato sem riscar a fórmica.
                  </p>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Já a broca escariadora fura e abre um rebaixo cônico na entrada para esconder a cabeça do parafuso rente à tábua.
                  </p>
                </div>
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Forstner, Chata, Serpentina e Pua</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    A Forstner faz furos cegos de fundo reto para dobradiças invisíveis, enquanto a chata acelera passagens largas e a serpentina vence vigas grossas.
                  </p>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Já a broca de pua trabalha em baixa rotação ou arco manual em madeiras maciças tradicionais com boa extração de cavacos.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
                Como Escolher Material, Diâmetro e Encaixe Sem Erro
              </h2>
              <div className="space-y-6 text-gray-700 leading-relaxed text-base sm:text-lg">
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Liga de Aço vs. Aço Carbono</h3>
                  <p className="leading-relaxed">
                    Brocas de aço carbono comum funcionam bem em pinus, MDF e reparos casuais, custando menos na reposição.
                  </p>
                  <p className="leading-relaxed">
                    Já ligas tratadas e aço rápido aguentam melhor o calor gerado em madeiras de lei densas, segurando a afiação por muito mais ciclos.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Diâmetro, Comprimento e Haste</h3>
                  <p className="leading-relaxed">
                    Confirme sempre se a bitola pedida vem em milímetros ou polegadas, e cheque o guia de{' '}
                    <a href="/como-saber-qual-broca-usar-na-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                      qual broca usar na furadeira
                    </a>{' '}
                    antes de furar para cavilhas ou parafusos.
                  </p>
                  <p className="leading-relaxed">
                    Brocas com haste hexagonal de 1/4" encaixam direto em chaves de impacto e mandris de aperto rápido sem escorregar, enquanto hastes cilíndricas atendem mandris convencionais.
                  </p>
                  <p className="leading-relaxed">
                    Em kits completos, estojos com marcação numérica e trava firme evitam que a peça mais fina suma ou bata contra as outras perdendo o fio.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-[#1a1a1a]">EPI Obrigatório Durante a Perfuração</h3>
                  <p className="leading-relaxed">
                    Mesmo trabalhando em madeira macia, use óculos de proteção contra farpas projetadas e máscara PFF2 ao lixar ou furar chapas de MDF por conta do pó fino de resina.
                  </p>
                  <p className="leading-relaxed">
                    Evite luvas largas de tecido perto de brocas giratórias compridas e prenda sempre a peça com grampos ou sargento antes de acionar o gatilho.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Erros Comuns na Bancada */}
          <section className="mb-14 bg-amber-50 border border-amber-200 rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
              <AlertTriangleIcon className="w-6 h-6 text-[#854d0e] shrink-0" />
              <span>Erros Comuns ao Furar Madeira</span>
            </h2>
            <ul className="space-y-3 text-gray-800 text-sm sm:text-base list-disc pl-5">
              <li>Usar função martelete (impacto) ao furar madeira, o que destrói a ponta guia e rasga o entorno do furo.</li>
              <li>Acelerar uma broca Forstner de 35 mm no máximo, queimando a madeira e cegando os dentes laterais em segundos.</li>
              <li>Atravessar o verso do compensado empurrando com força total em vez de apoiar uma madeira de sacrifício por baixo.</li>
            </ul>
          </section>

          {/* Dica Prática do Especialista */}
          <section className="mb-16">
            <div className="bg-yellow-50 border border-[#FFD700] rounded-2xl p-6 sm:p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <img
                  src="/images/autores/mateus-ribeiro.webp"
                  alt="Mateus Ribeiro, autor do Guia Mestre das Ferramentas"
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
                    Ao abrir furos passantes com broca chata ou de 3 pontas em madeira aparente, pare assim que a ponta guia aparecer do outro lado e termine o corte pelo verso para eliminar qualquer lasca.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    E quando sentir o corte pesado soltando fumaça em vez de cavacos inteiros, faça a manutenção do fio seguindo o passo a passo de{' '}
                    <a href="/como-afiar-brocas/" className="text-[#854d0e] font-semibold hover:underline">
                      como afiar brocas
                    </a>
                    .
                  </p>
                  <p className="text-xs text-[#713f12] font-semibold">
                    Assinado por{' '}
                    <a href="/author/mateus-ribeiro/" className="underline hover:text-[#1a1a1a]">
                      Mateus Ribeiro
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
              Perguntas Frequentes sobre Brocas para Madeira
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
              Conclusão: Qual Conjunto de Broca para Madeira Comprar?
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Para o dia a dia em móveis, MDF e madeira macia entre 3 e 10 mm, o Bosch Mini X-Line de 7 peças entrega o corte mais previsível e organizado da lista.
              </p>
              <p className="leading-relaxed">
                Em furos largos e instalações de dobradiças, a escolha econômica fica entre as brocas chatas Sparta e o kit Forstner Sparta de 5 peças, enquanto quem vive de marcenaria fina ganha durabilidade real com o Irwin Marples de 8 peças.
              </p>
              <p className="leading-relaxed">
                Por fim, para vigas grossas vá de serpentina Bosch Pro Wood de 13 mm, para furos piloto finos escolha o kit EDA de 13 peças e para uso misto residencial fique com o Bosch Mini de 15 peças.
              </p>
            </div>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
