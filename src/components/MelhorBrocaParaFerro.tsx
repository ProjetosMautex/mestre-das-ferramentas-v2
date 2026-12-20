import React, { useState } from 'react';
import { products } from '../data/products';
import { AffiliateCard } from './AffiliateCard';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface MetalBitShowcaseItem {
  id: string;
  productId: keyof typeof products;
  shortName: string;
  category: string;
  score: string;
  thumbImage: string;
}

const metalBitShowcaseItems: MetalBitShowcaseItem[] = [
  {
    id: 'eda-9tg-misto-16',
    productId: 'Jogo de Brocas mistas 16 peças – Eda',
    shortName: 'Brocas em Jogo 16 Peças (9TG)',
    category: 'Kit Misto para Casa e Serralheria',
    score: '9.0',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Brocas-mistas-16-pecas-–-Eda.webp',
  },
  {
    id: 'mtx-escalonada-4-12',
    productId: 'Broca Escalonada 4 a 12 mm MTX',
    shortName: 'Broca Escalonada 4 a 12 mm MTX',
    category: '9 Medidas em Chapas Finas',
    score: '9.3',
    thumbImage: '/images/blog/melhor-parafusadeira/Broca-Escalonada-4-a-12-mm-MTX.webp',
  },
  {
    id: 'mtx-hss-titanio-3-8',
    productId: 'Jogo de Brocas Aço Rápido Metal 3 a 8 mm 5 Peças MTX',
    shortName: 'MTX HSS Titânio 3 a 8 mm (5 Peças)',
    category: 'Aço Rápido com Banho de Titânio',
    score: '9.1',
    thumbImage: '/images/blog/melhor-parafusadeira-custo-beneficio/Jogo-de-Brocas-Aco-Rapido-para-Metal-3-a-8-mm-5-Pecas-MTX.webp',
  },
  {
    id: 'lorben-escalonada-4-32',
    productId: 'LORBEN Broca Escalonada Espiral Profissional de 4 a 32 mm ｜ GT6210',
    shortName: 'Lorben Escalonada Espiral 4 a 32 mm',
    category: '15 Degraus / Haste Hexagonal',
    score: '9.4',
    thumbImage: '/images/blog/melhor-parafusadeira-custo-beneficio/LORBEN-Broca-Escalonada-Espiral-Profissional-de-4-a-32-mm-｜-GT6210.webp',
  },
  {
    id: 'neiko-escalonada-5-pecas',
    productId: 'NEIKO Conjunto de Brocas Escalonadas 5 Peças ｜ 10197A',
    shortName: 'Neiko 10197A Escalonadas (5 Peças)',
    category: '50 Diâmetros / Inox e Chapas',
    score: '9.7',
    thumbImage: '/images/blog/melhor-parafusadeira-custo-beneficio/NEIKO-Conjunto-de-Brocas-Escalonadas-5-Pecas-｜-10197A.webp',
  },
  {
    id: 'bosch-xline-33',
    productId: 'Bosch ｜ Kit de Pontas e Brocas X-Line 33 Peças Bosch',
    shortName: 'Bosch X-Line 33 Peças (Com Bits)',
    category: 'Oficina Organizada / Uso Misto',
    score: '9.6',
    thumbImage: '/images/blog/melhor-parafusadeira-custo-beneficio/Bosch-｜-Kit-de-Pontas-e-Brocas-X-Line-33-Pecas-Bosch.webp',
  },
  {
    id: 'eda-polegadas-13',
    productId: 'Brocas Em Jogo Com 13 Peças Polegadas – Eda',
    shortName: 'Eda HSS Polegadas (13 Peças)',
    category: 'Melhor Custo por Unidade (HSS 4241)',
    score: '8.9',
    thumbImage: '/images/blog/melhor-parafusadeira-custo-beneficio/Brocas-Em-Jogo-Com-13-Pecas-Polegadas-–-Eda-Melhor-preco-no-valor-unitario.webp',
  },
  {
    id: 'tnt-hss-25-pecas',
    productId: 'Kit Jogo De Brocas para ferro com 25 pçs Hss P/metais de 1,0mm à 13mm – TNT',
    shortName: 'TNT HSS 1,0 a 13 mm (25 Peças)',
    category: 'Maior Variedade em Estojo Metálico',
    score: '9.5',
    thumbImage: '/images/blog/melhor-parafusadeira-custo-beneficio/Kit-Jogo-De-Brocas-para-ferro-com-25-pcs-Hss-Pmetais-de-10mm-a-13mm-–-TNT-Alta-diversidade-de-tamanhos.webp',
  },
  {
    id: 'bosch-metal-mini-7',
    productId: 'Jogo de brocas Metal Mini X-Line 2-10mm – Bosch',
    shortName: 'Bosch Metal Mini X-Line (2 a 10 mm)',
    category: 'Melhor Acabamento HSS Compacto',
    score: '9.5',
    thumbImage: '/images/blog/melhor-parafusadeira-custo-beneficio/Jogo-de-brocas-Metal-Mini-X-Line-2-10mm-–-Bosch-Otima-avaliacao.webp',
  },
];

