import React, { useState } from 'react';
import { products } from '../data/products';
import { AffiliateCard } from './AffiliateCard';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface WapShowcaseItem {
  id: string;
  productId: keyof typeof products;
  shortName: string;
  category: string;
  score: string;
  thumbImage: string;
}

const wapShowcaseItems: WapShowcaseItem[] = [
  {
    id: 'wap-bpf-12k3',
    productId: 'parafusadeira-wap-bpf-12k3',
    shortName: 'WAP BPF 12K3 (12V)',
    category: 'Montagens e Reparos Leves',
    score: '9.1',
    thumbImage: '/images/blog/melhor-parafusadeira/Parafusadeira WAP BPF 12K3-thumb.webp',
  },
  {
    id: 'parafusadeira-wap-bpfi-12k4',
    productId: 'parafusadeira-wap-bpfi-12k4',
    shortName: 'WAP BPFI 12K4 (12V Impacto)',
    category: 'Versátil 3 em 1',
    score: '9.2',
    thumbImage: '/images/blog/melhor-furadeira/Parafusadeira e Furadeira WAP BPFI 12K4.webp',
  },
  {
    id: 'furadeira-wap-wf-700k13',
    productId: 'furadeira-wap-wf-700k13',
    shortName: 'WAP WF 700K13 (700W Cabo)',
    category: 'Reformas e Alvenaria',
    score: '9.1',
    thumbImage: '/images/blog/melhores-marcas-de-furadeira/Parafusadeira E Furadeira De Impacto Wap Wf 700k13 Kit Maleta 220V.webp',
  },
  {
    id: 'furadeira-wap-efpi-1000',
    productId: 'furadeira-wap-efpi-1000',
    shortName: 'WAP EFPI 1000 (1000W Cabo)',
    category: 'Uso Pesado em Concreto',
    score: '9.3',
    thumbImage: '/images/blog/melhor-furadeira/Furadeira de Impacto e Parafusadeira WAP EFPI 1000.webp',
  },
];

const comparativeRows = [
  {
    model: 'WAP BPF-12K3',
    power: '12V Lítio (1,5 Ah)',
    torque: '17 Nm',
    chuck: '10 mm (3/8")',
    impact: 'Não',
    ideal: 'MDF, móveis e reparos leves',
  },
  {
    model: 'WAP BPFI 12K4',
    power: '12V Lítio (2 marchas)',
    torque: '30 Nm',
    chuck: '10 mm (3/8")',
    impact: 'Sim',
    ideal: 'Casa, madeira e parede comum',
  },
  {
    model: 'WAP WF 700K13',
    power: '700W (Cabo 2 m)',
    torque: '40 Nm',
    chuck: '13 mm (1/2")',
    impact: 'Sim',
    ideal: 'Reformas e furos contínuos',
  },
  {
    model: 'WAP EFPI 1000',
    power: '1000W (Cabo)',
    torque: 'Alto torque',
    chuck: '13 mm (1/2")',
    impact: 'Sim (48.000 IPM)',
    ideal: 'Concreto denso e metal grosso',
  },
];

