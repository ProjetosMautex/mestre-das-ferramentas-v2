import React, { useState } from 'react';
import { products } from '../data/products';
import { AffiliateCard } from './AffiliateCard';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface ShowcaseItem {
  id: string;
  productId: keyof typeof products;
  shortName: string;
  category: string;
  score: string;
  thumbImage: string;
}

const showcaseItems: ShowcaseItem[] = [
  {
    id: 'bosch-gsb-185-li',
    productId: 'parafusadeira-bosch-gsb-185-li',
    shortName: 'Bosch GSB 185-LI (Kit 300 Peças)',
    category: 'Profissional Brushless 18V',
    score: '9.8',
    thumbImage: '/images/blog/melhor-parafusadeira/Bosch GSB 185-LI e Kit 300 Pecas-thumb.webp',
  },
  {
    id: 'dewalt-dcd7781d2',
    productId: 'parafusadeira-dewalt-dcd7781d2',
    shortName: 'DeWalt DCD7781D2 (2 Baterias 20V)',
    category: 'Obra Pesada 65 Nm',
    score: '9.7',
    thumbImage: '/images/blog/melhor-parafusadeira/Parafusadeira DeWalt DCD7781D2-thumb.webp',
  },
  {
    id: 'makita-hp333dwye',
    productId: 'Furadeira Parafusadeira Impacto 12v 2bat Hp333dwye Makita',
    shortName: 'Makita HP333DWYE 12V (2 Baterias)',
    category: 'Compacta com Impacto',
    score: '9.5',
    thumbImage: '/images/blog/2/Furadeira Parafusadeira Impacto 12v 2bat Hp333dwye Makita.webp',
  },
  {
    id: 'wap-bpf-12k3',
    productId: 'parafusadeira-wap-bpf-12k3',
    shortName: 'WAP BPF 12K3',
    category: 'Montagem Doméstica',
    score: '9.1',
    thumbImage: '/images/blog/melhor-parafusadeira/Parafusadeira WAP BPF 12K3-thumb.webp',
  },
  {
    id: 'bosch-gsr-7-14-e',
    productId: 'bosch-gsr-7-14-e-400w',
    shortName: 'Bosch GSR 7-14 E 400W (Com Cabo)',
    category: 'Marcenaria Contínua',
    score: '9.3',
    thumbImage: '/images/blog/melhor-parafusadeira/Bosch GSR 7-14 E 400W-thumb.webp',
  },
  {
    id: 'bosch-gsr-1000',
    productId: 'parafusadeira-bosch-gsr-1000',
    shortName: 'Bosch GSR 1000 Smart',
    category: 'Kit 340 Acessórios 12V',
    score: '9.2',
    thumbImage: '/images/blog/melhor-parafusadeira/Parafusadeira Furadeira Bosch GSR 1000-thumb.webp',
  },
  {
    id: 'vonder-pfv-012i',
    productId: 'parafusadeira-vonder-pfv-012i',
    shortName: 'Vonder PFV 012I 12V',
    category: '3 em 1 Compacta',
    score: '9.0',
    thumbImage: '/images/blog/melhor-furadeira/ParafusadeiraFuradeira-de-Impacto-a-Bateria-12-V-PFV-120I-thumb.webp',
  },
  {
    id: 'wap-k21-id01',
    productId: 'WAP K21 ID01',
    shortName: 'WAP K21 ID01 (21V)',
    category: 'Força 60 Nm Mandril 1/2"',
    score: '9.1',
    thumbImage: '/images/blog/melhor-parafusadeira/WAP K21 ID01.webp',
  },
  {
    id: 'bosch-gsr-120-li',
    productId: 'Parafusadeira Furadeira Bosch GSR 120-LI',
    shortName: 'Bosch GSR 120-LI 12V',
    category: 'Leve para Marcenaria',
    score: '9.3',
    thumbImage: '/images/blog/1/Bosch ｜ Parafusadeira Furadeira 12 V ｜ GSB 120-LI.webp',
  },
  {
    id: 'wap-k21-id02',
    productId: 'Parafusadeira Furadeira de Impacto WAP K21 ID02',
    shortName: 'WAP K21 ID02 (21V)',
    category: 'Reformas e Custo-Benefício',
    score: '8.9',
    thumbImage: '/images/blog/1/Parafusadeira Furadeira de Impacto WAP K21 ID02.webp',
  },
];

const comparativeRows = [
  {
    model: 'Bosch GSB 185-LI',
    power: '18V Brushless (1x 2,0 Ah)',
    torque: '60 Nm',
    chuck: '13 mm (1/2")',
    impact: 'Sim (27.000 IPM)',
    weight: '1,3 kg',
  },
  {
    model: 'DeWalt DCD7781D2',
    power: '20V Brushless (2x 2,0 Ah)',
    torque: '65 Nm',
    chuck: '13 mm (1/2")',
    impact: 'Sim (29.750 IPM)',
    weight: '1,3 kg',
  },
  {
    model: 'Makita HP333DWYE',
    power: '12V CXT (2x 1,5 Ah)',
    torque: '30 Nm',
    chuck: '10 mm (3/8")',
    impact: 'Sim (25.500 IPM)',
    weight: '1,1 kg',
  },
  {
    model: 'WAP BPF 12K3',
    power: '12V Lítio (1,3 Ah)',
    torque: '17 Nm',
    chuck: '10 mm (3/8")',
    impact: 'Não',
    weight: '1,1 kg',
  },
  {
    model: 'Bosch GSR 7-14 E',
    power: '400W (Cabo 4 m)',
    torque: '10,3 Nm',
    chuck: '10 mm (3/8")',
    impact: 'Não',
    weight: '1,6 kg',
  },
  {
    model: 'Bosch GSR 1000 Smart',
    power: '12V Interna (1,5 Ah)',
    torque: '15 Nm',
    chuck: '6 mm (1/4")',
    impact: 'Não',
    weight: '0,9 kg',
  },
  {
    model: 'Vonder PFV 012I',
    power: '12V Lítio (1,3 Ah)',
    torque: '30 Nm',
    chuck: '10 mm (3/8")',
    impact: 'Sim',
    weight: '1,09 kg',
  },
  {
    model: 'WAP K21 ID01',
    power: '21V Lítio (2,0 Ah)',
    torque: '60 Nm',
    chuck: '13 mm (1/2")',
    impact: 'Sim',
    weight: '1,2 kg',
  },
  {
    model: 'Bosch GSR 120-LI',
    power: '12V Lítio (2,0 Ah)',
    torque: '30 Nm',
    chuck: '10 mm (3/8")',
    impact: 'Não',
    weight: '0,8 kg',
  },
  {
    model: 'WAP K21 ID02',
    power: '21V Lítio (2,0 Ah)',
    torque: '45 Nm',
    chuck: '10 mm (3/8")',
    impact: 'Sim',
    weight: '1,1 kg',
  },
];