const comparativeRows = [
  {
    model: '9TG / EDA Misto 16 Peças',
    type: 'Misto (6 Metal + Madeira + Vídea)',
    pieces: '16 peças',
    range: '2 a 8 mm (metal)',
    coating: 'HSS Padrão',
    bestFor: 'Reparos gerais na garagem',
  },
  {
    model: 'MTX Escalonada 4–12 mm',
    type: 'Escalonada Espiral',
    pieces: '1 peça (9 degraus)',
    range: '4 a 12 mm (passo 1 mm)',
    coating: 'HSS Nitreto de Titânio',
    bestFor: 'Chapas finas e caixas elétricas',
  },
  {
    model: 'MTX HSS Titânio 5 Peças',
    type: 'Helicoidal Metal',
    pieces: '5 peças',
    range: '3, 4, 5, 6 e 8 mm',
    coating: 'HSS Nitreto de Titânio',
    bestFor: 'Perfis metálicos e alumínio',
  },
  {
    model: 'Lorben GT6210',
    type: 'Escalonada Espiral',
    pieces: '1 peça (15 degraus)',
    range: '4 a 32 mm',
    coating: 'HSS Titânio / Haste Hex',
    bestFor: 'Furos largos até 32 mm em chapa',
  },
  {
    model: 'Neiko 10197A',
    type: 'Escalonada 2 Flautas',
    pieces: '5 peças (50 medidas)',
    range: '1/8" a 1-3/8"',
    coating: 'HSS Titânio / Haste 3 Faces',
    bestFor: 'Serralheria fina, cobre e inox fino',
  },
  {
    model: 'Bosch X-Line 33 Peças',
    type: 'Misto + Bits + Escareador',
    pieces: '33 peças',
    range: '2 a 5 mm (metal HSS)',
    coating: 'HSS Bosch',
    bestFor: 'Montagem e manutenção completa',
  },
  {
    model: 'EDA 13 Peças Polegadas',
    type: 'Helicoidal 135°',
    pieces: '13 peças',
    range: '1/16" a 1/4" (1,6 a 6,3 mm)',
    coating: 'HSS 4241',
    bestFor: 'Menor custo por broca',
  },
  {
    model: 'TNT 25 Peças Estojo Metálico',
    type: 'Helicoidal Metal',
    pieces: '25 peças',
    range: '1,0 a 13,0 mm (passo 0,5 mm)',
    coating: 'HSS Polido',
    bestFor: 'Bancada que precisa de toda bitola',
  },
  {
    model: 'Bosch Metal Mini X-Line',
    type: 'Helicoidal Metal',
    pieces: '7 peças',
    range: '2, 3, 4, 5, 6, 8 e 10 mm',
    coating: 'HSS Retificado',
    bestFor: 'Furos limpos e alta confiabilidade',
  },
];

const metalBitTypesRows = [
  {
    bitType: 'HSS Padrão (Aço Rápido)',
    heatResistance: 'Moderada (pede óleo de corte)',
    thickness: 'Chapas finas a barras maciças',
    idealFor: 'Ferro doce, alumínio, latão e aço carbono leve',
  },
  {
    bitType: 'HSS com Titânio (TiN)',
    heatResistance: 'Alta (reduz atrito superficial)',
    thickness: 'Chapas e perfis médios',
    idealFor: 'Furos repetitivos com menor desgaste da aresta',
  },
  {
    bitType: 'HSS-Co (Liga de Cobalto)',
    heatResistance: 'Muito alta',
    thickness: 'Barras grossas e chapas rígidas',
    idealFor: 'Aço inoxidável, ferro fundido e ligas endurecidas',
  },
  {
    bitType: 'Escalonada (Cônica)',
    heatResistance: 'Boa em baixa rotação',
    thickness: 'Somente chapas até 3–4 mm',
    idealFor: 'Alargar ou abrir vários diâmetros sem trocar broca',
  },
  {
    bitType: 'Serra Copo Bi-Metal',
    heatResistance: 'Boa com fluido refrigerante',
    thickness: 'Chapas e tubos de parede média',
    idealFor: 'Aberturas grandes acima de 20 mm com menor esforço',
  },
  {
    bitType: 'Escariadora para Metal',
    heatResistance: 'Moderada em RPM baixa',
    thickness: 'Entrada do furo',
    idealFor: 'Remover rebarbas e embutir cabeça chata de parafuso',
  },
];

