import React, { useState } from 'react';
import { products } from '../data/products';
import { AffiliateCard } from './AffiliateCard';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface DewaltShowcaseItem {
  id: string;
  productId: keyof typeof products;
  shortName: string;
  category: string;
  score: string;
  thumbImage: string;
}

const dewaltShowcaseItems: DewaltShowcaseItem[] = [
  {
    id: 'dcd7781d2',
    productId: 'parafusadeira-dewalt-dcd7781d2',
    shortName: 'DeWalt DCD7781D2 (20V Impacto)',
    category: 'Melhor Equilíbrio 20V + 2 Baterias',
    score: '9.7',
    thumbImage: '/images/blog/melhor-parafusadeira/Parafusadeira DeWalt DCD7781D2.webp',
  },
  {
    id: 'dcd791d2b2',
    productId: 'Furadeira-e-Parafusadeira-Dewalt-DCD791D2B2',
    shortName: 'DeWalt DCD791D2-B2 XR (220V)',
    category: 'Marcenaria Pesada e Metal (2.000 RPM)',
    score: '9.5',
    thumbImage: '/images/blog/melhor-parafusadeira/Furadeira e Parafusadeira Dewalt DCD791D2B2.webp',
  },
  {
    id: 'dcd996p2t',
    productId: 'Parafusadeira Furadeira Dcd996 20v',
    shortName: 'DeWalt DCD996P2T XR (2x 5 Ah)',
    category: 'Obra Pesada / Mandril Metálico',
    score: '9.9',
    thumbImage: '/images/blog/2/Kit Furadeira Dcd996 20v Brushless Com Carregador Dewalt.webp',
  },
  {
    id: 'dcf887b',
    productId: 'Parafusadeira-de-Impacto-a-Bateria-Dewalt-DCF887B',
    shortName: 'DeWalt DCF887B Impacto 1/4"',
    category: 'Aperto Bruto 205 Nm (Sem Bateria)',
    score: '9.6',
    thumbImage: '/images/blog/melhor-parafusadeira/Parafusadeira de Impacto a Bateria Dewalt DCF887B.webp',
  },
  {
    id: 'dcf850b',
    productId: 'Parafusadeira-De-Impacto-DEWALT-DCF850B-B3',
    shortName: 'DeWalt Atomic DCF850B Impacto',
    category: 'Ultracompacta < 10 cm (205 Nm)',
    score: '9.7',
    thumbImage: '/images/blog/melhor-parafusadeira/Parafusadeira De Impacto DEWALT DCF850B-B3.webp',
  },
  {
    id: 'dcd708d2',
    productId: 'Furadeira-e-Parafusadeira-Dewalt-DCD708D2',
    shortName: 'DeWalt Atomic DCD708D2-BR',
    category: 'Compacta 20V para Armários (65 Nm)',
    score: '9.4',
    thumbImage: '/images/blog/melhor-parafusadeira/Furadeira e Parafusadeira Dewalt DCD708D2.webp',
  },
  {
    id: 'dcd710d2',
    productId: 'Furadeira-e-Parafusadeira-Dewalt-DCD710D2',
    shortName: 'DeWalt DCD710D2-BR (12V MAX)',
    category: 'Leve para Móveis (2x 2 Ah)',
    score: '9.2',
    thumbImage: '/images/blog/melhor-parafusadeira/Furadeira e Parafusadeira Dewalt DCD710D2.webp',
  },
  {
    id: 'dcf620b',
    productId: 'Parafusadeira-para-Drywall-Dewalt-DCF620B',
    shortName: 'DeWalt Drywall DCF620B (4.400 RPM)',
    category: 'Especialista em Gesso Acartonado',
    score: '9.5',
    thumbImage: '/images/blog/melhor-parafusadeira/Parafusadeira para Drywall Dewalt DCF620B.webp',
  },
  {
    id: 'dcd700lc1',
    productId: 'DeWalt DCD700LC1',
    shortName: 'DeWalt DCD700LC1 (12V Entrada)',
    category: 'Porta de Entrada Residencial',
    score: '8.9',
    thumbImage: '/images/blog/1/Furadeira e Parafusadeira Dewalt Modelo DCD700LC1.webp',
  },
];

const comparativeRows = [
  {
    model: 'DCD7781D2',
    motor: '20V Brushless',
    torque: '65 Nm',
    chuck: '1/2" (13 mm)',
    impact: 'Sim (Alvenaria)',
    kit: '2 bat. 2 Ah + carregador + maleta',
  },
  {
    model: 'DCD791D2-B2 (XR)',
    motor: '20V Brushless',
    torque: '70 Nm',
    chuck: '1/2" (13 mm)',
    impact: 'Não',
    kit: '2 bat. 2 Ah + carregador 220V',
  },
  {
    model: 'DCD996P2T (XR)',
    motor: '20V Brushless',
    torque: '95 Nm',
    chuck: '1/2" Metálico',
    impact: 'Sim (38.250 IPM)',
    kit: '2 bat. 5 Ah + carregador bivolt',
  },
  {
    model: 'DCF887B-B3',
    motor: '20V Brushless',
    torque: '205 Nm',
    chuck: 'Hex 1/4" Rápido',
    impact: 'Rotacional (3.250 IPM)',
    kit: 'Sem bateria / sem carregador',
  },
  {
    model: 'Atomic DCF850B',
    motor: '20V Brushless',
    torque: '205 Nm',
    chuck: 'Hex 1/4" Rápido',
    impact: 'Rotacional (3.800 IPM)',
    kit: 'Sem bateria / sem carregador',
  },
  {
    model: 'Atomic DCD708D2',
    motor: '20V Brushless',
    torque: '65 Nm',
    chuck: '1/2" (13 mm)',
    impact: 'Não',
    kit: '2 bat. 2 Ah + bivolt + bolsa',
  },
  {
    model: 'DCD710D2-BR',
    motor: '12V Escovas',
    torque: '25 Nm',
    chuck: '3/8" (10 mm)',
    impact: 'Não',
    kit: '2 bat. 2 Ah + carregador + bolsa',
  },
  {
    model: 'Drywall DCF620B',
    motor: '20V Brushless',
    torque: '30 Nm',
    chuck: 'Hex 1/4" Drywall',
    impact: 'Não (4.400 RPM)',
    kit: 'Somente máquina (bare tool)',
  },
  {
    model: 'DCD700LC1',
    motor: '12V Escovas',
    torque: '24 Nm',
    chuck: '3/8" (10 mm)',
    impact: 'Não',
    kit: '1 bat. 1,3 Ah + carregador bivolt',
  },
];

