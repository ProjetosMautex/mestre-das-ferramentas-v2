import React, { useState } from 'react';
import { products } from '../data/products';
import { AffiliateCard } from './AffiliateCard';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface BoschShowcaseItem {
  id: string;
  productId: keyof typeof products;
  shortName: string;
  category: string;
  score: string;
  thumbImage: string;
}

const showcaseItems: BoschShowcaseItem[] = [
  {
    id: 'bosch-gsb-183-li',
    productId: 'Bosch GSB 183-LI',
    shortName: 'Bosch GSB 183-LI (2 Baterias 18V)',
    category: 'Melhor 18V Com Duas Baterias',
    score: '9.6',
    thumbImage: '/images/blog/melhor-parafusadeira/Bosch GSB 183-LI.webp',
  },
  {
    id: 'bosch-gsb-185-li',
    productId: 'parafusadeira-bosch-gsb-185-li',
    shortName: 'Bosch GSB 185-LI + Kit 300 Peças',
    category: 'Brushless + Kit Completo',
    score: '9.8',
    thumbImage: '/images/blog/melhor-parafusadeira/Bosch GSB 185-LI e Kit 300 Pecas.webp',
  },
  {
    id: 'bosch-gsb-180-li',
    productId: 'Parafusadeira Furadeira de Impacto GSB 180-LI',
    shortName: 'Bosch GSB 180-LI (54 Nm)',
    category: 'Equilíbrio Leve 18V (1,6 kg)',
    score: '9.4',
    thumbImage: '/images/blog/melhor-parafusadeira/Parafusadeira-Furadeira-de-Impacto-GSB-180-LI.webp',
  },
  {
    id: 'bosch-gsr-1000',
    productId: 'parafusadeira-bosch-gsr-1000',
    shortName: 'Bosch GSR 1000 Smart (12V)',
    category: 'Custo-Benefício Para Móveis',
    score: '9.5',
    thumbImage: '/images/blog/melhor-parafusadeira/Parafusadeira Furadeira Bosch GSR 1000.webp',
  },
  {
    id: 'bosch-go',
    productId: 'bosch-go-bivolt',
    shortName: 'Bosch GO 3,6V (USB-C)',
    category: 'Precisão e Eletrônicos Push&Go',
    score: '9.1',
    thumbImage: '/images/blog/melhor-parafusadeira/Bosch Go Bivolt.webp',
  },
  {
    id: 'bosch-gsb-18v-50',
    productId: 'Parafusadeira/Furadeira Impacto GBS 18V50',
    shortName: 'Bosch GSB 18V-50 Brushless',
    category: 'Alto Rendimento Profissional (70 Nm)',
    score: '9.7',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/ParafusadeiraFuradeira-Impacto-GBS-18v50.webp',
  },
  {
    id: 'bosch-gsr-7-14e',
    productId: 'bosch-gsr-7-14-e-400w',
    shortName: 'Bosch GSR 7-14 E (400W Com Fio)',
    category: 'Uso Contínuo Sem Recarga',
    score: '9.2',
    thumbImage: '/images/blog/melhor-parafusadeira/Bosch GSR 7-14 E 400W.webp',
  },
  {
    id: 'bosch-gsb-12v-30',
    productId: 'BOSCH Parafusadeira Furadeira GSB 12V-30',
    shortName: 'Bosch GSB 12V-30 Brushless',
    category: 'Compacta 12V Com Impacto',
    score: '9.5',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/BOSCH-Parafusadeira-Furadeira-GSB-12V-30.webp',
  },
];

const comparativeRows = [
  {
    model: 'Bosch GSB 183-LI 2B',
    voltage: '18V (2 baterias)',
    torque: '60 Nm',
    motor: 'Com escovas',
    impact: 'Sim (13 mm metálico)',
    bestFor: 'Obra e alvenaria sem pausas',
  },
  {
    model: 'Bosch GSB 185-LI (Kit 300)',
    voltage: '18V (1 bateria 2,0 Ah)',
    torque: '60 Nm',
    motor: 'Brushless',
    impact: 'Sim (13 mm)',
    bestFor: 'Oficina pronta com acessórios',
  },
  {
    model: 'Bosch GSB 180-LI',
    voltage: '18V (1 bateria 2,0 Ah)',
    torque: '54 Nm',
    motor: 'Com escovas (ECP)',
    impact: 'Sim (27.000 IPM)',
    bestFor: 'Uso misto leve e obra',
  },
  {
    model: 'Bosch GSR 1000 Smart',
    voltage: '12V (integrada 1,5 Ah)',
    torque: '15 Nm',
    motor: 'Com escovas',
    impact: 'Não (mandril 6 mm)',
    bestFor: 'Móveis e reparos em casa',
  },
  {
    model: 'Bosch GO 3,6V',
    voltage: '3,6V (USB-C)',
    torque: '5 Nm',
    motor: 'Elétrico Push&Go',
    impact: 'Não (sextavado 1/4")',
    bestFor: 'Eletrônicos, painéis e ajustes',
  },
  {
    model: 'Bosch GSB 18V-50',
    voltage: '18V (Brushless)',
    torque: '70 Nm',
    motor: 'Brushless',
    impact: 'Sim (13 mm metálico)',
    bestFor: 'Uso intenso em aço e concreto',
  },
  {
    model: 'Bosch GSR 7-14 E',
    voltage: 'Com fio (400W)',
    torque: '24 posições',
    motor: 'Elétrico cabo 4 m',
    impact: 'Não (mandril 10 mm)',
    bestFor: 'Bancada fixa sem bateria',
  },
  {
    model: 'Bosch GSB 12V-30',
    voltage: '12V',
    torque: '30 Nm',
    motor: 'Brushless',
    impact: 'Sim (24.000 IPM)',
    bestFor: 'Espaços apertados com parede',
  },
];

