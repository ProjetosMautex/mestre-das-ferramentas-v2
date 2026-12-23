import React, { useState } from 'react';
import { products } from '../data/products';
import { AffiliateCard } from './AffiliateCard';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface Showcase20VItem {
  id: string;
  productId: keyof typeof products;
  shortName: string;
  category: string;
  score: string;
  thumbImage: string;
}

const showcase20VItems: Showcase20VItem[] = [
  {
    id: 'dewalt-dcd7781d2',
    productId: 'parafusadeira-dewalt-dcd7781d2',
    shortName: 'DeWalt DCD7781D2 (Brushless 20V)',
    category: 'Concreto e Obra (65 Nm)',
    score: '9.8',
    thumbImage: '/images/blog/melhor-parafusadeira/Parafusadeira DeWalt DCD7781D2.webp',
  },
  {
    id: 'stanley-scd711c2k',
    productId: 'STANLEY Parafusadeira Furadeira de Impacto 1/2″ 13 mm 20 V ｜ SCD711C2K',
    shortName: 'Stanley SCD711C2K (2 Baterias 20V)',
    category: 'Profissional Equilibrada (50 Nm)',
    score: '9.6',
    thumbImage: '/images/blog/1/Furadeira e Parafusadeira de Impacto STANLEY SCD711C2K.webp',
  },
  {
    id: 'stanley-scd711c1h',
    productId: 'Kit Parafusadeira e Furadeira 20V STANLEY SCD711C1H-BR',
    shortName: 'Kit Stanley SCD711C1H-BR (119 Acessórios)',
    category: 'Kit Mais Completo 20V',
    score: '9.5',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Parafusadeira-e-Furadeira-20V-STANLEY-SCD711C1H-BR.webp',
  },
  {
    id: 'dewalt-dcd7771d2',
    productId: 'DEWALT Parafusadeira Furadeira 1/2″ 13 mm 20 V ｜ DCD7771D2-BR',
    shortName: 'DeWalt DCD7771D2-BR (Sem Impacto)',
    category: 'Marcenaria e Metal Pesado',
    score: '9.4',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Parafusadeira-Furadeira-12-13-mm-20-V-｜-DCD7771D2-BR-1.webp',
  },
  {
    id: 'deko-dkcd20id01',
    productId: 'DEKO Parafusadeira Furadeira de Impacto 3/8″ ｜ DKCD20ID01-5S3',
    shortName: 'Deko DKCD20ID01-5S3 (20V)',
    category: 'Custo-Benefício 2 Baterias',
    score: '9.0',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Parafusadeira-Furadeira-de-Impacto-38-｜-DKCD20ID01-5S3.webp',
  },
  {
    id: 'dewalt-dcd996',
    productId: 'Parafusadeira Furadeira Dcd996 20v',
    shortName: 'DeWalt DCD996 (Brushless 3 Velocidades)',
    category: 'Carga Máxima / 5,0 Ah',
    score: '9.9',
    thumbImage: '/images/blog/2/Kit Furadeira Dcd996 20v Brushless Com Carregador Dewalt.webp',
  },
  {
    id: 'vonder-pfv238',
    productId: 'VONDER Parafusadeira Furadeira a Bateria 20 V PFV 238 ｜ 60.01.238.000',
    shortName: 'Vonder PFV 238 (20V)',
    category: 'Iniciante com Maleta',
    score: '8.9',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Parafusadeira-Furadeira-a-Bateria-20-V-PFV-238-｜-60.01.238.000.webp',
  },
  {
    id: 'dca-adjz2050em',
    productId: 'DCA Furadeira e Parafusadeira a Bateria 1/2″ 20 V ｜ ADJZ2050EM',
    shortName: 'DCA ADJZ2050EM (20V Brushless)',
    category: 'Marcenaria e Montagem',
    score: '9.2',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Furadeira-e-Parafusadeira-a-Bateria-12-20-V-｜-ADJZ2050EM.webp',
  },
  {
    id: 'black-decker-bcd704c1',
    productId: 'BLACK+DECKER Parafusadeira Furadeira Impacto 3/8″ 20 V ｜ BCD704C1-BR',
    shortName: 'Black+Decker BCD704C1-BR (20V)',
    category: 'Reformas Residenciais',
    score: '9.0',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Parafusadeira-Furadeira-Impacto-38-20-V-｜-BCD704C1-BR.webp',
  },
  {
    id: 'black-decker-9036',
    productId: 'BLACK+DECKER Parafusadeira Angular 1/4″ 6,35 mm ｜ 9036-BR',
    shortName: 'Black+Decker 9036-BR (Angular 3,6V)',
    category: 'Cantos Estreitos (Apoio)',
    score: '8.6',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Parafusadeira-Angular-14-635-mm-｜-9036-BR.webp',
  },
];

