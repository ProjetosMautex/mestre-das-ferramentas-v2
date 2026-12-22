import React, { useState } from 'react';
import { products } from '../data/products';
import { AffiliateCard } from './AffiliateCard';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface VonderShowcaseItem {
  id: string;
  productId: keyof typeof products;
  shortName: string;
  category: string;
  score: string;
  thumbImage: string;
}

const vonderShowcaseItems: VonderShowcaseItem[] = [
  {
    id: 'vonder-pfv012i',
    productId: 'parafusadeira-vonder-pfv-012i',
    shortName: 'Vonder PFV 012I (12V com Impacto)',
    category: '3 em 1 + Maleta Completa',
    score: '9.2',
    thumbImage: '/images/blog/melhor-furadeira/ParafusadeiraFuradeira-de-Impacto-a-Bateria-12-V-PFV-120I-thumb.webp',
  },
  {
    id: 'vonder-pfv012',
    productId: 'Vonder Parafusadeira/Furadeira PFV 012',
    shortName: 'Vonder PFV 012 (12V Sem Impacto)',
    category: 'Móveis e Madeira Leve',
    score: '8.9',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/ParafusadeiraFuradeira-Com-Bateria-PFV-012.webp',
  },
  {
    id: 'vonder-pfv074',
    productId: 'Vonder Furadeira Parafusadeira pfv 074',
    shortName: 'Vonder PFV 074 (Kit 74 Peças + Impacto)',
    category: 'Mais Completa com Trena e Bits',
    score: '9.3',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Furadeira-Parafusadeira-pfv074.webp',
  },
  {
    id: 'vonder-fpv300',
    productId: 'Vonder Furadeira/Parafusadeira 3/8″ FPV 300',
    shortName: 'Vonder FPV 300 (280W Com Fio)',
    category: 'Energia Contínua na Bancada',
    score: '9.0',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/FuradeiraParafusadeira-38″-FPV-300-127-V-Vonder-VDO1108.webp',
  },
];

const vonderSpecsRows = [
  {
    model: 'Vonder PFV 012I',
    power: '12V Lítio (1,3 Ah)',
    impact: 'Sim',
    speeds: '2 velocidades',
    torque: '18 posições + perfuração',
    kit: 'Maleta + 6 brocas + 6 bits + soquete',
  },
  {
    model: 'Vonder PFV 012',
    power: '12V Lítio (1,3 Ah)',
    impact: 'Não',
    speeds: '1 velocidade (650 RPM)',
    torque: '18 posições + perfuração',
    kit: 'Maleta + 6 brocas + 6 bits + soquete',
  },
  {
    model: 'Vonder PFV 074',
    power: '12V Lítio',
    impact: 'Sim (21.000 IPM)',
    speeds: '2 velocidades',
    torque: '18 posições + 3 funções',
    kit: 'Maleta com 74 acessórios + trena',
  },
  {
    model: 'Vonder FPV 300',
    power: '280W (Cabo 127V)',
    impact: 'Não',
    speeds: 'Até 750 RPM',
    torque: '23 posições + embreagem',
    kit: 'Uso contínuo sem depender de bateria',
  },
];

const brandComparisonRows = [
  {
    brand: 'Vonder',
    strength: 'Kits completos prontos para uso e preço acessível',
    tradeoff: 'Não aguenta ritmo pesado diário de canteiro industrial',
    bestFor: 'Reparos em casa, hobbistas e manutenção leve',
  },
  {
    brand: 'Bosch',
    strength: 'Alta durabilidade mecânica e controle fino de gatilho',
    tradeoff: 'Custo mais alto nos conjuntos 18V e linha Go',
    bestFor: 'Marcenaria diária e instaladores profissionais',
  },
  {
    brand: 'Makita',
    strength: 'Longevidade de engrenagens e plataforma CXT/LXT',
    tradeoff: 'Versões como DF333DZ costumam custar mais completo',
    bestFor: 'Quem trabalha todo dia com a ferramenta na mão',
  },
  {
    brand: 'Black+Decker',
    strength: 'Simplicidade de uso e ampla rede de atendimento',
    tradeoff: 'Menor reserva de torque em madeiras muito duras',
    bestFor: 'Tarefas residenciais ocasionais e bricolagem',
  },
];