const faqItems = [
  {
    question: 'Qual a Diferença entre Furadeira e Parafusadeira?',
    paragraphs: [
      'Embora muitos usuários tratem os termos como sinônimos, cada máquina resolve uma etapa oposta na bancada.',
      'A furadeira prioriza o giro contínuo em alta rotação para remover material e abrir furos limpos em superfícies rígidas.',
      'Já a parafusadeira entrega controle de torque escalonado por embreagem para fixar sem espanar a cabeça do parafuso nem afundar o acabamento.',
      'Hoje o mercado reúne as duas funções em máquinas híbridas que economizam espaço na maleta e atendem da marcenaria fina aos reparos de alvenaria.',
    ],
  },
  {
    question: 'Como Manter Minha Furadeira e Parafusadeira em Bom Estado?',
    paragraphs: [
      'O acúmulo de serragem e pó de tijolo nas aberturas de ventilação força o motor e acelera o superaquecimento interno.',
      'Use um pincel de cerdas macias ou soprador após cada serviço para manter os dutos livres.',
      'Aplique spray desengripante com moderação no mandril quando notar resistência ao abrir as castanhas.',
      'Guarde as baterias de lítio com cerca de meia carga em local seco e longe do sol para preservar a química das células.',
    ],
  },
  {
    question: 'A Furadeira e Parafusadeira Precisa de Manutenção Frequente?',
    paragraphs: [
      'Em uso doméstico ou marcenaria leve, limpar o corpo da máquina e manter os contatos da bateria secos já resolve.',
      'Em ritmo diário de obra, o pó abrasivo entra na carcaça e desgasta a graxa das engrenagens com muito mais rapidez.',
      'Nesses casos pesados, uma revisão anual em assistência autorizada verifica as escovas de carvão dos modelos convencionais e evita queima de induzido.',
    ],
  },
  {
    question: 'É Normal a Furadeira e Parafusadeira Travar em Alguns Materiais?',
    paragraphs: [
      'Sim, em modelos mais novos o corte repentino costuma ser o sistema eletrônico de proteção agindo contra sobrecarga.',
      'Esse bloqueio evita a queima da bobina e reduz o risco de torção no pulso quando a broca morde uma vergalhão ou nó na madeira.',
      'Ao sentir o travamento, solte o gatilho na hora, confira o fio da broca e ajuste o anel de torque ou mude para a marcha de maior força.',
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

interface ProductBlockProps {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  paragraphs: React.ReactNode[];
  pros: string[];
  cons: string[];
  idealFor: string;
  avoidIf: string;
  productId: keyof typeof products;
  extraContent?: React.ReactNode;
}

const ProductReviewBlock: React.FC<ProductBlockProps> = ({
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
  extraContent,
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

    {extraContent}
  </div>
);

export const MelhorFuradeiraParafusadeira: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <div className="flex-grow">
        <section className="relative bg-[#1a1a1a] text-white py-16 md:py-24 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira-e-parafusadeira/melhor-furadeira-e-parafusadeira.webp"
            alt="Bancada de testes com furadeira e parafusadeira sem fio"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Guia Técnico de Bancada
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight tracking-tight text-white">
              Qual a Melhor Furadeira e Parafusadeira de 2026? Top 10 da Bancada
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Comparamos dez modelos de Bosch, DeWalt, Makita, WAP e Vonder pelo torque real em Nm, tamanho do mandril e fôlego de bateria.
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
          <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-12">
            <p className="leading-relaxed">
              Na hora de montar um armário de MDF ou abrir bucha de 8 mm em bloco estrutural, a escolha da máquina define se o serviço flui ou se o motor trava no meio do furo.
            </p>
            <p className="leading-relaxed">
              Quem compra olhando apenas para o preço ou para a voltagem na caixa costuma errar no{' '}
              <a href="/qual-o-melhor-mandril-1-2-ou-3-8/" className="text-[#854d0e] font-semibold hover:underline">
                tamanho do mandril
              </a>{' '}
              e na ausência de percussão para alvenaria.
            </p>
            <p className="leading-relaxed">
              Para encontrar a melhor furadeira e parafusadeira para a sua rotina, avaliamos dez opções entre 12V, 18V, 20V, 21V e modelo com cabo de força.
            </p>
            <p className="leading-relaxed">
              Se você ainda fica em dúvida entre máquina dedicada para fixação ou perfuração pura, confira também nossa comparação direta sobre a{' '}
              <a href="/qual-a-diferenca-entre-parafusadeira-e-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                diferença entre parafusadeira e furadeira
              </a>
              .
            </p>
          </div>

          {/* Vitrine / Tabela Resumo (3 colunas no mobile, 5 no desktop) */}
          <div className="mb-14 max-w-[850px] mx-auto bg-white p-3 rounded-2xl sm:p-6 border border-gray-200 shadow-sm">
            <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
              Resumo Rápido: 10 Melhores Opções Analisadas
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
                  {showcaseItems.map((item) => {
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

          {/* Seção Editorial + Tabela Comparativa Técnica (Information Gain) */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">
              Quais são os destaques em furadeira e parafusadeira?
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-8">
              <p className="leading-relaxed">
                O avanço dos motores sem escovas tornou os equipamentos a bateria muito mais econômicos em energia e resistentes ao uso contínuo.
              </p>
              <p className="leading-relaxed">
                Ao mesmo tempo, linhas compactas de 12V continuam imbatíveis dentro de nichos de armários onde uma máquina de 20V simplesmente não entra.
              </p>
              <p className="leading-relaxed">
                A tabela abaixo coloca lado a lado os dados mecânicos das dez máquinas avaliadas para você filtrar rápido por{' '}
                <a href="/qual-o-melhor-torque-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  torque em Nm
                </a>{' '}
                e capacidade do mandril.
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-[#1a1a1a] text-white text-xs uppercase">
                  <tr>
                    <th className="p-3 font-bold">Modelo</th>
                    <th className="p-3 font-bold">Alimentação / Motor</th>
                    <th className="p-3 font-bold">Torque Máx.</th>
                    <th className="p-3 font-bold">Mandril</th>
                    <th className="p-3 font-bold">Impacto</th>
                    <th className="p-3 font-bold">Peso</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  {comparativeRows.map((row) => (
                    <tr key={row.model} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#1a1a1a] whitespace-nowrap">{row.model}</td>
                      <td className="p-3">{row.power}</td>
                      <td className="p-3 font-semibold text-[#854d0e] whitespace-nowrap">{row.torque}</td>
                      <td className="p-3 whitespace-nowrap">{row.chuck}</td>
                      <td className="p-3 whitespace-nowrap">{row.impact}</td>
                      <td className="p-3 whitespace-nowrap">{row.weight}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Categoria Profissional */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">Modelos Profissionais para Trabalho Pesado</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-10">
              <p className="leading-relaxed">
                Quando a rotina exige furos repetidos em alvenaria, madeira maciça ou perfis metálicos, modelos de entrada esquentam cedo e perdem giro sob carga.
              </p>
              <p className="leading-relaxed">
                As duas máquinas desta faixa entregam caixa de redução reforçada, mandril metálico de 13 mm e motor{' '}
                <a href="/o-que-e-uma-parafusadeira-brushless/" className="text-[#854d0e] font-semibold hover:underline">
                  brushless sem escovas de carvão
                </a>
                .
              </p>
            </div>

            <ProductReviewBlock
              id="bosch-gsb-185-li"
              title="1. Bosch GSB 185-LI (18V Brushless com Kit 300 Peças)"
              image="/images/blog/melhor-parafusadeira/Bosch GSB 185-LI e Kit 300 Pecas.webp"
              imageAlt="Furadeira e Parafusadeira de Impacto Bosch GSB 185-LI com Kit de 300 Peças"
              productId="parafusadeira-bosch-gsb-185-li"
              paragraphs={[
                'A Bosch GSB 185-LI resolve duas dores de uma só vez: entrega 60 Nm de torque em um corpo compacto de 18V e já chega com um conjunto de 300 acessórios prontos para obra.',
                'Seu motor sem escovas aproveita melhor cada ciclo de carga da bateria de 2,0 Ah, mantendo velocidade firme tanto ao puxar parafusos longos em caibro quanto em furos de bucha na parede.',
                'Por outro lado, quem enfrenta turno inteiro longe de tomadas vai sentir falta de uma segunda bateria reserva dentro da maleta.',
                'Ainda assim, o mandril metálico de 13 mm e o comprimento reduzido da cabeça facilitam muito o trabalho dentro de nichos estreitos.',
              ]}
              pros={[
                'Motor brushless de alta eficiência e menor aquecimento',
                'Acompanha estojo completo com 300 peças entre brocas, bits e buchas',
                'Mandril metálico de 13 mm com excelente fixação',
                'Corpo curto que facilita manobras em vãos apertados',
              ]}
              cons={[
                'Vem com apenas uma bateria de 2,0 Ah no kit de entrada',
                'Exige recarga intermediária em jornadas contínuas na obra',
              ]}
              idealFor="Instaladores, marceneiros e profissionais que precisam de 18V forte já com kit completo para sair trabalhando no mesmo dia."
              avoidIf="Você passa oito horas seguidas furando concreto longe da rede elétrica sem bateria extra de reserva."
              extraContent={
                <div className="mt-6 bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                  <h4 className="text-lg font-bold text-[#1a1a1a] mb-3">Especificações Técnicas da Bosch GSB 185-LI</h4>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Confira os limites nominais de torque, rotação, percussão e diâmetro de corte registrados na ficha técnica oficial deste modelo.
                  </p>
                  <table className="w-full text-left border-collapse text-sm">
                    <tbody>
                      <tr className="border-b border-gray-200">
                        <td className="py-2.5 font-bold text-gray-900 w-1/3">Tecnologia do Motor</td>
                        <td className="py-2.5 text-gray-700">Brushless (Sem escovas de carvão)</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="py-2.5 font-bold text-gray-900">Torque Máximo</td>
                        <td className="py-2.5 text-gray-700">60 Nm</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="py-2.5 font-bold text-gray-900">Velocidade de Giro</td>
                        <td className="py-2.5 text-gray-700">Até 1.900 RPM</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="py-2.5 font-bold text-gray-900">Cadência de Impacto</td>
                        <td className="py-2.5 text-gray-700">Até 27.000 IPM</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="py-2.5 font-bold text-gray-900">Composição do Kit</td>
                        <td className="py-2.5 text-gray-700">1 bateria 18V 2,0 Ah, carregador, maleta e 300 acessórios</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 font-bold text-gray-900">Capacidade de Furação</td>
                        <td className="py-2.5 text-gray-700">35 mm (Madeira) / 10 mm (Metal) / 10 mm (Alvenaria)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              }
            />

            <ProductReviewBlock
              id="dewalt-dcd7781d2"
              title="2. DeWalt DCD7781D2 (20V Brushless com 2 Baterias)"
              image="/images/blog/melhor-parafusadeira/Parafusadeira DeWalt DCD7781D2.webp"
              imageAlt="Parafusadeira e Furadeira de Impacto DeWalt DCD7781D2 20V"
              productId="parafusadeira-dewalt-dcd7781d2"
              paragraphs={[
                'A DeWalt DCD7781D2 sobe um degrau em força bruta dentro da linha 20V MAX, entregando 65 Nm de torque e até 29.750 impactos por minuto na função martelete leve.',
                'Seu grande trunfo em relação à concorrente direta está no pacote de fábrica com duas baterias de 2,0 Ah, eliminando paradas enquanto uma célula recarrega na tomada.',
                'Na prática, ela atravessa vigas de madeira dura, chapas metálicas e alvenaria sem perder cadência nem exigir pressão exagerada do operador.',
                'Os únicos pontos de atenção são o peso na mão em serviços prolongados acima da cabeça e a garantia inicial mais enxuta quando não há cadastro promocional estendido.',
              ]}
              pros={[
                'Torque elevado de 65 Nm com motor brushless',
                'Vem com 2 baterias de 2,0 Ah, carregador bivolt e maleta',
                'Alta cadência de 29.750 IPM para perfuração em alvenaria',
                'Mandril de aperto rápido de 13 mm bem robusto',
              ]}
              cons={[
                'Peso cansa o antebraço em fixações contínuas no teto',
                'Preço mais alto que kits de entrada com bateria única',
              ]}
              idealFor="Profissionais de obra, serralheria leve e marcenaria pesada que não podem parar o serviço para esperar bateria carregar."
              avoidIf="Seu foco é apenas montar móveis leves dentro de casa ou trabalhar horas com a máquina erguida no teto."
            />
          </section>

          {/* Categoria Custo-Benefício */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">Modelos Custo-Benefício para Casa e Oficina</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-10">
              <p className="leading-relaxed">
                Nem toda bancada precisa de 65 Nm para puxar parafuso de 35 mm em MDF ou furar parede de tijolo comum no fim de semana.
              </p>
              <p className="leading-relaxed">
                Nesta faixa você encontra máquinas mais leves no pulso e com ótimo equilíbrio financeiro, incluindo opções listadas em nossa seleção de{' '}
                <a href="/melhor-parafusadeira-custo-beneficio/" className="text-[#854d0e] font-semibold hover:underline">
                  parafusadeira custo-benefício
                </a>
                .
              </p>
            </div>

            <ProductReviewBlock
              id="makita-hp333dwye"
              title="3. Makita HP333DWYE 12V (2 Baterias CXT)"
              image="/images/blog/2/Furadeira Parafusadeira Impacto 12v 2bat Hp333dwye Makita.webp"
              imageAlt="Furadeira Parafusadeira de Impacto Makita HP333DWYE 12V com 2 Baterias"
              productId="Furadeira Parafusadeira Impacto 12v 2bat Hp333dwye Makita"
              paragraphs={[
                'A Makita HP333DWYE acerta em cheio quem precisa de máquina compacta de 12V sem abrir mão do modo impacto para buchas ocasionais na parede.',
                'Com apenas 1,1 kg e empunhadura emborrachada bem equilibrada, ela reduz a fadiga no pulso em montagens longas de móveis planejados.',
                'O kit entrega duas baterias CXT deslizantes, permitindo alternar a carga sem interromper a instalação de portas, dobradiças ou prateleiras.',
                'Vale lembrar que o mandril de 10 mm e os 30 Nm de torque são pensados para marcenaria e alvenaria comum, não para concreto estrutural pesado.',
              ]}
              pros={[
                'Acompanha 2 baterias 12V CXT e maleta rígida',
                'Peso enxuto de 1,1 kg com ótima pegada emborrachada',
                '20 níveis precisos de torque mais função impacto',
                'Excelente durabilidade de rolamentos e engrenagens',
              ]}
              cons={[
                'Mandril limitado a brocas de até 10 mm',
                'Não substitui martelete nem máquinas 18V em concreto duro',
              ]}
              idealFor="Montadores de móveis, marceneiros e usuários exigentes que querem leveza 12V com duas baterias e modo impacto."
              avoidIf="Você precisa usar brocas de 13 mm ou encarar colunas de concreto maciço com frequência."
            />

            <BunnerDoMeio />

            <ProductReviewBlock
              id="wap-bpf-12k3"
              title="4. WAP BPF 12K3 (12V com Maleta e Kit)"
              image="/images/blog/melhor-parafusadeira/Parafusadeira WAP BPF 12K3.webp"
              imageAlt="Parafusadeira e Furadeira WAP BPF 12K3 12V com Maleta"
              productId="parafusadeira-wap-bpf-12k3"
              paragraphs={[
                'A WAP BPF 12K3 é uma porta de entrada bem acertada para quem mora em apartamento e quer resolver montagens e ajustes simples sem gastar muito.',
                'Com 1,1 kg e 18 posições de embreagem mais uma posição de furação, ela evita que o iniciante afunde ou espane parafusos em chapas finas de MDF.',
                'O pacote inclui maleta, bits e brocas básicas, o que ajuda bastante quem ainda está montando a primeira caixa de ferramentas.',
                'Por outro lado, ela não traz função impacto e leva de 3 a 5 horas para completar a recarga, pedindo planejamento antes de um projeto maior.',
              ]}
              pros={[
                'Preço acessível já com maleta e acessórios inclusos',
                '18 níveis de ajuste que protegem móveis delicados',
                'Corpo leve de 1,1 kg fácil de manusear',
                'Boa ergonomia para reparos eventuais em casa',
              ]}
              cons={[
                'Não possui função impacto para parede rígida',
                'Recarga lenta entre 3 e 5 horas',
              ]}
              idealFor="Quem busca a primeira máquina leve e barata para montar móveis, instalar cortinas e fazer reparos leves em madeira."
              avoidIf="Você pretende furar paredes de tijolo duro ou precisa de recarga rápida durante o trabalho."
            />

            <ProductReviewBlock
              id="bosch-gsr-7-14-e"
              title="5. Bosch GSR 7-14 E 400W (Alimentação por Cabo)"
              image="/images/blog/melhor-parafusadeira/Bosch GSR 7-14 E 400W.webp"
              imageAlt="Furadeira e Parafusadeira com Cabo Bosch GSR 7-14 E 400W"
              productId="bosch-gsr-7-14-e-400w"
              paragraphs={[
                'Para quem trabalha fixo em bancada de marcenaria ou oficina, depender de recarga de bateria pode atrasar a produção em dias corridos.',
                'A Bosch GSR 7-14 E entra exatamente nesse ponto com 400W ligados direto na tomada, duas velocidades mecânicas e cabo longo de 4 metros.',
                'Sua embreagem de 24 mais 1 posições oferece controle fino incomum em máquinas com fio, evitando espanar parafusos ao fechar gavetas e dobradiças.',
                'Como não possui percussão, ela foca exclusivamente em madeira, chapas metálicas e montagens repetitivas com força constante do início ao fim do turno.',
              ]}
              pros={[
                'Potência contínua de 400W sem esperar bateria carregar',
                'Cabo de 4 metros com ótima liberdade na bancada',
                '24 ajustes de torque mais embreagem de segurança',
                'Duas velocidades mecânicas e mandril sem chave',
              ]}
              cons={[
                'Exige tomada por perto ou extensão elétrica',
                'Não fura concreto nem alvenaria estrutural',
              ]}
              idealFor="Marceneiros de bancada fixa, montadores em oficina e quem não quer lidar com substituição de baterias ao longo dos anos."
              avoidIf="Você trabalha em locais sem energia elétrica, sobre escadas ou precisa furar paredes com frequência."
            />

            <ProductReviewBlock
              id="bosch-gsr-1000"
              title="6. Bosch GSR 1000 Smart (12V com 340 Acessórios)"
              image="/images/blog/melhor-parafusadeira/Parafusadeira Furadeira Bosch GSR 1000.webp"
              imageAlt="Parafusadeira Furadeira Bosch GSR 1000 Smart com Maleta e Acessórios"
              productId="parafusadeira-bosch-gsr-1000"
              paragraphs={[
                'A Bosch GSR 1000 Smart aposta na praticidade máxima para reparos domésticos e montagens rápidas com foco em leveza e carregamento veloz.',
                'Em versões de kit estendido, o conjunto entrega centenas de bits, brocas, buchas e parafusos que resolvem quase toda emergência dentro de casa.',
                'A bateria interna carrega em cerca de uma hora e segura até 600 parafusamentos em madeira macia, além de trazer luz LED útil dentro de armários.',
                'Em contrapartida, o mandril limitado a 6 mm e o torque máximo de 15 Nm deixam claro que ela não foi feita para brocas largas nem alvenaria densa.',
              ]}
              pros={[
                'Carregamento rápido em cerca de 1 hora',
                'Peso muito baixo que cansa pouco em montagens longas',
                'Luz LED frontal e indicador de carga no corpo',
                'Kit completo que evita compras extras de buchas e pontas',
              ]}
              cons={[
                'Mandril limitado a hastes de até 6 mm',
                'Sem ajuste escalonado por anel de torque nem modo impacto',
              ]}
              idealFor="Apartamentos, reparos domésticos rápidos, eletrônica, artesanato e montagens leves em pinus ou MDF."
              avoidIf="Você usa brocas de 8 mm ou 10 mm com frequência ou precisa furar tijolo e concreto."
            />

            <ProductReviewBlock
              id="vonder-pfv-012i"
              title="7. Vonder PFV 012I 12V (Com Impacto e Kit)"
              image="/images/blog/melhor-parafusadeira/Parafusadeira Furadeira Vonder Pfv 012i 12 V.webp"
              imageAlt="Parafusadeira e Furadeira de Impacto Vonder PFV 012I 12V"
              productId="parafusadeira-vonder-pfv-012i"
              paragraphs={[
                'A Vonder PFV 012I chama atenção por reunir três funções — parafusar, furar sem impacto e furar com impacto — dentro de um chassi compacto de 1,09 kg.',
                'Com 18 níveis de torque e duas velocidades variáveis, ela alterna sem dificuldade entre apertos delicados em móveis e furos eventuais em reboco.',
                'A maleta já acompanha brocas e bits básicos, tornando o conjunto funcional logo ao abrir a caixa para pequenos reparos residenciais.',
                'Por usar motor convencional com escovas e apenas uma bateria no kit padrão, vale respeitar pausas em furos de parede mais dura para evitar aquecimento.',
              ]}
              pros={[
                'Três modos de operação em corpo leve de 1,09 kg',
                '18 níveis de torque e duas velocidades mecânicas',
                'Luz de LED e indicador de nível da bateria',
                'Acompanha maleta com brocas e pontas essenciais',
              ]}
              cons={[
                'Motor com escovas de carvão aquece mais sob esforço contínuo',
                'Acompanha apenas uma bateria no pacote básico',
              ]}
              idealFor="Quem quer uma 12V barata que também quebre o galho na instalação ocasional de quadros e prateleiras na parede."
              avoidIf="Você faz reformas diárias em alvenaria ou precisa de autonomia contínua o dia inteiro."
            />

            <ProductReviewBlock
              id="wap-k21-id01"
              title="8. WAP K21 ID01 (21V com 60 Nm e Mandril 1/2&quot;)"
              image="/images/blog/melhor-parafusadeira/WAP K21 ID01.webp"
              imageAlt="Parafusadeira e Furadeira de Impacto WAP K21 ID01 21V"
              productId="WAP K21 ID01"
              paragraphs={[
                'Para quem quer força próxima da linha profissional gastando menos que nas marcas tradicionais de 18V e 20V, a WAP K21 ID01 entrega 60 Nm de torque.',
                'Seu mandril de 13 mm aceita brocas mais largas para madeira, chapa metálica e alvenaria leve, mantendo apenas 1,2 kg de peso na balança.',
                'A bateria intercambiável da plataforma 21V da marca ainda ajuda quem pretende ampliar o conjunto com outras ferramentas compatíveis no futuro.',
                'O principal ponto de cautela é o tempo de recarga mais longo do carregador padrão e a garantia mais curta frente às linhas industriais.',
              ]}
              pros={[
                'Torque forte de 60 Nm em faixa de preço intermediária',
                'Mandril de 13 mm para brocas maiores e serras copo leves',
                'Sistema compartilhado de baterias da linha K21',
                'Boa velocidade variável no gatilho para início do furo',
              ]}
              cons={[
                'Tempo de carga demorado para trabalho intenso',
                'Assistência técnica menos capilar que Bosch e Makita',
              ]}
              idealFor="Hobbistas avançados e reformas residenciais que pedem mandril de 1/2 polegada e 60 Nm sem pagar preço de kit profissional."
              avoidIf="Você trabalha sob prazo apertado em obra comercial e depende de recarga rápida em 45 minutos."
            />

            <ProductReviewBlock
              id="bosch-gsr-120-li"
              title="9. Bosch GSR 120-LI (12V Ultracompacta)"
              image="/images/blog/1/Bosch ｜ Parafusadeira Furadeira 12 V ｜ GSB 120-LI.webp"
              imageAlt="Parafusadeira e Furadeira Bosch GSR 120-LI 12V"
              productId="Parafusadeira Furadeira Bosch GSR 120-LI"
              paragraphs={[
                'A Bosch GSR 120-LI é uma das preferidas de montadores de móveis por pesar cerca de 800 g e entregar 30 Nm reais com precisão de parada no seletor.',
                'Seu sistema eletrônico ECP protege as células de lítio contra sobrecarga e descarga profunda, aumentando bastante a vida útil do conjunto.',
                'As duas marchas mecânicas permitem girar devagar no aperto de dobradiças ou acelerar até 1.500 RPM em furos limpos na madeira e chapa fina.',
                'Lembre-se apenas de que a sigla GSR indica modelo sem função impacto; se precisar furar parede com frequência, procure a irmã GSB.',
              ]}
              pros={[
                'Peso muito baixo que reduz o cansaço em armários altos',
                '30 Nm reais com duas velocidades mecânicas',
                'Proteção eletrônica ECP para preservação da bateria',
                'Mandril de 10 mm prático com excelente concentricidade',
              ]}
              cons={[
                'Não possui função impacto para concreto e tijolo',
                'Mandril limitado a 10 mm para acessórios pesados',
              ]}
              idealFor="Marceneiros, montadores de móveis planejados e instaladores de drywall ou madeira que priorizam leveza e precisão."
              avoidIf="Sua prioridade inclui perfurar paredes de alvenaria ou usar brocas acima de 10 mm."
            />

            <ProductReviewBlock
              id="wap-k21-id02"
              title="10. WAP K21 ID02 (21V Equilibrada com Impacto)"
              image="/images/blog/1/Parafusadeira Furadeira de Impacto WAP K21 ID02.webp"
              imageAlt="Parafusadeira e Furadeira de Impacto WAP K21 ID02 21V"
              productId="Parafusadeira Furadeira de Impacto WAP K21 ID02"
              paragraphs={[
                'A WAP K21 ID02 fecha a lista como uma opção versátil de 21V para quem transita entre reparos em casa, montagem de móveis e pequenos furos em alvenaria.',
                'Com 45 Nm de torque, 21 níveis de embreagem e três modos de seleção, ela dosa melhor o aperto em MDF sem perder força quando precisa furar tijolo.',
                'O corpo de 1,1 kg traz revestimento emborrachado e indicador LED de carga, além de compartilhar a mesma bateria da família K21.',
                'Fique atento apenas ao mandril de 10 mm e ao ciclo de recarga próximo de 5 horas no carregador convencional.',
              ]}
              pros={[
                '45 Nm equilibrados com 21 níveis de controle de torque',
                'Três modos de trabalho incluindo função impacto',
                'Leve para uma máquina 21V e compatível com a linha K21',
                'Boa cobertura de garantia de 12 meses pela fabricante',
              ]}
              cons={[
                'Mandril de 10 mm menor que o da irmã ID01',
                'Tempo de carga longo de até 5 horas',
              ]}
              idealFor="Moradores que querem uma máquina sem fio única de 21V para montar móveis e instalar suportes ocasionais na parede."
              avoidIf="Você precisa de mandril de 13 mm ou trabalha em sequência o dia todo com uma única bateria."
            />
          </section>

          {/* Cross-Sell */}
          <div className="my-16 p-6 md:p-8 bg-gray-100 rounded-2xl border border-gray-200">
            <h2 className="text-2xl font-bold text-center text-[#1a1a1a] mb-3">Turbine sua Nova Ferramenta</h2>
            <div className="space-y-3 text-gray-700 text-center max-w-2xl mx-auto mb-8 leading-relaxed">
              <p className="leading-relaxed">
                Mesmo o melhor motor perde rendimento quando trabalha com pontas frouxas ou brocas gastas que aquecem e espanam a cabeça do parafuso.
              </p>
              <p className="leading-relaxed">
                Combine sua máquina com um bom{' '}
                <a href="/melhor-jogo-de-brocas/" className="text-[#854d0e] font-semibold hover:underline">
                  jogo de brocas mistas
                </a>{' '}
                e{' '}
                <a href="/melhor-bits-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  bits resistentes para parafusadeira
                </a>{' '}
                para evitar retrabalho na bancada.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow text-center flex flex-col items-center">
                <div className="h-24 flex items-center justify-center mb-4">
                  <img
                    src="/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Brocas-mistas-15-psecas-Bosch.webp"
                    alt="Jogo de Brocas Mistas 15 Peças Bosch"
                    width={200}
                    height={200}
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  Madeira, Metal e Concreto
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Jogo de Brocas Mistas Bosch 15 Peças</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Kit completo para não forçar o motor com broca improvisada em paredes ou chapas.
                </p>
                <a
                  href={products['Jogo de Brocas mistas 15 peças – Bosch'].link}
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
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Kit de Pontas Bosch Mini X-Line 25 Peças</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Bits PH, PZ, Torx e extensor magnético para alcançar cantos internos de móveis.
                </p>
                <a
                  href={products['BOSCH Kit de Pontas para Parafusar Mini X-Line com 25 Peças ｜ 2 607 017 400'].link}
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
                    alt="Óculos de proteção incolor para uso em furadeira"
                    width={200}
                    height={200}
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  Proteção Obrigatória
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Óculos de Proteção Incolor EPI</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Evita lascas de madeira, pó de concreto e cavacos metálicos nos olhos durante o furo.
                </p>
                <a
                  href={products['Óculos de proteção'].link}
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
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6">Vantagens da furadeira parafusadeira</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-12">
              <p className="leading-relaxed">
                Unir perfuração e aperto de parafusos na mesma carcaça reduz o tempo gasto trocando de máquina durante montagens residenciais e instalações.
              </p>
              <p className="leading-relaxed">
                Com o giro do anel de torque você passa do aperto suave em dobradiças de armário para um furo firme na madeira sem trocar de ferramenta.
              </p>
              <p className="leading-relaxed">
                Além disso, quem precisa apenas de reparos simples evita comprar duas máquinas separadas logo no início.
              </p>
            </div>

            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6">Como escolher a melhor furadeira e parafusadeira</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-8">
              <p className="leading-relaxed">
                Olhar apenas para a marca estampada na maleta costuma levar à compra de uma máquina pesada demais para móveis ou fraca demais para parede.
              </p>
              <p className="leading-relaxed">
                Avalie os critérios técnicos abaixo antes de bater o martelo para alinhar torque, bateria e mandril ao material que você realmente vai enfrentar.
              </p>
            </div>

            <div className="space-y-10">
              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-4">Necessidade de uso: profissional ou doméstico?</h3>
                <img
                  src="/images/blog/melhor-furadeira-e-parafusadeira/uso_profissional_domestico.webp"
                  alt="Comparativo entre furadeira para uso profissional e doméstico"
                  width={800}
                  height={533}
                  className="w-full max-w-3xl mx-auto rounded-xl shadow-sm my-6 object-cover aspect-[3/2]"
                  loading="lazy"
                />
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Máquinas profissionais trazem engrenagens metálicas reforçadas e dissipação térmica pensada para aguentar turnos seguidos sem perder potência.
                  </p>
                  <p className="leading-relaxed">
                    Já para manutenções eventuais em casa, pagar por peso e força industrial cansa o braço sem necessidade prática.
                  </p>
                  <p className="leading-relaxed">
                    O erro mais caro é forçar uma máquina residencial leve em ritmo diário de obra, o que superaquece o induzido rapidamente.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-4">Fonte de Energia</h3>
                <img
                  src="/images/blog/melhor-furadeira-e-parafusadeira/fonte_energia_bateria.webp"
                  alt="Furadeira a bateria em uso na oficina"
                  width={800}
                  height={533}
                  className="w-full max-w-3xl mx-auto rounded-xl shadow-sm my-6 object-cover aspect-[3/2]"
                  loading="lazy"
                />
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Modelos a bateria liberam você de extensões e permitem subir escadas ou montar móveis longe de tomadas.
                  </p>
                  <p className="leading-relaxed">
                    Se você ainda compara voltagens, vale entender quando escolher{' '}
                    <a href="/qual-a-melhor-parafusadeira-12v-ou-20v/" className="text-[#854d0e] font-semibold hover:underline">
                      parafusadeira 12V ou 20V
                    </a>{' '}
                    e como avaliar a{' '}
                    <a href="/melhor-bateria-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                      bateria de lítio certa
                    </a>{' '}
                    para não parar na metade do serviço.
                  </p>
                  <p className="leading-relaxed">
                    Já para quem trabalha em bancada fixa o dia todo, o cabo elimina trocas de bateria e garante giro constante sem queda de rendimento.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-4">Tamanho do Mandril</h3>
                <img
                  src="/images/blog/melhor-furadeira-e-parafusadeira/tamanho_mandril.webp"
                  alt="Detalhe de mandril de aperto rápido para brocas"
                  width={800}
                  height={533}
                  className="w-full max-w-3xl mx-auto rounded-xl shadow-sm my-6 object-cover aspect-[3/2]"
                  loading="lazy"
                />
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    O mandril define o diâmetro máximo da haste da broca que a máquina consegue prender com firmeza.
                  </p>
                  <p className="leading-relaxed">
                    Enquanto o padrão de 10 mm atende móveis, ferragens leves e buchas comuns, o mandril de 13 mm aceita brocas grossas para madeira e alvenaria mais exigente.
                  </p>
                  <p className="leading-relaxed">
                    Prefira sistemas de aperto rápido sem folga lateral para evitar que a broca patine ou abra furos ovalados sob pressão.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-4">Torque e Potência</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    O torque medido em Nm indica a força de torção disponível para afundar parafusos longos sem travar o eixo.
                  </p>
                  <p className="leading-relaxed">
                    Para MDF e compensado, um ajuste baixo de embreagem desarma o giro antes de espanar a fenda ou rachar a borda da chapa.
                  </p>
                  <p className="leading-relaxed">
                    Para madeiras maciças ou parafusos sextavados maiores, máquinas acima de 45 Nm entregam folga mecânica que protege o motor.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-4">Furar Concreto? Escolha Função Impacto</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Se você pretende instalar suportes, cortinas e prateleiras em tijolo ou parede rebocada, a{' '}
                    <a href="/o-que-e-parafusadeira-de-impacto/" className="text-[#854d0e] font-semibold hover:underline">
                      função impacto
                    </a>{' '}
                    faz diferença imediata no avanço da broca de vídea.
                  </p>
                  <p className="leading-relaxed">
                    Tentar furar parede sem percussão queima a ponta da broca por atrito e força os rolamentos sem conseguir romper o material.
                  </p>
                  <p className="leading-relaxed">
                    Lembre apenas de desligar o martelete ao voltar para madeira, metal ou parafusamento para não destruir a superfície.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-4">Ergonomia e Peso</h3>
                <img
                  src="/images/blog/melhor-furadeira-e-parafusadeira/ergonomia_peso_nova.webp"
                  alt="Pegada ergonômica emborrachada em parafusadeira leve"
                  width={800}
                  height={533}
                  className="w-full max-w-3xl mx-auto rounded-xl shadow-sm my-6 object-cover aspect-[3/2]"
                  loading="lazy"
                />
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Máquinas pesadas na ponta forçam o punho para baixo e tiram o alinhamento do furo depois de vinte minutos de montagem.
                  </p>
                  <p className="leading-relaxed">
                    Empunhadura emborrachada com bom equilíbrio sobre o gatilho garante firmeza mesmo com a mão suada e reduz a vibração transmitida ao braço.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-4">Maleta para Transporte</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Uma maleta rígida protege a carcaça contra quedas na caçamba ou no porta-malas e evita entrada de poeira e umidade nos contatos elétricos.
                  </p>
                  <p className="leading-relaxed">
                    Divisórias firmes para carregador, baterias e jogo de pontas também poupam tempo procurando o bit certo antes de começar o trabalho.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-4">Velocidade e Controle</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    O gatilho progressivo permite começar o furo devagar para a broca não escorregar em azulejos ou tubos metálicos lisos.
                  </p>
                  <p className="leading-relaxed">
                    As duas marchas mecânicas separam bem o trabalho pesado na primeira velocidade da furação rápida na segunda.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-4">Recursos Adicionais</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Luz de LED posicionada perto da ponta ou na base ilumina a cabeça do parafuso dentro de gabinetes escuros sem criar sombra.
                  </p>
                  <p className="leading-relaxed">
                    Indicador de carga na bateria e gancho de cinto completam o pacote prático para quem sobe em escada com frequência.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Erros Comuns + Dica Prática do Especialista (Information Gain) */}
          <section className="mt-14 space-y-8">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2.5">
                <AlertTriangleIcon className="w-6 h-6 text-[#854d0e] shrink-0" />
                <span>Erros Comuns na Bancada que Encurtam a Vida do Motor</span>
              </h2>
              <ul className="space-y-3 text-gray-700 text-sm sm:text-base">
                <li className="flex items-start gap-2.5">
                  <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>
                    Forçar a máquina na marcha 2 para puxar parafusos longos em madeira maciça faz o motor esquentar rápido; use sempre a marcha 1.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>
                    Esquecer o seletor no modo furadeira ao apertar MDF ignora o limite de embreagem e afunda o parafuso na chapa.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>
                    Furar parede com broca de aço rápido em vez de vídea cega o corte em segundos e joga carga extra nas engrenagens.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>
                    Tampar as saídas laterais de ar com a outra mão durante furos duros impede o resfriamento do estator.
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
                    Antes de pagar mais caro por 20V ou 21V, pense em quantas buchas você vai furar em parede versus quantos parafusos vai apertar em móveis.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Se 80% da sua rotina é marcenaria e reparo leve, uma 12V equilibrada como a Makita HP333DWYE ou a Bosch GSR 120-LI entrega controle melhor que máquinas grandes.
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

          {/* FAQ */}
          <section className="my-16">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-8 text-center">Perguntas Frequentes (FAQ)</h2>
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
              Veredito: Qual Furadeira e Parafusadeira Escolher?
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Para trabalho pesado em obra, alvenaria e madeira grossa sem pausas, a DeWalt DCD7781D2 leva vantagem por já vir com duas baterias e 65 Nm, enquanto a Bosch GSB 185-LI ganha pelo kit de 300 acessórios.
              </p>
              <p className="leading-relaxed">
                Para uso doméstico exigente, marcenaria e montagens em geral, a Makita HP333DWYE entrega o melhor equilíbrio entre peso de 1,1 kg, duas baterias e modo impacto.
              </p>
              <p className="leading-relaxed">
                Já para economizar com segurança em tarefas residenciais, escolha entre a Bosch GSR 1000 Smart no leve sem fio, a Vonder PFV 012I pela função impacto ou a WAP K21 ID01 quando precisar de mandril de 13 mm.
              </p>
            </div>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
