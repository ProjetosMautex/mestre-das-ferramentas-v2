import React, { useState } from 'react';
import { products } from '../data/products';
import { AffiliateCard } from './AffiliateCard';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface MondialShowcaseItem {
  id: string;
  productId: keyof typeof products;
  shortName: string;
  category: string;
  score: string;
  thumbImage: string;
}

const showcaseItems: MondialShowcaseItem[] = [
  {
    id: 'mondial-fpf06m',
    productId: 'Parafusadeira e Furadeira Mondial FPF06M',
    shortName: 'Mondial FPF06M (12V Lítio)',
    category: 'Equilíbrio Para Casa e Móveis',
    score: '9.0',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Parafusadeira e Furadeira Mondial FPF06M.webp',
  },
  {
    id: 'mondial-fpf05m',
    productId: 'mondial-fpf-05',
    shortName: 'Mondial FPF-05M (4,8V Compacta)',
    category: 'Reparos Leves e Cantos Apertados',
    score: '8.7',
    thumbImage: '/images/blog/melhor-parafusadeira/Mondial FPF-05.webp',
  },
  {
    id: 'mondial-fi09',
    productId: 'Furadeira de Impacto Mondial 550W FI-09',
    shortName: 'Mondial FI-09 (550W Impacto)',
    category: 'Furos em Alvenaria e Parede',
    score: '8.9',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Furadeira-de-Impacto-Mondial-550W-FI-09.webp',
  },
  {
    id: 'vonder-pfv012',
    productId: 'Vonder Parafusadeira/Furadeira PFV 012',
    shortName: 'Alternativa: Vonder PFV 012 (12V)',
    category: 'Alternativa com Kit e Trena',
    score: '9.1',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/ParafusadeiraFuradeira-Com-Bateria-PFV-012.webp',
  },
  {
    id: 'bosch-gsr1000',
    productId: 'parafusadeira-bosch-gsr-1000',
    shortName: 'Alternativa: Bosch GSR 1000 Smart',
    category: 'Alternativa Carga Rápida e 15 Nm',
    score: '9.5',
    thumbImage: '/images/blog/melhor-parafusadeira/Parafusadeira Furadeira Bosch GSR 1000.webp',
  },
  {
    id: 'philco-ppf120mf',
    productId: 'Parafusadeira Philco Force 3 em 1 PPF120MF',
    shortName: 'Alternativa: Philco Force PPF120MF',
    category: 'Alternativa 3 em 1 com Impacto',
    score: '9.2',
    thumbImage: '/images/blog/melhor-parafusadeira/Parafusadeira Philco Force 3 em 1 PPF120MF.webp',
  },
];

const comparativeRows = [
  {
    model: 'Mondial FPF06M',
    power: '12V (1,3 Ah Lítio)',
    torqueOrWatts: '16 posições / até 650 RPM',
    chuckAndImpact: '10 mm (3/8") / Sem impacto',
    bestFor: 'Montar móveis e furos em madeira/metal leve',
  },
  {
    model: 'Mondial FPF-05M',
    power: '4,8V Recarregável',
    torqueOrWatts: 'Uso leve / 600 g',
    chuckAndImpact: '1/4" sextavado / Sem impacto',
    bestFor: 'Dobradiças, gavetas e ajustes rápidos',
  },
  {
    model: 'Mondial FI-09',
    power: 'Com fio (550W)',
    torqueOrWatts: '3.000 RPM / 48.000 IPM',
    chuckAndImpact: '10 mm com chave / Com impacto',
    bestFor: 'Paredes de alvenaria, reboco e concreto leve',
  },
  {
    model: 'Vonder PFV 012',
    power: '12V Lítio',
    torqueOrWatts: '18 níveis de torque',
    chuckAndImpact: '10 mm (3/8") / Sem impacto',
    bestFor: 'Móveis e reparos com maleta completa',
  },
  {
    model: 'Bosch GSR 1000 Smart',
    power: '12V (1,5 Ah Lítio)',
    torqueOrWatts: '15 Nm / recarga 1h',
    chuckAndImpact: '6 mm rápido / Sem impacto',
    bestFor: 'Alta autonomia e durabilidade profissional leve',
  },
  {
    model: 'Philco Force PPF120MF',
    power: '12V Lítio',
    torqueOrWatts: '20 Nm (23 posições) / 1.500 RPM',
    chuckAndImpact: '10 mm / Com função impacto',
    bestFor: 'Quem quer bateria 12V com furo em parede leve',
  },
];

