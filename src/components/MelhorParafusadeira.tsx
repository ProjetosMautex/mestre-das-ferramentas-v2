import React, { useState } from 'react';
import { AffiliateCard } from './AffiliateCard';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';
import { products, type ProductId } from '../data/products';

const Check = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const X = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const ArrowRight = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

const ChevronDown = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
);

const ChevronUp = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="18 15 12 9 6 15"></polyline>
  </svg>
);

const HelpCircle = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10"></circle>
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
  </svg>
);

const ShoppingBag = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <path d="M16 10a4 4 0 0 1-8 0"></path>
  </svg>
);

const crossSellProducts = {
  "kit-brocas-bits": {
    name: "Kit Maleta Titânio 103 Peças Bosch",
    link: products["bosch-kit-maleta-titanio-103-pecas"]?.link || "https://meli.la/2enDio3",
    image: "/images/blog/1/kit brocas de titanio.webp"
  },
  "jogo-bits-25": {
    name: "Jogo de Bits Mini X-Line 25 Peças Bosch",
    link: products["BOSCH Kit de Pontas para Parafusar Mini X-Line com 25 Peças ｜ 2 607 017 400"]?.link || "https://meli.la/12a1c1R",
    image: "/images/blog/melhor-furadeira/Kit-de-Pontas-para-Parafusar-Mini-X-Line-com-25-Pecas-｜-2-607-017-400.webp"
  },
  "kit-epi": {
    name: "Óculos de Proteção Antiembaçante",
    link: products["Óculos de proteção"]?.link || "https://meli.la/1XUZWGd",
    image: "/images/blog/2/Óculos 3m Securefit Sf 100 Antiembaçante Lente Incolor.webp"
  }
};

interface ShowcaseItem {
  anchorId: string;
  productId: ProductId;
  shortName: string;
  category: string;
  score: string;
  thumbImage: string;
}

const showcaseItems: ShowcaseItem[] = [
  {
    anchorId: "vonder-pfv-012i",
    productId: "parafusadeira-vonder-pfv-012i",
    shortName: "Vonder PFV 012I",
    category: "Uso Doméstico (Melhor pelo Preço)",
    score: "9.4 / 10",
    thumbImage: "/images/blog/melhor-furadeira/ParafusadeiraFuradeira-de-Impacto-a-Bateria-12-V-PFV-120I-thumb.webp"
  },
  {
    anchorId: "wap-bpfi-12k4",
    productId: "parafusadeira-wap-bpfi-12k4",
    shortName: "WAP BPFI 12K4",
    category: "Uso Doméstico (30 Nm + Impacto)",
    score: "9.3 / 10",
    thumbImage: "/images/blog/melhor-furadeira/Parafusadeira e Furadeira WAP BPFI 12K4.webp"
  },
  {
    anchorId: "bosch-gsr-1000",
    productId: "parafusadeira-bosch-gsr-1000",
    shortName: "Bosch GSR 1000 Smart",
    category: "Uso Doméstico (Leve / Recarga 1h)",
    score: "9.4 / 10",
    thumbImage: "/images/blog/melhor-parafusadeira/Parafusadeira Furadeira Bosch GSR 1000-thumb.webp"
  },
  {
    anchorId: "wap-bpf-12k3",
    productId: "parafusadeira-wap-bpf-12k3",
    shortName: "WAP BPF 12K3",
    category: "Uso Doméstico (Entrada Econômica)",
    score: "9.0 / 10",
    thumbImage: "/images/blog/melhor-parafusadeira/Parafusadeira WAP BPF 12K3-thumb.webp"
  },
  {
    anchorId: "black-decker-bcd704",
    productId: "BLACK+DECKER Parafusadeira Furadeira Impacto 3/8″ 20 V ｜ BCD704C1-BR",
    shortName: "Black+Decker BCD704",
    category: "Intermediária (20V 37 Nm)",
    score: "9.4 / 10",
    thumbImage: "/images/blog/melhor-furadeira-e-parafusadeira/Parafusadeira-Furadeira-Impacto-38-20-V-｜-BCD704C1-BR.webp"
  },
  {
    anchorId: "makita-hp333",
    productId: "Parafusadeira e Furadeira Makita HP333",
    shortName: "Makita HP333",
    category: "Intermediária (12V 2 Baterias)",
    score: "9.6 / 10",
    thumbImage: "/images/blog/melhor-furadeira-e-parafusadeira/Parafusadeira e Furadeira de Impacto HP333 com 2 Baterias – Makita.webp"
  },
  {
    anchorId: "bosch-gsb-120-li",
    productId: "Bosch ｜ Parafusadeira Furadeira 12 V ｜ GSB 120-LI",
    shortName: "Bosch GSB 120-LI",
    category: "Intermediária (12V 2,0Ah ECP)",
    score: "9.6 / 10",
    thumbImage: "/images/blog/melhor-parafusadeira/Parafusadeira-Furadeira-12-V-｜-GSB-120-LI.webp"
  },
  {
    anchorId: "bosch-gsb-185-li",
    productId: "parafusadeira-bosch-gsb-185-li",
    shortName: "Bosch GSB 185-LI",
    category: "Profissional (18V Brushless)",
    score: "9.8 / 10",
    thumbImage: "/images/blog/melhor-parafusadeira/Bosch GSB 185-LI e Kit 300 Pecas-thumb.webp"
  },
  {
    anchorId: "dewalt-dcd7781d2",
    productId: "parafusadeira-dewalt-dcd7781d2",
    shortName: "DeWalt DCD7781D2",
    category: "Profissional (20V 2 Baterias)",
    score: "9.8 / 10",
    thumbImage: "/images/blog/melhor-parafusadeira/Parafusadeira DeWalt DCD7781D2-thumb.webp"
  }
];