const faqItems = [
  {
    question: 'A parafusadeira Vonder é boa para uso profissional?',
    paragraphs: [
      'Ela atende bem prestadores de serviço, montadores de móveis e eletricistas em tarefas leves e médias.',
      'Para obras pesadas com jornadas seguidas em concreto armado ou madeira maciça grossa, linhas industriais de Bosch, Makita e DeWalt oferecem maior resistência mecânica.',
    ],
  },
  {
    question: 'A Vonder PFV 1210 ou PFV 012 sem impacto também funcionam como furadeira?',
    paragraphs: [
      'Sim, os modelos sem percussão perfuram madeira, MDF, plástico e chapas metálicas finas usando a posição de broca.',
      'Por não possuírem impacto mecânico, não devem ser forçados em parede de alvenaria ou concreto, onde modelos como a PFV 012I ou PFV 074 trabalham muito melhor.',
    ],
  },
  {
    question: 'Quanto tempo dura a bateria da parafusadeira Vonder?',
    paragraphs: [
      'Em uso doméstico de montagens e ajustes com pausas, uma carga completa costuma render perto de uma hora de trabalho efetivo.',
      'O carregamento nas baterias de entrada de 1,3 Ah leva em média entre três e cinco horas, pedindo planejamento antes de serviços maiores.',
    ],
  },
  {
    question: 'A parafusadeira já vem com acessórios?',
    paragraphs: [
      'Sim, praticamente todos os kits a bateria da marca saem da caixa em maleta plástica com carregador bivolt, brocas e bits iniciais.',
      'Modelos como a PFV 074 chegam a acompanhar 74 peças incluindo trena, estilete e soquetes para evitar compras imediatas na ferragem.',
    ],
  },
  {
    question: 'Qual a diferença entre parafusadeira e furadeira/parafusadeira?',
    paragraphs: [
      'A parafusadeira simples prioriza apenas controle de torque e rotação baixa para apertar sem espanar fendas.',
      'Já a versão furadeira e parafusadeira traz mandril maior e marchas para furar madeira, metal e, quando tem impacto, alvenaria leve.',
    ],
  },
  {
    question: 'Vale mais a pena comprar uma Vonder ou investir em Bosch ou Makita?',
    paragraphs: [
      'Para reparos residenciais e montagem de móveis em casa, a Vonder entrega melhor retorno financeiro já trazendo maleta completa.',
      'Se a máquina for sua ferramenta principal de trabalho o dia todo, pagar mais por Bosch ou Makita se paga pela durabilidade do conjunto.',
    ],
  },
  {
    question: 'Onde posso encontrar assistência técnica para Vonder?',
    paragraphs: [
      'A marca mantém ampla rede de oficinas autorizadas pelo Brasil inteiro, consultada diretamente por CEP no site oficial da Vonder.',
      'Guarde a nota fiscal para acionar a garantia contratual ou encontrar peças originais de reposição sem dificuldade.',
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

interface VonderBlockProps {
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

const VonderProductBlock: React.FC<VonderBlockProps> = ({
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

export const ParafusadeiraVonderEBoa: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <div className="flex-grow">
        {/* Hero */}
        <section className="relative bg-[#1a1a1a] text-white py-16 md:py-24 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira-e-parafusadeira/parafusadeira-vonder-e-boa_.webp"
            alt="Parafusadeira Vonder em bancada de oficina"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Review Técnico da Linha Vonder
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight tracking-tight text-white">
              Parafusadeira Vonder é Boa? Teste da PFV 012I, PFV 012, PFV 074 e FPV 300
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Analisamos os quatro principais modelos a bateria 12V e com cabo da Vonder frente a Bosch, Makita e Black+Decker na bancada.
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
              Entre montar móveis de MDF no fim de semana e resolver reparos de manutenção leve, a Vonder chama atenção por entregar maletas completas custando bem menos que linhas industriais.
            </p>
            <p className="leading-relaxed">
              Saber se a parafusadeira Vonder é boa na prática depende de separar seus modelos sem impacto das versões 3 em 1 capazes de furar reboco e tijolo comum.
            </p>
            <p className="leading-relaxed">
              Comparamos a PFV 012I, a PFV 012, a PFV 074 e a elétrica FPV 300 para mostrar qual entrega melhor retorno na sua caixa de ferramentas.
            </p>
            <p className="leading-relaxed">
              Caso queira ver a avaliação focada exclusivamente no modelo mais popular sem impacto, acesse nosso review da{' '}
              <a href="/parafusadeira-vonder-pfv-012-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                Vonder PFV 012
              </a>{' '}
              ou nossa seleção de{' '}
              <a href="/melhor-parafusadeira-custo-beneficio/" className="text-[#854d0e] font-semibold hover:underline">
                parafusadeira custo-benefício
              </a>
              .
            </p>
          </div>

          {/* Vitrine 3 Colunas Mobile */}
          <div className="mb-14 max-w-[850px] mx-auto bg-white p-3 rounded-2xl sm:p-6 border border-gray-200 shadow-sm">
            <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
              Principais Modelos Vonder Analisados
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
                  {vonderShowcaseItems.map((item) => {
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

          {/* O que é + Tabela Comparativa */}
          <section className="mb-14 space-y-10">
            <div>
              <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">O que é a parafusadeira Vonder?</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  A linha da Vonder combina controle escalonado de torque, velocidade variável no gatilho e empunhadura emborrachada voltada a montagens e manutenções cotidianas.
                </p>
                <p className="leading-relaxed">
                  Seu diferencial comercial está em oferecer ferramentas organizadas em maleta com bits, brocas e carregador bivolt mantendo boa capilaridade de atendimento no Brasil.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">Ficha Comparativa dos Modelos Vonder</h2>
              <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
                <table className="w-full text-left border-collapse text-sm">
                  <thead className="bg-[#1a1a1a] text-white text-xs uppercase">
                    <tr>
                      <th className="p-3 font-bold">Modelo</th>
                      <th className="p-3 font-bold">Energia</th>
                      <th className="p-3 font-bold">Impacto</th>
                      <th className="p-3 font-bold">Marchas / RPM</th>
                      <th className="p-3 font-bold">Torque</th>
                      <th className="p-3 font-bold">Kit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 text-gray-700">
                    {vonderSpecsRows.map((row) => (
                      <tr key={row.model} className="hover:bg-gray-50">
                        <td className="p-3 font-bold text-[#1a1a1a] whitespace-nowrap">{row.model}</td>
                        <td className="p-3 whitespace-nowrap">{row.power}</td>
                        <td className="p-3 font-semibold text-[#854d0e] whitespace-nowrap">{row.impact}</td>
                        <td className="p-3 whitespace-nowrap">{row.speeds}</td>
                        <td className="p-3">{row.torque}</td>
                        <td className="p-3">{row.kit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* 4 Modelos Vonder */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-8">Análise Prática dos Modelos</h2>

            <VonderProductBlock
              id="vonder-pfv012i"
              title="1. Vonder PFV 012I (12V com Impacto e Maleta)"
              image="/images/blog/melhor-parafusadeira/Parafusadeira Furadeira Vonder Pfv 012i 12 V.webp"
              imageAlt="Vonder Parafusadeira e Furadeira 12V PFV 012I com Impacto"
              productId="parafusadeira-vonder-pfv-012i"
              paragraphs={[
                'A Vonder PFV 012I é a opção mais equilibrada da marca para casa porque reúne parafusadeira, furadeira comum e furadeira de impacto em um corpo compacto de 12V.',
                'Com 18 níveis de ajuste de torque, duas velocidades variáveis e mandril de 10 mm, ela evita espanar parafusos em móveis e ainda abre furos leves em reboco e tijolo.',
                'A maleta sai de fábrica com 6 brocas de aço rápido, 6 bits, soquete magnético de 1/4 polegada e carregador bivolt automático.',
                'A bateria única de 1,3 Ah resolve bem reparos residenciais, mas pede recarga intermediária se você for trabalhar o dia inteiro.',
              ]}
              pros={[
                'Três modos de operação (parafusa, fura e impacta)',
                'Duas marchas mecânicas e 18 posições de torque',
                'Maleta organizada com 13 acessórios básicos e LED frontal',
                'Carregador bivolt prático para qualquer tomada',
              ]}
              cons={[
                'Bateria única de 1,3 Ah limita longas jornadas contínuas',
                'Não indicada para furos pesados em concreto estrutural',
              ]}
              idealFor="Moradores e hobbistas que querem uma 12V leve capaz de montar móveis e instalar suportes ocasionais na parede."
              avoidIf="Sua rotina exige perfurar vigas rígidas ou trabalhar oito horas seguidas longe da tomada."
            />

            <VonderProductBlock
              id="vonder-pfv012"
              title="2. Vonder PFV 012 (12V Sem Impacto)"
              image="/images/blog/melhor-furadeira-e-parafusadeira/ParafusadeiraFuradeira-Com-Bateria-PFV-012.webp"
              imageAlt="Vonder Parafusadeira Furadeira PFV 012 12V"
              productId="Vonder Parafusadeira/Furadeira PFV 012"
              paragraphs={[
                'A Vonder PFV 012 foca diretamente em montagem de móveis, artesanato e reparos rápidos em madeira ou chapa fina pesando perto de 1 kg.',
                'Seus 18 níveis de torque somados à posição de perfuração e aos 650 RPM entregam condução previsível para não afundar parafusos em MDF.',
                'O kit inclui maleta com brocas, bits e carregador bivolt automático para começar a usar logo ao abrir a embalagem.',
                'Por não trazer função impacto e levar entre 3 e 5 horas na recarga, deixe a PFV 012 longe de paredes duras de concreto.',
              ]}
              pros={[
                'Leve e muito confortável em montagens demoradas de móveis',
                'Ajuste de embreagem preciso em 18 níveis',
                'Kit completo na maleta pronto para uso imediato',
                'Luz LED útil para nichos escuros de armários',
              ]}
              cons={[
                'Não possui impacto para furos em alvenaria',
                'Tempo de carga lento entre 3 e 5 horas',
              ]}
              idealFor="Quem precisa apenas montar móveis planejados, ajustar dobradiças e fazer furos leves em pinus ou MDF."
              avoidIf="Você pretende pendurar armários pesados furando paredes de tijolo duro."
            />

            <VonderProductBlock
              id="vonder-pfv074"
              title="3. Vonder PFV 074 (12V Impacto com Kit de 74 Acessórios)"
              image="/images/blog/melhor-furadeira-e-parafusadeira/Furadeira-Parafusadeira-pfv074.webp"
              imageAlt="Vonder Furadeira Parafusadeira PFV 074 com 74 Acessórios"
              productId="Vonder Furadeira Parafusadeira pfv 074"
              paragraphs={[
                'A PFV 074 entrega a mesma versatilidade 3 em 1 da linha 12V com até 21.000 impactos por minuto, destacando-se pelo kit de 74 peças incluindo trena e brocas variadas.',
                'As duas velocidades mecânicas e as 18 posições de torque permitem alternar rapidamente entre aperto cuidadoso em madeira e perfuração em alvenaria leve.',
                'Indicador de carga na bateria, mandril de aperto rápido e luz LED completam o conjunto prático para organizar tudo em uma única maleta.',
                'Fique atento apenas ao fato de acompanhar uma única bateria e exigir pausas em furos duros repetidos.',
              ]}
              pros={[
                'Maleta muito completa com 74 acessórios e trena inclusa',
                'Função impacto de até 21.000 IPM para alvenaria leve',
                'Duas velocidades e indicador de carga no corpo',
                'Excelente custo inicial para montar oficina caseira do zero',
              ]}
              cons={[
                'Acompanha apenas uma bateria de 12V no kit',
                'Alguns acessórios menores podem soltar se a maleta virar',
              ]}
              idealFor="Quem está montando a primeira caixa de ferramentas completa para casa com bits, brocas e função impacto."
              avoidIf="Você já possui jogos profissionais de brocas e bits e prefere investir em máquina 20V com duas baterias."
            />

            <BunnerDoMeio />

            <VonderProductBlock
              id="vonder-fpv300"
              title="4. Vonder FPV 300 (280W Com Fio 127V)"
              image="/images/blog/melhor-furadeira-e-parafusadeira/FuradeiraParafusadeira-38″-FPV-300-127-V-Vonder-VDO1108.webp"
              imageAlt="Vonder Furadeira e Parafusadeira FPV 300 com Fio 280W"
              productId="Vonder Furadeira/Parafusadeira 3/8″ FPV 300"
              paragraphs={[
                'A Vonder FPV 300 troca a bateria pela tomada de 127V para quem trabalha fixo em bancada de marcenaria e não quer depender de recargas.',
                'Com 280W de potência contínua, velocidade até 750 RPM e 23 posições de torque no mandril de 10 mm, ela garante aperto constante sem queda de bateria.',
                'O cabo emborrachado e a dupla isolação elétrica trazem boa segurança no manuseio prolongado em madeira e metais finos.',
                'Lembre apenas de que o fio restringe o alcance longe da tomada e a falta de impacto impede furar concreto.',
              ]}
              pros={[
                'Potência contínua de 280W sem esperar bateria carregar',
                '23 posições de torque para ajuste fino em madeira',
                'Mandril de aperto rápido e dupla isolação elétrica',
                'Boa durabilidade para uso repetitivo na oficina fixa',
              ]}
              cons={[
                'Depende de tomada próxima ou extensão elétrica',
                'Sem função impacto e sem iluminação LED integrada',
              ]}
              idealFor="Marceneiros hobbistas e montadores de bancada fixa que passam horas parafusando em madeira sem sair da oficina."
              avoidIf="Você precisa subir em escadas longe de tomadas ou furar paredes de alvenaria."
            />
          </section>

          {/* Cross-Sell */}
          <div className="my-16 p-6 md:p-8 bg-gray-100 rounded-2xl border border-gray-200">
            <h2 className="text-2xl font-bold text-center text-[#1a1a1a] mb-3">
              Acessórios que Elevam o Desempenho da Sua Vonder
            </h2>
            <p className="text-gray-700 text-center max-w-2xl mx-auto mb-8 leading-relaxed">
              Trocar bits de entrada e brocas finas por kits de melhor aço evita espanar parafusos e reduz o esforço da bateria de 12V; veja também nossos guias de{' '}
              <a href="/melhor-bits-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                melhores bits
              </a>{' '}
              e{' '}
              <a href="/melhor-jogo-de-brocas/" className="text-[#854d0e] font-semibold hover:underline">
                jogos de brocas
              </a>
              .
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
                  Precisão em MDF
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Kit de Pontas Bosch 25 Peças</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Pontas firmes de 25 mm e 50 mm que não escorregam no aperto em móveis.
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
                  Madeira, Metal e Parede
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Jogo de Brocas Mistas 15 Peças</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Corte afiado para não sobrecarregar a PFV 012I ou PFV 074 em alvenaria.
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
                    alt="Óculos de proteção incolor"
                    width={200}
                    height={200}
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  Proteção Básica
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Óculos de Proteção Incolor</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Indispensável contra lascas de madeira e pó ao furar paredes em casa.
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

          {/* Como funciona, critérios e design */}
          <section className="mt-16 pt-12 border-t border-gray-200 space-y-10">
            <div>
              <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">Como funciona e como avaliar na prática</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Ao apertar o gatilho, a redução por engrenagens transforma a rotação do motor em torque controlado pelo anel de embreagem para evitar espanar o parafuso.
                </p>
                <p className="leading-relaxed">
                  Para o lar e marcenaria leve, máquinas entre 15 Nm e 30 Nm com mandril de aperto rápido dão conta com folga, enquanto serviços profissionais exigem acima de 50 Nm.
                </p>
                <p className="leading-relaxed">
                  Caso queira entender melhor a divisão entre aperto controlado e furação pura, confira nossa página sobre a{' '}
                  <a href="/qual-a-diferenca-entre-parafusadeira-e-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    diferença entre parafusadeira e furadeira
                  </a>
                  .
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">Design, Ergonomia e Formas de Uso</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Com peso perto de 1 kg nos modelos de 12V e cabo emborrachado bem balanceado, a linha Vonder cansa pouco em cantos altos de armários.
                </p>
                <p className="leading-relaxed">
                  Regule sempre a embreagem em níveis baixos ao montar MDF ou plástico e suba para a marcha mais forte quando for furar chapa fina ou usar buchas com a versão de impacto.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">Comparação: Vonder vs Bosch, Black+Decker e Makita</h2>
              <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm mb-6">
                <table className="w-full text-left border-collapse text-sm">
                  <thead className="bg-[#1a1a1a] text-white text-xs uppercase">
                    <tr>
                      <th className="p-3 font-bold">Marca</th>
                      <th className="p-3 font-bold">Ponto Forte</th>
                      <th className="p-3 font-bold">Limitação</th>
                      <th className="p-3 font-bold">Melhor Indicação</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 text-gray-700">
                    {brandComparisonRows.map((row) => (
                      <tr key={row.brand} className="hover:bg-gray-50">
                        <td className="p-3 font-bold text-[#1a1a1a] whitespace-nowrap">{row.brand}</td>
                        <td className="p-3">{row.strength}</td>
                        <td className="p-3">{row.tradeoff}</td>
                        <td className="p-3 font-semibold text-[#854d0e]">{row.bestFor}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  No comparativo direto entre modelos compactos, a Bosch Go 2.0 brilha pelo acionamento por pressão em eletrônicos e móveis delicados sem função de perfuração em parede.
                </p>
                <p className="leading-relaxed">
                  A Black+Decker LD12S-BR entrega 900 RPM e boa ergonomia residencial, enquanto a Makita DF333DZ sobe para 30 Nm industriais cobrando à parte por baterias CXT e carregador.
                </p>
                <p className="leading-relaxed">
                  Se você busca comparar todas as faixas de preço antes de fechar compra, confira nosso guia geral da{' '}
                  <a href="/melhor-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    melhor parafusadeira
                  </a>{' '}
                  e também de{' '}
                  <a href="/melhor-furadeira-e-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    melhor furadeira e parafusadeira
                  </a>
                  , ou comparar com a marca irmã do mesmo grupo na nossa{' '}
                  <a href="/furadeira-e-parafusadeira-dwt-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                    análise da furadeira e parafusadeira DWT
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
                <span>Erros que Reduzem a Durabilidade na Bancada</span>
              </h2>
              <ul className="space-y-3 text-gray-700 text-sm sm:text-base">
                <li className="flex items-start gap-2.5">
                  <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>
                    Forçar a PFV 012 ou FPV 300 em paredes de tijolo duro sem função impacto queima as brocas e força o motor.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>
                    Deixar a bateria de 1,3 Ah zerada na maleta por meses reduz a retenção de carga nas próximas montagens.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>
                    Apertar parafusos em chapas macias usando a posição de broca trava sem desarmar e afunda o fixador no móvel.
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
                    <span>Dica Prática do Especialista</span>
                  </h2>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Se o valor entre a PFV 012 comum e a PFV 012I ou PFV 074 estiver próximo, dê preferência aos modelos com função impacto e duas velocidades mecânicas.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Ter a segunda marcha e o impacto na reserva evita precisar comprar uma furadeira avulsa só para instalar uma cortina ou prateleira na parede.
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
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-8 text-center">Perguntas Frequentes sobre Parafusadeira Vonder</h2>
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
              Vale a Pena Comprar uma Parafusadeira Vonder?
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Sim, para montagens residenciais, reparos frequentes em madeira e pequenos serviços domésticos, a Vonder entrega kits organizados, boa ergonomia e ampla assistência no Brasil.
              </p>
              <p className="leading-relaxed">
                Escolha a PFV 074 pelo kit completo de 74 peças ou a PFV 012I pela versatilidade 3 em 1 equilibrada; prefira a FPV 300 com fio para bancada fixa sem pausa de bateria.
              </p>
              <p className="leading-relaxed">
                Apenas evite exigir ritmo industrial contínuo em concreto estrutural, cenário onde linhas de 18V e 20V das marcas profissionais duram muito mais.
              </p>
            </div>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