const lineComparisonRows = [
  {
    line: '12V MAX (Entrada / Móveis)',
    weight: 'Cerca de 1,1 kg',
    focus: 'Montagem de MDF, armários e pequenos reparos internos',
    examples: 'DCD700LC1, DCD710D2-BR',
  },
  {
    line: '20V MAX Atomic (Compacta)',
    weight: 'Corpo curto (10 a 16 cm)',
    focus: 'Gabinetes apertados e manutenção profissional ágil',
    examples: 'DCF850B, DCD708D2-BR',
  },
  {
    line: '20V MAX Padrão (Obra Mista)',
    weight: 'Equilíbrio de força e porte',
    focus: 'Alvenaria leve, madeira maciça e perfis de ferro',
    examples: 'DCD7781D2',
  },
  {
    line: '20V MAX XR (Pesada / Contínua)',
    weight: 'Mais robusta com baterias 5 Ah',
    focus: 'Canteiro pesado, concreto com impacto e carpintaria contínua',
    examples: 'DCD791D2-B2, DCD996P2T, DCF887B, DCF620B',
  },
];

const faqItems = [
  {
    question: 'Qual a diferença entre as linhas DeWalt 12V MAX, Atomic e XR 20V?',
    paragraphs: [
      'A linha 12V MAX prioriza leveza de 1,1 kg para montadores de móveis e reparos leves em casa, enquanto a série Atomic usa motores brushless 20V em carcaças encurtadas para caber dentro de nichos e vigas.',
      'Já a família XR 20V MAX reúne as máquinas com maior reserva de torque, engrenagens reforçadas e foco em trabalho contínuo na construção civil e serralheria.',
    ],
  },
  {
    question: 'O que significa modelo "bare tool" com final B (como DCF887B e DCF850B)?',
    paragraphs: [
      'Nos códigos da DeWalt vendidos no Brasil, modelos terminados em B ou B3 geralmente vêm sem bateria e sem carregador na caixa, voltados a quem já usa o ecossistema 20V MAX.',
      'Se você ainda não possui baterias compatíveis da marca, confira antes o custo de adquirir uma bateria e um carregador à parte ou opte por kits completos terminados em D2 ou P2T.',
    ],
  },
  {
    question: 'Os carregadores DeWalt são todos bivolt?',
    paragraphs: [
      'Não, embora a maioria dos kits atuais traga carregador bivolt automático, modelos específicos como o DCD791D2-B2 costumam acompanhar carregador dedicado de 220V.',
      'Sempre confira a etiqueta técnica da tensão do carregador na ficha do anúncio antes de fechar o pedido para evitar incompatibilidade com a tomada da sua oficina.',
    ],
  },
  {
    question: 'Como saber se uma parafusadeira DeWalt é original antes ou depois da compra?',
    paragraphs: [
      'Verifique a nota fiscal com CNPJ brasileiro para acionar a garantia oficial, cheque a nitidez dos selos da carcaça e confirme o número de série no portal da fabricante.',
      'Você pode conferir o checklist detalhado com fotos e sinais de falsificação no guia específico aqui do site.',
    ],
  },
  {
    question: 'Parafusadeira de impacto 1/4" substitui uma furadeira e parafusadeira com mandril?',
    paragraphs: [
      'Não substitui para furos finos em madeira ou metal com broca comum cilíndrica, pois o encaixe hexagonal 1/4" aceita apenas bits e brocas de haste sextavada.',
      'Ela brilha para apertar parafusos longos em madeira dura, metalon e estruturas sem torcer o pulso do operador.',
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

export const MelhorParafusadeiraDewalt: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira/Melhor-parafusadeira-dewalt.webp"
            alt="Linha de parafusadeiras e furadeiras DeWalt amarelas na bancada"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Guia de Compra DeWalt
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight tracking-tight text-white">
              Melhores Parafusadeiras DeWalt em 2026: 9 Modelos Analisados
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Comparamos as séries 12V MAX, Atomic, XR e ferramentas de impacto de 1/4" da DeWalt por torque real, autonomia de bateria e tipo de mandril.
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
              Quem entra na plataforma amarela encontra máquinas muito distintas com aparência parecida — desde kits 12V leves de 1,1 kg até ferramentas 20V MAX XR que passam de 90 Nm com baterias de 5 Ah.
            </p>
            <p className="leading-relaxed">
              Escolher a melhor parafusadeira DeWalt passa por verificar se o modelo traz motor brushless, se tem função impacto para alvenaria e se o código inclui baterias ou vem como corpo avulso.
            </p>
            <p className="leading-relaxed">
              Por causa da alta procura da marca no mercado brasileiro, também vale aprender antes a{' '}
              <a href="/como-saber-se-a-parafusadeira-dewalt-e-original/" className="text-[#854d0e] font-semibold hover:underline">
                identificar se a parafusadeira DeWalt é original
              </a>{' '}
              para garantir assistência autorizada e garantia de fábrica válidas.
            </p>
          </div>

          {/* Vitrine 3 Colunas Mobile */}
          <div className="mb-14 max-w-[850px] mx-auto bg-white p-3 rounded-2xl sm:p-6 border border-gray-200 shadow-sm">
            <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
              Resumo Rápido: Melhores Parafusadeiras DeWalt
            </h2>
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold border-b border-gray-200">
                  <tr>
                    <th className="p-3 text-center w-[70px] sm:w-[90px]">Foto</th>
                    <th className="p-3 text-left">Modelo / Linha</th>
                    <th className="p-3 text-left hidden md:table-cell">Perfil Indicado</th>
                    <th className="p-3 text-center hidden sm:table-cell">Nota</th>
                    <th className="p-3 text-center w-[100px] sm:w-[150px]">Ação</th>
                  </tr>
                </thead>
                <tbody>
                  {dewaltShowcaseItems.map((item) => {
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
              Comparativo Técnico de Motor, Torque e Baterias
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Confira lado a lado o tipo de motor, o torque máximo em Nm, o padrão do encaixe e o que realmente acompanha a caixa de cada DeWalt avaliada.
            </p>
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-[#1a1a1a] text-white">
                  <tr>
                    <th className="p-3 font-bold">Modelo</th>
                    <th className="p-3 font-bold">Motor</th>
                    <th className="p-3 font-bold">Torque Máx.</th>
                    <th className="p-3 font-bold">Mandril / Encaixe</th>
                    <th className="p-3 font-bold">Impacto</th>
                    <th className="p-3 font-bold">Conteúdo do Kit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  {comparativeRows.map((row) => (
                    <tr key={row.model} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#1a1a1a]">{row.model}</td>
                      <td className="p-3">{row.motor}</td>
                      <td className="p-3">{row.torque}</td>
                      <td className="p-3">{row.chuck}</td>
                      <td className="p-3">{row.impact}</td>
                      <td className="p-3">{row.kit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Sobre a DeWalt */}
          <section className="mb-14 bg-gray-50 p-6 sm:p-8 rounded-2xl border border-gray-200 space-y-4">
            <h2 className="text-2xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Saiba Mais Sobre a Engenharia DeWalt
            </h2>
            <p className="text-gray-700 leading-relaxed text-base">
              Criada em 1922 a partir da invenção da serra de braço radial, a DeWalt consolidou seu ecossistema de baterias intercambiáveis voltado a obras contínuas e marcenaria pesada.
            </p>
            <p className="text-gray-700 leading-relaxed text-base">
              Na prática de bancada, a vantagem aparece nos encaixes metálicos com menor folga, na proteção eletrônica contra sobrecarga das baterias 20V MAX e na facilidade de encontrar peças de reposição e assistências autorizadas no país.
            </p>
          </section>

          {/* Reviews Individuais (1 ao 3) */}
          <div className="space-y-16 flex flex-col">
            {/* Produto 1 */}
            <section id="dcd7781d2" className="scroll-mt-24 pt-4">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #1 Melhor Custo-Benefício 20V
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,7 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                1. DeWalt Parafusadeira e Furadeira de Impacto 1/2" 20V DCD7781D2
              </h3>
              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-parafusadeira/Parafusadeira DeWalt DCD7781D2.webp"
                  alt="Parafusadeira DeWalt DCD7781D2 20V Brushless"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  A DCD7781D2 ocupa o ponto mais equilibrado da marca para quem precisa de uma única máquina capaz de montar móveis, furar perfis metálicos e abrir furos em alvenaria sem depender de tomada.
                </p>
                <p className="leading-relaxed">
                  Seu motor brushless entrega 65 Nm de torque máximo e duas faixas mecânicas (0–550 e 0–1.750 rpm) com mandril de aperto rápido de 13 mm (1/2") que segura brocas largas sem patinar.
                </p>
                <p className="leading-relaxed">
                  Com duas baterias de 2,0 Ah, carregador e maleta plástica no kit, você alterna a carga durante instalações inteiras sem parar no meio da parede.
                </p>
                <p className="leading-relaxed">
                  Em concreto estrutural muito rígido, porém, a função impacto exige avanço gradual com broca de vídea bem afiada, e trabalhos contínuos acima dos ombros cobram um pouco mais do braço.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>Motor brushless eficiente de 65 Nm com modo impacto</li>
                    <li>Kit pronto para rodar com 2 baterias de 2,0 Ah e maleta</li>
                    <li>Mandril de 1/2" (13 mm) aceita brocas maiores</li>
                    <li>Empunhadura ergonômica e iluminação LED bem posicionada</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Impacto não substitui martelete SDS em concreto bruto</li>
                    <li>Peso acima dos 12V em serviços contínuos sobre a cabeça</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: para instaladores, marceneiros e usuários exigentes que querem a plataforma 20V MAX completa com impacto num valor justo.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: se o foco for exclusivamente furos grandes em vigas de concreto — nesse caso, prefira a DCD996 ou um martelete dedicado.
                </p>
              </div>
              <AffiliateCard id="parafusadeira-dewalt-dcd7781d2" />
            </section>

            {/* Produto 2 */}
            <section id="dcd791d2b2" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #2 Melhor XR para Marcenaria e Metal
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,5 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                2. Parafusadeira e Furadeira DeWalt 1/2" XR DCD791D2-B2 (2 Baterias)
              </h3>
              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-parafusadeira/Furadeira e Parafusadeira Dewalt DCD791D2B2.webp"
                  alt="Furadeira e Parafusadeira Dewalt DCD791D2B2"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  A DCD791D2-B2 pertence à família XR e troca a função impacto por maior rotação de corte (até 2.000 rpm) e 70 Nm de torque voltados a madeira maciça e perfis de aço.
                </p>
                <p className="leading-relaxed">
                  Sem o mecanismo de catraca de impacto no eixo, o mandril metálico de 1/2" mantém ótima concentricidade em brocas de madeira até 38 mm e chapas metálicas até 13 mm.
                </p>
                <p className="leading-relaxed">
                  O pacote entrega duas baterias de 2,0 Ah, clipe de cinto, maleta rígida e iluminação LED forte na base para trabalhar em cantos escuros de armários.
                </p>
                <p className="leading-relaxed">
                  Fique atento a dois pontos práticos antes de comprar: este código específico costuma vir com carregador de 220V (não bivolt) e não fura concreto ou alvenaria pesada sem impacto.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>Motor XR brushless com velocidade de até 2.000 rpm</li>
                    <li>Torque alto (70 Nm) sem folga axial do impacto</li>
                    <li>Duas baterias de 2,0 Ah e maleta rígida inclusas</li>
                    <li>LED de base com boa abertura de foco na bancada</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Carregador dedicado 220V (checar a rede antes da compra)</li>
                    <li>Não possui função martelete para alvenaria</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: para marceneiros, serralheiros e montadores em rede 220V que exigem rotação rápida e precisão de furo sem precisar de impacto em alvenaria.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: se sua tomada for 127V sem transformador ou se você precisa furar paredes de tijolo com frequência.
                </p>
              </div>
              <AffiliateCard id="Furadeira-e-Parafusadeira-Dewalt-DCD791D2B2" />
            </section>

            {/* Produto 3 */}
            <section id="dcd996p2t" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #3 Melhor Pesada / Uso Industrial
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,9 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                3. DeWalt DCD996P2T-BR-1 XR 20V Brushless (2 Baterias 5 Ah)
              </h3>
              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/2/Kit Furadeira Dcd996 20v Brushless Com Carregador Dewalt.webp"
                  alt="Kit Furadeira DeWalt DCD996 20V Brushless com carregador e baterias 5 Ah"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Quando serras copo largas em metal ou madeira maciça e perfurações constantes em alvenaria fazem parte da rotina diária, a DCD996P2T entra na faixa industrial da plataforma 20V MAX XR.
                </p>
                <p className="leading-relaxed">
                  O conjunto entrega caixa de três marchas mecânicas com até 2.000 rpm, impressionantes 38.250 impactos por minuto e mandril metálico de 13 mm com insertos de carboneto para impedir que a broca gire em falso.
                </p>
                <p className="leading-relaxed">
                  Duas baterias gigantes de 5,0 Ah e carregador bivolt acompanham o kit junto da empunhadura auxiliar longa e do LED de três intensidades que funciona como lanterna por até 20 minutos.
                </p>
                <p className="leading-relaxed">
                  Por outro lado, seu porte e peso são desproporcionais para montar gavetas de cozinha, onde uma máquina menor ganha em agilidade.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>Mandril metálico com garras de carboneto para torque extremo</li>
                    <li>Duas baterias de 5,0 Ah garantem autonomia de obra inteira</li>
                    <li>Até 38.250 IPM com empunhadura lateral e carregador bivolt</li>
                    <li>Garantia estendida de 3 anos DeWalt para linha industrial</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Corpo grande e pesado para uso dentro de armários</li>
                    <li>Investimento alto para reparos residenciais eventuais</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: para carpintaria estrutural, serralheria pesada e empreiteiros que exigem fôlego máximo com baterias de 5 Ah e 3 anos de cobertura.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: para montadores de móveis planejados que trabalham o dia inteiro segurando a máquina com uma mão só.
                </p>
              </div>
              <AffiliateCard id="Parafusadeira Furadeira Dcd996 20v" />
            </section>
          </div>

          {/* Banner do Meio após o 3º Produto */}
          <BunnerDoMeio />

          {/* Reviews Individuais (4 ao 9) */}
          <div className="space-y-16 flex flex-col mt-8">
            {/* Produto 4 */}
            <section id="dcf887b" className="scroll-mt-24 pt-4">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #4 Impacto Bruto 205 Nm (XR)
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,6 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                4. DeWalt Parafusadeira de Impacto 1/4" 20V MAX DCF887B-B3
              </h3>
              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-parafusadeira/Parafusadeira de Impacto a Bateria Dewalt DCF887B.webp"
                  alt="Parafusadeira de Impacto a Bateria Dewalt DCF887B"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  A DCF887B-B3 é uma parafusadeira de impacto rotacional pura com encaixe rápido hexagonal de 1/4", feita para afundar parafusos estruturais em pergolados, decks e chapas metálicas sem torcer o punho.
                </p>
                <p className="leading-relaxed">
                  Seu motor brushless entrega até 205 Nm de força com três velocidades eletrônicas, incluindo o modo Precision Drive que começa devagar para não espanar a cabeça do parafuso na arrancada.
                </p>
                <p className="leading-relaxed">
                  Três LEDs ao redor do mandril eliminam sombras sobre o bit mesmo dentro de caixas ou cantos de telhado.
                </p>
                <p className="leading-relaxed">
                  Por ser vendida na versão bare tool (apenas ferramenta), ela não acompanha bateria nem carregador e exige que você já possua o kit 20V MAX da marca ou compre a energia à parte.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>Alto torque de 205 Nm sem dar tranco no pulso</li>
                    <li>Seletor de 3 velocidades com modo Precision Drive</li>
                    <li>Anel com 3 LEDs evita sombras na ponta do bit</li>
                    <li>Encaixe 1/4" ágil para troca instantânea de ponteiras</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Não acompanha bateria nem carregador (versão B3)</li>
                    <li>Encaixe 1/4" não recebe brocas cilíndricas tradicionais</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: para quem já possui baterias DeWalt 20V MAX e quer acelerar montagens pesadas com parafusos grandes e sextavados.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: se for sua primeira máquina a bateria sem carregador em casa ou se precisar furar alvenaria.
                </p>
              </div>
              <AffiliateCard id="Parafusadeira-de-Impacto-a-Bateria-Dewalt-DCF887B" />
            </section>

            {/* Produto 5 */}
            <section id="dcf850b" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #5 Melhor Ultracompacta (Atomic 10 cm)
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,7 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                5. DeWalt Parafusadeira de Impacto 1/4" Atomic 20V DCF850B
              </h3>
              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-parafusadeira/Parafusadeira De Impacto DEWALT DCF850B-B3.webp"
                  alt="Parafusadeira De Impacto DEWALT DCF850B-B3 Atomic"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Com cabeçote encurtado para menos de 10 cm de comprimento, a Atomic DCF850B entra em nichos de móveis e vãos entre caibros onde parafusadeiras comuns precisam de extensor angular.
                </p>
                <p className="leading-relaxed">
                  Mesmo nesse tamanho diminuto, o motor brushless alcança os mesmos 205 Nm de torque máximo e chega a 3.250 rpm com três níveis de controle no gatilho e seletor de base.
                </p>
                <p className="leading-relaxed">
                  O trio frontal de LEDs mantém o parafuso visível dentro de gabinetes escuros, e o clipe de cinto libera as duas mãos para segurar a peça na escada.
                </p>
                <p className="leading-relaxed">
                  Assim como a DCF887B, o pacote B3 chega sem bateria nem carregador e pede firmeza na empunhadura porque o corpo muito curto concentra toda a reação do torque mais perto do punho.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>Comprimento inferior a 10 cm entra em cantos apertados</li>
                    <li>Entrega 205 Nm reais sem sacrificar força pelo tamanho</li>
                    <li>Seletor de 3 velocidades e iluminação LED tripla</li>
                    <li>Baixo peso reduz cansaço no trabalho contínuo</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Vendida sem bateria e sem carregador na caixa</li>
                    <li>Não possui função de furadeira com mandril convencional</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: para montadores de móveis sob medida, instaladores de drywall estrutural e técnicos que trabalham em espaços estreitos com baterias 20V já em mãos.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: se você ainda não tem carregador nem baterias DeWalt 20V MAX ou busca uma furadeira mista.
                </p>
              </div>
              <AffiliateCard id="Parafusadeira-De-Impacto-DEWALT-DCF850B-B3" />
            </section>

            {/* Produto 6 */}
            <section id="dcd708d2" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #6 Compacta 20V com Mandril 1/2"
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,4 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                6. DeWalt Atomic Furadeira Parafusadeira 1/2" 20V DCD708D2-BR
              </h3>
              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-parafusadeira/Furadeira e Parafusadeira Dewalt DCD708D2.webp"
                  alt="Furadeira e Parafusadeira Dewalt DCD708D2 Atomic"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  A DCD708D2-BR traz o conceito compacto da linha Atomic (apenas 16 cm de frente a trás) para quem precisa de um mandril tradicional de 1/2" (13 mm) junto com duas baterias no pacote.
                </p>
                <p className="leading-relaxed">
                  Seu motor brushless de 65 Nm e duas velocidades (450 e 1.650 rpm) dá conta de perfurar madeira até 28 mm e metais até 13 mm com controle em 15 posições de embreagem.
                </p>
                <p className="leading-relaxed">
                  O conjunto completo acompanha duas baterias de 2 Ah, carregador bivolt, clipe de cinto e bolsa de nylon pronta para levar à obra.
                </p>
                <p className="leading-relaxed">
                  Diferente da DCD7781D2, este modelo não tem função de impacto para alvenaria e prioriza leveza em madeira, metal e montagem dentro de nichos.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>Corpo de 16 cm com mandril completo de 1/2" (13 mm)</li>
                    <li>Motor brushless de 65 Nm com 15 posições de torque</li>
                    <li>Kit com duas baterias de 2 Ah, carregador bivolt e bolsa</li>
                    <li>Freio eletrônico imediato ao soltar o gatilho</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Sem função percussão para concreto e tijolo</li>
                    <li>Baterias de 2 Ah pedem troca mais rápida em serviço pesado</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: para marcenaria de precisão, montagem de cozinhas planejadas e elétrica onde espaço interno curto e carregador bivolt fazem diferença.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: se você precisa abrir furos em parede de alvenaria com frequência — nesse caso, vá de DCD7781D2.
                </p>
              </div>
              <AffiliateCard id="Furadeira-e-Parafusadeira-Dewalt-DCD708D2" />
            </section>

            {/* Produto 7 */}
            <section id="dcd710d2" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #7 Melhor 12V para Móveis (2 Baterias)
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,2 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                7. DeWalt Parafusadeira e Furadeira 3/8" 12V MAX DCD710D2-BR
              </h3>
              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-parafusadeira/Furadeira e Parafusadeira Dewalt DCD710D2.webp"
                  alt="Furadeira e Parafusadeira Dewalt DCD710D2 12V MAX"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Pesando apenas 1,1 kg com bateria acoplada, a DCD710D2-BR de 12V MAX é a escolha mais confortável da marca para maratonas de montagem em MDF, compensado e reparos internos.
                </p>
                <p className="leading-relaxed">
                  Os 25 Nm de torque combinados às duas velocidades (0–400 e 0–1.500 rpm) dão sensibilidade fina no gatilho para fixar dobradiças e corrediças sem espanar a rosca na madeira macia.
                </p>
                <p className="leading-relaxed">
                  O pacote D2 já entrega duas baterias de 12V de 2,0 Ah, carregador, clipe de cinto e bolsa, superando versões básicas com bateria única de 1,3 Ah.
                </p>
                <p className="leading-relaxed">
                  Seu limite fica claro nas especificações: o mandril de 3/8" (10 mm) e os 25 Nm não servem para concreto nem para furos grandes em aço grosso.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>Apenas 1,1 kg com excelente controle em MDF e móveis</li>
                    <li>Duas baterias 12V de 2,0 Ah evitam espera na recarga</li>
                    <li>Duas marchas mecânicas (0–400 e 0–1.500 rpm)</li>
                    <li>Bolsa e clipe de cinto inclusos no kit</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Mandril limitado a brocas de até 10 mm (3/8")</li>
                    <li>Não atende alvenaria nem estruturas metálicas pesadas</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: para montadores de móveis, eletricistas residenciais e quem prefere leveza acima de torque bruto na plataforma 12V.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: se você precisa furar paredes ou usar brocas acima de 10 mm — veja a comparação em{' '}
                  <a href="/qual-a-melhor-parafusadeira-12v-ou-20v/" className="text-[#854d0e] font-semibold hover:underline">
                    parafusadeira 12V ou 20V
                  </a>
                  .
                </p>
              </div>
              <AffiliateCard id="Furadeira-e-Parafusadeira-Dewalt-DCD710D2" />
            </section>

            {/* Produto 8 */}
            <section id="dcf620b" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #8 Especialista em Drywall (4.400 RPM)
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 9,5 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                8. DeWalt Parafusadeira para Drywall 20V MAX Brushless DCF620B
              </h3>
              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-parafusadeira/Parafusadeira para Drywall Dewalt DCF620B.webp"
                  alt="Parafusadeira para Drywall Dewalt DCF620B 20V Brushless"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Projetada exclusivamente para gesso acartonado e chapas cimentícias finas, a DCF620B troca torque alto por 4.400 rpm de giro rápido para fixar centenas de parafusos sem cansar o braço.
                </p>
                <p className="leading-relaxed">
                  O batente nasal com ajuste de profundidade trava o avanço no ponto exato para embutir a cabeça do parafuso sem rasgar o papel cartão da placa de drywall.
                </p>
                <p className="leading-relaxed">
                  A trava de uso contínuo mantém o motor girando em ritmo de produção, enquanto a embreagem silenciosa só acopla o bit quando você encosta a ponteira contra a chapa.
                </p>
                <p className="leading-relaxed">
                  Por não possuir mandril convencional nem regulagem baixa de força pesada, ela não substitui uma furadeira doméstica e na versão DCF620B costuma ser fornecida sem bateria e carregador.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>4.400 rpm aceleram muito o ritmo em drywall e forros</li>
                    <li>Limitador de profundidade protege o cartão da placa de gesso</li>
                    <li>Motor brushless leve com freio eletrônico e trava contínua</li>
                    <li>Encaixe hexagonal 1/4" rápido para pontas PH2</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Ferramenta dedicada que não aceita brocas comuns</li>
                    <li>Versão B normalmente não inclui bateria nem carregador</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: para gesseiros e instaladores de paredes e forros em steel frame ou drywall que já usam baterias 20V DeWalt.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: se você procura uma parafusadeira multiuso para montar móveis e fazer furos em casa.
                </p>
              </div>
              <AffiliateCard id="Parafusadeira-para-Drywall-Dewalt-DCF620B" />
            </section>

            {/* Produto 9 */}
            <section id="dcd700lc1" className="scroll-mt-24 pt-10 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold px-2.5 py-1 rounded uppercase">
                  #9 Porta de Entrada 12V
                </span>
                <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-1 rounded">
                  Nota 8,9 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                9. Furadeira e Parafusadeira DeWalt DCD700LC1 12V MAX
              </h3>
              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/1/Furadeira e Parafusadeira Dewalt Modelo DCD700LC1.webp"
                  alt="Furadeira e Parafusadeira Dewalt DCD700LC1 com bateria e carregador"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain mix-blend-multiply"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  A DCD700LC1 é o kit mais acessível para entrar na linha amarela, reunindo máquina de 1,1 kg, mandril de 3/8" (10 mm), uma bateria de 12V 1,3 Ah e carregador bivolt automático.
                </p>
                <p className="leading-relaxed">
                  Com 15 posições de torque chegando a 24 Nm e rotação variável de 0 a 1.500 rpm, ela resolve montagem de estantes, instalação de suportes leves e furos simples em pinus e alumínio fino.
                </p>
                <p className="leading-relaxed">
                  A empunhadura emborrachada e o LED frontal facilitam o trabalho em nichos escuros sem cansar o pulso.
                </p>
                <p className="leading-relaxed">
                  Para baixar o preço, o motor usa escovas de carvão tradicionais, o kit traz apenas uma bateria de 1,3 Ah e a cobertura padrão dessa versão é mais curta do que a linha XR de 3 anos.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-green-700" />
                    <span>Prós</span>
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm">
                    <li>Preço mais acessível para entrar no padrão DeWalt</li>
                    <li>Peso reduzido de 1,1 kg com 15 ajustes de torque</li>
                    <li>Carregador bivolt automático incluso na caixa</li>
                    <li>Freio elétrico e iluminação LED frontal</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <XIcon className="w-5 h-5 text-red-700" />
                    <span>Contras</span>
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm">
                    <li>Acompanha apenas 1 bateria de 1,3 Ah (menor autonomia)</li>
                    <li>Motor com escovas e torque de 24 Nm limitado ao uso leve</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700 space-y-2">
                <p className="leading-relaxed">
                  Quando vale a pena: para uso residencial eventual ou quem quer gastar o mínimo possível levando uma DeWalt 12V bivolt pronta para uso.
                </p>
                <p className="leading-relaxed">
                  Quando evitar: se você trabalha o dia todo sem pausas para recarga — nesse caso, a DCD710D2 com 2 baterias de 2 Ah vale mais a diferença.
                </p>
              </div>
              <AffiliateCard id="DeWalt DCD700LC1" />
            </section>
          </div>

          {/* Cross-Sell Complementar */}
          <div className="my-16 p-6 md:p-8 bg-gray-100 rounded-2xl border border-gray-200">
            <h2 className="text-2xl font-bold text-center text-[#1a1a1a] mb-3">
              Acessórios para Acompanhar Sua Parafusadeira DeWalt
            </h2>
            <p className="text-gray-700 text-center max-w-2xl mx-auto mb-8 leading-relaxed">
              Máquinas de torque alto pedem{' '}
              <a href="/melhor-bits-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                bits reforçados para impacto
              </a>
              , brocas bem afiadas e proteção ocular na bancada.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow text-center flex flex-col items-center">
                <div className="h-24 flex items-center justify-center mb-4">
                  <img
                    src="/images/blog/melhor-furadeira/20-Pontas-Para-Parafusar-Com-Estojo-DEWALT-DWMTCIR20.webp"
                    alt="Jogo de 20 Pontas Para Parafusar DeWalt Impact Ready DWMTCIR20"
                    width={200}
                    height={200}
                    loading="lazy"
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  Impact Ready 20 Peças
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Bits DeWalt DWMTCIR20</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Ponteiras com zona de torção feitas para aguentar os 205 Nm da DCF887B e DCF850B.
                </p>
                <a
                  href={products['Jogo de 20 Pontas Para Parafusar Com Estojo DEWALT-DWMTCIR20']?.link || '#'}
                  target="_blank"
                  rel="noopener noreferrer sponsored nofollow"
                  aria-label="Ver preço de Jogo de 20 Pontas Para Parafusar DeWalt"
                  className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-sm font-bold px-5 py-2.5 rounded-lg transition-colors mt-auto w-full uppercase"
                >
                  Ver Preço
                </a>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow text-center flex flex-col items-center">
                <div className="h-24 flex items-center justify-center mb-4">
                  <img
                    src="/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Brocas-mistas-15-psecas-Bosch.webp"
                    alt="Jogo de Brocas mistas 15 peças Bosch Mini X-Line"
                    width={200}
                    height={200}
                    loading="lazy"
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  Madeira, Metal e Parede
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Brocas Mistas 15 Peças</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Kit compacto de 3 a 8 mm para aproveitar as marchas de furação na hora que chegar a máquina.
                </p>
                <a
                  href={products['Jogo de Brocas mistas 15 peças – Bosch']?.link || '#'}
                  target="_blank"
                  rel="noopener noreferrer sponsored nofollow"
                  aria-label="Ver preço de Jogo de Brocas mistas 15 peças"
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
                  Segurança na Obra
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Óculos de Proteção Incolor</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Protege os olhos contra pó de gesso no drywall, cavacos de ferro e lascas de concreto.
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

          {/* Guia de Compra DeWalt */}
          <section className="space-y-12 mb-16">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
                Para Que Serve Cada Linha DeWalt na Prática
              </h2>
              <p className="text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
                Além de comparar números isolados de catálogo, separar as quatro famílias principais da marca evita comprar peso excessivo para MDF ou força de menos para alvenaria.
              </p>
              <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm mb-8">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead className="bg-gray-100 text-[#1a1a1a]">
                    <tr>
                      <th className="p-3 font-bold">Linha / Família</th>
                      <th className="p-3 font-bold">Porte e Ergonomia</th>
                      <th className="p-3 font-bold">Uso Principal</th>
                      <th className="p-3 font-bold">Modelos da Lista</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 text-gray-700">
                    {lineComparisonRows.map((row) => (
                      <tr key={row.line} className="hover:bg-gray-50">
                        <td className="p-3 font-bold text-[#1a1a1a]">{row.line}</td>
                        <td className="p-3">{row.weight}</td>
                        <td className="p-3">{row.focus}</td>
                        <td className="p-3">{row.examples}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
                Como Escolher a Melhor Parafusadeira DeWalt Sem Errar
              </h2>
              <div className="space-y-8 text-gray-700 leading-relaxed text-base sm:text-lg">
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Voltagem (12V vs. 20V MAX), Torque e Construção</h3>
                  <p className="leading-relaxed">
                    Os modelos de 12V MAX na faixa de 24 a 25 Nm bastam para montagem de móveis, elétrica leve e reparos em casa sem cansar o pulso.
                  </p>
                  <p className="leading-relaxed">
                    Para furos em aço, vigas de madeira maciça ou alvenaria, a plataforma 20V MAX entre 65 e 95 Nm (e 205 Nm nas chaves/parafusadeiras de impacto) garante fôlego sem superaquecer o motor — veja mais detalhes no ranking de{' '}
                    <a href="/melhor-parafusadeira-20v/" className="text-[#854d0e] font-semibold hover:underline">
                      melhor parafusadeira 20V
                    </a>
                    .
                  </p>
                  <p className="leading-relaxed">
                    A carcaça com polímero reforçado e caixa de redução metálica nas linhas Atomic e XR suporta quedas leves de obra melhor que modelos plásticos de entrada, sobretudo quando você compara alternativas no duelo{' '}
                    <a href="/qual-a-melhor-parafusadeira-bosch-ou-dewalt/" className="text-[#854d0e] font-semibold hover:underline">
                      parafusadeira Bosch ou DeWalt
                    </a>
                    .
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Híbrida com Impacto vs. Parafusadeira de Impacto 1/4"</h3>
                  <p className="leading-relaxed">
                    Se você só pode ter uma máquina na maleta, prefira uma furadeira e parafusadeira com função impacto de dois estágios e mandril de 1/2" (13 mm), como a DCD7781D2, que cobre desde brocas finas até tijolo e madeira.
                  </p>
                  <p className="leading-relaxed">
                    Observe o RPM máximo: duas marchas (400–550 rpm para aperto forte e 1.500–2.000 rpm para furos limpos) poupam o fio das brocas e mantêm o controle.
                  </p>
                  <p className="leading-relaxed">
                    Caso precise comparar outras marcas no mesmo nível de preço antes de decidir, consulte também nosso guia geral de{' '}
                    <a href="/melhor-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                      melhor parafusadeira
                    </a>
                    .
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Baterias, Acessórios Inclusos e Voltagem do Carregador</h3>
                  <p className="leading-relaxed">
                    Kits terminados em D2 (2 baterias de 2 Ah) ou P2T (2 baterias de 5 Ah) permitem trabalhar em revezamento enquanto uma célula carrega na base, ao contrário de kits com bateria única de 1,3 Ah ou versões "bare tool" sem energia.
                  </p>
                  <p className="leading-relaxed">
                    Confira sempre a descrição do anúncio quanto à rede elétrica do carregador: modelos como o DCD791D2-B2 costumam acompanhar base dedicada em 220V, enquanto versões bivolt ligam direto em 127V ou 220V.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Erros Comuns na Compra */}
          <section className="mb-14 bg-amber-50 border border-amber-200 rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
              <AlertTriangleIcon className="w-6 h-6 text-[#854d0e] shrink-0" />
              <span>Erros Comuns ao Comprar Uma Parafusadeira DeWalt</span>
            </h2>
            <ul className="space-y-3 text-gray-800 text-sm sm:text-base list-disc pl-5">
              <li>Comprar códigos terminados em B (DCF887B, DCF850B, DCF620B) achando que vêm com bateria e carregador na maleta.</li>
              <li>Fechar o pedido na versão 220V (como o DCD791D2-B2) sem conferir a tensão disponível nas tomadas da obra ou oficina.</li>
              <li>Confundir parafusadeira de impacto 1/4" com furadeira de impacto para alvenaria, descobrindo tarde que a ponta não aceita broca cilíndrica comum de vídea.</li>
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
                    Se você monta sua primeira caixa DeWalt 20V MAX, comece por um kit completo D2 com duas baterias e carregador bivolt (como a DCD7781D2 ou DCD708D2) para depois comprar máquinas avulsas terminadas em B gastando muito menos.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Nunca deixe a bateria 20V no fundo da mochila vazia por meses: guarde-a com cerca de meia carga em local seco e livre de poeira de gesso para preservar as células de íon-lítio.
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
              Perguntas Frequentes sobre Parafusadeiras DeWalt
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
              Conclusão: Qual Parafusadeira DeWalt Vale Mais a Pena?
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Para a maioria dos projetos entre madeira, ferro e alvenaria leve, a DeWalt DCD7781D2 entrega o kit mais versátil com motor brushless de 65 Nm, modo impacto e duas baterias de 2 Ah.
              </p>
              <p className="leading-relaxed">
                Quem trabalha em obras severas encontra força máxima na DCD996P2T com baterias de 5 Ah, enquanto montadores em locais estreitos ganham agilidade real na Atomic DCD708D2 e na ultracompacta DCF850B.
              </p>
              <p className="leading-relaxed">
                Para móveis e reparos residenciais leves, a DCD710D2-BR com duas baterias oferece ótimo equilíbrio, ficando a DCF620B para produção rápida de drywall e a DCD700LC1 como porta de entrada econômica.
              </p>
            </div>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