const faqItems = [
  {
    question: 'Qual parafusadeira Bosch 18V vale mais a pena: GSB 183-LI, GSB 185-LI ou GSB 18V-50?',
    paragraphs: [
      'A GSB 185-LI se destaca para quem busca motor brushless (sem escovas), corpo compacto e um kit completo pronto para começar.',
      'Já a GSB 183-LI 2B compensa quando a prioridade é ter logo duas baterias 18V na maleta, enquanto a GSB 18V-50 entrega torque extra de 70 Nm para uso profissional intenso.',
    ],
  },
  {
    question: 'As baterias Bosch 12V servem em máquinas de 18V e vice-versa?',
    paragraphs: [
      'Não, a Bosch divide suas ferramentas sem fio em dois ecossistemas separados: as linhas 12V Max (bateria alongada encaixada no cabo) e as linhas 18V (bateria deslizante de base reta).',
      'Dentro da mesma voltagem, todas as baterias Bosch da mesma plataforma costumam ser intercambiáveis entre modelos diferentes.',
    ],
  },
  {
    question: 'A Bosch GSR 1000 Smart tem controle numérico de torque por embreagem?',
    paragraphs: [
      'Ela trabalha com controle de velocidade progressivo no gatilho e freio eletrônico preciso em vez de anel mecânico numerado, entregando até 15 Nm com excelente sensibilidade em móveis.',
      'Se você prefere anel seletor de embreagem em 12V além de função impacto em um corpo compacto, a alternativa ideal na marca é a GSB 12V-30.',
    ],
  },
  {
    question: 'Para trabalhar o dia inteiro na bancada sem carregar bateria, qual Bosch escolher?',
    paragraphs: [
      'A opção dedicada da lista é a Bosch GSR 7-14 E de 400W com fio, que traz cabo de 4 metros, 24 posições de ajuste de torque e duas velocidades mecânicas sem depender de recargas.',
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

export const MelhorParafusadeiraBosch: React.FC = () => {
  const [quizProfile, setQuizProfile] = useState<'casa' | 'obra' | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira-e-parafusadeira/Melhor parafusadeira bosch.webp"
            alt="Seleção das melhores parafusadeiras Bosch 12V, 18V e com fio avaliadas"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 via-[#1a1a1a]/95 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Ranking Especial Bosch
            </span>
            <h1 className="text-3xl md:text-5xl font-black mb-6 leading-tight tracking-tight text-white">
              As 8 Melhores Parafusadeiras Bosch em 2026:{' '}
              <span className="text-[#FFD700]">Linha 12V, 18V e Com Fio</span>
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Comparamos torque em Nm, motor brushless, autonomia de bateria e impacto dos principais modelos Bosch para indicar qual vale mais a pena na sua rotina.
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

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Introdução direta de bancada */}
          <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-10">
            <p className="leading-relaxed">
              A linha azul da Bosch cobre desde chaves de precisão recarregáveis por USB-C até máquinas 18V sem escovas de carvão capazes de furar concreto, mas escolher a série errada faz você carregar peso sobrando em casa ou faltar torque na alvenaria.
            </p>
            <p className="leading-relaxed">
              Reunimos nesta curadoria as oito opções de destaque da fabricante em 2026 — passando pelas 18V profissionais, pelas compactas de 12V, pela elétrica com cabo de 4 metros e pela portátil GO 3,6V.
            </p>
            <p className="leading-relaxed">
              Se você também quiser confrontar a marca alemã com sua principal rival amarela antes de fechar pedido, confira nosso duelo completo de{' '}
              <a href="/qual-a-melhor-parafusadeira-bosch-ou-dewalt/" className="text-[#854d0e] font-semibold hover:underline">
                Bosch ou DeWalt: qual escolher
              </a>
              .
            </p>
          </div>

          {/* Simulador Rápido */}
          <section className="my-10 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FFD700] mb-2">
              Simulador Rápido: Qual Bosch Combina com Você?
            </h2>
            <p className="text-gray-300 text-sm mb-5">
              Escolha o ritmo de trabalho predominante para ir direto à recomendação certa:
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setQuizProfile('casa')}
                className={`py-3.5 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center ${
                  quizProfile === 'casa'
                    ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                    : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
                }`}
              >
                <span>Móveis, Casa e Montagens Leves</span>
                <ArrowRightIcon className="w-4 h-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => setQuizProfile('obra')}
                className={`py-3.5 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center ${
                  quizProfile === 'obra'
                    ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                    : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
                }`}
              >
                <span>Obra Pesada, Concreto e Uso Intenso</span>
                <ArrowRightIcon className="w-4 h-4 shrink-0" />
              </button>
            </div>

            {quizProfile && (
              <div className="mt-5 p-4 bg-gray-800/80 border border-gray-700 rounded-xl text-sm text-gray-200 leading-relaxed">
                {quizProfile === 'casa' ? (
                  <p>
                    Recomendação direta: para móveis e reparos sem pesar no punho, vá de{' '}
                    <a href="#bosch-gsr-1000" className="text-[#FFD700] font-bold underline">
                      Bosch GSR 1000 Smart (12V)
                    </a>
                    ; se quiser incluir furos em parede em tamanho compacto, escolha a{' '}
                    <a href="#bosch-gsb-12v-30" className="text-[#FFD700] font-bold underline">
                      Bosch GSB 12V-30 Brushless
                    </a>
                    .
                  </p>
                ) : (
                  <p>
                    Recomendação direta: para oficina pronta sem escovas, a{' '}
                    <a href="#bosch-gsb-185-li" className="text-[#FFD700] font-bold underline">
                      Bosch GSB 185-LI (Kit 300 Peças)
                    </a>{' '}
                    e a{' '}
                    <a href="#bosch-gsb-18v-50" className="text-[#FFD700] font-bold underline">
                      GSB 18V-50 (70 Nm)
                    </a>{' '}
                    entregam a maior eficiência; precisando de 2 baterias na caixa, veja a{' '}
                    <a href="#bosch-gsb-183-li" className="text-[#FFD700] font-bold underline">
                      GSB 183-LI 2B
                    </a>
                    .
                  </p>
                )}
              </div>
            )}
          </section>

          {/* Vitrine Resumo */}
          <section className="mb-14 bg-white p-4 sm:p-6 rounded-2xl border border-gray-200 shadow-sm">
            <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
              Top 8 Parafusadeiras Bosch Analisadas
            </h2>
            <div className="overflow-x-auto rounded-xl border border-gray-200">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold border-b border-gray-200">
                  <tr>
                    <th className="p-3 text-center w-[70px] sm:w-[90px]">Foto</th>
                    <th className="p-3 text-left">Modelo</th>
                    <th className="p-3 text-left hidden md:table-cell">Destaque</th>
                    <th className="p-3 text-center hidden sm:table-cell">Nota</th>
                    <th className="p-3 text-center w-[105px] sm:w-[140px]">Oferta</th>
                  </tr>
                </thead>
                <tbody>
                  {showcaseItems.map((item) => {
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
              Comparativo Técnico das 8 Parafusadeiras Bosch
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Cruze voltagem, torque, tecnologia de motor e função impacto para filtrar rapidamente as candidatas antes dos reviews detalhados.
            </p>
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-[#1a1a1a] text-white">
                  <tr>
                    <th className="p-3 font-bold">Modelo</th>
                    <th className="p-3 font-bold">Plataforma</th>
                    <th className="p-3 font-bold">Torque</th>
                    <th className="p-3 font-bold">Motor</th>
                    <th className="p-3 font-bold">Impacto / Mandril</th>
                    <th className="p-3 font-bold">Indicação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  {comparativeRows.map((row) => (
                    <tr key={row.model} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#1a1a1a]">{row.model}</td>
                      <td className="p-3">{row.voltage}</td>
                      <td className="p-3 font-semibold text-[#854d0e]">{row.torque}</td>
                      <td className="p-3">{row.motor}</td>
                      <td className="p-3">{row.impact}</td>
                      <td className="p-3">{row.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Análise Detalhada dos 8 Produtos */}
          <div className="space-y-14">
            <h2 className="text-3xl font-extrabold text-[#1a1a1a] border-b-4 border-[#FFD700] pb-2">
              Análise Completa de Cada Modelo Bosch
            </h2>

            {/* 1. Bosch GSB 183-LI */}
            <section id="bosch-gsb-183-li" className="scroll-mt-24 pt-4">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #1 Melhor 18V com 2 Baterias
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,6 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                1. Bosch Furadeira e Parafusadeira de Impacto GSB 183-LI 2B
              </h3>

              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-parafusadeira/Bosch GSB 183-LI.webp"
                  alt="Bosch Furadeira e Parafusadeira de Impacto à Bateria GSB 183-LI 2B"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>

              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  A Bosch GSB 183-LI 2B é uma escolha forte para quem quer entrar no ecossistema profissional 18V já equipado com duas baterias de íon-lítio, carregador rápido de cerca de 65 minutos e maleta de transporte.
                </p>
                <p className="leading-relaxed">
                  Seus 60 Nm de torque máximo vencem com folga madeira maciça, perfis metálicos e alvenaria usando a função impacto acoplada ao mandril metálico de aperto rápido de 13 mm (1/2&quot;).
                </p>
                <p className="leading-relaxed">
                  A iluminação em LED facilita o alinhamento em nichos escuros e as baterias são intercambiáveis com toda a linha 18V da fabricante.
                </p>
                <p className="leading-relaxed">
                  Como pontos de atenção, o peso total mais robusto do conjunto exige pequenas pausas ao trabalhar acima dos ombros, além de o motor trabalhar com escovas tradicionais.
                </p>
              </div>

              <div className="overflow-x-auto mt-6">
                <table className="min-w-full border-collapse bg-white rounded-lg shadow-sm border border-gray-200 text-sm">
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <th className="px-4 py-3 bg-gray-50 text-left font-semibold text-gray-700">Plataforma / Torque</th>
                      <td className="px-4 py-3 text-gray-700">18V (2 baterias) / 60 Nm</td>
                    </tr>
                    <tr>
                      <th className="px-4 py-3 bg-gray-50 text-left font-semibold text-gray-700">Mandril / Impacto</th>
                      <td className="px-4 py-3 text-gray-700">13 mm (1/2&quot;) metálico / Sim</td>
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
                    <li>Torque elevado de 60 Nm para madeira, aço e parede</li>
                    <li>Acompanha duas baterias 18V e carregador rápido</li>
                    <li>Mandril metálico firme de 13 mm sem folgas</li>
                    <li>Compatível com toda a plataforma 18V Bosch</li>
                  </ul>
                </div>

                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Peso total maior para trabalhos longos acima da cabeça</li>
                    <li>Motor convencional com escovas de carvão</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: se você precisa de ritmo contínuo com bateria reserva carregada para obras e instalações completas.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: se sua prioridade é apenas montar móveis leves e carregar menos de 1 kg na mão.
                </p>
              </div>

              <AffiliateCard id="Bosch GSB 183-LI" />
            </section>

            {/* 2. Bosch GSB 185-LI + Kit 300 Peças */}
            <section id="bosch-gsb-185-li" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #2 Melhor Escolha Geral (Brushless)
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,8 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                2. Bosch Furadeira Parafusadeira Impacto GSB 185-LI + Kit 300 Peças
              </h3>

              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-parafusadeira/Bosch GSB 185-LI e Kit 300 Pecas.webp"
                  alt="Bosch GSB 185-LI 18V Brushless com Kit 300 Peças"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>

              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  A GSB 185-LI entrega a combinação rara de corpo compacto próximo ao de máquinas 12V com força 18V de motor brushless (sem escovas), que desperdiça menos energia em calor e exige menos manutenção.
                </p>
                <p className="leading-relaxed">
                  Com 60 Nm de torque, até 1.900 RPM, duas velocidades mecânicas e 20 posições de ajuste no anel, ela perfura até 35 mm em madeira e 10 mm em aço e alvenaria com precisão firme no mandril de 13 mm.
                </p>
                <p className="leading-relaxed">
                  Este pacote ainda acompanha bateria de 2,0 Ah, carregador bivolt e uma maleta completa com 300 acessórios (brocas, bits e buchas), deixando a bancada pronta logo na entrega.
                </p>
                <p className="leading-relaxed">
                  Considere apenas que a maleta recheada ocupa mais espaço para guardar e inclui uma bateria de fábrica — embora aceite facilmente packs extras da linha 18V Bosch.
                </p>
              </div>

              <div className="overflow-x-auto mt-6">
                <table className="min-w-full border-collapse bg-white rounded-lg shadow-sm border border-gray-200 text-sm">
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <th className="px-4 py-3 bg-gray-50 text-left font-semibold text-gray-700">Motor / Torque</th>
                      <td className="px-4 py-3 text-gray-700">Brushless 18V / 60 Nm (até 1.900 RPM)</td>
                    </tr>
                    <tr>
                      <th className="px-4 py-3 bg-gray-50 text-left font-semibold text-gray-700">Mandril / Pacote</th>
                      <td className="px-4 py-3 text-gray-700">13 mm / 1 bateria 2,0 Ah + kit 300 acessórios</td>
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
                    <li>Motor brushless moderno com 60 Nm em corpo compacto</li>
                    <li>Kit de 300 acessórios pronto para madeira, metal e parede</li>
                    <li>20 níveis de torque com função impacto eficiente</li>
                    <li>Indicador de carga e mandril robusto de 13 mm</li>
                  </ul>
                </div>

                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Acompanha apenas uma bateria 18V na caixa</li>
                    <li>Maleta grande ocupa espaço extra ao transportar</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: se você quer a tecnologia brushless mais equilibrada da Bosch 18V com todo o kit inicial de brocas e buchas.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: se você já possui um arsenal grande de bits e prefere gastar só na máquina com duas baterias.
                </p>
              </div>

              <AffiliateCard id="parafusadeira-bosch-gsb-185-li" />
            </section>

            {/* 3. Bosch GSB 180-LI */}
            <section id="bosch-gsb-180-li" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #3 Clássica Equilibrada 18V
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,4 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                3. Parafusadeira Furadeira de Impacto Bosch GSB 180-LI
              </h3>

              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-parafusadeira/Parafusadeira-Furadeira-de-Impacto-GSB-180-LI.webp"
                  alt="Parafusadeira Furadeira de Impacto Bosch GSB 180-LI"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>

              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  A GSB 180-LI construiu fama sólida entre montadores e instaladores por unir 54 Nm de torque máximo e até 27.000 impactos por minuto em um corpo bem equilibrado de apenas 1,6 kg.
                </p>
                <p className="leading-relaxed">
                  Suas duas marchas mecânicas (0–450 RPM e 0–1.700 RPM), somadas ao mandril de 13 mm com trava Auto-Lock e ao sistema ECP de proteção eletrônica das células contra sobrecarga, mantêm a bateria protegida em usos intensos.
                </p>
                <p className="leading-relaxed">
                  Além disso, possui fácil substituição das escovas de carvão diretamente pela carcaça quando atingirem o desgaste após anos de serviço.
                </p>
                <p className="leading-relaxed">
                  Vale planejar apenas as pausas de recarga de cerca de 1 hora no carregador bivolt quando trabalhar em versões com bateria única de 2,0 Ah.
                </p>
              </div>

              <div className="overflow-x-auto mt-6">
                <table className="min-w-full border-collapse bg-white rounded-lg shadow-sm border border-gray-200 text-sm">
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <th className="px-4 py-3 bg-gray-50 text-left font-semibold text-gray-700">Torque / Rotação</th>
                      <td className="px-4 py-3 text-gray-700">54 Nm / 0–450 e 0–1.700 RPM (27.000 IPM)</td>
                    </tr>
                    <tr>
                      <th className="px-4 py-3 bg-gray-50 text-left font-semibold text-gray-700">Peso / Proteção</th>
                      <td className="px-4 py-3 text-gray-700">1,6 kg / Proteção eletrônica ECP + Auto-Lock 13 mm</td>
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
                    <li>Leveza de 1,6 kg rara na categoria 18V com 54 Nm</li>
                    <li>Sistema ECP protege a bateria contra superaquecimento</li>
                    <li>Mandril de 13 mm Auto-Lock de troca rápida</li>
                    <li>Troca prática das escovas de carvão</li>
                  </ul>
                </div>

                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Motor com escovas (inferior ao brushless da GSB 185-LI)</li>
                    <li>Kit padrão traz apenas uma bateria</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: se busca uma 18V robusta, ergonômica e com peças acessíveis para reformas frequentes e marcenaria.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: se o valor estiver muito próximo ao da GSB 185-LI brushless.
                </p>
              </div>

              <AffiliateCard id="Parafusadeira Furadeira de Impacto GSB 180-LI" />
            </section>

            {/* 4. Bosch GSR 1000 Smart */}
            <section id="bosch-gsr-1000" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #4 Melhor Custo-Benefício 12V
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,5 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                4. Parafusadeira e Furadeira Bosch GSR 1000 Smart 12V
              </h3>

              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-parafusadeira/Parafusadeira Furadeira Bosch GSR 1000.webp"
                  alt="Parafusadeira e Furadeira Bosch GSR 1000 Smart 12V"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>

              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Para montar móveis planejados, ajustar dobradiças e resolver reparos cotidianos sem fadiga no pulso, a Bosch GSR 1000 Smart pesa apenas 0,9 kg e dispensa máquinas grandes.
                </p>
                <p className="leading-relaxed">
                  Sua bateria integrada de 12V (1,5 Ah) entrega autonomia impressionante de até 600 parafusamentos por carga com recarga rápida de aproximadamente 1 hora no carregador bivolt, gerando 15 Nm de torque até 700 RPM.
                </p>
                <p className="leading-relaxed">
                  O pacote ainda vem completo em maleta com 10 bits, extensor magnético e luz de LED integrada para trabalhar dentro de gabinetes escuros.
                </p>
                <p className="leading-relaxed">
                  Tenha em mente que o mandril de aperto rápido de 6 mm limita brocas grossas e a máquina não possui função impacto para furar concreto nem bateria removível sobressalente.
                </p>
              </div>

              <div className="overflow-x-auto mt-6">
                <table className="min-w-full border-collapse bg-white rounded-lg shadow-sm border border-gray-200 text-sm">
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <th className="px-4 py-3 bg-gray-50 text-left font-semibold text-gray-700">Bateria / Torque</th>
                      <td className="px-4 py-3 text-gray-700">12V 1,5 Ah integrada (recarga 1h) / 15 Nm</td>
                    </tr>
                    <tr>
                      <th className="px-4 py-3 bg-gray-50 text-left font-semibold text-gray-700">Peso / Mandril</th>
                      <td className="px-4 py-3 text-gray-700">0,9 kg / 6 mm aperto rápido (sem impacto)</td>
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
                    <li>Muito leve (0,9 kg) e ergonômica para armários e gavetas</li>
                    <li>Até 600 parafusamentos por carga e recarga de 1 hora</li>
                    <li>Iluminação LED frontal e maleta com 10 bits + extensor</li>
                    <li>Excelente durabilidade frente a modelos 12V de entrada</li>
                  </ul>
                </div>

                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Mandril reduzido a 6 mm e bateria interna fixa</li>
                    <li>Sem função impacto para paredes de alvenaria</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: para uso residencial, montagem de móveis e pequenos furos em madeira e chapa fina.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: se precisa furar paredes ou usar brocas acima de 6 mm com frequência.
                </p>
              </div>

              <AffiliateCard id="parafusadeira-bosch-gsr-1000" />
            </section>

            <BunnerDoMeio />

            {/* 5. Bosch GO 3,6V */}
            <section id="bosch-go" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #5 Melhor Para Precisão e Eletrônicos
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,1 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                5. Parafusadeira a Bateria Bosch GO 3,6V Lítio
              </h3>

              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-parafusadeira/Bosch Go Bivolt.webp"
                  alt="Parafusadeira Bosch GO 3,6V Lítio USB-C"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>

              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Com formato reto parecido com uma chave de fenda reforçada, a Bosch GO 3,6V foi criada para eletricistas, técnicos de informática, montadores de painéis e reparos finos em espaços mínimos.
                </p>
                <p className="leading-relaxed">
                  O sistema inteligente Push&amp;Go aciona o giro automaticamente ao empurrar a ponta contra o parafuso (ou pelo botão tradicional), parando na hora graças ao freio eletrônico instantâneo e à embreagem de até 5 Nm.
                </p>
                <p className="leading-relaxed">
                  O carregamento prático via cabo USB permite recarregar até com carregador de celular ou power bank na mochila de ferramentas.
                </p>
                <p className="leading-relaxed">
                  Por não ser furadeira e ter torque máximo voltado a fixações leves, ela não substitui máquinas de 12V em madeira bruta nem fura paredes.
                </p>
              </div>

              <div className="overflow-x-auto mt-6">
                <table className="min-w-full border-collapse bg-white rounded-lg shadow-sm border border-gray-200 text-sm">
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <th className="px-4 py-3 bg-gray-50 text-left font-semibold text-gray-700">Bateria / Torque</th>
                      <td className="px-4 py-3 text-gray-700">3,6V 1,5 Ah (USB) / Até 5 Nm (embreagem mecânica)</td>
                    </tr>
                    <tr>
                      <th className="px-4 py-3 bg-gray-50 text-left font-semibold text-gray-700">Acionamento / Encaixe</th>
                      <td className="px-4 py-3 text-gray-700">Push&amp;Go + botão / Sextavado 1/4&quot; com freio eletrônico</td>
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
                    <li>Acionamento automático Push&amp;Go extremamente ágil</li>
                    <li>Embreagem mecânica evita quebrar plásticos e placas</li>
                    <li>Recarga prática via cabo USB em qualquer lugar</li>
                    <li>Cabe no bolso ou mochila técnica</li>
                  </ul>
                </div>

                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Torque de 5 Nm limitado para parafusos grandes na madeira</li>
                    <li>Sem função de furadeira</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: para elétrica, quadros de disjuntores, eletrônicos, dobradiças e manutenção rápida diária.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: se for sua única máquina em casa e você precisar furar madeira ou parede.
                </p>
              </div>

              <AffiliateCard id="bosch-go-bivolt" />
            </section>

            {/* 6. Bosch GSB 18V-50 */}
            <section id="bosch-gsb-18v-50" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #6 Máxima Força Brushless (70 Nm)
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,7 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                6. Bosch Parafusadeira e Furadeira de Impacto GSB 18V-50
              </h3>

              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-furadeira-e-parafusadeira/ParafusadeiraFuradeira-Impacto-GBS-18v50.webp"
                  alt="Bosch Parafusadeira e Furadeira de Impacto GSB 18V-50 Brushless"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>

              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Projetada para uso intensivo em marcenaria estrutural, serralheria e canteiros de obra, a Bosch GSB 18V-50 combina motor brushless durável com torque impressionante de até 70 Nm em um corpo de cerca de 1,45 kg.
                </p>
                <p className="leading-relaxed">
                  Seu mandril totalmente metálico de 13 mm segura brocas pesadas e serras copo sem patinar, com empunhadura emborrachada Soft Grip que firma a pegada em materiais rígidos.
                </p>
                <p className="leading-relaxed">
                  As três funções integradas (parafusar, furar sem impacto e furar com impacto) dão versatilidade total em aço, alvenaria e madeira densa sem perda precoce de autonomia.
                </p>
                <p className="leading-relaxed">
                  Por trabalhar em rotações altas e impacto forte sob carga, exige o uso de protetor auricular em furações longas na alvenaria.
                </p>
              </div>

              <div className="overflow-x-auto mt-6">
                <table className="min-w-full border-collapse bg-white rounded-lg shadow-sm border border-gray-200 text-sm">
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <th className="px-4 py-3 bg-gray-50 text-left font-semibold text-gray-700">Motor / Torque</th>
                      <td className="px-4 py-3 text-gray-700">Brushless 18V / Até 70 Nm</td>
                    </tr>
                    <tr>
                      <th className="px-4 py-3 bg-gray-50 text-left font-semibold text-gray-700">Mandril / Ergonomia</th>
                      <td className="px-4 py-3 text-gray-700">13 mm metálico / 1,45 kg com Soft Grip</td>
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
                    <li>Motor sem escovas com maior autonomia e vida útil</li>
                    <li>Torque robusto de 70 Nm vencendo serviços pesados</li>
                    <li>Mandril metálico 13 mm e excelente peso para 18V</li>
                    <li>Três modos completos com empunhadura Soft Grip</li>
                  </ul>
                </div>

                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Ruído elevado sob impacto intenso (pede abafador)</li>
                    <li>Investimento maior que linhas intermediárias</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: para profissionais que exigem força de 70 Nm e mandril metálico confiável todos os dias.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: se o uso for apenas esporádico em apartamento para móveis simples.
                </p>
              </div>

              <AffiliateCard id="Parafusadeira/Furadeira Impacto GBS 18V50" />
            </section>

            {/* 7. Bosch GSR 7-14 E */}
            <section id="bosch-gsr-7-14e" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #7 Melhor Com Fio Para Bancada (400W)
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,2 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                7. Bosch Parafusadeira e Furadeira GSR 7-14 E 400W
              </h3>

              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-parafusadeira/Bosch GSR 7-14 E 400W.webp"
                  alt="Bosch Parafusadeira e Furadeira GSR 7-14 E 400W com fio"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>

              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Diferente das parafusadeiras sem fio que obrigam a gerenciar baterias, a Bosch GSR 7-14 E entrega 400W constantes ligados diretamente na tomada, evitando qualquer queda de potência no fim do expediente.
                </p>
                <p className="leading-relaxed">
                  Ela traz cabo elétrico longo de 4 metros para circular fácil ao redor da bancada, duas velocidades, mandril de aperto rápido de 10 mm e embreagem mecânica graduada em 24 posições precisas de torque.
                </p>
                <p className="leading-relaxed">
                  É uma máquina clássica em oficinas de móveis planejados e serralherias leves que trabalham perto de tomadas fixas.
                </p>
                <p className="leading-relaxed">
                  Confira apenas antes de comprar se a tensão escolhida (127V ou 220V) bate com sua rede elétrica e tenha em mente que ela depende do cabo e não possui impacto.
                </p>
              </div>

              <div className="overflow-x-auto mt-6">
                <table className="min-w-full border-collapse bg-white rounded-lg shadow-sm border border-gray-200 text-sm">
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <th className="px-4 py-3 bg-gray-50 text-left font-semibold text-gray-700">Potência / Cabo</th>
                      <td className="px-4 py-3 text-gray-700">400W com fio / Cabo de 4 metros</td>
                    </tr>
                    <tr>
                      <th className="px-4 py-3 bg-gray-50 text-left font-semibold text-gray-700">Embreagem / Mandril</th>
                      <td className="px-4 py-3 text-gray-700">24 posições de torque / 10 mm aperto rápido</td>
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
                    <li>Potência contínua de 400W sem pausas para recarga</li>
                    <li>24 níveis finos de controle de torque para MDF</li>
                    <li>Cabo longo de 4 metros aumenta alcance na oficina</li>
                    <li>Mandril de 10 mm sem chave e baixa manutenção</li>
                  </ul>
                </div>

                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Depende de tomada próxima (versão 127V ou 220V fixa)</li>
                    <li>Sem função impacto para perfurar alvenaria</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: em oficinas de marcenaria fixa ou montagens longas perto de tomadas sem querer trocar baterias.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: em locais sem energia ou para furos em concreto e parede.
                </p>
              </div>

              <AffiliateCard id="bosch-gsr-7-14-e-400w" />
            </section>

            {/* 8. Bosch GSB 12V-30 */}
            <section id="bosch-gsb-12v-30" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #8 Melhor Compacta Brushless 12V
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,5 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                8. BOSCH Parafusadeira Furadeira de Impacto GSB 12V-30
              </h3>

              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-furadeira-e-parafusadeira/BOSCH-Parafusadeira-Furadeira-GSB-12V-30.webp"
                  alt="BOSCH Parafusadeira Furadeira GSB 12V-30 Brushless"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>

              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  A GSB 12V-30 reúne em um corpo bem curto e fácil de manobrar em nichos estreitos recursos raramente vistos juntos na categoria de 12V: motor brushless, 30 Nm de torque e função impacto de até 24.000 IPM.
                </p>
                <p className="leading-relaxed">
                  Com mandril de 10 mm, indicador de bateria integrado e punho Soft Grip confortável, ela resolve montagens finas de armários e também fura parede e metal leve quando necessário.
                </p>
                <p className="leading-relaxed">
                  O equilíbrio de massa da plataforma 12V Max facilita segurar reto em posições difíceis onde uma máquina 18V seria comprida demais.
                </p>
                <p className="leading-relaxed">
                  Note apenas que kits completos com duas baterias e maleta pesam mais na caixa para transportar, e o mandril até 10 mm exige troca ao alternar entre broca piloto e ponteira.
                </p>
              </div>

              <div className="overflow-x-auto mt-6">
                <table className="min-w-full border-collapse bg-white rounded-lg shadow-sm border border-gray-200 text-sm">
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <th className="px-4 py-3 bg-gray-50 text-left font-semibold text-gray-700">Motor / Torque</th>
                      <td className="px-4 py-3 text-gray-700">Brushless 12V / 30 Nm (até 24.000 IPM)</td>
                    </tr>
                    <tr>
                      <th className="px-4 py-3 bg-gray-50 text-left font-semibold text-gray-700">Mandril / Indicação</th>
                      <td className="px-4 py-3 text-gray-700">10 mm (3/8&quot;) com impacto / Marcenaria e instalações</td>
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
                    <li>Motor brushless durável em corpo compacto 12V</li>
                    <li>30 Nm de torque e até 24.000 IPM para alvenaria leve</li>
                    <li>Indicador de carga e empunhadura ergonômica</li>
                    <li>Entra fácil dentro de gavetas e gabinetes</li>
                  </ul>
                </div>

                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Kit completo pesa mais para carregar na maleta</li>
                    <li>Mandril de 10 mm menor que os modelos 18V de 13 mm</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: se você quer uma 12V profissional brushless compacta que também encara parede de tijolo.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: para concreto estrutural denso ou uso pesado diário com brocas de 13 mm.
                </p>
              </div>

              <AffiliateCard id="BOSCH Parafusadeira Furadeira GSB 12V-30" />
            </section>
          </div>

          {/* Cross-Sell Complementar */}
          <section className="my-16 p-6 md:p-8 bg-gray-100 rounded-2xl border border-gray-200">
            <h2 className="text-2xl font-bold text-center text-[#1a1a1a] mb-3">
              Acessórios Originais Bosch Para Completar Seu Kit
            </h2>
            <p className="text-gray-700 text-center max-w-2xl mx-auto mb-8 leading-relaxed">
              Equipar sua parafusadeira Bosch com ponteiras de aço preciso e mandril compatível evita parafusos espanados e aumenta a produtividade.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow text-center flex flex-col items-center">
                <div className="h-24 flex items-center justify-center mb-4">
                  <img
                    src="/images/blog/melhor-furadeira-e-parafusadeira/Kit-de-Pontas-e-Brocas-em-Titanio-Bosch-X-Line.webp"
                    alt="Kit de Pontas e Brocas em Titânio Bosch X-Line"
                    width={200}
                    height={200}
                    loading="lazy"
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  Maleta 100 Peças
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Bosch X-Line Titânio</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Brocas para madeira, metal e parede com serras copo e escareador.
                </p>
                <a
                  href={products['Kit de Pontas e Brocas em Titânio Bosch X-Line']?.link || '#'}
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
                    src="/images/blog/melhor-furadeira/Kit-de-Pontas-para-Parafusar-Mini-X-Line-com-25-Pecas-｜-2-607-017-400.webp"
                    alt="Bosch Kit de Pontas para Parafusar Mini X-Line 25 Peças"
                    width={200}
                    height={200}
                    loading="lazy"
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  Bits 25 mm e 50 mm
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Bosch Mini X-Line 25 Peças</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Ponteiras de precisão com suporte magnético para móveis e dobradiças.
                </p>
                <a
                  href={products['BOSCH Kit de Pontas para Parafusar Mini X-Line com 25 Peças ｜ 2 607 017 400']?.link || '#'}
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
                    src="/images/blog/1/Mandril 13mm (12'') Para Parafusadeira Bosch Gsb 18v-50.webp"
                    alt="Mandril Original 13 mm Bosch GSB 18V-50 e 185-LI"
                    width={200}
                    height={200}
                    loading="lazy"
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  Peça Original
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Mandril Bosch 13 mm Original</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Reposição oficial 1600A027W8 para GSB 18V-50 e GSB 185-LI.
                </p>
                <a
                  href={products['Mandril-13mm-para-parafusadeira-bosch-gsb-18v-50']?.link || '#'}
                  target="_blank"
                  rel="noopener noreferrer sponsored nofollow"
                  className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-sm font-bold px-5 py-2.5 rounded-lg transition-colors mt-auto w-full uppercase no-underline"
                >
                  Ver Preço
                </a>
              </div>
            </div>
          </section>

          {/* Sobre a Bosch + Diferença Parafusadeira vs Furadeira + Guia de Escolha */}
          <section className="my-14 space-y-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
                Bosch: Mais de 130 Anos de Engenharia e Presença no Brasil
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Fundada em 1886 em Stuttgart por Robert Bosch e presente há sete décadas no Brasil, a marca consolidou reputação global pela precisão mecânica, controle térmico de baterias e ampla rede de assistência técnica autorizada.
                </p>
                <p className="leading-relaxed">
                  Ao escolher uma linha azul Bosch, você investe em ferramentas com peças de reposição fáceis de achar — de escovas de carvão a mandris originais — e excelente valor de revenda no mercado.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
                Qual a Diferença Entre Parafusadeira e Furadeira na Linha Bosch?
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Enquanto a parafusadeira pura prioriza controle fino de torque e freio rápido para não espanar fendas, a furadeira foca rotação alta e golpes de impacto para vencer tijolo, concreto e aço; entenda todos os detalhes em{' '}
                  <a href="/qual-a-diferenca-entre-parafusadeira-e-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    diferença entre parafusadeira e furadeira
                  </a>
                  .
                </p>
                <p className="leading-relaxed">
                  Modelos híbridos com prefixo GSB (como 185-LI, 180-LI e 12V-30) integram embreagem de parafusar, modo broca e função impacto em um único corpo para você não precisar de duas máquinas em casa.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                Como Escolher a Melhor Parafusadeira Bosch Para Seu Projeto
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 space-y-2">
                  <h3 className="text-lg font-bold text-[#1a1a1a]">Portabilidade e Baterias (12V vs. 18V)</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Para reparos domésticos e móveis, modelos leves perto de 1 kg e 12V (como GSR 1000 ou GSB 12V-30) evitam fadiga em armários e escadas; confira sempre se o kit inclui carregador e bateria extra antes da compra — compare plataformas em{' '}
                    <a href="/qual-a-melhor-parafusadeira-12v-ou-20v/" className="text-[#854d0e] font-semibold hover:underline">
                      12V ou 18V/20V
                    </a>
                    .
                  </p>
                </div>

                <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 space-y-2">
                  <h3 className="text-lg font-bold text-[#1a1a1a]">Torque, RPM e Impactos por Minuto (IPM)</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Em tarefas residenciais e MDF, até 1.000 RPM garante precisão sem espanar cabeças; para alvenaria e concreto leve, priorize máquinas com impacto acima de 24.000 a 40.000 IPM e 50 Nm a 70 Nm (ou acima de 110 Nm na linha pesada de construção para concreto estrutural intenso e parafusos de 10 mm).
                  </p>
                </div>

                <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 space-y-2">
                  <h3 className="text-lg font-bold text-[#1a1a1a]">Versatilidade Híbrida e Recursos Extras</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Optar por uma furadeira/parafusadeira com motor brushless, luz LED frontal, controle de torque e reversão centraliza tudo em um só corpo e reduz manutenção ao longo dos anos — saiba mais em{' '}
                    <a href="/o-que-e-uma-parafusadeira-brushless/" className="text-[#854d0e] font-semibold hover:underline">
                      o que é motor brushless
                    </a>
                    .
                  </p>
                </div>

                <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 space-y-2">
                  <h3 className="text-lg font-bold text-[#1a1a1a]">Kits com Bits, Brocas e Maleta</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Comprar versões com maleta rígida, brocas e bits de fábrica protege o motor contra quedas e umidade e sai mais em conta do que montar os acessórios avulsos depois — veja também o guia completo da{' '}
                    <a href="/melhor-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                      melhor parafusadeira
                    </a>
                    .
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
                    Ao comparar preços de máquinas Bosch 18V online, preste muita atenção ao final do código do anúncio antes de fechar o carrinho: versões com sufixo "só ferramenta" ou sem carregador saem mais baratas, mas servem apenas para quem já tem bateria 18V em casa.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Se for sua primeira ferramenta da plataforma, confira na descrição se acompanham bateria de pelo menos 2,0 Ah, carregador bivolt e maleta, além de registrar a nota no aplicativo oficial da marca para estender a garantia.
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
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-8 text-center">
              Perguntas Frequentes Sobre Parafusadeira Bosch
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
              Conclusão: Qual Parafusadeira Bosch Vale Mais a Pena?
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Para montar móveis e resolver reparos cotidianos com leveza e preço enxuto, a Bosch GSR 1000 Smart (12V) segue imbatível, enquanto a GSB 12V-30 Brushless acrescenta função impacto em espaços apertados e a Bosch GO 3,6V agiliza eletrônicos e painéis.
              </p>
              <p className="leading-relaxed">
                Já para obras, concreto e produtividade diária em 18V, a GSB 185-LI (Kit 300 Peças) entrega o melhor conjunto moderno sem escovas, a GSB 183-LI 2B garante duas baterias desde o primeiro dia, a GSB 18V-50 lidera em torque bruto (70 Nm) e a GSR 7-14 E atende quem prefere força contínua na tomada.
              </p>
            </div>
          </section>
        </div>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