export const MelhorParafusadeira: React.FC = () => {
  const [quizResult, setQuizResult] = useState<'casa' | 'frequente' | 'profissional' | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqData: { question: string; answer: React.ReactNode[] }[] = [
    {
      question: "Qual a melhor parafusadeira para uso doméstico?",
      answer: [
        "Para uso doméstico geral, a Vonder PFV 012I e a WAP BPFI 12K4 são as melhores opções, pois trazem impacto para furos leves em parede e kit completo.",
        "Já se você só quer montar móveis com agilidade e recarga rápida em 1 hora, a Bosch GSR 1000 Smart é a mais prática."
      ]
    },
    {
      question: "Qual a melhor parafusadeira barata e boa?",
      answer: [
        "A WAP BPFI 12K4 é a melhor opção barata e boa hoje, entregando 30 Nm de torque, função impacto, duas velocidades e maleta completa por um preço acessível.",
        "Se quiser gastar ainda menos e não precisar furar paredes, a WAP BPF 12K3 resolve reparos simples e montagem de móveis."
      ]
    },
    {
      question: "Parafusadeira de 12V é boa?",
      answer: [
        <>
          Sim, a{' '}
          <a href="/melhor-parafusadeira-12v/" className="text-[#854d0e] font-semibold hover:underline">
            parafusadeira de 12V
          </a>{' '}
          é excelente para a maioria das tarefas domésticas e até para uso frequente, desde que você escolha uma boa marca.
        </>,
        "Ela se destaca por ser leve, compacta e confortável, perfeita para montar móveis e trabalhar em cantos apertados sem cansar o braço.",
        "Modelos com impacto, como Makita HP333 e Bosch GSB 120-LI, encaram até alvenaria leve, deixando as 18V apenas para serviços pesados."
      ]
    },
    {
      question: "Parafusadeira de 21V é melhor que a de 12V?",
      answer: [
        "Nem sempre, pois a maioria das parafusadeiras de 21V baratas usa números inflados e perde em força real para uma 12V de marca confiável, como Bosch ou Makita.",
        "Antes de olhar os volts, confira sempre o torque em Nm e a reputação do fabricante."
      ]
    },
    {
      question: "Qual a melhor marca de parafusadeira barata?",
      answer: [
        "Entre as marcas baratas, WAP e Vonder são as mais confiáveis.",
        "Elas entregam boa construção, kits completos e suporte real no Brasil sem pesar no bolso."
      ]
    },
    {
      question: "Quando vale subir para a profissional?",
      answer: [
        "Vale subir quando você usa a ferramenta todo dia para trabalhar.",
        "Modelos 18V ou 20V brushless garantem força, mandril de 13 mm e autonomia sem paradas."
      ]
    }
  ];

  return (
    <div className="font-sans bg-gray-50 text-[#1a1a1a]">
      {/* 1. HERO SECTION */}
      <div className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            fetchPriority="high"
            src="/images/blog/melhor-parafusadeira/melhor-parafusadeira.webp"
            srcSet="/images/blog/melhor-parafusadeira/melhor-parafusadeira-small.webp 490w, /images/blog/melhor-parafusadeira/melhor-parafusadeira.webp 667w"
            sizes="(max-width: 768px) 490px, 667px"
            alt="Seleção das melhores parafusadeiras e furadeiras custo-benefício"
            title="Melhor Parafusadeira e Furadeira: Top 9 Custo-Benefício (2026)"
            width={800}
            height={533}
            className="w-full h-full object-cover opacity-20 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 via-[#1a1a1a]/95 to-[#1a1a1a]"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-5xl font-black mb-6 leading-tight text-white tracking-tight">
            Melhor Parafusadeira e Furadeira:
            <span className="block text-[#FFD700]">Top 9 Custo-Benefício (2026)</span>
          </h1>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-gray-300 text-sm md:text-base">
            <div className="flex items-center gap-2">
              <span>Por</span>
              <a
                href="/author/severino-torquato/"
                className="flex items-center gap-2 hover:text-[#FFD700] transition-colors font-semibold group"
              >
                <img
                  src="/images/autores/severino-torquato-small.webp"
                  alt=""
                  aria-hidden="true"
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full border-2 border-[#FFD700] group-hover:scale-110 transition-transform object-cover"
                />
                Severino Torquato
              </a>
              <span className="text-gray-500">•</span>
              <span className="text-gray-400 text-xs sm:text-sm">Técnico em Manutenção</span>
            </div>
          </div>
        </div>
      </div>

      {/* Container Central */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <ExitIntentPopup />

        {/* 2. INTRODUÇÃO */}
        <div className="space-y-4 prose prose-lg max-w-none text-gray-700 mb-10">
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Escolher a melhor parafusadeira e furadeira fica muito mais fácil quando você olha para o uso real, e não apenas para a voltagem impressa na caixa.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Depois de anos testando e usando essas ferramentas na prática, reuni os modelos com o melhor custo-benefício e os melhores para uso mais pesado.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Neste guia direto, você encontra as opções divididas por nível de exigência, desde pequenos reparos em casa até a entrada no uso profissional, para acertar na compra sem gastar à toa.
          </p>
        </div>

        {/* 3. SIMULADOR RÁPIDO ANTES DA VITRINE */}
        <div className="my-8 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
          <div className="flex items-center gap-3 mb-4">
            <HelpCircle className="text-[#FFD700] w-6 h-6 animate-pulse shrink-0" />
            <h2 className="text-xl font-bold">Simulador Rápido: Qual nível combina com o seu uso?</h2>
          </div>
          <p className="text-gray-300 text-sm mb-4">
            Escolha a sua rotina abaixo para ir direto ao bloco indicado na lista:
          </p>

          <div className="grid sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setQuizResult('casa')}
              className={`py-3 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center text-sm ${
                quizResult === 'casa'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Pequenas Tarefas em Casa</span>
              <ArrowRight size={18} />
            </button>

            <button
              type="button"
              onClick={() => setQuizResult('frequente')}
              className={`py-3 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center text-sm ${
                quizResult === 'frequente'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Uso Frequente</span>
              <ArrowRight size={18} />
            </button>

            <button
              type="button"
              onClick={() => setQuizResult('profissional')}
              className={`py-3 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center text-sm ${
                quizResult === 'profissional'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Entrada Profissional</span>
              <ArrowRight size={18} />
            </button>
          </div>

          {quizResult && (
            <div className="mt-6 p-4 bg-gray-800/80 border border-gray-700 rounded-xl">
              {quizResult === 'casa' && (
                <p className="text-sm leading-relaxed text-gray-200">
                  Ideal para montar móveis e pequenos reparos: veja{' '}
                  <a href="#vonder-pfv-012i" className="text-[#FFD700] underline font-bold">
                    Vonder PFV 012I
                  </a>
                  ,{' '}
                  <a href="#wap-bpfi-12k4" className="text-[#FFD700] underline font-bold">
                    Wap BPFI 12K4
                  </a>{' '}
                  e{' '}
                  <a href="#bosch-gsr-1000" className="text-[#FFD700] underline font-bold">
                    Bosch GSR 1000 Smart
                  </a>
                  .
                </p>
              )}
              {quizResult === 'frequente' && (
                <p className="text-sm leading-relaxed text-gray-200">
                  Para quem faz projetos regulares e fura alvenaria: confira{' '}
                  <a href="#black-decker-bcd704" className="text-[#FFD700] underline font-bold">
                    Black+Decker BCD704
                  </a>
                  ,{' '}
                  <a href="#makita-hp333" className="text-[#FFD700] underline font-bold">
                    Makita HP333
                  </a>{' '}
                  e{' '}
                  <a href="#bosch-gsb-120-li" className="text-[#FFD700] underline font-bold">
                    Bosch GSB 120-LI
                  </a>
                  .
                </p>
              )}
              {quizResult === 'profissional' && (
                <p className="text-sm leading-relaxed text-gray-200">
                  Pensada para rotina de trabalho e serviços pesados: confira{' '}
                  <a href="#bosch-gsb-185-li" className="text-[#FFD700] underline font-bold">
                    Bosch GSB 185-LI
                  </a>{' '}
                  e{' '}
                  <a href="#dewalt-dcd7781d2" className="text-[#FFD700] underline font-bold">
                    DeWalt DCD7781D2
                  </a>
                  .
                </p>
              )}
            </div>
          )}
        </div>

        {/* 4. VITRINE / TABELA RESUMO (3 COLUNAS NO MOBILE) */}
        <div className="mb-16 max-w-[850px] mx-auto bg-white p-3 rounded-2xl sm:p-6 border border-gray-200 shadow-sm">
          <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
            Resumo Rápido: Melhores Opções Analisadas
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
                  const product = products[item.productId];
                  const displayName = product?.name || item.shortName;
                  const affiliateUrl = product?.link || "#";

                  return (
                    <tr key={item.anchorId} className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50/80 transition-colors">
                      <td className="p-2 align-middle text-center">
                        <div className="w-[45px] h-[45px] sm:w-[60px] sm:h-[60px] border border-gray-200 rounded flex items-center justify-center p-0.5 bg-white mx-auto">
                          <img
                            src={item.thumbImage}
                            alt={displayName}
                            title={displayName}
                            width={60}
                            height={60}
                            className="max-w-full max-h-full block object-contain mix-blend-multiply"
                            loading="lazy"
                          />
                        </div>
                      </td>
                      <td className="p-2 align-middle">
                        <a href={`#${item.anchorId}`} className="text-sm sm:text-base font-bold text-[#1a1a1a] hover:text-[#854d0e] hover:underline leading-tight block">
                          {item.shortName}
                        </a>
                        <div className="text-[11px] text-gray-600 mt-1 md:hidden">
                          {item.category}
                        </div>
                        <div className="text-[11px] font-bold text-[#854d0e] mt-0.5 sm:hidden">
                          Nota: {item.score}
                        </div>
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

        {/* 5. ANTES DE ESCOLHER */}
        <section className="mb-14 space-y-10">
          <div>
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Antes de escolher, ache o seu tipo de uso
            </h2>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                O erro mais comum é comprar uma máquina fraca demais para furar parede ou pagar caro em uma ferramenta profissional que vai ficar parada na gaveta.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Identifique sua rotina abaixo para focar apenas nos modelos certos para você.
              </p>
            </div>
          </div>
        </section>

        {/* 6. ANÁLISE DOS 9 MODELOS */}
        <div className="space-y-16">
          <section className="space-y-14">
            <div>
              <h2 className="text-3xl font-extrabold text-[#1a1a1a] border-b-4 border-[#FFD700] pb-2 mb-6">
                As 4 melhores parafusadeiras para uso doméstico
              </h2>
              <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Se o seu objetivo é montar móveis, apertar dobradiças, instalar prateleiras leves e resolver pequenos imprevistos em casa, você não precisa de uma máquina pesada nem cara.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Nessa faixa, o que mais importa é leveza, praticidade no gatilho e bateria que segura carga para o serviço do fim de semana.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Abaixo, separei os modelos 12V que entregam o melhor equilíbrio entre preço e eficiência.
                </p>
              </div>
            </div>

            {/* 1. Vonder PFV 012I */}
            <section id="vonder-pfv-012i" className="scroll-mt-24 pt-6">
              <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                1. Vonder PFV 012I, a melhor compra pelo preço
              </h3>

              <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <img
                  src="/images/blog/melhor-parafusadeira/Parafusadeira Furadeira Vonder Pfv 012i 12 V.webp"
                  alt="Parafusadeira Furadeira Vonder PFV 012I 12V com maleta e acessórios"
                  title="Parafusadeira Furadeira Vonder Pfv 012i 12 V"
                  className="max-h-80 object-contain mix-blend-multiply"
                  width={800}
                  height={533}
                  loading="lazy"
                />
              </div>

              <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  A Vonder PFV 012I entrega o conjunto mais completo pelo que custa na categoria de entrada.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Com bateria de 12V, 23 Nm de torque e função impacto de até 21.000 ipm, ela vai além da montagem de móveis e encara furos leves em alvenaria, madeira de até 20 mm e aço de até 10 mm.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  As duas velocidades mecânicas e as 18 posições de torque dão controle real no gatilho para não espanar parafusos.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Pesando cerca de 1,09 kg, é confortável de segurar e já vem pronta para usar, com maleta, carregador bivolt, brocas, bits e soquete magnético.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  O ponto de atenção é a bateria única de 1,3Ah com recarga lenta.
                </p>
              </div>

              <AffiliateCard id="parafusadeira-vonder-pfv-012i" />

              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                  <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                    <Check size={20} className="text-green-700" /> Prós
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                    <li>Função impacto (até 21.000 ipm) para furos leves em alvenaria.</li>
                    <li>Duas velocidades mecânicas e 18 níveis de torque.</li>
                    <li>Kit completo com maleta, brocas, bits e carregador bivolt.</li>
                    <li>Leve (1,09 kg), com LED e mandril de aperto rápido de 10 mm.</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                  <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                    <X size={20} className="text-red-600" /> Contras
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                    <li>Acompanha apenas uma bateria de 1,3Ah.</li>
                    <li>Tempo de carregamento lento (de 3 a 5 horas).</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* 2. Wap BPFI 12K4 */}
            <section id="wap-bpfi-12k4" className="scroll-mt-24 pt-8 border-t border-gray-100">
              <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                2. Wap BPFI 12K4, a rival mais em conta
              </h3>

              <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <img
                  src="/images/blog/melhor-furadeira/Parafusadeira e Furadeira WAP BPFI 12K4.webp"
                  alt="Parafusadeira e Furadeira WAP BPFI 12K4 12V com função impacto e maleta"
                  title="Parafusadeira e Furadeira WAP BPFI 12K4"
                  className="max-h-80 object-contain mix-blend-multiply"
                  width={800}
                  height={533}
                  loading="lazy"
                />
              </div>

              <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  A WAP BPFI 12K4 entra na briga direta com a Vonder oferecendo números de ficha técnica até mais fortes por um preço geralmente mais baixo.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Ela entrega 30 Nm de torque máximo, bateria removível de 12V com 1,5Ah e função impacto de até 22.000 batidas por minuto, dando fôlego extra para furar madeira até 35 mm, aço até 10 mm e concreto até 12 mm.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Na prática, as duas velocidades mecânicas de até 400 e 1.500 rpm, combinadas aos 18 níveis de torque, facilitam tanto o aperto delicado em móveis quanto perfurações mais rápidas.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Pesando apenas 1,1 kg, conta com iluminação LED, indicador de carga e vem em maleta com carregador, seis brocas, seis bits e suporte magnético.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Assim como a rival, peca por trazer só uma bateria e exigir de 3 a 5 horas na tomada.
                </p>
              </div>

              <AffiliateCard id="parafusadeira-wap-bpfi-12k4" />

              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                  <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                    <Check size={20} className="text-green-700" /> Prós
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                    <li>Torque de 30 Nm e impacto de até 22.000 bpm, acima da média nos 12V.</li>
                    <li>Bateria de 1,5Ah com indicador de carga e iluminação LED.</li>
                    <li>Duas velocidades mecânicas (até 1.500 rpm) e 18 níveis de torque.</li>
                    <li>Kit completo com maleta, 6 brocas, 6 bits e suporte magnético.</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                  <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                    <X size={20} className="text-red-600" /> Contras
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                    <li>Vem com apenas uma bateria removível.</li>
                    <li>Recarga demorada, levando de 3 a 5 horas.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* 3. Bosch GSR 1000 Smart */}
            <section id="bosch-gsr-1000" className="scroll-mt-24 pt-8 border-t border-gray-100">
              <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                3. Bosch GSR 1000 Smart, a leve e confiável
              </h3>

              <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <img
                  src="/images/blog/melhor-parafusadeira/Parafusadeira Furadeira Bosch GSR 1000.webp"
                  alt="Parafusadeira Furadeira Bosch GSR 1000 Smart 12V com maleta e acessórios"
                  title="Parafusadeira Furadeira Bosch GSR 1000"
                  className="max-h-80 object-contain mix-blend-multiply"
                  width={800}
                  height={533}
                  loading="lazy"
                />
              </div>

              <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  A{' '}
                  <a href="/parafusadeira-bosch-gsr-1000-smart-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                    Bosch GSR 1000 Smart
                  </a>{' '}
                  é a escolha certa para quem prioriza ergonomia, confiabilidade de marca e agilidade na hora de montar móveis ou fazer pequenos reparos em casa.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Com bateria de íons de lítio de 12V e 1,5 Ah, ela se destaca exatamente onde as rivais baratas pecam: a recarga leva cerca de 1 hora no carregador bivolt, entregando autonomia de até 600 parafusamentos.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Seu design compacto com punho emborrachado facilita o trabalho em cantos apertados, trazendo LED, indicador de carga, reversão e velocidade variável de até 700 rpm.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Com 15 Nm de torque, mandril de aperto rápido de 0,8 a 6 mm e sem função de impacto, seu foco real é parafusar e furar madeira até 10 mm ou metal até 6 mm, não sendo indicada para concreto.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  O conjunto anunciado de 3,3 kg vem recheado: maleta, 10 bits com adaptador magnético, jogo de 40 peças com catraca reversível e soquetes, além de 300 peças entre brocas, bits e buchas.
                </p>
              </div>

              <AffiliateCard id="parafusadeira-bosch-gsr-1000" />

              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                  <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                    <Check size={20} className="text-green-700" /> Prós
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                    <li>Recarga rápida em cerca de 1 hora com carregador bivolt.</li>
                    <li>Autonomia de até 600 parafusamentos por carga.</li>
                    <li>Design compacto, punho emborrachado, LED e indicador de carga.</li>
                    <li>Kit completo com maleta, 40 peças com catraca/soquetes e 300 acessórios.</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                  <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                    <X size={20} className="text-red-600" /> Contras
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                    <li>Não possui função de impacto para furar alvenaria ou concreto.</li>
                    <li>Mandril limitado a 6 mm e torque mais baixo (15 Nm).</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* 4. WAP BPF 12K3 */}
            <section id="wap-bpf-12k3" className="scroll-mt-24 pt-8 border-t border-gray-100">
              <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                4. Furadeira Parafusadeira Bateria Kit WAP BPF 12K3
              </h3>

              <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <img
                  src="/images/blog/melhor-parafusadeira/Parafusadeira WAP BPF 12K3.webp"
                  alt="Parafusadeira WAP BPF 12K3 12V com maleta e kit de acessórios"
                  title="Parafusadeira WAP BPF 12K3"
                  className="max-h-80 object-contain mix-blend-multiply"
                  width={800}
                  height={533}
                  loading="lazy"
                />
              </div>

              <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  A WAP BPF 12K3 é a opção de entrada mais simples para quem precisa apenas do básico em casa.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Com bateria de íons de lítio de 12V, torque máximo de 17 Nm e rotação de até 740 rpm, ela atende bem tarefas de baixa e média dificuldade, como montar móveis, apertar dobradiças e fazer furos leves.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Seu mandril de aperto rápido de 10 mm facilita a troca de acessórios, enquanto o corpo compacto de 1,1 kg garante ótimo manuseio.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  O kit já vem com maleta, carregador bivolt, bits e brocas, mas deixa a desejar por não trazer iluminação LED.
                </p>
              </div>

              <AffiliateCard id="parafusadeira-wap-bpf-12k3" />

              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                  <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                    <Check size={20} className="text-green-700" /> Prós
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                    <li>Leve (1,1 kg) e compacta, fácil de manusear em reparos domésticos.</li>
                    <li>Mandril de aperto rápido de 10 mm.</li>
                    <li>Kit completo com maleta, bits, brocas e carregador bivolt.</li>
                    <li>Ótima porta de entrada econômica para tarefas de baixa e média dificuldade.</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                  <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                    <X size={20} className="text-red-600" /> Contras
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                    <li>Não possui iluminação LED para áreas com pouca luz.</li>
                    <li>Torque mais básico (17 Nm) e rotação limitada a 740 rpm.</li>
                  </ul>
                </div>
              </div>
            </section>
          </section>

          <BunnerDoMeio />

          {/* AS 3 INTERMEDIÁRIAS */}
          <section className="space-y-14">
            <h2 className="text-3xl font-extrabold text-[#1a1a1a] border-b-4 border-[#FFD700] pb-2">
              As 3 intermediárias para uso mais frequente
            </h2>

            {/* 5. Black+Decker BCD704 */}
            <section id="black-decker-bcd704" className="scroll-mt-24 pt-6">
              <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                5. Black+Decker BCD704, o pé nos 20V
              </h3>

              <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <img
                  src="/images/blog/melhor-furadeira-e-parafusadeira/Parafusadeira-Furadeira-Impacto-38-20-V-｜-BCD704C1-BR.webp"
                  alt="BLACK+DECKER Parafusadeira Furadeira de Impacto 20V BCD704C1-BR"
                  title="BLACK+DECKER Parafusadeira Furadeira Impacto 3/8″ 20 V ｜ BCD704C1-BR"
                  className="max-h-80 object-contain mix-blend-multiply"
                  width={800}
                  height={533}
                  loading="lazy"
                />
              </div>

              <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  A BLACK+DECKER BCD704C1 é a porta de entrada ideal para quem quer sair dos 12V e dar o salto para os 20V sem pagar o preço de linha profissional.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Com torque máximo de 37 Nm e impacto de até 21.000 ipm, ela entrega fôlego de sobra para serviços frequentes em madeira de até 20 mm, além de metal e alvenaria de até 10 mm.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Suas duas velocidades mecânicas de até 400 e 1.400 rpm, somadas às 11 posições de torque, dão controle firme tanto no parafusamento quanto nas perfurações.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Mesmo sendo 20V, chama atenção pelo corpo compacto de cerca de 1 kg, com empunhadura emborrachada, LED integrado, rotação reversível e mandril de aperto rápido de 10 mm.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Outro acerto é a compatibilidade com a plataforma POWERCONNECT 20V MAX, embora o kit venha enxuto, com apenas uma bateria, carregador e ponteiras de fenda.
                </p>
              </div>

              <AffiliateCard id="BLACK+DECKER Parafusadeira Furadeira Impacto 3/8″ 20 V ｜ BCD704C1-BR" />

              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                  <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                    <Check size={20} className="text-green-700" /> Prós
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                    <li>Torque forte de 37 Nm e impacto de até 21.000 ipm na linha 20V.</li>
                    <li>Compatível com o ecossistema de baterias POWERCONNECT 20V MAX.</li>
                    <li>Corpo compacto e muito leve (cerca de 1 kg), com LED e punho emborrachado.</li>
                    <li>Duas velocidades mecânicas (até 1.400 rpm) e mandril de aperto rápido de 10 mm.</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                  <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                    <X size={20} className="text-red-600" /> Contras
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                    <li>Kit mais enxuto, trazendo apenas ponteiras de fenda e sem maleta.</li>
                    <li>Menos posições de ajuste de torque (11) em relação a outras intermediárias.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* 6. Makita HP333 */}
            <section id="makita-hp333" className="scroll-mt-24 pt-8 border-t border-gray-100">
              <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                6. Makita HP333, a 12V premium
              </h3>

              <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <img
                  src="/images/blog/melhor-furadeira-e-parafusadeira/Parafusadeira e Furadeira de Impacto HP333 com 2 Baterias – Makita.webp"
                  alt="Parafusadeira e Furadeira Makita HP333 12V com duas baterias"
                  title="Parafusadeira e Furadeira Makita HP333"
                  className="max-h-80 object-contain mix-blend-multiply"
                  width={800}
                  height={533}
                  loading="lazy"
                />
              </div>

              <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  A Makita HP333DWYX3 mostra por que uma boa 12V de linha profissional muitas vezes supera modelos genéricos de voltagem maior.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Com torque de 30 Nm em junta rígida, 14 Nm em junta flexível e 20 níveis de ajuste, ela oferece controle preciso no gatilho, reforçado pelo freio instantâneo.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Suas duas velocidades mecânicas chegam a 450 rpm na baixa e 1.700 rpm na alta, com impacto de até 25.500 ipm para furar madeira até 21 mm, aço até 10 mm e alvenaria até 8 mm.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  O grande trunfo para uso frequente é o kit já vir com duas baterias de 1,5Ah e carregador bivolt, garantindo ritmo sem paradas.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Pesando cerca de 0,93 kg sem bateria, tem corpo compacto, punho emborrachado, mandril de aperto rápido de 10 mm, LED, gancho para cinto e 1 ano de garantia.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Por outro lado, não acompanha maleta nem brocas, e sua perfuração em alvenaria fica em 8 mm.
                </p>
              </div>

              <AffiliateCard id="Parafusadeira e Furadeira Makita HP333" />

              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                  <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                    <Check size={20} className="text-green-700" /> Prós
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                    <li>Acompanha duas baterias de 1,5Ah e carregador bivolt para trabalhar sem pausas.</li>
                    <li>Alta rotação (até 1.700 rpm) e impacto de até 25.500 ipm.</li>
                    <li>20 níveis de torque, freio instantâneo e empunhadura emborrachada.</li>
                    <li>Muito leve (0,93 kg sem bateria), compacta, com LED e gancho para cinto.</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                  <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                    <X size={20} className="text-red-600" /> Contras
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                    <li>Capacidade de perfuração em alvenaria limitada a 8 mm.</li>
                    <li>Não acompanha maleta, brocas ou bits no kit.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* 7. Bosch GSB 120-LI */}
            <section id="bosch-gsb-120-li" className="scroll-mt-24 pt-8 border-t border-gray-100">
              <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                7. Bosch GSB 120-LI, a que não te deixa na mão
              </h3>

              <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <img
                  src="/images/blog/melhor-parafusadeira/Parafusadeira-Furadeira-12-V-｜-GSB-120-LI.webp"
                  alt="Bosch Parafusadeira Furadeira 12V GSB 120-LI com bateria 2,0Ah"
                  title="Bosch ｜ Parafusadeira Furadeira 12 V ｜ GSB 120-LI"
                  className="max-h-80 object-contain mix-blend-multiply"
                  width={800}
                  height={533}
                  loading="lazy"
                />
              </div>

              <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  A Bosch GSB 120-LI é o tipo de ferramenta que transmite confiança logo no primeiro aperto de gatilho, sendo excelente para quem usa com frequência e busca durabilidade.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Com bateria de 12V e 2,0Ah, ela entrega 30 Nm de torque máximo, duas velocidades variáveis de até 400 e 1.500 rpm e até 22.500 impactos por minuto.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  São 20 posições de torque, mais modos de perfuração e impacto, furando madeira até 20 mm, aço até 10 mm e alvenaria até 8 mm.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Pesando apenas 900 g sem bateria, traz punho emborrachado, LED, reversão, mandril de aperto rápido de 10 mm e proteção eletrônica das células (ECP), que prolonga a vida útil da bateria.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Acompanha carregador GAL 12V-20, mas o kit enxuto traz só uma bateria e não inclui maleta nem brocas.
                </p>
              </div>

              <AffiliateCard id="Bosch ｜ Parafusadeira Furadeira 12 V ｜ GSB 120-LI" />

              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                  <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                    <Check size={20} className="text-green-700" /> Prós
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                    <li>Bateria de 2,0Ah com proteção eletrônica (ECP) para maior durabilidade.</li>
                    <li>30 Nm de torque, 20 níveis de ajuste e até 22.500 impactos por minuto.</li>
                    <li>Muito leve (900 g sem bateria), com empunhadura emborrachada e LED.</li>
                    <li>Duas velocidades mecânicas (até 1.500 rpm) e mandril de 1,5 a 10 mm.</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                  <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                    <X size={20} className="text-red-600" /> Contras
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                    <li>Capacidade de perfuração em alvenaria limitada a 8 mm.</li>
                    <li>Kit vem com apenas uma bateria, sem maleta ou acessórios.</li>
                  </ul>
                </div>
              </div>
            </section>
          </section>

          {/* A ENTRADA PARA O USO PROFISSIONAL */}
          <section className="space-y-14">
            <h2 className="text-3xl font-extrabold text-[#1a1a1a] border-b-4 border-[#FFD700] pb-2">
              A entrada para o uso profissional
            </h2>

            {/* 8. Bosch GSB 185-LI */}
            <section id="bosch-gsb-185-li" className="scroll-mt-24 pt-6">
              <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                8. Bosch GSB 185-LI
              </h3>

              <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <img
                  src="/images/blog/melhor-parafusadeira/Bosch GSB 185-LI e Kit 300 Pecas.webp"
                  alt="Parafusadeira e furadeira de impacto Bosch GSB 185-LI com maleta e kit de 300 acessórios"
                  title="Bosch GSB 185-LI e Kit 300 Pecas"
                  className="max-h-80 object-contain mix-blend-multiply"
                  width={800}
                  height={533}
                  loading="lazy"
                />
              </div>

              <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  A Bosch GSB 185-LI Professional marca o salto real para quem precisa de força e durabilidade no uso profissional.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Equipada com motor brushless (sem escovas de carvão), ela entrega 60 Nm de torque máximo, mandril de aperto rápido de 13 mm e duas velocidades variáveis que chegam a 500 e 1.900 rpm.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  São 20 posições de ajuste de torque, além das funções parafusadeira e furadeira com impacto, dando fôlego para perfurar madeira até 35 mm, aço até 10 mm e alvenaria até 10 mm sem perder rendimento.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  O corpo traz indicador de carga da bateria e empunhadura com revestimento Soft Grip, oferecendo firmeza em jornadas longas, somado à garantia de até 2 anos mediante registro no aplicativo BeConnected.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Este kit é bastante completo, trazendo uma bateria de 18V 2,0Ah, carregador bivolt, maleta de transporte e 300 acessórios The Black Tools entre brocas, bits, prolongador e buchas, pesando cerca de 3,35 kg no conjunto.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  O único porém para uso intenso é vir com apenas uma bateria de 2,0Ah.
                </p>
              </div>

              <AffiliateCard id="parafusadeira-bosch-gsb-185-li" />

              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                  <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                    <Check size={20} className="text-green-700" /> Prós
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                    <li>Motor brushless (sem escovas), mais durável e eficiente.</li>
                    <li>Torque forte de 60 Nm e mandril de aperto rápido de 13 mm.</li>
                    <li>Kit completo com maleta, carregador bivolt e 300 acessórios.</li>
                    <li>Empunhadura Soft Grip e garantia de até 2 anos no app BeConnected.</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                  <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                    <X size={20} className="text-red-600" /> Contras
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                    <li>Acompanha apenas uma bateria de 18V e 2,0Ah.</li>
                    <li>Capacidade em alvenaria limitada a 10 mm apesar dos 18V.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* 9. DeWalt DCD7781D2 */}
            <section id="dewalt-dcd7781d2" className="scroll-mt-24 pt-8 border-t border-gray-100">
              <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                9. Parafusadeira DeWalt DCD7781D2, a entrada no uso de trabalho
              </h3>

              <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <img
                  src="/images/blog/melhor-parafusadeira/Parafusadeira DeWalt DCD7781D2.webp"
                  alt="Parafusadeira e furadeira de impacto DeWalt DCD7781D2 20V Brushless com duas baterias e maleta"
                  title="Parafusadeira DeWalt DCD7781D2"
                  className="max-h-80 object-contain mix-blend-multiply"
                  width={800}
                  height={533}
                  loading="lazy"
                />
              </div>

              <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  A DEWALT DCD7781D2BR é uma das escolhas mais seguras para quem já usa a ferramenta para trabalhar e precisa de rendimento constante o dia todo.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Equipada com motor brushless (sem escovas de carvão) e bateria de 20V MAX, ela entrega 65 Nm de torque máximo e até 29.750 impactos por minuto, encarando perfurações pesadas de até 38 mm em madeira e 13 mm em metal ou concreto.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  O mandril de aperto rápido de 13 mm, as duas velocidades variáveis de 500 a 1.750 rpm e as 15 posições de torque garantem controle firme do parafusamento à alvenaria.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Na rotina de obra, o grande diferencial é o kit pronto para uso contínuo: duas baterias de 2 Ah, carregador bivolt com recarga em cerca de 1 hora e maleta resistente.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Pesando 1,5 kg, traz LED, empunhadura emborrachada e 2 anos de garantia, faltando apenas bits e brocas no conjunto.
                </p>
              </div>

              <AffiliateCard id="parafusadeira-dewalt-dcd7781d2" />

              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                  <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                    <Check size={20} className="text-green-700" /> Prós
                  </h4>
                  <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                    <li>Motor brushless de 20V MAX com 65 Nm de torque e até 29.750 ipm.</li>
                    <li>Kit completo para o dia todo com duas baterias de 2 Ah, recarga em 1 hora e maleta.</li>
                    <li>Mandril de aperto rápido de 13 mm e perfuração de até 13 mm em metal e concreto.</li>
                    <li>Empunhadura emborrachada, iluminação LED e 2 anos de garantia de fábrica.</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                  <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                    <X size={20} className="text-red-600" /> Contras
                  </h4>
                  <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                    <li>Não acompanha brocas nem bits na maleta.</li>
                    <li>Mais pesada (1,5 kg) que os modelos 12V para uso prolongado acima da cabeça.</li>
                  </ul>
                </div>
              </div>
            </section>
          </section>
        </div>

        {/* 7. BANNER DE CROSS-SELL */}
        <div className="my-16 p-8 bg-gray-50 border border-gray-200 rounded-2xl shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <ShoppingBag className="text-[#854d0e] w-7 h-7 shrink-0" />
            <h3 className="text-2xl font-bold text-[#1a1a1a]">
              Complete sua Caixa de Ferramentas
            </h3>
          </div>
          <div className="space-y-4 text-gray-600 mb-6 text-base">
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Sua parafusadeira entrega metade do desempenho se trabalhar com pontas gastas ou sem suporte magnético adequado.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Investir em pontas de aço resistente evita espanar a cabeça do parafuso, enquanto extensores e um bom{' '}
              <a href="/melhor-bits-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                jogo de bits para parafusadeira
              </a>{' '}
              junto de um{' '}
              <a href="/melhor-jogo-de-brocas/" className="text-[#854d0e] font-semibold hover:underline">
                kit completo de brocas
              </a>{' '}
              cortam o tempo de montagem pela metade.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-5 rounded-xl border border-gray-200 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <span className="text-xs font-bold bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 py-1 px-3 rounded-full uppercase tracking-wider mb-3 inline-block">
                  Mais Completo
                </span>
                <div className="h-44 w-full flex items-center justify-center p-3 mb-4 bg-gray-50 rounded-lg border border-gray-100 overflow-hidden">
                  <img
                    src={crossSellProducts["kit-brocas-bits"].image}
                    alt="Kit Maleta Titânio 103 Peças Bosch com brocas e bits"
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                    width={800}
                    height={533}
                    loading="lazy"
                  />
                </div>
                <h4 className="text-lg font-bold text-[#1a1a1a] mb-2">
                  Kit Maleta Titânio 103 Peças Bosch
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  Reúne brocas de titânio para metal, madeira e concreto junto de pontas variadas e serra copo na mesma maleta.
                </p>
              </div>
              <a
                href={crossSellProducts["kit-brocas-bits"].link}
                target="_blank"
                rel="noopener noreferrer sponsored nofollow"
                className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-center font-bold text-sm py-2.5 px-4 rounded-lg block mt-4 transition-all no-underline shadow-sm"
              >
                VER PREÇO
              </a>
            </div>

            <div className="bg-white p-5 rounded-xl border border-gray-200 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <span className="text-xs font-bold bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 py-1 px-3 rounded-full uppercase tracking-wider mb-3 inline-block">
                  Aderência Magnética
                </span>
                <div className="h-44 w-full flex items-center justify-center p-3 mb-4 bg-gray-50 rounded-lg border border-gray-100 overflow-hidden">
                  <img
                    src={crossSellProducts["jogo-bits-25"].image}
                    alt="Jogo de bits Bosch Mini X-Line com 25 peças e suporte magnético"
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                    width={800}
                    height={533}
                    loading="lazy"
                  />
                </div>
                <h4 className="text-lg font-bold text-[#1a1a1a] mb-2">
                  Jogo de Bits Mini X-Line 25 Peças Bosch
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  Estojo enxuto com pontas Phillips, Pozidriv, Fenda e Torx além de adaptador magnético universal que segura o parafuso firme.
                </p>
              </div>
              <a
                href={crossSellProducts["jogo-bits-25"].link}
                target="_blank"
                rel="noopener noreferrer sponsored nofollow"
                className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-center font-bold text-sm py-2.5 px-4 rounded-lg block mt-4 transition-all no-underline shadow-sm"
              >
                VER PREÇO
              </a>
            </div>

            <div className="bg-white p-5 rounded-xl border border-gray-200 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <span className="text-xs font-bold bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 py-1 px-3 rounded-full uppercase tracking-wider mb-3 inline-block">
                  Proteção Individual
                </span>
                <div className="h-44 w-full flex items-center justify-center p-3 mb-4 bg-gray-50 rounded-lg border border-gray-100 overflow-hidden">
                  <img
                    src={crossSellProducts["kit-epi"].image}
                    alt="Óculos de proteção transparente contra estilhaços e poeira"
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                    width={800}
                    height={533}
                    loading="lazy"
                  />
                </div>
                <h4 className="text-lg font-bold text-[#1a1a1a] mb-2">
                  Óculos de Proteção Antiembaçante
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  Bloqueia cavacos metálicos e poeira de tijolo ao furar concreto ou teto com impacto ligado.
                </p>
              </div>
              <a
                href={crossSellProducts["kit-epi"].link}
                target="_blank"
                rel="noopener noreferrer sponsored nofollow"
                className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-center font-bold text-sm py-2.5 px-4 rounded-lg block mt-4 transition-all no-underline shadow-sm"
              >
                VER PREÇO
              </a>
            </div>
          </div>
        </div>

        {/* 8. EM QUAL MARCA DÁ PARA CONFIAR */}
        <section className="mt-16 pt-12 border-t border-gray-200">
          <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
            Em qual marca dá para confiar
          </h2>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Para uso profissional e máxima durabilidade,{' '}
              <a href="/melhor-parafusadeira-bosch/" className="text-[#854d0e] font-semibold hover:underline">
                Bosch
              </a>
              , Makita e{' '}
              <a href="/melhor-parafusadeira-dewalt/" className="text-[#854d0e] font-semibold hover:underline">
                DeWalt
              </a>{' '}
              lideram com folga em assistência técnica, peças de reposição e qualidade de bateria.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              No degrau intermediário e doméstico, Black+Decker,{' '}
              <a href="/parafusadeira-vonder-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                Vonder
              </a>{' '}
              e{' '}
              <a href="/parafusadeira-wap-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                WAP
              </a>{' '}
              entregam excelente custo-benefício.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Fuja de marcas desconhecidas que prometem voltagens irreais sem garantia ou suporte no Brasil.
            </p>
          </div>
        </section>

        {/* 9. COMO ESCOLHER SEM ERRAR */}
        <section className="mt-16 pt-12 border-t border-gray-200">
          <h2 className="text-3xl font-bold text-[#1a1a1a] mb-8">
            Como escolher sem errar
          </h2>

          <div className="space-y-10 prose prose-lg max-w-none text-gray-700">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                Vai furar parede? Escolha com impacto
              </h3>
              <div className="w-full flex justify-center my-6">
                <img
                  src="/images/blog/melhor-parafusadeira/parafusadeira-com-impacto-furando-parede.webp"
                  alt="Parafusadeira e furadeira com modo impacto perfurando parede de alvenaria com broca de vídea"
                  title="Uso da função impacto para furar tijolo e reboco sem forçar o motor"
                  width={800}
                  height={533}
                  className="rounded-2xl shadow-sm border border-gray-100 max-w-full h-auto"
                  loading="lazy"
                />
              </div>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Se você pretende instalar suportes de TV, prateleiras, cortinas ou quadros em parede de tijolo ou bloco, a{' '}
                <a href="/o-que-e-funcao-percutor-na-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  função impacto
                </a>{' '}
                não é opcional.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Enquanto a broca gira, o mecanismo de impacto aplica milhares de pequenas batidas por minuto para frente, quebrando o reboco e a alvenaria para abrir caminho.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Sem esse recurso, mesmo uma máquina forte só patina na superfície, superaquece a broca de vídea e força o motor à toa.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Na prática, os modelos 12V com impacto dão conta de furos ocasionais de 6 mm a 8 mm em tijolo baiano e reboco comum.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Já para blocos mais densos ou furos frequentes de 10 mm a 13 mm, uma 18V ou 20V faz muita diferença na velocidade.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Lembre-se apenas de usar a broca certa de vídea e respeitar o limite: para concreto estrutural duro, o ideal já é um{' '}
                <a href="/qual-a-diferenca-entre-furadeira-de-impacto-e-martelete/" className="text-[#854d0e] font-semibold hover:underline">
                  martelete
                </a>
                .
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                Quando uma parafusadeira simples, sem impacto, basta
              </h3>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Se a sua rotina se resume a montar móveis planejados ou de loja, apertar dobradiças, ajustar puxadores e fazer pequenos reparos em madeira, MDF, plástico ou chapas finas de metal, uma parafusadeira sem impacto resolve tudo com folga.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Ela também faz muito sentido se você já tem uma furadeira com fio guardada em casa apenas para furar paredes de vez em quando.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Na prática, abrir mão do mecanismo de impacto traz vantagens reais no dia a dia: a ferramenta costuma ser mais leve, compacta, silenciosa e barata.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Além disso, o mandril tende a ter menos folga, o que garante mais precisão na ponta do bit ao trabalhar dentro de armários apertados.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Modelos como a Bosch GSR 1000 Smart e a WAP BPF 12K3 brilham exatamente nesse cenário doméstico.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                Voltagem não é força
              </h3>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Muita gente cai na armadilha de achar que uma máquina genérica de 21V ou 48V vence uma boa 12V de marca confiável.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Na prática, voltagem não mede força sozinha.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                O que define se a ferramenta aguenta o tranco é o{' '}
                <a href="/qual-o-melhor-torque-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  torque
                </a>
                , medido em Nm, junto com a qualidade do motor e da caixa de engrenagens.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Por isso, sempre olhe o torque antes dos volts.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                Mandril
              </h3>
              <div className="w-full flex justify-center my-6">
                <img
                  src="/images/blog/melhor-parafusadeira/mandril-10mm-vs-13mm-parafusadeira.webp"
                  alt="Comparativo entre mandril de aperto rápido de 10 mm e mandril metálico robusto de 13 mm"
                  title="Diferença prática entre mandril de 10 mm e 13 mm"
                  width={800}
                  height={533}
                  className="rounded-2xl shadow-sm border border-gray-100 max-w-full h-auto"
                  loading="lazy"
                />
              </div>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                O mandril é a peça na ponta da ferramenta que prende bits e brocas, e o tamanho dele define o limite do que você consegue encaixar.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Hoje, quase todos os modelos a bateria usam mandril de aperto rápido, permitindo trocar acessórios com a mão, sem depender de chave.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                No uso doméstico e intermediário, o padrão é o mandril de 10 mm (3/8&quot;), que atende perfeitamente parafusamentos e furos comuns em madeira, metal e parede.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Já modelos profissionais como a Bosch GSB 185-LI e a DeWalt DCD7781D2 trazem{' '}
                <a href="/qual-o-melhor-mandril-1-2-ou-3-8/" className="text-[#854d0e] font-semibold hover:underline">
                  mandril de 13 mm (1/2&quot;)
                </a>
                , essencial para brocas mais grossas, serras-copo e serviços pesados.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Fique atento apenas a modelos muito compactos com mandril de 6 mm, como a Bosch GSR 1000 Smart, que limitam o diâmetro das brocas usadas.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                Tipo de alimentação
              </h3>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Hoje, a{' '}
                <a href="/qual-melhor-compra-parafusadeira-a-bateria-ou-a-eletrica/" className="text-[#854d0e] font-semibold hover:underline">
                  parafusadeira a bateria
                </a>{' '}
                de íons de lítio domina o mercado por um motivo simples: praticidade.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Você trabalha dentro de armários, no alto de escadas ou longe de tomadas sem brigar com extensões, e as{' '}
                <a href="/melhor-bateria-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  baterias de lítio
                </a>{' '}
                não viciam nem perdem carga rápido na gaveta.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Nesse tipo, o segredo é olhar a amperagem (Ah), o tempo de recarga e se o kit traz duas baterias para não ficar na mão no meio do serviço.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Já os modelos com fio entregam força constante sem limite de autonomia e custam menos, sendo úteis em bancadas ou perfurações longas.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Porém, o cabo atrapalha bastante na montagem de móveis e em reparos rápidos pela casa.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para a maioria das pessoas, a bateria é a escolha mais versátil.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                Acessórios que fazem a diferença na hora de usar sua parafusadeira
              </h3>
              <div className="w-full flex justify-center my-6">
                <img
                  src="/images/blog/melhor-parafusadeira/acessorios-bits-brocas-parafusadeira.webp"
                  alt="Conjunto de bits PH2, prolongador magnético, brocas de vídea, HSS e madeira, soquetes e escareador"
                  title="Acessórios essenciais para extrair o máximo da parafusadeira"
                  width={800}
                  height={533}
                  className="rounded-2xl shadow-sm border border-gray-100 max-w-full h-auto"
                  loading="lazy"
                />
              </div>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                De nada adianta investir em uma boa parafusadeira e usar bits ou brocas ruins, que espanam parafusos e perdem o corte logo no primeiro uso.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Os acessórios que acompanham kits básicos até quebram o galho no início, mas montar um conjunto separado de qualidade transforma o rendimento da sua máquina.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                O primeiro item indispensável é um bom jogo de bits, principalmente pontas Phillips PH2 e fenda em aço resistente, que encaixam firme sem escorregar.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Um prolongador magnético também facilita muito a rotina, segurando o parafuso na ponta e alcançando cantos fundos dentro de móveis e gavetas.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para furar sem sofrer, tenha sempre a{' '}
                <a href="/como-saber-qual-broca-usar-na-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  broca certa para cada superfície
                </a>
                : vídea para alvenaria, aço rápido (HSS) para metal e três pontas para madeira.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Por fim, soquetes canhão magnéticos e um escareador simples fecham o kit, garantindo agilidade em parafusos sextavados e acabamento limpo, rente à madeira.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Com esse básico bem escolhido, até uma 12V de entrada rende muito mais.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-4">
                Erros que fazem a maioria comprar errado
              </h3>

              <div className="not-prose overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Erro comum</th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Como evitar</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 text-sm text-gray-700">
                    <tr className="hover:bg-gray-50/70">
                      <td className="px-4 py-3 font-semibold text-[#1a1a1a]">Comprar sem impacto para parede</td>
                      <td className="px-4 py-3">Escolha modelo com impacto para furar alvenaria</td>
                    </tr>
                    <tr className="hover:bg-gray-50/70">
                      <td className="px-4 py-3 font-semibold text-[#1a1a1a]">Olhar só a voltagem na caixa</td>
                      <td className="px-4 py-3">Priorize o torque em Nm e marcas confiáveis</td>
                    </tr>
                    <tr className="hover:bg-gray-50/70">
                      <td className="px-4 py-3 font-semibold text-[#1a1a1a]">Ignorar tempo de recarga e baterias</td>
                      <td className="px-4 py-3">Busque recarga rápida ou duas baterias no uso frequente</td>
                    </tr>
                    <tr className="hover:bg-gray-50/70">
                      <td className="px-4 py-3 font-semibold text-[#1a1a1a]">Comprar máquina pesada para reparos leves</td>
                      <td className="px-4 py-3">Prefira uma 12V leve para montar móveis sem cansar</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* QUANDO A PARAFUSADEIRA PROFISSIONAL NÃO RESOLVE */}
        <section className="mt-16 pt-12 border-t border-gray-200">
          <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
            Quando a parafusadeira profissional não resolve
          </h2>
          <div className="w-full flex justify-center my-6">
            <img
              src="/images/blog/melhor-parafusadeira/martelete-sds-plus-concreto-estrutural.webp"
              alt="Martelete perfurador SDS Plus perfurando coluna de concreto estrutural em obra"
              title="Serviços pesados em concreto armado exigem martelete SDS Plus"
              width={800}
              height={533}
              className="rounded-2xl shadow-sm border border-gray-100 max-w-full h-auto"
              loading="lazy"
            />
          </div>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Mesmo uma parafusadeira profissional de 18V ou 20V com impacto tem limites claros na prática.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Se você precisa furar concreto estrutural, vigas, pilares ou lajes maciças com frequência, ela vai sofrer, esquentar e queimar a broca rapidamente.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Para esse tipo de serviço pesado, a ferramenta certa é um martelete perfurador SDS Plus, que entrega energia de impacto real para quebrar o concreto sem esforço.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Outro limite aparece ao apertar parafusos muito longos em madeira maciça ou estruturas metálicas, onde o torque alto torce o pulso.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Nesse cenário, uma{' '}
              <a href="/o-que-e-parafusadeira-de-impacto/" className="text-[#854d0e] font-semibold hover:underline">
                parafusadeira de impacto
              </a>{' '}
              tangencial resolve com mais velocidade e conforto.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Respeitar esses limites evita forçar sua máquina à toa e garante produtividade na obra.
            </p>
          </div>
        </section>

        <BunnerDoMeio />

        {/* 10. DÚVIDAS FREQUENTES */}
        <section className="mt-16 bg-white p-6 md:p-8 rounded-2xl border border-gray-200 shadow-sm">
          <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6 text-center">
            Dúvidas frequentes
          </h2>

          <div className="space-y-4">
            {faqData.map((faq, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left px-5 py-4 flex items-center justify-between font-bold text-gray-900 hover:bg-gray-100/80 transition-colors focus:outline-none"
                >
                  <span className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#FFD700] text-[#1a1a1a] flex items-center justify-center font-bold text-xs shrink-0">
                      {index + 1}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-gray-900">{faq.question}</h3>
                  </span>
                  {openFaq === index ? (
                    <ChevronUp className="text-gray-600 shrink-0" />
                  ) : (
                    <ChevronDown className="text-gray-600 shrink-0" />
                  )}
                </button>

                {openFaq === index && (
                  <div className="px-5 pb-5 pt-2 text-gray-700 border-t border-gray-200 space-y-3 bg-white">
                    {faq.answer.map((paragraph, pIndex) => (
                      <p key={pIndex} className="leading-relaxed text-sm mb-3">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 11. CONCLUSÃO */}
        <section className="mt-16 bg-[#1a1a1a] text-white p-8 md:p-12 rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#FFD700] opacity-10 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#FFD700] opacity-10 rounded-full blur-3xl -ml-32 -mb-32"></div>

          <div className="relative z-10 space-y-4">
            <h2 className="text-3xl font-black mb-6 text-[#FFD700] tracking-tight">
              Qual parafusadeira comprar, sem erro
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              Se você quer acertar sem complicar, basta cruzar sua rotina com o modelo certo desta lista.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              Para reparos em casa com o melhor equilíbrio de preço e versatilidade, vá de Vonder PFV 012I ou WAP BPFI 12K4.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              Se a ideia é apenas montar móveis com leveza e recarga rápida, a Bosch GSR 1000 Smart resolve com sobra.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              Para quem usa com frequência e busca mais durabilidade, a Makita HP333 com duas baterias e a Bosch GSB 120-LI são apostas seguras, enquanto a Black+Decker BCD704 entrega a porta de entrada nos 20V.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Já para rotina de trabalho pesado, suba direto para a Bosch GSB 185-LI ou a DeWalt DCD7781D2 e tenha ferramenta para muitos anos.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default MelhorParafusadeira;