const comparative20VRows = [
  {
    model: 'DeWalt DCD7781D2',
    motor: 'Brushless 20V (2x 2,0 Ah)',
    torque: '65 Nm',
    chuck: '13 mm (1/2")',
    impact: 'Sim (29.750 IPM)',
    rpm: '0–500 / 0–1.750',
  },
  {
    model: 'Stanley SCD711C2K',
    motor: 'Brushless 20V (2x 1,5 Ah)',
    torque: '50 Nm',
    chuck: '13 mm (1/2")',
    impact: 'Sim (25.500 BPM)',
    rpm: '0–400 / 0–1.500',
  },
  {
    model: 'Kit Stanley SCD711C1H-BR',
    motor: 'Brushless 20V (1x + 119 pçs)',
    torque: '50 Nm',
    chuck: '13 mm (1/2")',
    impact: 'Sim (25.500 IPM)',
    rpm: 'Até 1.500',
  },
  {
    model: 'DeWalt DCD7771D2-BR',
    motor: 'Brushless 20V (2x)',
    torque: '65 Nm',
    chuck: '13 mm (1/2")',
    impact: 'Não',
    rpm: '0–500 / 0–1.750',
  },
  {
    model: 'Deko DKCD20ID01-5S3',
    motor: '20V (2x 1,5 Ah)',
    torque: 'Médio / 2 marchas',
    chuck: '10 mm (3/8")',
    impact: 'Sim',
    rpm: '2 velocidades',
  },
  {
    model: 'DeWalt DCD996',
    motor: 'Brushless 20V (2x 5,0 Ah)',
    torque: '95 Nm',
    chuck: '13 mm (1/2")',
    impact: 'Sim (38.250 IPM)',
    rpm: '450–2.000 (3 marchas)',
  },
  {
    model: 'Vonder PFV 238',
    motor: '20V (com maleta)',
    torque: '18+1 posições',
    chuck: '10 mm (3/8")',
    impact: 'Não',
    rpm: 'Até 650',
  },
  {
    model: 'DCA ADJZ2050EM',
    motor: 'Brushless 20V (1x 2,0 Ah)',
    torque: '50 Nm (20+1)',
    chuck: '13 mm (1/2")',
    impact: 'Não / Furação',
    rpm: '2 velocidades',
  },
  {
    model: 'Black+Decker BCD704C1-BR',
    motor: '20V PowerConnect (1x)',
    torque: '11 posições',
    chuck: '10 mm (3/8")',
    impact: 'Sim',
    rpm: '360–1.400',
  },
  {
    model: 'Black+Decker 9036-BR',
    motor: '3,6V Angular (apoio)',
    torque: 'Leve',
    chuck: '6,35 mm (1/4")',
    impact: 'Não',
    rpm: '180',
  },
];