const faqItems = [
  {
    question: 'A parafusadeira Mondial FPF06M consegue furar parede de alvenaria ou concreto?',
    paragraphs: [
      'A FPF06M não possui função impacto (martelamento), sendo indicada para parafusar móveis e furar madeira, MDF, plástico e chapas finas de metal.',
      'Se você precisa abrir furos em parede de tijolo ou concreto para prateleiras e cortinas, a opção indicada da própria marca na análise é a Furadeira de Impacto FI-09 de 550W com fio.',
    ],
  },
  {
    question: 'Qual a diferença prática entre a Mondial FPF-05M e a FPF06M?',
    paragraphs: [
      'A FPF-05M tem 4,8V e encaixe sextavado de 1/4", pesando apenas cerca de 600 g para apertos leves dentro de gavetas e eletrônicos.',
      'Já a FPF06M traz plataforma de 12V em íon-lítio, mandril de 10 mm para brocas convencionais e controle de 16 níveis de torque para montagens inteiras de guarda-roupas e furos em madeira.',
    ],
  },
  {
    question: 'A marca Mondial oferece boa assistência técnica e peças de reposição no Brasil?',
    paragraphs: [
      'Sim, com mais de duas décadas no país e operação fabril nacional, a Mondial mantém rede ampla de postos autorizados nas principais cidades e bom histórico de atendimento no Reclame Aqui (média 8,8/10).',
      'Para preservar a garantia de fábrica, basta guardar a nota fiscal eletrônica e respeitar o limite de uso doméstico para o qual a linha foi projetada.',
    ],
  },
  {
    question: 'Quando vale pagar mais pela Bosch GSR 1000 Smart no lugar da Mondial?',
    paragraphs: [
      'Para reparos ocasionais em casa gastando pouco, a Mondial FPF06M já entrega o que você precisa com maleta e acessórios prontos.',
      'Vale investir na Bosch GSR 1000 Smart se você monta móveis quase toda semana, precisa de recarga rápida em cerca de 1 hora e quer mais torque real (15 Nm) e vida útil prolongada de bateria.',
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

export const ParafusadeiraMondialEBoa: React.FC = () => {
  const [quizProfile, setQuizProfile] = useState<'leve' | 'parede' | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira-e-parafusadeira/Parafusadeira-e-Furadeira-–-Mondial.webp"
            alt="Parafusadeiras e furadeiras Mondial avaliadas em bancada"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 via-[#1a1a1a]/95 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Análise de Marca e Modelos
            </span>
            <h1 className="text-3xl md:text-5xl font-black mb-6 leading-tight tracking-tight text-white">
              Parafusadeira Mondial é Boa?{' '}
              <span className="text-[#FFD700]">Desempenho, Bateria e Alternativas</span>
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Testamos os modelos FPF06M, FPF-05M e FI-09 da Mondial, avaliamos autonomia e assistência técnica e comparamos com rivais diretas da Bosch, Vonder e Philco.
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
              Quem procura uma máquina acessível para montar móveis em casa ou instalar suportes leves sempre esbarra na linha preta e vermelha da Mondial nas principais lojas online, ficando na dúvida se ela aguenta o tranco sem deixar na mão no meio do serviço.
            </p>
            <p className="leading-relaxed">
              Para responder se a parafusadeira Mondial é boa de verdade, colocamos lado a lado os três principais modelos da marca — FPF06M (12V), FPF-05M (4,8V) e a furadeira de impacto FI-09 (550W) — analisando torque, ergonomia, bateria e alternativas da mesma faixa de preço.
            </p>
            <p className="leading-relaxed">
              E se você quiser ampliar a pesquisa antes de decidir, vale conferir também nossa curadoria de{' '}
              <a href="/melhor-parafusadeira-custo-beneficio/" className="text-[#854d0e] font-semibold hover:underline">
                melhores parafusadeiras custo-benefício
              </a>{' '}
              ou nossa análise de{' '}
              <a href="/parafusadeira-hammer-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                parafusadeira Hammer é boa
              </a>
              .
            </p>
          </div>

          {/* Simulador Rápido */}
          <section className="my-10 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FFD700] mb-2">
              Simulador Rápido: Qual Modelo Combina com o Seu Uso?
            </h2>
            <p className="text-gray-300 text-sm mb-5">
              Selecione sua prioridade principal na oficina ou em casa:
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setQuizProfile('leve')}
                className={`py-3.5 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center ${
                  quizProfile === 'leve'
                    ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                    : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
                }`}
              >
                <span>Montar Móveis e Reparos Leves Sem Fio</span>
                <ArrowRightIcon className="w-4 h-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => setQuizProfile('parede')}
                className={`py-3.5 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center ${
                  quizProfile === 'parede'
                    ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                    : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
                }`}
              >
                <span>Furar Parede e Alvenaria Com Impacto</span>
                <ArrowRightIcon className="w-4 h-4 shrink-0" />
              </button>
            </div>

            {quizProfile && (
              <div className="mt-5 p-4 bg-gray-800/80 border border-gray-700 rounded-xl text-sm text-gray-200 leading-relaxed">
                {quizProfile === 'leve' ? (
                  <p>
                    Recomendação na bancada: vá de{' '}
                    <a href="#mondial-fpf06m" className="text-[#FFD700] font-bold underline">
                      Mondial FPF06M (12V)
                    </a>{' '}
                    para versatilidade com mandril de 10 mm ou{' '}
                    <a href="#bosch-gsr1000" className="text-[#FFD700] font-bold underline">
                      Bosch GSR 1000 Smart
                    </a>{' '}
                    se quiser recarga rápida e maior autonomia.
                  </p>
                ) : (
                  <p>
                    Recomendação na bancada: prefira a{' '}
                    <a href="#mondial-fi09" className="text-[#FFD700] font-bold underline">
                      Furadeira de Impacto Mondial FI-09 (550W)
                    </a>{' '}
                    com fio para alvenaria firme, ou a{' '}
                    <a href="#philco-ppf120mf" className="text-[#FFD700] font-bold underline">
                      Philco Force PPF120MF
                    </a>{' '}
                    para furos leves sem tomada.
                  </p>
                )}
              </div>
            )}
          </section>

          {/* Vitrine Resumo */}
          <section className="mb-14 bg-white p-4 sm:p-6 rounded-2xl border border-gray-200 shadow-sm">
            <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
              Principais Modelos Mondial e Alternativas Diretas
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
              Comparativo Técnico: Mondial vs. Concorrentes
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Compare bateria, potência, controle de torque e presença de impacto antes de ver as avaliações individuais.
            </p>
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-[#1a1a1a] text-white">
                  <tr>
                    <th className="p-3 font-bold">Modelo</th>
                    <th className="p-3 font-bold">Alimentação</th>
                    <th className="p-3 font-bold">Torque / Rotação</th>
                    <th className="p-3 font-bold">Mandril / Impacto</th>
                    <th className="p-3 font-bold">Melhor Uso</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  {comparativeRows.map((row) => (
                    <tr key={row.model} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#1a1a1a]">{row.model}</td>
                      <td className="p-3">{row.power}</td>
                      <td className="p-3">{row.torqueOrWatts}</td>
                      <td className="p-3">{row.chuckAndImpact}</td>
                      <td className="p-3">{row.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Sobre a Mondial */}
          <section className="mb-14 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Sobre a Mondial e Sua Reputação no Brasil
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Fundada em 2000 em Sorocaba (SP) e com sede administrativa em Alphaville, a Mondial cresceu de uma operação enxuta para se tornar uma das maiores referências nacionais em eletroportáteis e ferramentas domésticas, mantendo fábricas na Bahia e no Amazonas e centros de desenvolvimento próprios.
              </p>
              <p className="leading-relaxed">
                Na percepção de pós-venda, a fabricante sustenta nota média 8,8/10 no Reclame Aqui com 100% das reclamações respondidas e mais de 81% dos clientes dispostos a voltar a comprar, oferecendo assistência ampla para quem quer um equipamento econômico com respaldo no país.
              </p>
            </div>
          </section>

          {/* 3 Modelos Mondial */}
          <div className="space-y-14">
            <h2 className="text-3xl font-extrabold text-[#1a1a1a] border-b-4 border-[#FFD700] pb-2">
              Análise dos Principais Modelos Mondial
            </h2>

            {/* 1. Mondial FPF06M */}
            <section id="mondial-fpf06m" className="scroll-mt-24 pt-4">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #1 Melhor Mondial para Móveis (12V)
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,0 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                1. Parafusadeira e Furadeira Mondial FPF06M
              </h3>

              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-furadeira-e-parafusadeira/Parafusadeira e Furadeira Mondial FPF06M.webp"
                  alt="Parafusadeira e Furadeira Mondial FPF06M"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>

              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  A FPF06M da linha Power Tools é a opção mais equilibrada da marca para quem precisa montar móveis de MDF, instalar dobradiças e realizar furos simples em madeira ou chapa fina de metal.
                </p>
                <p className="leading-relaxed">
                  Equipada com bateria de íon-lítio de 12V (1.300 mAh), carregador bivolt, luz LED frontal e seletor de 16 posições de torque até 650 RPM, ela impede que o parafuso espane ou afunde no laminado.
                </p>
                <p className="leading-relaxed">
                  Seu mandril de aperto rápido de 10 mm (3/8&quot;) dispensa chave, e a maleta plástica já inclui 6 bits, 6 brocas e prolongador para começar o serviço imediatamente.
                </p>
                <p className="leading-relaxed">
                  Por outro lado, a autonomia de uma única bateria de 1,3 Ah e a ausência de função impacto limitam seu uso a trabalhos hobby e domésticos, fora de alvenaria rígida ou obras contínuas.
                </p>
              </div>

              <div className="overflow-x-auto mt-6">
                <table className="min-w-full border-collapse bg-white rounded-lg shadow-sm border border-gray-200 text-sm">
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <th className="px-4 py-3 bg-gray-50 text-left font-semibold text-gray-700">Bateria / Torque</th>
                      <td className="px-4 py-3 text-gray-700">12V 1.300 mAh Lítio / 16 posições (até 650 RPM)</td>
                    </tr>
                    <tr>
                      <th className="px-4 py-3 bg-gray-50 text-left font-semibold text-gray-700">Mandril / Kit</th>
                      <td className="px-4 py-3 text-gray-700">10 mm (3/8&quot;) rápido + maleta com 15 acessórios</td>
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
                    <li>Kit completo com maleta, bits, brocas e carregador bivolt</li>
                    <li>Mandril de 10 mm com troca rápida sem chave</li>
                    <li>Embreagem com 16 níveis evita danos no MDF</li>
                    <li>Leve e confortável para montagens domésticas</li>
                  </ul>
                </div>

                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Autonomia limitada para jornadas seguidas sem pausa</li>
                    <li>Não indicada para perfurar alvenaria densa ou concreto</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: para montar móveis em casa, reparar prateleiras de madeira e ter um kit 12V completo gastando pouco.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: se você quer furar paredes de concreto frequentemente ou trabalhar o dia inteiro em marcenaria pesada.
                </p>
              </div>

              <AffiliateCard id="Parafusadeira e Furadeira Mondial FPF06M" />
            </section>

            {/* 2. Mondial FPF-05M */}
            <section id="mondial-fpf05m" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #2 Melhor Portátil para Cantos (4,8V)
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 8,7 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                2. Parafusadeira Recarregável Mondial FPF-05M
              </h3>

              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-parafusadeira/Mondial FPF-05.webp"
                  alt="Parafusadeira Recarregável Mondial FPF-05M"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>

              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Pesando apenas 600 g em um chassi compacto de 4,8V, a Mondial FPF-05M foi pensada para substituir a chave de fenda manual em gavetas, tomadas, dobradiças e cantos estreitos de armários.
                </p>
                <p className="leading-relaxed">
                  Ela traz encaixe sextavado magnético de 1/4&quot; para troca instantânea de bits, lanterna LED frontal para nichos escuros, indicador de nível de carga e carregador bivolt.
                </p>
                <p className="leading-relaxed">
                  Você a encontra tanto em embalagem enxuta quanto na versão com maleta de 44 peças (com 34 bits, 8 soquetes, adaptador e prolongador), resolvendo quase qualquer parafuso pequeno em casa.
                </p>
                <p className="leading-relaxed">
                  Contudo, seus 4,8V têm força voltada exclusivamente a apertos leves e não substituem uma furadeira nem encaram madeira maciça espessa sem pré-furo.
                </p>
              </div>

              <div className="overflow-x-auto mt-6">
                <table className="min-w-full border-collapse bg-white rounded-lg shadow-sm border border-gray-200 text-sm">
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <th className="px-4 py-3 bg-gray-50 text-left font-semibold text-gray-700">Tensão / Peso</th>
                      <td className="px-4 py-3 text-gray-700">4,8V Bivolt / Aproximadamente 600 g</td>
                    </tr>
                    <tr>
                      <th className="px-4 py-3 bg-gray-50 text-left font-semibold text-gray-700">Encaixe / Extras</th>
                      <td className="px-4 py-3 text-gray-700">Sextavado 1/4&quot; magnético + LED + versões com até 44 peças</td>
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
                    <li>Muito leve (600 g) e entra fácil em cantos apertados</li>
                    <li>Lanterna LED e fixador magnético de pontas</li>
                    <li>Carregador bivolt e opções com kit amplo de bits</li>
                    <li>Preço baixíssimo para manter na gaveta de casa</li>
                  </ul>
                </div>

                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Potência restrita a parafusos leves e médios sem peso</li>
                    <li>Recarga mais lenta do que modelos de lítio 12V</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: para manutenção elétrica simples, ajuste de móveis prontos e montagem leve sem cansar a mão.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: se você precisa abrir furos ou trabalhar com madeira dura e parafusos longos.
                </p>
              </div>

              <AffiliateCard id="mondial-fpf-05" />
            </section>

            <BunnerDoMeio />

            {/* 3. Mondial FI-09 */}
            <section id="mondial-fi09" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #3 Para Parede e Alvenaria (550W)
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 8,9 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                3. Furadeira de Impacto Mondial 550W FI-09
              </h3>

              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-furadeira-e-parafusadeira/Furadeira-de-Impacto-Mondial-550W-FI-09.webp"
                  alt="Furadeira de Impacto Mondial 550W FI-09"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>

              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Quando a missão passa de montar armários para furar paredes de tijolo e reboco com bucha 6 mm ou 8 mm, uma máquina com fio e função impacto faz toda a diferença.
                </p>
                <p className="leading-relaxed">
                  A Mondial FI-09 traz motor de 550W atingindo até 3.000 RPM e 48.000 impactos por minuto, com gatilho de velocidade variável, botão-trava contínuo, função reversível e empunhadura auxiliar.
                </p>
                <p className="leading-relaxed">
                  Por rodar conectada à rede elétrica, ela entrega força constante do primeiro ao último furo sem depender de carga de bateria, equipando mandril de 3/8&quot; (10 mm) com chave.
                </p>
                <p className="leading-relaxed">
                  As restrições ficam por conta do cabo elétrico curto — que pede extensão em pontos altos — e da potência moderada para uso estritamente residencial fora de concreto estrutural pesado.
                </p>
              </div>

              <div className="overflow-x-auto mt-6">
                <table className="min-w-full border-collapse bg-white rounded-lg shadow-sm border border-gray-200 text-sm">
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <th className="px-4 py-3 bg-gray-50 text-left font-semibold text-gray-700">Potência / Impacto</th>
                      <td className="px-4 py-3 text-gray-700">550W com fio / Até 3.000 RPM e 48.000 IPM</td>
                    </tr>
                    <tr>
                      <th className="px-4 py-3 bg-gray-50 text-left font-semibold text-gray-700">Mandril / Recursos</th>
                      <td className="px-4 py-3 text-gray-700">10 mm (3/8&quot;) com chave, reversão, trava e punho auxiliar</td>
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
                    <li>Força contínua para alvenaria, madeira e metais domésticos</li>
                    <li>Velocidade variável no gatilho e trava de acionamento</li>
                    <li>Acompanha punho auxiliar e reversão de giro</li>
                    <li>Excelente custo-benefício para instalações residenciais</li>
                  </ul>
                </div>

                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Depende de tomada próxima e o cabo de fábrica é curto</li>
                    <li>Não indicada para rotina pesada de canteiro de obra</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: para instalar cortinas, quadros e prateleiras na parede gastando bem menos que modelos profissionais.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: se você trabalha sem energia elétrica perto ou precisa abrir furos frequentes em vigas de concreto duro.
                </p>
              </div>

              <AffiliateCard id="Furadeira de Impacto Mondial 550W FI-09" />
            </section>
          </div>

          {/* Critérios Técnicos de Avaliação */}
          <section className="my-16 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Como Saber Se a Parafusadeira Mondial é Boa Para o Seu Caso
            </h2>
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
              Mais do que olhar o preço da caixa, quatro critérios na bancada definem se os modelos da marca vão suprir ou limitar sua rotina.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-2">
                <h3 className="text-lg font-bold text-[#1a1a1a]">Performance (RPM e Torque)</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  As versões de 4,8V atendem apertos finos sem danificar parafusos pequenos, enquanto as de 12V casam melhor com madeira macia e MDF graças à curva progressiva de torque — entenda como regular em{' '}
                  <a href="/qual-o-melhor-torque-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    qual o melhor torque para parafusadeira
                  </a>
                  .
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-2">
                <h3 className="text-lg font-bold text-[#1a1a1a]">Impacto vs. Uso Convencional</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Não force parafusadeiras de entrada sem percussão contra paredes de tijolo ou concreto; para alvenaria, recorra sempre a uma furadeira com função impacto como a FI-09.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-2">
                <h3 className="text-lg font-bold text-[#1a1a1a]">Alimentação (Bateria ou Fio)</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  A linha a bateria oferece mobilidade total dentro de armários e longe de tomadas; modelos com cabo entregam potência constante e ininterrupta sem depender de tempo de recarga.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-2">
                <h3 className="text-lg font-bold text-[#1a1a1a]">Funções Extras e Confiabilidade</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Luz LED, seletor de torque, maleta e kits de bits economizam compras avulsas, respaldados por assistência técnica nacional ampla e garantia de fábrica acessível.
                </p>
              </div>
            </div>
          </section>

          {/* 3 Alternativas Diretas */}
          <div className="space-y-14">
            <h2 className="text-3xl font-extrabold text-[#1a1a1a] border-b-4 border-[#FFD700] pb-2">
              Alternativas Diretas Para Comparar Antes de Comprar
            </h2>

            {/* Alternativa 1: Vonder PFV 012 */}
            <section id="vonder-pfv012" className="scroll-mt-24 pt-4">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  Alternativa #1 Kit Completo com Trena
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,1 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                1. Parafusadeira/Furadeira com Bateria 12V – Vonder PFV 012
              </h3>

              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-furadeira-e-parafusadeira/ParafusadeiraFuradeira-Com-Bateria-PFV-012.webp"
                  alt="Parafusadeira/Furadeira Com Bateria 12V – Vonder PFV 012"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>

              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Para quem busca controle um degrau acima em montagens de madeira e ferragens leves, a Vonder PFV 012 combina 18 níveis de ajuste de torque, empunhadura emborrachada e iluminação LED.
                </p>
                <p className="leading-relaxed">
                  Seu grande diferencial está na maleta recheada com trena, bits, brocas e carregador bivolt automático, evitando idas extras à loja no começo de um projeto — confira mais modelos da marca em{' '}
                  <a href="/parafusadeira-vonder-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                    parafusadeira Vonder é boa
                  </a>
                  .
                </p>
                <p className="leading-relaxed">
                  Como contrapartida, o tempo de carregamento completo entre 3 e 5 horas exige planejar a recarga com antecedência caso a bateria esvazie no meio do dia.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>18 posições de torque para ajuste fino em móveis</li>
                    <li>Maleta muito completa incluindo trena e brocas</li>
                    <li>Cabo emborrachado confortável e carregador bivolt</li>
                  </ul>
                </div>

                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Tempo de recarga lento (até 5 horas)</li>
                    <li>Indicada somente para madeira, metal fino e drywall</li>
                  </ul>
                </div>
              </div>

              <AffiliateCard id="Vonder Parafusadeira/Furadeira PFV 012" />
            </section>

            {/* Alternativa 2: Bosch GSR 1000 */}
            <section id="bosch-gsr1000" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  Alternativa #2 Carga Rápida e Autonomia
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,5 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                2. Parafusadeira Furadeira Bosch GSR 1000 Smart
              </h3>

              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-parafusadeira/Parafusadeira Furadeira Bosch GSR 1000.webp"
                  alt="Parafusadeira Furadeira Bosch GSR 1000"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>

              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Se o orçamento permitir subir um degrau em durabilidade e autonomia, a Bosch GSR 1000 Smart entrega bateria de 12V e 1,5 Ah capaz de realizar até 600 parafusamentos por carga com recarga rápida de cerca de 1 hora.
                </p>
                <p className="leading-relaxed">
                  Pesando cerca de 0,9 kg com torque máximo de 15 Nm, luz de LED, indicador de carga e kit com maleta, 10 bits e prolongador, ela trabalha muito firme em montagens planejadas.
                </p>
                <p className="leading-relaxed">
                  A limitação prática fica por conta do mandril compacto de 6 mm, menor do que os modelos tradicionais de 10 mm quando você precisa acoplar brocas mais espessas.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>Autonomia excelente (até 600 parafusamentos por carga)</li>
                    <li>Recarga rápida em aproximadamente 1 hora</li>
                    <li>15 Nm de torque real em corpo leve de 0,9 kg</li>
                  </ul>
                </div>

                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Mandril de 6 mm restringe o uso de brocas maiores</li>
                    <li>Preço mais alto que linhas de entrada domésticas</li>
                  </ul>
                </div>
              </div>

              <AffiliateCard id="parafusadeira-bosch-gsr-1000" />
            </section>

            {/* Alternativa 3: Philco PPF120MF */}
            <section id="philco-ppf120mf" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  Alternativa #3 3 em 1 Com Impacto 12V
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,2 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                3. Parafusadeira Philco Force 3 em 1 PPF120MF
              </h3>

              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-parafusadeira/Parafusadeira Philco Force 3 em 1 PPF120MF.webp"
                  alt="Parafusadeira Philco Force 3 em 1 PPF120MF"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>

              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Para quem quer ficar no segmento econômico mas não abre mão de função impacto para abrir furos ocasionais em parede sem puxar extensão, a Philco Force PPF120MF integra os modos furar, parafusar e impacto em 12V.
                </p>
                <p className="leading-relaxed">
                  Entrega torque de 20 Nm, até 1.500 RPM, mandril de 10 mm, indicador de carga e maleta com 15 acessórios úteis (brocas, bits, soquetes e extensor magnético) — ou compare também modelos econômicos populares em{' '}
                  <a href="/parafusadeira-wap-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                    parafusadeira WAP é boa
                  </a>{' '}
                  ou leia o review dedicado em{' '}
                  <a href="/furadeira-e-parafusadeira-philco-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                    furadeira e parafusadeira Philco é boa
                  </a>
                  .
                </p>
                <p className="leading-relaxed">
                  Fique atento apenas ao peso ligeiramente maior que máquinas 12V simples, ao cabo de carregamento de 1 metro e à ausência de LED auxiliar em algumas versões de lote.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>Inclui função impacto em plataforma 12V sem fio</li>
                    <li>Bom torque de 20 Nm e velocidade de até 1.500 RPM</li>
                    <li>Acompanha maleta, soquetes, brocas e extensor magnético</li>
                  </ul>
                </div>

                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Mais pesada para trabalho contínuo acima da cabeça</li>
                    <li>Cabo curto do carregador e falta de luz LED integrada</li>
                  </ul>
                </div>
              </div>

              <AffiliateCard id="Parafusadeira Philco Force 3 em 1 PPF120MF" />
            </section>
          </div>

          {/* Cross-Sell Complementar */}
          <section className="my-16 p-6 md:p-8 bg-gray-100 rounded-2xl border border-gray-200">
            <h2 className="text-2xl font-bold text-center text-[#1a1a1a] mb-3">
              Acessórios Recomendados Para Completar Sua Parafusadeira Mondial
            </h2>
            <p className="text-gray-700 text-center max-w-2xl mx-auto mb-8 leading-relaxed">
              Trocar os bits e brocas de entrada por conjuntos mais resistentes evita espanar parafusos e amplia a durabilidade do motor.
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
                  Brocas para madeira, ferro e alvenaria com porta-bits magnético.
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
                  Ponteiras de aço tratado com guia retrátil para móveis em MDF.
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
                    src="/images/blog/melhor-furadeira-e-parafusadeira/Kit-de-Pontas-e-Brocas-em-Titanio-Bosch-X-Line.webp"
                    alt="Kit de Pontas e Brocas em Titânio Bosch X-Line"
                    width={200}
                    height={200}
                    loading="lazy"
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  Maleta Completa
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Bosch X-Line Titânio</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Conjunto completo com serras copo, escareador e brocas revestidas.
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
                    Nos modelos econômicos como a Mondial FPF06M ou FPF-05M, os bits simples que acompanham o estojo costumam desgastar a ponta rápido se usados em parafusos duros sem pré-furo.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Comprar apenas um ou dois bits PH2 imantados de marca profissional e usar o anel de torque na posição 4 a 6 em MDF faz sua máquina de entrada render com precisão muito maior e protege a bateria.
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
              Perguntas Frequentes Sobre Parafusadeira Mondial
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
              Conclusão: A Parafusadeira Mondial é Boa ou Não?
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Sim, a parafusadeira Mondial é boa e cumpre bem o papel para quem busca praticidade doméstica, preço acessível e assistência técnica nacional ao montar móveis, apertar dobradiças e executar pequenos furos em madeira.
              </p>
              <p className="leading-relaxed">
                A FPF06M é o destaque equilibrado da marca em 12V, a FPF-05M brilha em ajustes ultraleves e a FI-09 resolve paredes com fio — mas se você procura recarga rápida, autonomia longa ou uso frequente em obra, comparar alternativas como Bosch GSR 1000 Smart, Vonder PFV 012 ou Philco PPF120MF evita frustrações.
              </p>
            </div>
          </section>
        </div>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