const faqItems = [
  {
    question: 'Quais materiais posso perfurar com a WAP BPF 12K3?',
    paragraphs: [
      'A BPF-12K3 trabalha com controle preciso em pinus, MDF, compensados, plásticos rígidos e chapas metálicas finas.',
      'Com o seletor de embreagem entre os níveis baixos, você fixa dobradiças e puxadores sem afundar o parafuso no móvel.',
      'Por não contar com modo impacto, ela não deve ser forçada em concreto armado nem colunas estruturais.',
    ],
  },
  {
    question: 'Qual a diferença entre uma furadeira e uma parafusadeira?',
    paragraphs: [
      'A parafusadeira foca no controle escalonado de torque e em rotações moderadas para apertar sem espanar fendas.',
      'Já a furadeira prioriza giro alto e, quando possui percussão, aplica golpes rápidos para romper tijolo e concreto.',
      'Modelos híbridos unem as duas funções, mas só versões com impacto dão conta de alvenaria rígida sem aquecer.',
    ],
  },
  {
    question: 'A linha WAP possui garantia no Brasil?',
    paragraphs: [
      'Sim, todas as ferramentas da marca contam com garantia nacional contra defeitos de fabricação e rede própria de assistências autorizadas.',
      'Guarde sempre a nota fiscal e confira no manual o prazo específico de carregadores e cabos de alimentação.',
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

export const ParafusadeiraWapEBoa: React.FC = () => {
  const [selectedPurpose, setSelectedPurpose] = useState<'leve' | 'pesada' | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <div className="flex-grow">
        {/* Hero */}
        <section className="relative bg-[#1a1a1a] text-white py-16 md:py-24 overflow-hidden">
          <img
            src="/images/blog/melhor-parafusadeira/Parafusadeira WAP BPF 12K3.webp"
            alt="Parafusadeira WAP BPF-12K3 sobre bancada de testes"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Análise Técnica e Testes Práticos
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight tracking-tight text-white">
              Parafusadeira WAP é Boa? Teste da BPF-12K3, BPFI 12K4 e Modelos de Obra
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Avaliamos torque, autonomia da bateria e limites reais da WAP BPF-12K3 em madeira e parede ao lado das irmãs mais fortes da marca.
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
          <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-10">
            <p className="leading-relaxed">
              Na hora de montar um guarda-roupa em MDF ou fixar suportes em casa, pagar caro por uma máquina industrial de 20V traz peso sobrando, mas errar no modelo de entrada trava no primeiro parafuso longo.
            </p>
            <p className="leading-relaxed">
              Avaliar se a parafusadeira WAP é boa exige colocar na mesa a fama da BPF-12K3 de 12V e compará-la com opções da própria fabricante que trazem impacto e mais torque.
            </p>
            <p className="leading-relaxed">
              Se você também quer enxergar como a WAP se posiciona diante de Bosch, Makita e Vonder, confira nosso guia principal de{' '}
              <a href="/melhor-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                melhor parafusadeira
              </a>{' '}
              e nossa seleção de{' '}
              <a href="/melhor-parafusadeira-custo-beneficio/" className="text-[#854d0e] font-semibold hover:underline">
                parafusadeira custo-benefício
              </a>
              .
            </p>
          </div>

          {/* Simulador Rápido */}
          <section className="mb-14 p-6 md:p-8 bg-[#1a1a1a] text-white rounded-2xl shadow-lg border border-gray-800">
            <div className="flex items-center gap-3 mb-3">
              <span className="p-2 bg-[#FFD700] text-[#1a1a1a] rounded-lg flex items-center justify-center shrink-0">
                <HelpCircleIcon className="w-5 h-5" />
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Para qual finalidade você precisa da parafusadeira?
              </h2>
            </div>
            <p className="text-gray-300 text-sm sm:text-base mb-6 leading-relaxed">
              Marque o cenário que descreve o seu serviço para ir direto ao modelo certo da linha WAP.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setSelectedPurpose('leve')}
                className={`py-4 px-5 rounded-xl font-bold border-2 transition-all text-left flex justify-between items-center ${
                  selectedPurpose === 'leve'
                    ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                    : 'bg-gray-800 text-white border-gray-600 hover:border-[#FFD700]'
                }`}
              >
                <span className="flex flex-col">
                  <span className="text-base">Reparos Leves e Móveis</span>
                  <span className={`text-xs font-normal mt-0.5 ${selectedPurpose === 'leve' ? 'text-[#1a1a1a]' : 'text-gray-300'}`}>
                    MDF, pinus, dobradiças e casa
                  </span>
                </span>
                <ArrowRightIcon className={`w-5 h-5 shrink-0 ${selectedPurpose === 'leve' ? 'text-[#1a1a1a]' : 'text-[#FFD700]'}`} />
              </button>

              <button
                type="button"
                onClick={() => setSelectedPurpose('pesada')}
                className={`py-4 px-5 rounded-xl font-bold border-2 transition-all text-left flex justify-between items-center ${
                  selectedPurpose === 'pesada'
                    ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                    : 'bg-gray-800 text-white border-gray-600 hover:border-[#FFD700]'
                }`}
              >
                <span className="flex flex-col">
                  <span className="text-base">Reformas e Parede Dura</span>
                  <span className={`text-xs font-normal mt-0.5 ${selectedPurpose === 'pesada' ? 'text-[#1a1a1a]' : 'text-gray-300'}`}>
                    Alvenaria, concreto e uso contínuo
                  </span>
                </span>
                <ArrowRightIcon className={`w-5 h-5 shrink-0 ${selectedPurpose === 'pesada' ? 'text-[#1a1a1a]' : 'text-[#FFD700]'}`} />
              </button>
            </div>

            {selectedPurpose === 'leve' && (
              <div className="mt-5 p-4 rounded-xl bg-gray-800 border border-[#FFD700]/60 text-sm text-gray-200 leading-relaxed">
                A <a href="#wap-bpf-12k3" className="text-[#FFD700] font-bold underline">WAP BPF-12K3</a> entrega 17 Nm e 18 níveis de torque bem calibrados para móveis e manutenção residencial.
              </div>
            )}

            {selectedPurpose === 'pesada' && (
              <div className="mt-5 p-4 rounded-xl bg-gray-800 border border-[#FFD700]/60 text-sm text-gray-200 leading-relaxed">
                Prefira modelos com impacto: <a href="#parafusadeira-wap-bpfi-12k4" className="text-[#FFD700] font-bold underline">WAP BPFI 12K4</a> sem fio ou as elétricas <a href="#furadeira-wap-wf-700k13" className="text-[#FFD700] font-bold underline">WF 700K13</a> e <a href="#furadeira-wap-efpi-1000" className="text-[#FFD700] font-bold underline">EFPI 1000</a>.
              </div>
            )}
          </section>

          {/* Vitrine 3 Colunas Mobile */}
          <div className="mb-14 max-w-[850px] mx-auto bg-white p-3 rounded-2xl sm:p-6 border border-gray-200 shadow-sm">
            <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
              Modelos WAP Analisados Neste Guia
            </h2>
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
                  {wapShowcaseItems.map((item) => {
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

          {/* Ficha Comparativa Rápida (Information Gain) */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">Comparativo Técnico dos 4 Modelos WAP</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
              <p className="leading-relaxed">
                Cada equipamento da fabricante atende um nível distinto de resistência do material na obra ou em casa.
              </p>
              <p className="leading-relaxed">
                Compare abaixo torque, mandril e presença de percussão antes de escolher entre bateria e alimentação com fio.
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

          {/* O que é a WAP e reputação */}
          <section className="mb-14 space-y-10">
            <div>
              <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">O que é a WAP e qual sua especialidade?</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Conhecida há décadas no Brasil pelas lavadoras de alta pressão, a WAP levou sua estrutura comercial para parafusadeiras, furadeiras e ferramentas de manutenção.
                </p>
                <p className="leading-relaxed">
                  A marca aposta no equilíbrio entre corpo compacto, ajuste de embreagem previsível e preço competitivo para o consumidor residencial.
                </p>
                <p className="leading-relaxed">
                  Nos modelos mais vendidos, o foco não está em competir com máquinas industriais pesadas, e sim em resolver com segurança a rotina de casa e oficina leve.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">Qual a reputação da marca WAP?</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  O principal diferencial da fabricante frente a marcas importadas genéricas está na rede de assistências técnicas distribuídas pelo país.
                </p>
                <p className="leading-relaxed">
                  Quando um carregador ou interruptor falha após meses de uso, localizar peças originais e atendimento no Brasil evita transformar a compra em sucata.
                </p>
                <p className="leading-relaxed">
                  Isso explica por que tantos compradores escolhem a empresa como primeira ferramenta sem fio para manutenções recorrentes no lar.
                </p>
              </div>
            </div>
          </section>

          {/* Destaque Principal: WAP BPF-12K3 */}
          <section id="wap-bpf-12k3" className="mb-14 scroll-mt-24">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              O Que Torna a WAP BPF-12K3 Especial no Mercado Brasileiro?
            </h2>
            <div className="bg-white rounded-xl p-6 mb-6 flex justify-center border border-gray-200 shadow-sm">
              <img
                src="/images/blog/melhor-parafusadeira/Parafusadeira WAP BPF 12K3.webp"
                alt="Parafusadeira WAP BPF-12K3 com maleta e acessórios"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply w-auto"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
              <p className="leading-relaxed">
                A WAP BPF-12K3 ocupa o espaço exato entre chaves motorizadas fracas de 4V e máquinas profissionais que custam o triplo.
              </p>
              <p className="leading-relaxed">
                Ela foca no essencial para montar móveis, instalar suportes leves e apertar ferragens sem exigir investimento alto nem pesar na mão.
              </p>
              <p className="leading-relaxed">
                Como abre mão de segunda marcha e função impacto, mantém preço enxuto e operação simples até para quem nunca usou parafusadeira.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-yellow-50/70 border border-[#FFD700]/60 rounded-xl p-4">
                <h3 className="font-bold text-[#713f12] text-sm uppercase tracking-wide mb-1.5">Quando Vale a Pena</h3>
                <p className="text-gray-800 text-sm leading-relaxed">
                  Para apartamento, montagem de móveis em MDF, fixação de prateleiras leves e reparos esporádicos em madeira.
                </p>
              </div>
              <div className="bg-gray-100 border border-gray-200 rounded-xl p-4">
                <h3 className="font-bold text-[#1a1a1a] text-sm uppercase tracking-wide mb-1.5">Quando Evitar</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Se você precisa furar paredes rígidas todo mês ou apertar parafusos grossos em madeira de lei sem pré-furo.
                </p>
              </div>
            </div>

            <AffiliateCard id="parafusadeira-wap-bpf-12k3" />
          </section>

          {/* Especificações Técnicas Detalhadas */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6">Especificações Técnicas Detalhadas da BPF-12K3</h2>
            <img
              src="/images/blog/1/especificacoes-kit-wap-bpf-12k3.webp"
              alt="Especificações técnicas e itens do kit WAP BPF-12K3"
              width={800}
              height={533}
              className="w-full max-w-3xl mx-auto rounded-xl shadow-sm my-6 object-cover aspect-[3/2]"
              loading="lazy"
            />
            <div className="space-y-8 mt-6">
              <div>
                <h3 className="text-2xl font-bold text-[#1a1a1a] mb-3">Potência e Performance</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Equipada com bateria de íon de lítio de 12V e torque máximo de 17 Nm, a máquina trabalha bem no aperto de parafusos comuns e pequenas brocas.
                  </p>
                  <p className="leading-relaxed">
                    A rotação máxima de 740 RPM prioriza controle no gatilho para evitar que a ponta escorregue e risque chapas de móveis novos.
                  </p>
                  <p className="leading-relaxed">
                    Seu mandril de 10 mm e o peso leve tornam a pegada firme mesmo dentro de nichos apertados de armários.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-[#1a1a1a] mb-3">Sistema de Ajuste e Controle</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Os 18 níveis de ajuste de torque somados à posição de furação evitam que o iniciante afunde a cabeça do parafuso no MDF.
                  </p>
                  <p className="leading-relaxed">
                    Por funcionar com velocidade única modulada no gatilho, elimina erros de seletor e mantém resposta previsível em manutenções rápidas.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Design, Ergonomia e Kit Incluso */}
          <section className="mb-14 space-y-10">
            <div>
              <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6">Design e Ergonomia: Conforto no Dia a Dia</h2>
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Construção e Materiais</h3>
                  <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                    <p className="leading-relaxed">
                      A carcaça em polímero resistente mantém o conjunto leve sem sacrificar firmeza contra pequenos tombos na bancada.
                    </p>
                    <p className="leading-relaxed">
                      O revestimento emborrachado no cabo ajuda a segurar a máquina no aperto final mesmo com a mão suada.
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Praticidade de Uso</h3>
                  <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                    <p className="leading-relaxed">
                      O mandril de aperto rápido dispensa chaves metálicas na troca de bits, enquanto a luz LED melhora a visibilidade dentro de gavetas e gabinetes.
                    </p>
                    <p className="leading-relaxed">
                      O indicador luminoso de carga na carcaça também avisa antes de a bateria zerar no meio da montagem.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">Kit Incluso: O Que Vem na Caixa?</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Além da parafusadeira com bateria de 12V e carregador bivolt, a maleta acompanha bits variados, extensor magnético e brocas básicas para iniciar reparos no mesmo dia.
                </p>
                <p className="leading-relaxed">
                  Para projetos mais exigentes, vale trocar as pontas de fábrica ao longo do tempo por{' '}
                  <a href="/melhor-bits-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    bits resistentes para parafusadeira
                  </a>{' '}
                  e um{' '}
                  <a href="/melhor-jogo-de-brocas/" className="text-[#854d0e] font-semibold hover:underline">
                    jogo de brocas de melhor liga
                  </a>
                  .
                </p>
              </div>
            </div>
          </section>

          {/* Testes Práticos */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6">Desempenho em Testes Práticos</h2>
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Teste em Madeira</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Em pinus, compensado e MDF, a BPF-12K3 puxa parafusos até 50 mm com facilidade e abre furos limpos com brocas até 8 mm.
                  </p>
                  <p className="leading-relaxed">
                    Em madeiras de alta densidade como cumaru e maçaranduba, o torque de 17 Nm pede pré-furação com broca fina para o motor não travar.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Teste em Parede</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Sem função impacto, ela consegue abrir furos leves para buchas S6 ou S8 apenas em reboco macio e tijolo cerâmico com broca de vídea bem afiada.
                  </p>
                  <p className="leading-relaxed">
                    Em concreto duro ou vigas estruturais, insistir sem percussão aquece as escovas e reduz drasticamente a vida útil da máquina.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Autonomia da Bateria</h3>
                <img
                  src="/images/blog/1/autonomia-bateria-parafusadeira-wap-bpf-12k3.webp"
                  alt="Teste de autonomia de bateria da Parafusadeira WAP BPF-12K3"
                  width={800}
                  height={533}
                  className="w-full max-w-3xl mx-auto rounded-xl shadow-sm my-6 object-cover aspect-[3/2]"
                  loading="lazy"
                />
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Em montagens domésticas comuns com pausas, a bateria segura de duas a três horas de trabalho, caindo para cerca de uma hora em furação contínua.
                  </p>
                  <p className="leading-relaxed">
                    O ponto que exige planejamento é o tempo de recarga entre três e cinco horas para completar 100% da carga no carregador padrão.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Pontos Fortes e Fracos */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6 text-center">Pontos Fortes e Fracos: Análise Honesta</h2>
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-green-50/70 p-6 rounded-2xl border border-green-200">
                <h3 className="font-bold text-green-900 text-lg mb-4 flex items-center gap-2">
                  <CheckIcon className="w-5 h-5 text-green-700 shrink-0" /> Principais Vantagens
                </h3>
                <ul className="space-y-2.5 text-green-900 text-sm sm:text-base">
                  <li className="flex items-start gap-2"><span className="font-bold" aria-hidden="true">•</span><span>Excelente controle em MDF com 18 níveis de torque</span></li>
                  <li className="flex items-start gap-2"><span className="font-bold" aria-hidden="true">•</span><span>Corpo leve de 1,1 kg que cansa pouco em montagens longas</span></li>
                  <li className="flex items-start gap-2"><span className="font-bold" aria-hidden="true">•</span><span>Bateria de lítio sem efeito memória e LED frontal útil</span></li>
                  <li className="flex items-start gap-2"><span className="font-bold" aria-hidden="true">•</span><span>Ampla rede de assistências WAP espalhada pelo Brasil</span></li>
                </ul>
              </div>

              <div className="bg-red-50/70 p-6 rounded-2xl border border-red-200">
                <h3 className="font-bold text-red-900 text-lg mb-4 flex items-center gap-2">
                  <XIcon className="w-5 h-5 text-red-700 shrink-0" /> Pontos de Melhoria
                </h3>
                <ul className="space-y-2.5 text-red-900 text-sm sm:text-base">
                  <li className="flex items-start gap-2"><span className="font-bold" aria-hidden="true">•</span><span>Tempo de recarga lento entre 3 e 5 horas</span></li>
                  <li className="flex items-start gap-2"><span className="font-bold" aria-hidden="true">•</span><span>Sem função impacto nem segunda velocidade mecânica</span></li>
                  <li className="flex items-start gap-2"><span className="font-bold" aria-hidden="true">•</span><span>Torque de 17 Nm limitado para madeiras densas sem pré-furo</span></li>
                  <li className="flex items-start gap-2"><span className="font-bold" aria-hidden="true">•</span><span>Maleta compacta com pouco espaço para extras</span></li>
                </ul>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-6">
              <h3 className="text-2xl font-bold text-[#1a1a1a]">O que diz quem comprou</h3>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Nas avaliações de compradores em lojas brasileiras, a BPF-12K3 recebe elogios constantes pela leveza, pela facilidade ao montar móveis comprados online e pela entrega honesta pelo valor pago.
                </p>
                <p className="leading-relaxed">
                  Quem costuma relatar frustração normalmente tentou usar o modelo para abrir buracos repetidos em laje ou parede dura sem impacto, função atendida pela linha com fio ou pela BPFI 12K4.
                </p>
                <p className="leading-relaxed">
                  Se precisar acionar suporte técnico, basta consultar a autorizada mais próxima pelo site da WAP com a nota fiscal em mãos.
                </p>
              </div>
            </div>
          </section>

          <BunnerDoMeio />

          {/* Outros modelos WAP + Marcas alternativas */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">Modelos Alternativos da WAP (Para Parede e Obra)</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-10">
              <p className="leading-relaxed">
                Fora da WAP, marcas como Vonder, Black+Decker e{' '}
                <a href="/furadeira-e-parafusadeira-wesco-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                  Wesco
                </a>{' '}
                entregam boas alternativas residenciais, mas dentro do próprio catálogo da marca você resolve fácil a falta de impacto da BPF-12K3.
              </p>
              <p className="leading-relaxed">
                Confira abaixo os três modelos da fabricante voltados para quem precisa furar parede ou encarar reformas pesadas.
              </p>
            </div>

            {/* WAP BPFI 12K4 */}
            <div id="parafusadeira-wap-bpfi-12k4" className="mb-16 scroll-mt-24">
              <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                1. Parafusadeira e Furadeira de Impacto WAP BPFI 12K4
              </h3>
              <div className="bg-white rounded-xl p-6 mb-6 flex justify-center border border-gray-200 shadow-sm">
                <img
                  src="/images/blog/melhor-furadeira/Parafusadeira e Furadeira WAP BPFI 12K4.webp"
                  alt="Parafusadeira e Furadeira de Impacto WAP BPFI 12K4 12V"
                  width={800}
                  height={533}
                  className="max-h-72 object-contain mix-blend-multiply w-auto"
                  loading="lazy"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
                <p className="leading-relaxed">
                  A BPFI 12K4 dá um salto direto sobre a 12K3 ao somar função impacto, duas velocidades mecânicas e 30 Nm de torque em corpo de 12V.
                </p>
                <p className="leading-relaxed">
                  Com ela você monta armários na primeira marcha e alterna para o modo impacto quando precisar instalar prateleiras e suportes na parede.
                </p>
                <p className="leading-relaxed">
                  O ponto de atenção continua sendo o tempo de carga de até cinco horas, exigindo planejamento em serviços longos.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-green-50/70 p-6 rounded-xl border border-green-200">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2 text-base">
                    <CheckIcon className="w-5 h-5 text-green-700 shrink-0" /> Prós
                  </h4>
                  <ul className="space-y-2 text-green-900 text-sm sm:text-base">
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Versatilidade 3 em 1 (parafusa, fura e impacta)</span></li>
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Duas marchas e 30 Nm de força no eixo</span></li>
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>18 posições de embreagem para proteger o MDF</span></li>
                  </ul>
                </div>
                <div className="bg-red-50/70 p-6 rounded-xl border border-red-200">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
                    <XIcon className="w-5 h-5 text-red-700 shrink-0" /> Contras
                  </h4>
                  <ul className="space-y-2 text-red-900 text-sm sm:text-base">
                    <li className="flex items-start gap-2"><span className="text-red-700 font-bold" aria-hidden="true">•</span><span>Carregamento lento de 3 a 5 horas</span></li>
                    <li className="flex items-start gap-2"><span className="text-red-700 font-bold" aria-hidden="true">•</span><span>Não substitui martelete em concreto armado</span></li>
                  </ul>
                </div>
              </div>
              <AffiliateCard id="parafusadeira-wap-bpfi-12k4" />
            </div>

            {/* WAP WF 700K13 */}
            <div id="furadeira-wap-wf-700k13" className="mb-16 scroll-mt-24">
              <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                2. Furadeira de Impacto WAP WF 700K13 (700W com Fio)
              </h3>
              <div className="bg-white rounded-xl p-6 mb-6 flex justify-center border border-gray-200 shadow-sm">
                <img
                  src="/images/blog/melhores-marcas-de-furadeira/Parafusadeira E Furadeira De Impacto Wap Wf 700k13 Kit Maleta 220V.webp"
                  alt="Furadeira de Impacto WAP WF 700K13 700W com maleta"
                  width={800}
                  height={533}
                  className="max-h-72 object-contain mix-blend-multiply w-auto"
                  loading="lazy"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
                <p className="leading-relaxed">
                  A WF 700K13 abandona a bateria para entregar 700W na tomada, 40 Nm equivalentes e mandril robusto de 13 mm para brocas maiores.
                </p>
                <p className="leading-relaxed">
                  Vem com punho auxiliar, limitador de profundidade e maleta com acessórios, sendo excelente para quem quer furar alvenaria e aço sem pausa para recarga.
                </p>
                <p className="leading-relaxed">
                  Em contrapartida, pesa 1,6 kg e depende de extensão elétrica quando a parede fica longe da tomada.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-green-50/70 p-6 rounded-xl border border-green-200">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2 text-base">
                    <CheckIcon className="w-5 h-5 text-green-700 shrink-0" /> Prós
                  </h4>
                  <ul className="space-y-2 text-green-900 text-sm sm:text-base">
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Potência contínua de 700W sem esperar bateria</span></li>
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Mandril de 13 mm com empunhadura auxiliar</span></li>
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Acompanha maleta e limitador de profundidade</span></li>
                  </ul>
                </div>
                <div className="bg-red-50/70 p-6 rounded-xl border border-red-200">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
                    <XIcon className="w-5 h-5 text-red-700 shrink-0" /> Contras
                  </h4>
                  <ul className="space-y-2 text-red-900 text-sm sm:text-base">
                    <li className="flex items-start gap-2"><span className="text-red-700 font-bold" aria-hidden="true">•</span><span>Cabo elétrico de 2 metros limita o alcance</span></li>
                    <li className="flex items-start gap-2"><span className="text-red-700 font-bold" aria-hidden="true">•</span><span>Menos delicada que uma 12V para montar móveis</span></li>
                  </ul>
                </div>
              </div>
              <AffiliateCard id="furadeira-wap-wf-700k13" />
            </div>

            {/* WAP EFPI 1000 */}
            <div id="furadeira-wap-efpi-1000" className="mb-14 scroll-mt-24">
              <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                3. Furadeira de Impacto e Parafusadeira WAP EFPI 1000 (1000W)
              </h3>
              <div className="bg-white rounded-xl p-6 mb-6 flex justify-center border border-gray-200 shadow-sm">
                <img
                  src="/images/blog/melhor-furadeira/Furadeira de Impacto e Parafusadeira WAP EFPI 1000.webp"
                  alt="Furadeira de Impacto WAP EFPI 1000 de 1000W"
                  width={800}
                  height={533}
                  className="max-h-72 object-contain mix-blend-multiply w-auto"
                  loading="lazy"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
                <p className="leading-relaxed">
                  A EFPI 1000 entrega 1000W e até 48.000 impactos por minuto para reformas pesadas em concreto denso, tijolo estrutural e chapas grossas.
                </p>
                <p className="leading-relaxed">
                  Seu seletor alterna fácil entre perfuração comum e impacto, enquanto a velocidade variável ajuda a iniciar o furo sem derrapar.
                </p>
                <p className="leading-relaxed">
                  Por pesar 2,7 kg e usar cabo elétrico, faz mais sentido em serviços estruturais do que em montagens rápidas dentro de casa.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-green-50/70 p-6 rounded-xl border border-green-200">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2 text-base">
                    <CheckIcon className="w-5 h-5 text-green-700 shrink-0" /> Prós
                  </h4>
                  <ul className="space-y-2 text-green-900 text-sm sm:text-base">
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Potência elevada de 1000W para obra e alvenaria rígida</span></li>
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Alta cadência de 48.000 IPM no modo impacto</span></li>
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Bom desempenho em metal e madeira grossa</span></li>
                  </ul>
                </div>
                <div className="bg-red-50/70 p-6 rounded-xl border border-red-200">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
                    <XIcon className="w-5 h-5 text-red-700 shrink-0" /> Contras
                  </h4>
                  <ul className="space-y-2 text-red-900 text-sm sm:text-base">
                    <li className="flex items-start gap-2"><span className="text-red-700 font-bold" aria-hidden="true">•</span><span>Peso de 2,7 kg cansa o braço em furos acima da cabeça</span></li>
                    <li className="flex items-start gap-2"><span className="text-red-700 font-bold" aria-hidden="true">•</span><span>Dependência de tomada próxima ao serviço</span></li>
                  </ul>
                </div>
              </div>
              <AffiliateCard id="furadeira-wap-efpi-1000" />
            </div>
          </section>

          {/* Comparativo com Concorrentes */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">Comparativo com Principais Concorrentes</h2>
            <img
              src="/images/blog/1/comparativo-parafusadeira-wap-concorrentes.webp"
              alt="Comparativo da Parafusadeira WAP BPF-12K3 com concorrentes"
              width={800}
              height={533}
              className="w-full max-w-3xl mx-auto rounded-xl shadow-sm my-6 object-cover aspect-[3/2]"
              loading="lazy"
            />
            <div className="space-y-8 mt-6">
              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">WAP BPF-12K3 vs Black+Decker CD121K</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    A Black+Decker entrega maior variedade no kit inicial, enquanto a WAP aposta em bateria de 1.500 mAh e preço tipicamente mais baixo.
                  </p>
                  <p className="leading-relaxed">
                    Para quem prioriza economia e autonomia leve em móveis, a BPF-12K3 tende a fechar a conta com folga.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">WAP BPF-12K3 vs Philco PPF01</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Frente à linha de entrada da Philco com cerca de 14 Nm, a WAP entrega 17 Nm mais estáveis e empunhadura melhor acabada para sessões longas.
                  </p>
                  <p className="leading-relaxed">
                    Essa diferença de construção reduz folgas precoces quando a ferramenta sai da gaveta várias vezes no mês.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">WAP BPF-12K3 vs Makita DF330DWE</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    A Makita ganha fácil em torque de 24 Nm, duas marchas e recarga rápida, mas cobra um valor pensado para quem trabalha com marcenaria todo dia.
                  </p>
                  <p className="leading-relaxed">
                    Para uso eventual em apartamento, a WAP resolve as mesmas montagens gastando muito menos; se quiser comparar mais marcas com fio ou bateria, veja também nosso guia de{' '}
                    <a href="/melhor-furadeira-e-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                      melhor furadeira e parafusadeira
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Cross-Sell */}
          <div className="my-16 p-6 md:p-8 bg-gray-100 rounded-2xl border border-gray-200">
            <h2 className="text-2xl font-bold text-center text-[#1a1a1a] mb-3">Acessórios Recomendados para Sua WAP</h2>
            <p className="text-gray-700 text-center max-w-2xl mx-auto mb-8 leading-relaxed">
              Trocar pontas frouxas e brocas básicas por conjuntos duráveis evita espanar parafusos e reduz o esforço do motor 12V.
            </p>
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
                  Alta Aderência
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Kit de Pontas Bosch 25 Peças</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Bits reforçados com extensor magnético para montagem limpa de móveis.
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
                  Corte Preciso
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Jogo de Brocas Mistas 15 Peças</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Conjunto para madeira, metal e parede sem forçar a bateria de 12V.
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
                    alt="Óculos de proteção incolor EPI"
                    width={200}
                    height={200}
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  Segurança
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Óculos de Proteção Incolor</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Protege os olhos de pó de reboco e cavacos durante qualquer furo em casa.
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

          {/* Dicas + Erros Comuns + Dica do Especialista */}
          <section className="mt-14 space-y-8">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2.5">
                <AlertTriangleIcon className="w-6 h-6 text-[#854d0e] shrink-0" />
                <span>Erros Comuns que Você Deve Evitar com a WAP</span>
              </h2>
              <ul className="space-y-3 text-gray-700 text-sm sm:text-base">
                <li className="flex items-start gap-2.5">
                  <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>
                    Forçar a BPF-12K3 em parede de concreto sem impacto aquece o induzido rápido.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>
                    Apertar parafusos longos em madeira de lei sem fazer pré-furação com broca fina.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>
                    Deixar a bateria de íons de lítio zerada na maleta por meses sem recarga parcial.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>
                    Culpar o motor quando o corte patina por causa de broca cega ou bit espanado.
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
                    <span>Dica Prática na Bancada</span>
                  </h2>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Em chapas de MDF e aglomerado, comece com o anel de torque entre as posições 5 e 8 para travar antes de esmagar a superfície do móvel.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Se o serviço incluir buchas em parede de tijolo comum no mesmo dia, suba direto para a BPFI 12K4 ou separe uma furadeira elétrica para o concreto.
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
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-8 text-center">Perguntas Frequentes sobre Ferramentas WAP</h2>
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
              Conclusão: A Parafusadeira WAP Vale a Pena?
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Sim, para montagens residenciais e manutenção leve do dia a dia, a WAP entrega controle de torque seguro, ergonomia leve e suporte nacional acessível.
              </p>
              <p className="leading-relaxed">
                A BPF-12K3 resolve muito bem móveis de MDF e reparos sem fios quando respeitada fora de concreto duro e madeira de lei.
              </p>
              <p className="leading-relaxed">
                Se você precisa furar alvenaria no mesmo aparelho sem fio, vá de BPFI 12K4; para reformas intensas sem pausa de recarga, escolha a WF 700K13 ou a EFPI 1000.
              </p>
            </div>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