const faqItems = [
  {
    question: 'Qual a vantagem e a desvantagem de uma parafusadeira 20V?',
    paragraphs: [
      'A principal vantagem da plataforma 20V está na reserva de torque e na capacidade de puxar parafusos longos ou furar alvenaria sem travar o eixo.',
      'A desvantagem aparece no peso maior e no preço mais elevado frente às máquinas compactas de 12V.',
    ],
  },
  {
    question: 'Qual a diferença entre parafusadeira 12V e 20V?',
    paragraphs: [
      'Modelos de 12V são mais curtos e leves, ganhando vantagem dentro de armários e em montagens repetitivas de móveis.',
      'Já as máquinas de 20V suportam brocas maiores de 13 mm, madeira maciça e ritmo contínuo de obra sem perder rotação sob esforço.',
    ],
  },
  {
    question: 'O que caracteriza um modelo 20V realmente profissional?',
    paragraphs: [
      'Procure motor brushless sem escovas, mandril metálico de 1/2 polegada (13 mm), duas baterias de pelo menos 2,0 Ah e controle preciso de embreagem.',
      'Máquinas sem fio simples com mandril de 10 mm e bateria única de 1,5 Ah atendem melhor reformas eventuais do que uso diário intenso.',
    ],
  },
  {
    question: 'Parafusadeira 20V serve para madeiras duras e concreto?',
    paragraphs: [
      'Sim, em madeiras densas o torque acima de 50 Nm trabalha bem desde que você faça pré-furo com broca fina para evitar que o parafuso parta.',
      'Para paredes e reboco firme, confirme se o modelo escolhido traz função impacto; versões sem percussão não devem forçar alvenaria.',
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

interface Product20VBlockProps {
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

const Product20VBlock: React.FC<Product20VBlockProps> = ({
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

export const MelhorParafusadeira20V: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <div className="flex-grow">
        {/* Hero */}
        <section className="relative bg-[#1a1a1a] text-white py-16 md:py-24 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira/melhor parafusadeira 20V.webp"
            alt="Parafusadeira 20V sem fio em bancada de testes"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Plataforma 20V Sem Fio
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight tracking-tight text-white">
              As 10 Melhores Parafusadeiras 20V de 2026: Força, Torque e Bateria
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Comparamos opções de DeWalt, Stanley, Vonder, Deko, DCA e Black+Decker por torque em Nm, motor brushless, mandril de 13 mm e autonomia.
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
              Quando a fixação exige parafusos longos em madeira maciça ou furos repetidos em alvenaria e perfis metálicos, máquinas de 12V atingem o limite rápido e perdem giro sob carga.
            </p>
            <p className="leading-relaxed">
              Subir para a melhor parafusadeira 20V garante folga mecânica no{' '}
              <a href="/qual-o-melhor-torque-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                torque da máquina
              </a>{' '}
              e aceita brocas maiores em{' '}
              <a href="/qual-o-melhor-mandril-1-2-ou-3-8/" className="text-[#854d0e] font-semibold hover:underline">
                mandril de 1/2 polegada
              </a>{' '}
              sem depender de extensão elétrica.
            </p>
            <p className="leading-relaxed">
              Reunimos dez opções da faixa sem fio — incluindo kits profissionais com motor{' '}
              <a href="/o-que-e-uma-parafusadeira-brushless/" className="text-[#854d0e] font-semibold hover:underline">
                brushless sem escovas
              </a>
              , alternativas econômicas e uma angular compacta de apoio para cantos apertados.
            </p>
          </div>

          {/* Vitrine 3 Colunas Mobile */}
          <div className="mb-14 max-w-[850px] mx-auto bg-white p-3 rounded-2xl sm:p-6 border border-gray-200 shadow-sm">
            <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
              Lista das Melhores Parafusadeiras 20V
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
                  {showcase20VItems.map((item) => {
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

          {/* Tabela Comparativa Técnica (Information Gain) */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">Comparativo Técnico dos 10 Modelos</h2>
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
              Colocamos torque nominal, tamanho de mandril, presença de impacto e rotação lado a lado para evitar comprar máquina sem percussão quando o objetivo é furar parede.
            </p>
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-[#1a1a1a] text-white text-xs uppercase">
                  <tr>
                    <th className="p-3 font-bold">Modelo</th>
                    <th className="p-3 font-bold">Motor / Baterias</th>
                    <th className="p-3 font-bold">Torque</th>
                    <th className="p-3 font-bold">Mandril</th>
                    <th className="p-3 font-bold">Impacto</th>
                    <th className="p-3 font-bold">RPM</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  {comparative20VRows.map((row) => (
                    <tr key={row.model} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#1a1a1a] whitespace-nowrap">{row.model}</td>
                      <td className="p-3">{row.motor}</td>
                      <td className="p-3 font-semibold text-[#854d0e] whitespace-nowrap">{row.torque}</td>
                      <td className="p-3 whitespace-nowrap">{row.chuck}</td>
                      <td className="p-3 whitespace-nowrap">{row.impact}</td>
                      <td className="p-3 whitespace-nowrap">{row.rpm}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Análises Individuais dos 10 modelos */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-8">Análise Completa das 10 Opções</h2>

            <Product20VBlock
              id="dewalt-dcd7781d2"
              title="1. Melhor para Concreto e Obra Geral: DeWalt DCD7781D2"
              image="/images/blog/melhor-parafusadeira/Parafusadeira DeWalt DCD7781D2.webp"
              imageAlt="Parafusadeira e Furadeira de Impacto DeWalt DCD7781D2 20V"
              productId="parafusadeira-dewalt-dcd7781d2"
              paragraphs={[
                'A DeWalt DCD7781D2 entrega 65 Nm de torque com motor brushless de 20V, mantendo velocidade firme ao perfurar alvenaria, madeira maciça e perfis de aço.',
                'Suas duas marchas mecânicas (0–500 e 0–1.750 RPM) somam 22 posições de embreagem e até 29.750 impactos por minuto para buchas em parede.',
                'O kit ainda sai na frente por incluir duas baterias de 2,0 Ah, carregador bivolt, maleta e garantia de 36 meses da fabricante.',
                'Apenas em concreto estrutural armado de laje ela perde rendimento frente a um martelete SDS-Plus dedicado.',
              ]}
              pros={[
                'Motor brushless de 20V com 65 Nm reais no eixo',
                'Acompanha duas baterias de 2,0 Ah, carregador e maleta',
                'Mandril metálico de 13 mm (1/2") com aperto rápido',
                'Função impacto eficiente até 29.750 IPM',
              ]}
              cons={[
                'Investimento inicial mais alto que linhas domésticas',
                'Não substitui martelete pneumático em concreto muito denso',
              ]}
              idealFor="Profissionais de obra, instaladores e serralheiros que precisam de duas baterias para trabalhar sem pausas."
              avoidIf="Seu único serviço será montar móveis pequenos em MDF dentro de casa."
            />

            <Product20VBlock
              id="stanley-scd711c2k"
              title="2. STANLEY SCD711C2K (20V Brushless com 2 Baterias)"
              image="/images/blog/1/Furadeira e Parafusadeira de Impacto STANLEY SCD711C2K.webp"
              imageAlt="Stanley Parafusadeira Furadeira de Impacto SCD711C2K 20V"
              productId="STANLEY Parafusadeira Furadeira de Impacto 1/2″ 13 mm 20 V ｜ SCD711C2K"
              paragraphs={[
                'A Stanley SCD711C2K combina motor sem escovas de carvão, torque de 50 Nm e mandril de 13 mm com ótimo equilíbrio entre peso e custo na linha 20V.',
                'Com até 1.500 RPM e 25.500 batidas por minuto na função percussão, ela alterna facilmente entre aperto em marcenaria e furos em parede.',
                'O conjunto já traz duas baterias de 20V (1,5 Ah) que carregam em cerca de 70 minutos, evitando paradas longas na obra.',
                'Sente apenas falta de células de 2,0 Ah ou 4,0 Ah para quem faz furos muito pesados o dia inteiro.',
              ]}
              pros={[
                'Motor brushless eficiente com 50 Nm de força',
                'Duas baterias 20V, carregador rápido e maleta inclusos',
                'Mandril de 13 mm com iluminação LED na base',
                'Função impacto de 25.500 BPM para alvenaria',
              ]}
              cons={[
                'Baterias de 1,5 Ah descarregam antes das versões de 2,0 Ah',
                'Algumas variações do kit não trazem indicador de carga no corpo',
              ]}
              idealFor="Marceneiros, montadores de campo e entusiastas avançados que querem motor brushless 20V com custo menor que a DeWalt."
              avoidIf="Você exige torque extremo próximo de 90 Nm em vigas grossas."
            />

            <Product20VBlock
              id="stanley-scd711c1h"
              title="3. Kit STANLEY SCD711C1H-BR (Com 119 Acessórios e Caixa 19&quot;)"
              image="/images/blog/melhor-furadeira-e-parafusadeira/Parafusadeira-e-Furadeira-20V-STANLEY-SCD711C1H-BR.webp"
              imageAlt="Kit Parafusadeira e Furadeira 20V Stanley SCD711C1H-BR com 119 Acessórios"
              productId="Kit Parafusadeira e Furadeira 20V STANLEY SCD711C1H-BR"
              paragraphs={[
                'O kit Stanley SCD711C1H-BR traz a mesma base mecânica de 50 Nm, 1.500 RPM e mandril de 1/2 polegada, mas foca em entregar uma caixa completa pronta para uso.',
                'Além da máquina com 1,3 kg, o pacote inclui caixa organizadora de 19 polegadas e 119 acessórios entre bits, brocas, chaves e soquetes.',
                'É uma alternativa prática para quem está montando uma estação de trabalho do zero e não quer comprar cada item avulso.',
                'Fique atento apenas por acompanhar uma única bateria na caixa, pedindo compra futura de célula extra se o trabalho durar o turno inteiro.',
              ]}
              pros={[
                'Pacote muito completo com caixa de 19" e 119 peças',
                'Torque de 50 Nm com função impacto até 25.500 IPM',
                'Mandril de 13 mm e luz LED com boa visibilidade',
                'Peso equilibrado de 1,3 kg para a categoria 20V',
              ]}
              cons={[
                'Acompanha apenas uma bateria no pacote',
                'Preço mais alto por conta do kit de ferramentas manuais',
              ]}
              idealFor="Quem precisa equipar casa, oficina ou carro com máquina 20V e jogo amplo de acessórios numa só compra."
              avoidIf="Você já tem maletas de brocas e bits e prefere gastar menos levando duas baterias."
            />

            <BunnerDoMeio />

            <Product20VBlock
              id="dewalt-dcd7771d2"
              title="4. DeWalt DCD7771D2-BR (20V Sem Impacto para Marcenaria)"
              image="/images/blog/melhor-furadeira-e-parafusadeira/Parafusadeira-Furadeira-12-13-mm-20-V-｜-DCD7771D2-BR-1.webp"
              imageAlt="DeWalt Parafusadeira Furadeira DCD7771D2-BR 20V"
              productId="DEWALT Parafusadeira Furadeira 1/2″ 13 mm 20 V ｜ DCD7771D2-BR"
              paragraphs={[
                'A DeWalt DCD7771D2-BR repete o motor brushless de 65 Nm e 1.750 RPM da irmã DCD7781, mas retira o mecanismo de impacto para focar em madeira e metal.',
                'Sem o conjunto percutor no eixo, a frente fica ligeiramente mais compacta e oferece excelente concentricidade para furos limpos em marcenaria.',
                'O kit entrega duas baterias de 20V, carregador e maleta rígida para não interromper montagens longas.',
                'Só evite escolher este código se você precisar furar paredes de tijolo ou concreto com frequência.',
              ]}
              pros={[
                'Motor brushless forte de 65 Nm com ótima eficiência',
                'Mandril de 13 mm firme e duas baterias na caixa',
                'Boa ergonomia e luz LED para bancada de marcenaria',
                'Construção robusta de longa vida útil',
              ]}
              cons={[
                'Não possui função impacto para parede ou alvenaria',
                'Capacidade de furação especificada em madeira mais contida em kits básicos',
              ]}
              idealFor="Marceneiros, serralheiros e montadores de estruturas em madeira ou aço que já usam martelete à parte."
              avoidIf="Você quer uma máquina única que também fure paredes de concreto e tijolo."
            />

            <Product20VBlock
              id="deko-dkcd20id01"
              title="5. DEKO DKCD20ID01-5S3 (20V Impacto Custo-Benefício)"
              image="/images/blog/melhor-furadeira-e-parafusadeira/Parafusadeira-Furadeira-de-Impacto-38-｜-DKCD20ID01-5S3.webp"
              imageAlt="Deko Parafusadeira Furadeira de Impacto DKCD20ID01-5S3 20V"
              productId="DEKO Parafusadeira Furadeira de Impacto 3/8″ ｜ DKCD20ID01-5S3"
              paragraphs={[
                'A Deko DKCD20ID01-5S3 entra como opção acessível na faixa 20V trazendo função impacto, duas velocidades mecânicas e duas baterias de 1,5 Ah na maleta.',
                'Ela fura madeira, metal fino e alvenaria leve sem exigir o orçamento das marcas industriais, acompanhando ainda bits e brocas iniciais.',
                'Luz LED e indicador de carga completam o conjunto prático para reformas eventuais em casa.',
                'Em troca do preço baixo, o mandril de 10 mm (3/8") limita o uso de brocas de haste larga e não acompanha o ritmo de obras pesadas diárias.',
                <>
                  Para conhecer outros modelos da mesma fabricante em 12V e 20V, veja também nossa{' '}
                  <a href="/parafusadeira-deko-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                    análise da parafusadeira Deko
                  </a>
                  .
                </>,
              ]}
              pros={[
                'Preço competitivo já com duas baterias 20V inclusas',
                'Função impacto útil para tijolo e reboco comum',
                'Duas marchas mecânicas e LED frontal',
                'Acompanha maleta com acessórios básicos',
              ]}
              cons={[
                'Mandril de 10 mm limita brocas acima de 3/8"',
                'Não indicada para carga industrial contínua',
              ]}
              idealFor="Hobbistas e moradores que querem entrar nos 20V com duas baterias e função impacto pagando menos."
              avoidIf="Você trabalha profissionalmente em canteiros ou precisa de mandril de 13 mm."
            />

            <Product20VBlock
              id="dewalt-dcd996"
              title="6. DeWalt DCD996 Brushless (20V Carga Máxima com 3 Velocidades)"
              image="/images/blog/2/Kit Furadeira Dcd996 20v Brushless Com Carregador Dewalt.webp"
              imageAlt="Kit Furadeira e Parafusadeira DeWalt DCD996 20V Brushless"
              productId="Parafusadeira Furadeira Dcd996 20v"
              paragraphs={[
                'A DeWalt DCD996 pertence ao topo da linha XR para serviço pesado, unindo motor brushless de alta potência a uma transmissão metálica de três velocidades.',
                'Com até 2.000 RPM e 38.250 impactos por minuto, além de baterias robustas de 5,0 Ah em seus kits completos, ela puxa serras copo e parafusos estruturais sem vacilar.',
                'O mandril de 13 mm com travamento firme e o LED em três estágios transformam o trabalho em vigas e estruturas metálicas pesadas.',
                'Naturalmente, é a máquina mais cara e pesada desta lista, pensada para quem extrai força máxima no canteiro.',
              ]}
              pros={[
                'Caixa de transmissão metálica com 3 marchas mecânicas',
                'Impacto forte até 38.250 IPM e até 2.000 RPM',
                'Excelente autonomia em kits com baterias de alta capacidade',
                'Iluminação LED em 3 modos para ambientes sem luz',
              ]}
              cons={[
                'Preço alto para uso apenas residencial ocasional',
                'Peso elevado em fixações leves ou sobre a cabeça',
              ]}
              idealFor="Profissionais exigentes, carpinteiros estruturais, serralheiros e instaladores de porte pesado."
              avoidIf="Você procura uma ferramenta leve para montar armários de apartamento."
            />

            <Product20VBlock
              id="vonder-pfv238"
              title="7. VONDER PFV 238 (20V Para Uso Leve e Montagens)"
              image="/images/blog/melhor-furadeira-e-parafusadeira/Parafusadeira-Furadeira-a-Bateria-20-V-PFV-238-｜-60.01.238.000.webp"
              imageAlt="Vonder Parafusadeira Furadeira 20V PFV 238 com Maleta"
              productId="VONDER Parafusadeira Furadeira a Bateria 20 V PFV 238 ｜ 60.01.238.000"
              paragraphs={[
                'A Vonder PFV 238 oferece uma entrada simples na linha 20V com maleta organizada, carregador bivolt e 18 posições de torque mais posição de furação.',
                'O mandril de aperto rápido facilita trocas de brocas e bits em montagens de madeira e chapas finas dentro de casa.',
                'Sua rotação máxima de 650 RPM garante condução calma do parafuso para não danificar acabamentos delicados.',
                'Por outro lado, a ausência de impacto e o giro menor deixam claro que ela foi feita para manutenções leves, não para alvenaria dura.',
              ]}
              pros={[
                'Fácil de controlar em montagens residenciais de madeira',
                '18 níveis de ajuste de embreagem e carregador bivolt',
                'Acompanha maleta organizada com acessórios',
                'Rede nacional acessível da Vonder para assistência',
              ]}
              cons={[
                'Rotação limitada a 650 RPM reduz velocidade de furação',
                'Sem função impacto para parede e concreto',
              ]}
              idealFor="Iniciantes e hobbistas que querem um kit nacional organizado para madeira, MDF e reparos leves."
              avoidIf="Você precisa furar paredes com frequência ou busca alta rotação em metal."
            />

            <Product20VBlock
              id="dca-adjz2050em"
              title="8. DCA ADJZ2050EM (20V Brushless Mandril 1/2&quot;)"
              image="/images/blog/melhor-furadeira-e-parafusadeira/Furadeira-e-Parafusadeira-a-Bateria-12-20-V-｜-ADJZ2050EM.webp"
              imageAlt="DCA Furadeira e Parafusadeira 20V ADJZ2050EM"
              productId="DCA Furadeira e Parafusadeira a Bateria 1/2″ 20 V ｜ ADJZ2050EM"
              paragraphs={[
                'A DCA ADJZ2050EM aposta em motor brushless de 20V com mandril de 13 mm e ajuste de torque 20+1 para atender marceneiros e montadores que buscam bom custo.',
                'Ela fura até 32 mm em madeira e 13 mm em aço com resposta firme do gatilho e empunhadura confortável.',
                'Acompanha bateria de 2,0 Ah e carregador, entregando autonomia equilibrada para serviços médios em bancada ou instalação.',
                'Vale considerar que trazer apenas uma bateria no pacote pede recarga prévia antes de jornadas mais longas.',
              ]}
              pros={[
                'Motor brushless econômico com boa entrega de torque',
                'Mandril de 13 mm (1/2") com aperto rápido',
                '20+1 ajustes precisos de embreagem',
                'Corpo ergonômico bem balanceado',
              ]}
              cons={[
                'Vem com apenas 1 bateria de 2,0 Ah no kit padrão',
                'Assistência técnica menos difundida que DeWalt e Bosch',
              ]}
              idealFor="Marceneiros, montadores e instaladores que querem motor brushless e mandril 1/2 polegada pagando menos."
              avoidIf="Você depende de segunda bateria reserva já no kit inicial ou de autorizada em qualquer bairro."
            />

            <Product20VBlock
              id="black-decker-bcd704c1"
              title="9. BLACK+DECKER BCD704C1-BR (20V Impacto PowerConnect)"
              image="/images/blog/melhor-furadeira-e-parafusadeira/Parafusadeira-Furadeira-Impacto-38-20-V-｜-BCD704C1-BR.webp"
              imageAlt="Black+Decker Parafusadeira Furadeira Impacto 20V BCD704C1-BR"
              productId="BLACK+DECKER Parafusadeira Furadeira Impacto 3/8″ 20 V ｜ BCD704C1-BR"
              paragraphs={[
                'A Black+Decker BCD704C1-BR integra a plataforma PowerConnect de 20V com foco em reformas domésticas que pedem função impacto em tijolo e reboco.',
                'Com duas marchas mecânicas entre 360 e 1.400 RPM, 11 ajustes de torque e luz LED, oferece controle prático em madeira, drywall e alvenaria leve.',
                'Seu peso enxuto e a empunhadura emborrachada ajudam bastante em serviços acima da linha dos ombros dentro de casa.',
                'Apenas lembre que o mandril de 10 mm e a construção residencial não foram pensados para obras pesadas contínuas.',
              ]}
              pros={[
                'Compatível com a linha PowerConnect 20V da marca',
                'Traz função impacto e duas velocidades mecânicas',
                'Leve e confortável para uso doméstico em reformas',
                'Suporte técnico fácil nas principais cidades brasileiras',
              ]}
              cons={[
                'Não indicada para concreto estrutural intenso',
                'Mandril de 3/8" limita brocas maiores de 13 mm',
              ]}
              idealFor="Moradores e entusiastas que já têm ferramentas PowerConnect 20V ou buscam impacto leve confiável em casa."
              avoidIf="Você trabalha em obra civil pesada todo dia."
            />

            <Product20VBlock
              id="black-decker-9036"
              title="10. BLACK+DECKER Angular 9036-BR (3,6V de Apoio para Cantos)"
              image="/images/blog/melhor-furadeira-e-parafusadeira/Parafusadeira-Angular-14-635-mm-｜-9036-BR.webp"
              imageAlt="Black+Decker Parafusadeira Angular 9036-BR para espaços estreitos"
              productId="BLACK+DECKER Parafusadeira Angular 1/4″ 6,35 mm ｜ 9036-BR"
              paragraphs={[
                'Apesar de aparecer junto à lista como solução complementar, vale o alerta técnico: a Black+Decker 9036-BR funciona em 3,6V com 180 RPM, não em 20V.',
                'Seu papel na bancada é alcançar cantos internos de armários, gavetas e nichos onde uma parafusadeira grande de 20V simplesmente não cabe.',
                'A articulação em duas posições permite trabalhar reta como chave de fenda motorizada ou em formato pistola para apertos delicados.',
                'Use apenas como segunda ferramenta leve de precisão em casa ou eletrônicos, nunca esperando força para perfuração pesada.',
              ]}
              pros={[
                'Corpo articulado que entra em espaços impossíveis para máquinas 20V',
                'Leve e fácil de segurar com uma só mão',
                'Encaixe hexagonal 1/4" prático para bits comuns',
                'Excelente apoio para dobradiças e móveis estreitos',
              ]}
              cons={[
                'Voltagem de 3,6V e 180 RPM sem força para furos pesados',
                'Não substitui uma parafusadeira principal de 12V ou 20V',
              ]}
              idealFor="Quem já possui uma máquina principal e quer uma angular leve só para cantos apertados e eletrônicos."
              avoidIf="Você busca força 20V, torque alto ou capacidade de perfurar alvenaria e metal."
            />
          </section>

          {/* Cross-Sell */}
          <div className="my-16 p-6 md:p-8 bg-gray-100 rounded-2xl border border-gray-200">
            <h2 className="text-2xl font-bold text-center text-[#1a1a1a] mb-3">
              Acessórios Obrigatórios para Parafusadeiras 20V
            </h2>
            <p className="text-gray-700 text-center max-w-2xl mx-auto mb-8 leading-relaxed">
              Torque de 50 Nm a 95 Nm espanará pontas moles rapidamente; combine sua máquina com um{' '}
              <a href="/melhor-bits-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                jogo de bits resistentes
              </a>{' '}
              e{' '}
              <a href="/melhor-jogo-de-brocas/" className="text-[#854d0e] font-semibold hover:underline">
                brocas adequadas ao material
              </a>
              .
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow text-center flex flex-col items-center">
                <div className="h-24 flex items-center justify-center mb-4">
                  <img
                    src="/images/blog/melhor-furadeira/Jogo-de-Pontas-para-Parafusar-Impact-Control-25-mm-8-Pecas-｜-2-608-522-323.webp"
                    alt="Bosch Impact Control 8 Peças"
                    width={200}
                    height={200}
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  Aço S2 Alto Torque
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Bits Bosch Impact Control</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Zona de torção preparada para aguentar máquinas 20V sem partir a ponta.
                </p>
                <a
                  href={products['BOSCH Jogo de Pontas para Parafusar Impact Control 25 mm 8 Peças ｜ 2 608 522 323']?.link || '#'}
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
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Jogo de Brocas Mistas Bosch</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Brocas de aço rápido, vídea e três pontas para aproveitar o mandril 1/2&quot;.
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
                  Segurança na Obra
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Óculos de Proteção Incolor</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Protege os olhos contra cavacos de metal e pó de alvenaria sob impacto.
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

          {/* Guia de Compra */}
          <section className="mt-16 pt-12 border-t border-gray-200 space-y-10">
            <div>
              <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6">Benefícios de uma boa parafusadeira 20V</h2>
              <img
                src="/images/blog/melhor-furadeira-e-parafusadeira/Beneficios-de-uma-boa-parafusadeira-de-20V.webp"
                alt="Benefícios práticos de uma parafusadeira 20V na bancada"
                width={800}
                height={533}
                className="w-full max-w-3xl mx-auto rounded-xl shadow-sm my-6 object-cover aspect-[3/2]"
                loading="lazy"
              />
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Uma máquina 20V bem equilibrada substitui horas de esforço manual por segundos de fixação precisa, sem depender de extensões perto da escada ou do telhado.
                </p>
                <p className="leading-relaxed">
                  O anel de torque variável impede que parafusos atravessem chapas finas, enquanto a luz LED ilumina cantos sombreados dentro de armários e estruturas.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">Tipos de parafusadeiras</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Modelos compactos de 3,6V a 12V priorizam leveza para montagens rápidas e nichos apertados de marcenaria.
                </p>
                <p className="leading-relaxed">
                  Já as versões 20V de dupla função — furadeira e parafusadeira com impacto — reúnem controle de embreagem para móveis e percussão para tijolo e alvenaria.
                </p>
                <p className="leading-relaxed">
                  Se quiser comparar quando compensa ficar nos 12V ou pular direto para 20V, veja nosso comparativo completo de{' '}
                  <a href="/qual-a-melhor-parafusadeira-12v-ou-20v/" className="text-[#854d0e] font-semibold hover:underline">
                    12V ou 20V
                  </a>{' '}
                  e também a lista geral de{' '}
                  <a href="/melhor-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    melhor parafusadeira
                  </a>
                  .
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">Como Escolher a Melhor Parafusadeira 20V</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Priorize mandril metálico de 1/2 polegada (13 mm) caso pretenda usar brocas largas ou serras copo em madeira e metal.
                </p>
                <p className="leading-relaxed">
                  Verifique também se o kit inclui duas baterias de íons de lítio e carregador rápido para não parar o serviço no meio da tarde.
                </p>
                <p className="leading-relaxed">
                  Para trabalho profissional frequente, motores brushless a partir de 50 Nm e duas velocidades mecânicas entregam durabilidade muito superior.
                </p>
              </div>
            </div>
          </section>

          {/* Erros Comuns + Dica Prática do Especialista */}
          <section className="mt-14 space-y-8">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2.5">
                <AlertTriangleIcon className="w-6 h-6 text-[#854d0e] shrink-0" />
                <span>Erros Comuns ao Trabalhar com Máquinas 20V</span>
              </h2>
              <ul className="space-y-3 text-gray-700 text-sm sm:text-base">
                <li className="flex items-start gap-2.5">
                  <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>
                    Apertar parafusos em MDF usando modo furação em vez de regular a embreagem faz a cabeça afundar na chapa.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>
                    Comprar modelo sem impacto como a DCD7771 ou PFV 238 esperando perfurar paredes duras todo fim de semana.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>
                    Usar bits comuns de ferro mole em torque acima de 60 Nm estilhaça a ponta logo nos primeiros parafusos.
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
                    Ao segurar uma 20V de 65 Nm ou 95 Nm em furos com serra copo, use sempre a empunhadura auxiliar quando incluída e trave bem o pulso para não sofrer tranco se a broca morder um nó na madeira.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Para alternar sem pausa na obra, kits com duas baterias como DeWalt DCD7781D2 ou Stanley SCD711C2K economizam tempo real frente a kits com célula única.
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
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-8 text-center">Perguntas Frequentes sobre Parafusadeiras 20V</h2>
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
              Conclusão: Qual Parafusadeira 20V Escolher?
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Para força máxima em canteiro pesado e serras copo grandes, a DeWalt DCD996 domina pela transmissão de três marchas, enquanto a DeWalt DCD7781D2 entrega o melhor equilíbrio diário com 65 Nm e duas baterias.
              </p>
              <p className="leading-relaxed">
                Se você quer tecnologia 20V gastando um pouco menos, confira nossa análise completa sobre{' '}
                <a href="/parafusadeira-stanley-e-boa/" className="text-[#FFD700] font-semibold hover:underline">
                  parafusadeira Stanley
                </a>
                , onde avaliamos a SCD711C2K (com duas baterias) e o kit SCD711C1H-BR (com 119 acessórios).
              </p>
              <p className="leading-relaxed">
                Para economizar em reformas residenciais ocasionais, avalie a Deko DKCD20ID01-5S3 com impacto ou a Vonder PFV 238 apenas em madeira.
              </p>
            </div>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};

export default MelhorParafusadeira20V;