const faqItems = [
  {
    question: 'Qual a diferença entre broca para ferro e broca de madeira ou concreto?',
    paragraphs: [
      'A broca para ferro usa aço rápido (HSS) temperado e ponta chanfrada em 118° ou 135° para cisalhar metal sem derreter ou perder o fio com o atrito.',
      'Já a broca de madeira tem ponta agulha central que rasga ou quebra ao encostar em aço, enquanto a broca de vídea é feita para concreto sob impacto e esmaga o metal sem cortar limpo.',
    ],
  },
  {
    question: 'Qual a melhor broca para furar ferro fundido ou furo de 8 mm em aço rígido?',
    paragraphs: [
      'Para ferro fundido e aço mais duro, dê preferência a brocas HSS com revestimento de titânio ou liga de cobalto (HSS-Co), porque suportam temperaturas maiores sem destemperar.',
      'Em furos a partir de 8 mm no aço rígido, faça primeiro um furo piloto de 3 mm ou 4 mm para guiar o corte e reduzir a carga sobre o motor.',
    ],
  },
  {
    question: 'Como usar óleo de corte e qual rotação escolher para não queimar a broca?',
    paragraphs: [
      'Metais exigem rotação baixa a média e avanço contínuo: girar no gatilho máximo sem óleo azulada a ponta e endurece o aço no local do furo (encruamento).',
      'Pingue óleo de corte ou fluido lubrificante diretamente na marcação feita com punção antes de furar e reponha sempre que o cavaco sair seco.',
    ],
  },
  {
    question: 'Dá para fazer rosca usando broca de aço rápido comum?',
    paragraphs: [
      'A broca HSS abre apenas o furo liso no diâmetro interno correto correspondente à rosca que você quer abrir.',
      'Depois da furação, a rosca é cortada manualmente com jogo de machos girado em avanços curtos e recuos para quebrar o cavaco sem travar dentro da peça.',
    ],
  },
  {
    question: 'Quando vale a pena comprar uma broca escalonada em vez de jogo helicoidal?',
    paragraphs: [
      'A broca escalonada vence quando você fura chapas finas de até 3 mm — como painéis elétricos, calhas e caixas de chapa — e precisa alternar medidas sem parar para trocar de broca.',
      'Se a barra de ferro tiver mais de 5 mm de espessura, a broca helicoidal convencional é obrigatória porque o degrau seguinte da escalonada encostaria na chapa antes de atravessar.',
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

export const MelhorBrocaParaFerro: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira-e-parafusadeira/melhor-broca-para-ferro.webp"
            alt="Perfuração de chapas metálicas na bancada com brocas de aço rápido"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Guia Técnico para Metais
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight tracking-tight text-white">
              Melhores Brocas para Ferro e Aço em 2026: 9 Opções Testadas
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Avaliamos nove opções entre aço rápido HSS, kits com banho de nitreto de titânio e brocas escalonadas de Bosch, MTX, Lorben, Neiko, TNT e Eda.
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

        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Introdução direta */}
          <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-12">
            <p className="leading-relaxed">
              Quando a ponta da broca fica azulada após três segundos no perfil de aço ou patina riscando a chapa antes de furar, o problema combina liga metálica inadequada com rotação alta demais.
            </p>
            <p className="leading-relaxed">
              Escolher a melhor broca para ferro exige alinhar o aço da haste e o revestimento com a espessura da peça — jogos helicoidais em{' '}
              <a href="/o-que-e-broca-de-aco-rapido/" className="text-[#854d0e] font-semibold hover:underline">
                broca de aço rápido (HSS)
              </a>{' '}
              para barras maciças e pontas escalonadas para chapas finas.
            </p>
            <p className="leading-relaxed">
              Se você ainda monta seu kit para múltiplos materiais na mesma maleta, vale conferir também nossa seleção de{' '}
              <a href="/melhor-jogo-de-brocas/" className="text-[#854d0e] font-semibold hover:underline">
                melhor jogo de brocas completo
              </a>{' '}
              antes de fechar o carrinho.
            </p>
          </div>

          {/* Vitrine 3 Colunas Mobile */}
          <div className="mb-14 max-w-[850px] mx-auto bg-white p-3 rounded-2xl sm:p-6 border border-gray-200 shadow-sm">
            <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
              Top 9 Melhores Brocas para Ferro e Aço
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
                  {metalBitShowcaseItems.map((item) => {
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
              Comparativo Técnico de Liga, Medidas e Revestimento
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Veja lado a lado o tipo de geometria, a faixa exata de diâmetros e o tratamento superficial de cada conjunto analisado antes de comprar.
            </p>
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-[#1a1a1a] text-white">
                  <tr>
                    <th className="p-3 font-bold">Modelo / Kit</th>
                    <th className="p-3 font-bold">Formato</th>
                    <th className="p-3 font-bold">Peças</th>
                    <th className="p-3 font-bold">Faixa</th>
                    <th className="p-3 font-bold">Liga / Banho</th>
                    <th className="p-3 font-bold">Indicação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  {comparativeRows.map((row) => (
                    <tr key={row.model} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#1a1a1a]">{row.model}</td>
                      <td className="p-3">{row.type}</td>
                      <td className="p-3">{row.pieces}</td>
                      <td className="p-3">{row.range}</td>
                      <td className="p-3">{row.coating}</td>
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
            <section id="eda-9tg-misto-16" className="scroll-mt-24 pt-4">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #1 Kit Misto de Baixo Custo
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,0 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                1. Brocas em Jogo 16 Peças (9TG / Eda)
              </h3>
              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Brocas-mistas-16-pecas-–-Eda.webp"
                  alt="Brocas em Jogo 16 Peças 9TG"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Esse estojo misto de 16 peças separa seis brocas de aço rápido para ferro (2, 3, 4, 5, 6 e 8 mm), cinco de vídea para parede e cinco de madeira na mesma maleta.
                </p>
                <p className="leading-relaxed">
                  Para serralheria leve de portões, cantoneiras finas e instalações mistas na casa, ele evita sair procurando kits separados a cada troca de superfície.
                </p>
                <p className="leading-relaxed">
                  Os diâmetros contemplam as bitolas mais pedidas para rebites, parafusos sextavados comuns e passagens rápidas em chapas de aço carbono mole.
                </p>
                <p className="leading-relaxed">
                  Por outro lado, a caixa plástica exige cuidado no transporte para não rachar e as brocas de metal não têm liga para uso contínuo em aços endurecidos.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>Inclui 6 brocas HSS de 2 a 8 mm para ferro</li>
                    <li>Resolve metal, alvenaria e madeira em um estojo</li>
                    <li>Excelente custo-benefício para reparos pontuais</li>
                    <li>Fácil de guardar na caixa de ferramentas</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Estojo plástico pode trincar com quedas na obra</li>
                    <li>Não substitui brocas industriais em aço duro</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: para quem busca um kit enxuto de emergência capaz de furar suportes metálicos e paredes no mesmo serviço.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: se sua rotina envolve produção contínua em serralheria pesada ou furação em inox.
                </p>
              </div>
              <AffiliateCard id="Jogo de Brocas mistas 16 peças – Eda" />
            </section>

            {/* Produto 2 */}
            <section id="mtx-escalonada-4-12" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #2 Melhor Escalonada Compacta
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,3 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                2. Broca Escalonada 4 a 12 mm MTX
              </h3>
              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-parafusadeira/Broca-Escalonada-4-a-12-mm-MTX.webp"
                  alt="Broca Escalonada 4 a 12 mm MTX"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Concentrando nove medidas de 4 a 12 mm em degraus de 1 mm, essa broca escalonada MTX elimina a troca constante de peças ao abrir ou alargar furos em chapas finas.
                </p>
                <p className="leading-relaxed">
                  O aço rápido (HSS) com banho em nitreto reduz o aquecimento na borda da chapa, enquanto a ranhura espiral ajuda a expelir os cavacos sem trancar o giro.
                </p>
                <p className="leading-relaxed">
                  A haste triangular trava firme entre as três castanhas do mandril, evitando que a broca deslize quando passa para um diâmetro maior.
                </p>
                <p className="leading-relaxed">
                  Como toda broca cônica escalonada, ela atende chapas finas de metal, alumínio e PVC, mas não serve para barras maciças mais grossas que a altura de cada degrau.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>Nove diâmetros (4 a 12 mm) em um único acessório</li>
                    <li>Haste triangular firme impede deslizamento no mandril</li>
                    <li>Corte espiral deixa borda limpa com menos rebarba</li>
                    <li>Acabamento em nitreto aumenta a vida útil em chapa</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Restrita a chapas finas de até 3–4 mm de espessura</li>
                    <li>Perde o corte rápido se usada em alta rotação sem óleo</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: para montadores de quadros elétricos, calhas, gabinetes e chapas automotivas finas que alternam medidas de 4 a 12 mm.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: em cantoneiras grossas ou barras de ferro maciço acima de 4 mm.
                </p>
              </div>
              <AffiliateCard id="Broca Escalonada 4 a 12 mm MTX" />
            </section>

            {/* Produto 3 */}
            <section id="mtx-hss-titanio-3-8" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #3 Melhor Jogo Curto com Titânio
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,1 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                3. Jogo de Brocas Aço Rápido Metal 3 a 8 mm 5 Peças MTX
              </h3>
              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-parafusadeira-custo-beneficio/Jogo-de-Brocas-Aco-Rapido-para-Metal-3-a-8-mm-5-Pecas-MTX.webp"
                  alt="Jogo de Brocas Aço Rápido para Metal 3 a 8 mm 5 Peças MTX"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Reunindo exatamente as cinco medidas mais usadas em oficinas e residências — 3, 4, 5, 6 e 8 mm —, esse conjunto MTX aposta no revestimento de nitreto de titânio sobre aço HSS.
                </p>
                <p className="leading-relaxed">
                  A película dourada reduz o atrito direto com o metal, diminuindo o aquecimento na ponta durante furos em perfis de ferro, tubos metalon e chapas de alumínio.
                </p>
                <p className="leading-relaxed">
                  O estojo em polipropileno protege as arestas de choque contra outras ferramentas na maleta e facilita checar a bitola na hora.
                </p>
                <p className="leading-relaxed">
                  Apesar do banho protetor, trata-se de uma linha de entrada que pede rotação moderada e óleo de corte para não cegar em aço inox ou chapas espessas.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>Revestimento em nitreto de titânio reduz o calor no corte</li>
                    <li>Bitolas essenciais de 3 a 8 mm sem sobras inúteis</li>
                    <li>Estojo compacto em polipropileno mantém organização</li>
                    <li>Corte estável em ferro doce, latão e alumínio</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Não acompanha medida de 10 mm ou furos finos abaixo de 3 mm</li>
                    <li>Desgasta rápido em aço inoxidável sob uso contínuo</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: para reposição rápida de brocas médias em manutenção residencial e montagem de estruturas leves em metalon.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: se você trabalha todo dia com aço inox ou precisa de furos maiores até 13 mm.
                </p>
              </div>
              <AffiliateCard id="Jogo de Brocas Aço Rápido Metal 3 a 8 mm 5 Peças MTX" />
            </section>
          </div>

          {/* Banner do Meio após o 3º Produto */}
          <BunnerDoMeio />

          {/* Reviews Individuais (4 ao 9) */}
          <div className="space-y-16 flex flex-col mt-8">
            {/* Produto 4 */}
            <section id="lorben-escalonada-4-32" className="scroll-mt-24 pt-4">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #4 Maior Diâmetro em Escala (4 a 32 mm)
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,4 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                4. Lorben Broca Escalonada Espiral Profissional 4 a 32 mm (GT6210)
              </h3>
              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-parafusadeira-custo-beneficio/LORBEN-Broca-Escalonada-Espiral-Profissional-de-4-a-32-mm-｜-GT6210.webp"
                  alt="LORBEN Broca Escalonada Espiral Profissional de 4 a 32 mm GT6210"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Para abrir passagens grandes de eletrodutos e prensa-cabos sem recorrer à serra copo, a Lorben GT6210 concentra 15 degraus de 4 mm até 32 mm em uma só peça.
                </p>
                <p className="leading-relaxed">
                  O canal espiral revestido em titânio corta aço carbono fino, alumínio, latão, cobre e chapas plásticas deixando a borda regular e com menos rebarba.
                </p>
                <p className="leading-relaxed">
                  A haste hexagonal segura o torque quando você avança para os degraus acima de 20 mm, onde a resistência da chapa costuma tentar girar a broca no mandril.
                </p>
                <p className="leading-relaxed">
                  Por começar direto em 4 mm com corpo largo, convém fazer um furo guia pequeno com broca de 3 mm e trabalhar em rotação baixa com óleo de corte para não queimar o gume.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>15 medidas entre 4 mm e 32 mm sem trocar ferramenta</li>
                    <li>Haste hexagonal garante firmeza sob carga alta</li>
                    <li>Canal espiral facilita a saída de cavaco sem travar</li>
                    <li>Atende chapas metálicas, PVC, acrílico e compensado fino</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Ponta inicial pode patinar sem punção ou furo piloto</li>
                    <li>Aquece depressa se operada em velocidade alta sem fluido</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: para eletricistas, instaladores e serralheiros que precisam abrir furos de até 32 mm em chapas finas de painéis e caixas metálicas.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: em chapas espessas ou madeiras maciças com mais de 4 mm de espessura.
                </p>
              </div>
              <AffiliateCard id="LORBEN Broca Escalonada Espiral Profissional de 4 a 32 mm ｜ GT6210" />
            </section>

            {/* Produto 5 */}
            <section id="neiko-escalonada-5-pecas" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #5 Kit Profissional Escalonado (50 Medidas)
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,7 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                5. Neiko Conjunto de Brocas Escalonadas 5 Peças (10197A)
              </h3>
              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-parafusadeira-custo-beneficio/NEIKO-Conjunto-de-Brocas-Escalonadas-5-Pecas-｜-10197A.webp"
                  alt="NEIKO Conjunto de Brocas Escalonadas 5 Peças 10197A"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Quando uma única broca escalonada fica curta para a variedade de furos de uma oficina, o conjunto Neiko 10197A entrega cinco peças cobrindo 50 diâmetros de 1/8" a 1-3/8".
                </p>
                <p className="leading-relaxed">
                  Fabricadas em aço rápido com revestimento de titânio e duas flautas retas, as peças removem cavacos rápido em chapas finas de alumínio, cobre, latão e aço inox leve.
                </p>
                <p className="leading-relaxed">
                  As hastes com três faces retificadas encaixam sem folga no mandril e o estojo acolchoado protege cada cone contra batidas.
                </p>
                <p className="leading-relaxed">
                  Por trabalhar em medidas em polegadas e exigir velocidade controlada para preservar o banho de titânio, o conjunto rende melhor com óleo de corte e furadeira de rotação regulável.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>Cinco brocas cobrem 50 medidas de 1/8" a 1-3/8"</li>
                    <li>Duas flautas garantem desbaste limpo sem vibrar</li>
                    <li>Haste de três faces não escorrega no aperto do mandril</li>
                    <li>Maleta protege os degraus entre transportes</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Não atende chapas grossas nem barras maciças</li>
                    <li>Superaquece se forçada em inox sem controle de RPM</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: para oficinas automotivas, montagem de painéis e trabalhos frequentes em chapas variadas que seguem bitolas em polegadas.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: se você precisa apenas de medidas métricas em milímetros para perfurar barras de aço maciço.
                </p>
              </div>
              <AffiliateCard id="NEIKO Conjunto de Brocas Escalonadas 5 Peças ｜ 10197A" />
            </section>

            {/* Produto 6 */}
            <section id="bosch-xline-33" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #6 Kit Mais Versátil (Brocas + Bits)
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,6 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                6. Bosch Kit de Pontas e Brocas X-Line 33 Peças
              </h3>
              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-parafusadeira-custo-beneficio/Bosch-｜-Kit-de-Pontas-e-Brocas-X-Line-33-Pecas-Bosch.webp"
                  alt="Bosch Kit de Pontas e Brocas X-Line 33 Peças"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Para quem fura chapas metálicas leves e logo em seguida precisa fixar parafusos ou soquetes na mesma estrutura, o Bosch X-Line 33 peças concentra tudo em uma maleta rígida.
                </p>
                <p className="leading-relaxed">
                  O conjunto traz sete brocas HSS para metal (2 a 5 mm), acompanhadas de brocas para madeira, alvenaria, escareador, suporte magnético universal e bits variados.
                </p>
                <p className="leading-relaxed">
                  As brocas HSS da Bosch entregam ótima concentricidade em perfis finos de alumínio e ferro doce, evitando furos ovalados quando a peça está bem presa.
                </p>
                <p className="leading-relaxed">
                  Vale considerar que a seleção de metal para em 5 mm e a trava da maleta pede cuidado ao abrir, não sendo um jogo dedicado a furos largos em aço espesso.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>Inclui brocas HSS precisas somadas a bits, soquetes e escareador</li>
                    <li>Maleta X-Line organiza todas as peças com identificação clara</li>
                    <li>Suporte magnético facilita parafusamento após a furação</li>
                    <li>Controle de qualidade superior nos diâmetros finos</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Brocas de metal limitadas ao diâmetro máximo de 5 mm</li>
                    <li>Trava plástica da caixa pode ficar rígida com o tempo</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: como kit central de manutenção doméstica e montagem de estruturas leves onde furos guia de até 5 mm resolvem quase tudo.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: se você já tem bits de sobra e precisa de brocas para ferro entre 6 mm e 13 mm.
                </p>
              </div>
              <AffiliateCard id="Bosch ｜ Kit de Pontas e Brocas X-Line 33 Peças Bosch" />
            </section>

            {/* Produto 7 */}
            <section id="eda-polegadas-13" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #7 Melhor Custo por Unidade
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 8,9 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                7. Brocas em Jogo com 13 Peças Polegadas Eda
              </h3>
              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-parafusadeira-custo-beneficio/Brocas-Em-Jogo-Com-13-Pecas-Polegadas-–-Eda-Melhor-preco-no-valor-unitario.webp"
                  alt="Brocas Em Jogo Com 13 Peças Polegadas Eda"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Quem precisa de várias brocas pequenas para metal gastando o mínimo por unidade encontra nesse jogo da Eda 13 medidas em polegadas entre 1/16" e 1/4" (1,6 a 6,3 mm).
                </p>
                <p className="leading-relaxed">
                  A ponta com ângulo de 135° ajuda a iniciar o corte no alumínio, latão e chapas finas de ferro com menor tendência a escapar lateralmente na marcação.
                </p>
                <p className="leading-relaxed">
                  O aço rápido HSS 4241 entrega desempenho honesto para rebites, parafusos pequenos e reparos ocasionais na bancada doméstica.
                </p>
                <p className="leading-relaxed">
                  Por usar aço HSS 4241 básico em vez de ligas com cobalto, ele perde o fio rápido se for exigido em chapas de aço duro sem óleo de corte.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>Preço unitário muito baixo com 13 medidas fracionadas</li>
                    <li>Ângulo de 135° facilita o início da perfuração</li>
                    <li>Estojo compacto cabe facilmente em bolsas e gavetas</li>
                    <li>Bom kit reserva para peças finas que quebram fácil</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Liga HSS 4241 desgasta depressa em aços endurecidos</li>
                    <li>Medidas só em polegadas até 6,3 mm (1/4")</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: para ter brocas finas de reserva para rebites pop, alumínio e serviços leves sem pesar no orçamento.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: em serviços pesados ou quando você precisa de diâmetros métricos maiores que 6,5 mm.
                </p>
              </div>
              <AffiliateCard id="Brocas Em Jogo Com 13 Peças Polegadas – Eda" />
            </section>

            {/* Produto 8 */}
            <section id="tnt-hss-25-pecas" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #8 Maior Variedade de Tamanhos (25 Peças)
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,5 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                8. Kit Jogo de Brocas para Ferro 25 Peças HSS 1,0 a 13 mm TNT
              </h3>
              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-parafusadeira-custo-beneficio/Kit-Jogo-De-Brocas-para-ferro-com-25-pcs-Hss-Pmetais-de-10mm-a-13mm-–-TNT-Alta-diversidade-de-tamanhos.webp"
                  alt="Kit Jogo De Brocas para ferro com 25 pcs Hss de 1,0mm a 13mm TNT"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Ter 25 brocas HSS cobrindo de 1,0 mm até 13,0 mm em saltos de 0,5 mm significa nunca precisar improvisar furo folgado ou apertado demais na serralheria.
                </p>
                <p className="leading-relaxed">
                  Essa sequência completa atende desde furos piloto milimétricos até a bitola máxima de 13 mm suportada pelo mandril de 1/2" em barras de ferro, aço comum e alumínio.
                </p>
                <p className="leading-relaxed">
                  O estojo metálico rígido com abas indexadas supera maletas plásticas na proteção contra impactos e facilita conferir cada peça após o expediente.
                </p>
                <p className="leading-relaxed">
                  O conjunto entrega bom custo pela quantidade, mas o aço polido exige óleo protetor contra umidade após o uso e controle de rotação para segurar o fio em metais duros.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>Escala completa de 1,0 a 13 mm variando de 0,5 em 0,5 mm</li>
                    <li>Estojo metálico durável protege e organiza as 25 medidas</li>
                    <li>Cobre todas as bitolas de furo para roscas métricas comuns</li>
                    <li>Excelente relação custo-benefício para bancada fixa</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Estojo metálico completo é mais pesado na mochila</li>
                    <li>Pode oxidar se guardado úmido sem película de óleo</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: para oficinas de manutenção, mecânica e serralheria que exigem medidas intermediárias precisas como 4,2 mm, 6,5 mm ou 10,5 mm até 13 mm.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: se você carrega pouca ferramenta na bolsa e usa apenas três ou quatro medidas básicas.
                </p>
              </div>
              <AffiliateCard id="Kit Jogo De Brocas para ferro com 25 pçs Hss P/metais de 1,0mm à 13mm – TNT" />
            </section>

            {/* Produto 9 */}
            <section id="bosch-metal-mini-7" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #9 Melhor Confiabilidade Compacta
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,5 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                9. Jogo de Brocas Metal Mini X-Line 2 a 10 mm Bosch
              </h3>
              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-parafusadeira-custo-beneficio/Jogo-de-brocas-Metal-Mini-X-Line-2-10mm-–-Bosch-Otima-avaliacao.webp"
                  alt="Jogo de brocas Metal Mini X-Line 2-10mm Bosch"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Quando você prefere poucas peças com aço mais consistente em vez de caixas gigantes de entrada, o Bosch Metal Mini X-Line traz sete diâmetros certos: 2, 3, 4, 5, 6, 8 e 10 mm.
                </p>
                <p className="leading-relaxed">
                  Fabricadas em aço rápido (HSS) retificado com geometria espiral bem afiada, as brocas avançam no ferro e no alumínio com menor vibração e furo mais fiel à medida.
                </p>
                <p className="leading-relaxed">
                  O estojo compacto de bolso tem visor frontal para checar as medidas rapidamente e serve tanto em furadeiras quanto em parafusadeiras com mandril de 3/8".
                </p>
                <p className="leading-relaxed">
                  Embora atenda com sobra manutenções e serralheria leve, não traz bitolas acima de 10 mm e pede óleo de corte em perfurações seguidas no aço.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>Metalurgia consistente da Bosch evita empeno nas peças finas</li>
                    <li>Seleção certeira de 2 a 10 mm sem peso extra</li>
                    <li>Estojo compacto resistente mantém o corte protegido</li>
                    <li>Funciona bem em furadeiras e parafusadeiras de 10 mm</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Não inclui medidas intermediárias como 7 mm ou acima de 10 mm</li>
                    <li>Sem liga de cobalto para produção pesada em aço inox</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: para quem quer um kit enxuto, confiável e preciso para instalar ferragens, suportes e dobradiças em metal até 10 mm.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: se o serviço pede furos em meia escala (3,5 mm, 4,5 mm) ou diâmetros acima de 10 mm.
                </p>
              </div>
              <AffiliateCard id="Jogo de brocas Metal Mini X-Line 2-10mm – Bosch" />
            </section>
          </div>

          {/* Cross-Sell Complementar */}
          <div className="my-16 p-6 md:p-8 bg-gray-100 rounded-2xl border border-gray-200">
            <h2 className="text-2xl font-bold text-center text-[#1a1a1a] mb-3">
              Furadeiras e Proteção para Furar Ferro Sem Travar
            </h2>
            <p className="text-gray-700 text-center max-w-2xl mx-auto mb-8 leading-relaxed">
              Para controlar a rotação no metal sem queimar a ponta HSS, escolha uma{' '}
              <a href="/melhor-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                furadeira com gatilho eletrônico
              </a>{' '}
              e mandril firme de{' '}
              <a href="/qual-o-melhor-mandril-1-2-ou-3-8/" className="text-[#854d0e] font-semibold hover:underline">
                1/2" ou 3/8"
              </a>
              , sempre com óculos de segurança.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow text-center flex flex-col items-center">
                <div className="h-24 flex items-center justify-center mb-4">
                  <img
                    src="/images/blog/melhor-parafusadeira/Furadeira de Impacto 850W – Bosch.webp"
                    alt="Furadeira de Impacto 850W Bosch GSB 16 RE"
                    width={200}
                    height={200}
                    loading="lazy"
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  850W / Controle Eletrônico
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Bosch GSB 16 RE (850W)</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Gatilho progressivo e pré-seleção de velocidade para furar ferro devagar sem destemperar.
                </p>
                <a
                  href={products['furadeira-impacto-bosch-850w']?.link || '#'}
                  target="_blank"
                  rel="noopener noreferrer sponsored nofollow"
                  aria-label="Ver preço de Furadeira de Impacto 850W Bosch"
                  className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-sm font-bold px-5 py-2.5 rounded-lg transition-colors mt-auto w-full uppercase"
                >
                  Ver Preço
                </a>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow text-center flex flex-col items-center">
                <div className="h-24 flex items-center justify-center mb-4">
                  <img
                    src="/images/blog/melhor-parafusadeira/DeWalt DWD502.webp"
                    alt="Furadeira DeWalt DWD502 750W"
                    width={200}
                    height={200}
                    loading="lazy"
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  750W / Leve 1,9 kg
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">DeWalt DWD502 (750W)</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Empunhadura auxiliar firme e boa ventilação para perfurar estruturas metálicas.
                </p>
                <a
                  href={products['furadeira-dewalt-dwd502']?.link || '#'}
                  target="_blank"
                  rel="noopener noreferrer sponsored nofollow"
                  aria-label="Ver preço de Furadeira DeWalt DWD502"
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
                  EPI Obrigatório no Metal
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Óculos de Proteção Incolor</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Protege os olhos contra limalha quente e estilhaços se uma broca fina quebrar.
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

          {/* Guia Técnico de Perfuração em Metal */}
          <section className="space-y-12 mb-16">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
                Qual a Diferença Entre Broca para Ferro, Madeira e Concreto?
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  As peças para metal trabalham com aço rápido (HSS) tratado para suportar alta temperatura de atrito sem perder a dureza da aresta.
                </p>
                <p className="leading-relaxed">
                  Já as peças de{' '}
                  <a href="/melhor-broca-para-madeira/" className="text-[#854d0e] font-semibold hover:underline">
                    broca para madeira
                  </a>{' '}
                  têm ponta agulha de centralização que quebra no primeiro contato com o ferro, enquanto a{' '}
                  <a href="/o-que-e-broca-de-videa/" className="text-[#854d0e] font-semibold hover:underline">
                    broca de vídea
                  </a>{' '}
                  traz pastilha de impacto feita para alvenaria.
                </p>
                <p className="leading-relaxed">
                  Em emergência, a broca HSS até fura tábuas simples, mas o inverso — tentar furar aço usando ponta de madeira ou concreto — destrói o acessório e coloca sua mão em risco.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
                Tipos de Brocas para Ferro: HSS, Titânio, Cobalto, Escalonada e Serra Copo
              </h2>
              <p className="text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
                Cada formato resolve uma espessura de chapa ou diâmetro de furo sem forçar o motor além do necessário.
              </p>
              <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm mb-8">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead className="bg-gray-100 text-[#1a1a1a]">
                    <tr>
                      <th className="p-3 font-bold">Tipo de Broca</th>
                      <th className="p-3 font-bold">Resistência ao Calor</th>
                      <th className="p-3 font-bold">Espessura Ideal</th>
                      <th className="p-3 font-bold">Aplicação</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 text-gray-700">
                    {metalBitTypesRows.map((row) => (
                      <tr key={row.bitType} className="hover:bg-gray-50">
                        <td className="p-3 font-bold text-[#1a1a1a]">{row.bitType}</td>
                        <td className="p-3">{row.heatResistance}</td>
                        <td className="p-3">{row.thickness}</td>
                        <td className="p-3">{row.idealFor}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                  <h3 className="text-lg font-bold text-[#1a1a1a]">Broca de Aço Rápido (HSS)</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    O padrão HSS cobre quase toda furação em serralheria leve e manutenção desde que receba controle de rotação e óleo de corte.
                  </p>
                </div>
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                  <h3 className="text-lg font-bold text-[#1a1a1a]">Broca Serra Copo</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Para aberturas acima de 20 mm em chapas, a serra copo bi-metal corta apenas a borda circular, exigindo menos torque do que uma broca maciça gigante.
                  </p>
                </div>
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                  <h3 className="text-lg font-bold text-[#1a1a1a]">Broca Escariadora</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Usada em baixa rotação na saída da furação para tirar rebarbas cortantes ou abrir chanfro cônico para parafuso de cabeça chata.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
                Como Escolher Broca para Ferro e Aço Sem Queimar a Ponta
              </h2>
              <div className="space-y-6 text-gray-700 leading-relaxed text-base sm:text-lg">
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Ângulo de Ponta (118° vs. 135°), Titânio e Simetria</h3>
                  <p className="leading-relaxed">
                    Pontas de 118° cortam bem aço carbono comum e alumínio após marcação com punção, enquanto ângulos mais abertos de 135° mordem metais mais rígidos sem deslizar no início.
                  </p>
                  <p className="leading-relaxed">
                    Já o tratamento em nitreto de titânio (TiN) diminui o atrito com o cavaco e retarda o aquecimento, prolongando o fio frente ao aço rápido polido sem banho.
                  </p>
                  <p className="leading-relaxed">
                    Antes de usar uma broca grande em peça grossa, confira também a tabela de equivalência no guia de{' '}
                    <a href="/como-saber-qual-broca-usar-na-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                      qual broca usar na furadeira
                    </a>{' '}
                    e verifique se a profundidade útil alcança o outro lado da barra.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Cuidados na Bancada e Como Afiar no Esmeril</h3>
                  <p className="leading-relaxed">
                    Marque sempre o centro do furo com uma punção de bico, desligue o martelete da furadeira, trave a peça com sargento ou morsa e use óleo de corte durante todo o avanço.
                  </p>
                  <p className="leading-relaxed">
                    Quando a broca parar de soltar fitas contínuas de cavaco e começar a chiar soltando fumaça, resfrie em água e recupere o ângulo de 118° seguindo o passo a passo de{' '}
                    <a href="/como-afiar-brocas/" className="text-[#854d0e] font-semibold hover:underline">
                      como afiar brocas
                    </a>
                    .
                  </p>
                  <p className="leading-relaxed">
                    Para conservar os kits entre os serviços, guarde cada broca limpa no estojo fechado ou com protetor de ponta para não bater o gume contra outras peças nem enferrujar.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Erros Comuns na Bancada */}
          <section className="mb-14 bg-amber-50 border border-amber-200 rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
              <AlertTriangleIcon className="w-6 h-6 text-[#854d0e] shrink-0" />
              <span>Erros Comuns ao Furar Ferro e Aço</span>
            </h2>
            <ul className="space-y-3 text-gray-800 text-sm sm:text-base list-disc pl-5">
              <li>Acelerar o gatilho no máximo a seco, destemperando a ponta HSS e endurecendo o aço no ponto do furo.</li>
              <li>Tentar abrir furos de 10 mm ou 12 mm direto sem fazer antes um furo guia de 3 mm ou 4 mm.</li>
              <li>Esquecer o martelete (impacto) ligado na furadeira, o que lasca as arestas da broca metálica na primeira batida.</li>
            </ul>
          </section>

          {/* Dica Prática do Especialista */}
          <section className="mb-16">
            <div className="bg-yellow-50 border border-[#FFD700] rounded-2xl p-6 sm:p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <img
                  src="/images/autores/andre-carvalho.webp"
                  alt="André Carvalho, especialista em ferramentas do Guia Mestre"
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
                    Em qualquer chapa de ferro ou aço, bata uma punção no ponto exato antes de encostar a broca e mantenha rotação baixa com pressão firme o bastante para sair fita contínua de metal.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Se a chapa for de aço inox, reduza ainda mais a rotação, reforce o fluido de corte e alivie a pressão logo no instante em que a ponta começar a varar o verso para não travar nem quebrar a haste.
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
              Perguntas Frequentes sobre Brocas para Ferro e Aço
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
              Conclusão: Qual Broca para Ferro e Aço Escolher?
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Para manutenção residencial com alta precisão entre 2 e 10 mm, o Bosch Metal Mini X-Line entrega a melhor regularidade, enquanto o Bosch X-Line de 33 peças ganha se você também precisa de bits e pontas de alvenaria.
              </p>
              <p className="leading-relaxed">
                Em oficinas que pedem toda bitola de meio em meio milímetro até 13 mm, o estojo metálico TNT de 25 peças resolve a bancada inteira, e o kit MTX com nitreto de titânio atende bem reparos de 3 a 8 mm.
              </p>
              <p className="leading-relaxed">
                Já para chapas finas e gabinetes metálicos, a escalonada MTX (4–12 mm), a Lorben (4–32 mm) e o jogo Neiko 10197A aceleram o serviço — sempre operando em rotação controlada e com óleo de corte.
              </p>
            </div>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
