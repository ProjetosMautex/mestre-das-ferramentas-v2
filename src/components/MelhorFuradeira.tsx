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
  "brocas-mistas-bosch": {
    name: "Jogo de Brocas Mistas 15 Peças – Bosch",
    link: products["Jogo de Brocas mistas 15 peças – Bosch"]?.link || "https://meli.la/1PVHQ68",
    image: "/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Brocas-mistas-15-psecas-Bosch.webp"
  },
  "kit-makita-34": {
    name: "Conjunto de Brocas e Bits 34 Peças – Makita",
    link: products["Conjunto de Brocas e Bits Makita – 34 Peças"]?.link || "https://meli.la/1U1EHdb",
    image: "/images/blog/melhor-furadeira-e-parafusadeira/Conjunto de Brocas e Bits Makita – 34 Peças.webp"
  },
  "kit-tramontina-110": {
    name: "Jogo de Brocas e Bits Tramontina com Maleta – 110 Peças",
    link: products["Jogo de Brocas e Bits Tramontina com Maleta – 110 Peças"]?.link || "https://meli.la/2zZ3wdx",
    image: "/images/blog/melhor-furadeira-e-parafusadeira/Jogo de Brocas e Bits Tramontina com Maleta – 110 Peças.webp"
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
    anchorId: "skil-6555",
    productId: "Furadeira De Impacto 570W Skil 6555",
    shortName: "Skil 6555 (570W)",
    category: "Doméstico Exigente / Autônomos",
    score: "9.4 / 10",
    thumbImage: "/images/blog/melhor-parafusadeira/Furadeira De Impacto 570w 220v - Skil 6555.webp"
  },
  {
    anchorId: "mondial-ffi-05",
    productId: "Furadeira Elétrica de Impacto 13mm 750W Mondial FFI-05",
    shortName: "Mondial FFI-05 (750W)",
    category: "Uso Doméstico / Pequenas Reformas",
    score: "9.1 / 10",
    thumbImage: "/images/blog/melhor-parafusadeira/Furadeira Elétrica de impacto 13mm 750w Mondial FFI-05.webp"
  },
  {
    anchorId: "bosch-gsb-120-li",
    productId: "Bosch ｜ Parafusadeira Furadeira 12 V ｜ GSB 120-LI",
    shortName: "Bosch GSB 120-LI (12V)",
    category: "Montagem / Serviços Leves Sem Fio",
    score: "9.3 / 10",
    thumbImage: "/images/blog/melhor-parafusadeira/Parafusadeira-Furadeira-12-V-｜-GSB-120-LI.webp"
  },
  {
    anchorId: "bosch-gsb-13-re",
    productId: "Furadeira de Impacto GSB 13 RE-M",
    shortName: "Bosch GSB 13 RE (750W)",
    category: "Melhor Custo-Benefício Geral",
    score: "9.7 / 10",
    thumbImage: "/images/blog/melhor-furadeira-e-parafusadeira/Furadeira-de-Impacto-750-W-em-Maleta-127-V-｜-GSB-13-RE-M.webp"
  },
  {
    anchorId: "dewalt-dcd7781d2br",
    productId: "parafusadeira-dewalt-dcd7781d2",
    shortName: "DeWalt DCD7781D2BR (20V)",
    category: "Melhor Furadeira Sem Fio",
    score: "9.8 / 10",
    thumbImage: "/images/blog/melhor-parafusadeira/Parafusadeira DeWalt DCD7781D2-thumb.webp"
  },
  {
    anchorId: "makita-hp1640",
    productId: "Furadeira Makita HP1640",
    shortName: "Makita HP1640 (760W)",
    category: "A Escolha dos Profissionais",
    score: "9.8 / 10",
    thumbImage: "/images/blog/melhor-furadeira-e-parafusadeira/Furadeira Makita HP1640KX.webp"
  },
  {
    anchorId: "bosch-gsb-450",
    productId: "Bosch ｜ Furadeira de Impacto Profissional ｜ GSB 450",
    shortName: "Bosch GSB 450 RE (450W)",
    category: "Para Quem Usa Pouco (Kit 41 Peças)",
    score: "9.0 / 10",
    thumbImage: "/images/blog/melhor-furadeira-e-parafusadeira/Furadeira-de-Impacto-Profissional-｜-GSB-450.webp"
  }
];

export const MelhorFuradeira: React.FC = () => {
  const [quizResult, setQuizResult] = useState<'domestic' | 'professional' | 'value' | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqData: { question: string; answer: string[] }[] = [
    {
      question: "Furadeira de 450 W é suficiente para uso doméstico?",
      answer: [
        "Sim, 450 W são suficientes para tarefas domésticas comuns, como instalar quadros, prateleiras e cortinas em tijolo ou madeira.",
        "Porém, se você pretende furar concreto duro com frequência ou usar brocas maiores que 10 mm, prefira modelos de 570 W ou mais."
      ]
    },
    {
      question: "Furadeira doméstica fura parede?",
      answer: [
        "Sim, desde que o modelo tenha função de impacto e você utilize brocas de vídea próprias para alvenaria.",
        "Ela fura paredes de tijolo, reboco e blocos sem dificuldade.",
        "Em concreto muito duro, porém, exige mais paciência ou potência maior."
      ]
    },
    {
      question: "Qual furadeira comprar para instalar prateleiras e televisão?",
      answer: [
        "Para instalar prateleiras e suportes de TV, escolha uma furadeira de impacto a partir de 550 W com mandril de 10 mm ou 13 mm.",
        "Modelos como a Skil 6555 ou Bosch GSB 13 RE garantem furos seguros."
      ]
    },
    {
      question: "Quanto tempo dura uma furadeira de qualidade?",
      answer: [
        "Uma furadeira de qualidade dura mais de 10 anos no uso doméstico.",
        "Na rotina profissional intensa, entrega de 3 a 5 anos, exigindo apenas manutenção simples nas escovas de carvão."
      ]
    },
    {
      question: "Quantos Nm de torque são suficientes para uso doméstico?",
      answer: [
        "Para uso doméstico, entre 20 e 30 Nm de torque bastam para montar móveis e fazer pequenos reparos.",
        "Se quiser furar madeiras duras ou alvenaria com folga, escolha um modelo acima de 40 Nm."
      ]
    },
    {
      question: "Vale a pena investir em bateria extra para modelos sem fio?",
      answer: [
        "Sim, especialmente para trabalhos longos ou uso profissional, pois evita pausas forçadas durante a recarga.",
        "Para uso doméstico esporádico, porém, uma bateria de boa capacidade costuma ser suficiente."
      ]
    },
    {
      question: "Existe diferença significativa entre marcas?",
      answer: [
        "Sim, marcas como Bosch, Makita e DeWalt entregam motores duráveis, engrenagens resistentes e boa assistência técnica.",
        "Já modelos genéricos costumam aquecer rápido, apresentar folga no mandril e dificultar a reposição."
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
            src="/images/blog/melhor-parafusadeira/melhor-furadeira-hero.webp"
            alt="Seleção das melhores furadeiras de impacto para uso doméstico e profissional"
            title="Melhor Furadeira em 2027: Top 7 Modelos (Doméstica e Profissional)"
            width={800}
            height={533}
            className="w-full h-full object-cover opacity-20 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 via-[#1a1a1a]/95 to-[#1a1a1a]"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-5xl font-black mb-6 leading-tight text-white tracking-tight">
            Melhor Furadeira em 2027:
            <span className="block text-[#FFD700]">Top 7 Modelos (Doméstica e Profissional)</span>
          </h1>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-gray-300 text-sm md:text-base">
            <div className="flex items-center gap-2">
              <span>Por</span>
              <a
                href="/author/andre-carvalho/"
                className="flex items-center gap-2 hover:text-[#FFD700] transition-colors font-semibold group"
              >
                <img
                  src="/images/autores/andre-carvalho-thumb.webp"
                  alt=""
                  aria-hidden="true"
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full border-2 border-[#FFD700] group-hover:scale-110 transition-transform object-cover"
                />
                André Carvalho
              </a>
              <span className="text-gray-500">•</span>
              <span className="text-gray-400 text-xs sm:text-sm">Especialista em Ferramentas Profissionais</span>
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
            Escolher a furadeira ideal faz toda a diferença entre um serviço impecável e uma grande dor de cabeça.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Como especialista no uso diário de furadeiras e parafusadeiras, testei e analisei diversos modelos do mercado para montar este guia definitivo.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Aqui, reuni as melhores opções domésticas e profissionais para você acertar na compra, economizar dinheiro e garantir precisão em cada furo.
          </p>
        </div>

        {/* 3. SIMULADOR RÁPIDO (Guia de Compra Rápido: Qual Escolher?) */}
        <div className="my-8 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
          <div className="flex items-center gap-3 mb-4">
            <HelpCircle className="text-[#FFD700] w-6 h-6 animate-pulse shrink-0" />
            <h2 className="text-xl font-bold">Guia de Compra Rápido: Qual Escolher?</h2>
          </div>
          <p className="text-gray-300 text-sm mb-4">
            Selecione o seu perfil de uso abaixo para ir direto à recomendação ideal desta lista:
          </p>

          <div className="grid sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setQuizResult('domestic')}
              className={`py-3 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center ${
                quizResult === 'domestic'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Para Uso Doméstico</span>
              <ArrowRight size={18} className="shrink-0 ml-2" />
            </button>

            <button
              type="button"
              onClick={() => setQuizResult('professional')}
              className={`py-3 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center ${
                quizResult === 'professional'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Para Profissionais</span>
              <ArrowRight size={18} className="shrink-0 ml-2" />
            </button>

            <button
              type="button"
              onClick={() => setQuizResult('value')}
              className={`py-3 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center ${
                quizResult === 'value'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Melhor Custo-Benefício Geral</span>
              <ArrowRight size={18} className="shrink-0 ml-2" />
            </button>
          </div>

          {quizResult && (
            <div className="mt-6 p-4 bg-gray-800/80 border border-gray-700 rounded-xl">
              {quizResult === 'domestic' && (
                <div>
                  <h3 className="text-base font-bold text-[#FFD700] mb-2">Para Uso Doméstico</h3>
                  <p className="text-sm leading-relaxed text-gray-200">
                    🎯 Indicação direta: Para reparos em casa, móveis e pequenas reformas, veja a{' '}
                    <a href="#mondial-ffi-05" className="text-[#FFD700] underline font-bold">
                      Mondial FFI-05 (750W)
                    </a>
                    , a leve e sem fio{' '}
                    <a href="#bosch-gsb-120-li" className="text-[#FFD700] underline font-bold">
                      Bosch GSB 120-LI
                    </a>{' '}
                    ou a{' '}
                    <a href="#bosch-gsb-450" className="text-[#FFD700] underline font-bold">
                      Bosch GSB 450 RE (com kit V-Line de 41 peças)
                    </a>
                    .
                  </p>
                </div>
              )}

              {quizResult === 'professional' && (
                <div>
                  <h3 className="text-base font-bold text-[#FFD700] mb-2">Para Profissionais</h3>
                  <p className="text-sm leading-relaxed text-gray-200">
                    🎯 Indicação direta: Para rotina intensa, alvenaria pesada e durabilidade em obra, escolha a{' '}
                    <a href="#makita-hp1640" className="text-[#FFD700] underline font-bold">
                      Makita HP1640 (760W)
                    </a>{' '}
                    com fio ou a{' '}
                    <a href="#dewalt-dcd7781d2br" className="text-[#FFD700] underline font-bold">
                      DeWalt DCD7781D2BR (20V Brushless)
                    </a>{' '}
                    se precisar de força sem fio.
                  </p>
                </div>
              )}

              {quizResult === 'value' && (
                <div>
                  <h3 className="text-base font-bold text-[#FFD700] mb-2">Melhor Custo-Benefício Geral</h3>
                  <p className="text-sm leading-relaxed text-gray-200">
                    🎯 Indicação direta: O melhor equilíbrio entre potência, precisão e preço fica entre a{' '}
                    <a href="#bosch-gsb-13-re" className="text-[#FFD700] underline font-bold">
                      Bosch GSB 13 RE (750W com maleta)
                    </a>{' '}
                    e a robusta{' '}
                    <a href="#skil-6555" className="text-[#FFD700] underline font-bold">
                      Skil 6555 (570W com mandril metálico de 13 mm)
                    </a>
                    .
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* 4. VITRINE / TABELA COMPARATIVA COMPLETA */}
        <div className="mb-16 max-w-[850px] mx-auto bg-white p-3 rounded-2xl sm:p-6 border border-gray-200 shadow-sm">
          <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
            Tabela Comparativa Completa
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
                          aria-label={`Ver preço de ${item.shortName}`}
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

        {/* 5. AS 7 MELHORES FURADEIRAS */}
        <section className="space-y-14">
          <h2 className="text-3xl font-extrabold text-[#1a1a1a] border-b-4 border-[#FFD700] pb-2">
            As 7 Melhores Furadeiras
          </h2>

          {/* 1. Skil 6555 */}
          <section id="skil-6555" className="scroll-mt-24 pt-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              1. Skil 6555
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-parafusadeira/Furadeira De Impacto 570w 220v - Skil 6555.webp"
                alt="Furadeira De Impacto 570W Skil 6555 com mandril metálico"
                title="Furadeira De Impacto 570W Skil 6555"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A Skil 6555 é uma furadeira de impacto robusta que entrega muito mais do que o seu preço sugere.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Com motor de 570W 100% rolamentado, ela alcança até 3.000 rpm e impressionantes 44.800 impactos por minuto.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Seu grande diferencial na categoria é o mandril metálico de 1/2&quot; (13 mm), que garante firmeza para furar até 13 mm em concreto, 10 mm em metal e 25 mm em madeira.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Além disso, traz velocidade variável com controle eletrônico, função reversível para parafusar e desparafusar, além de 2 anos de garantia de fábrica.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para quem vale a pena: é a escolha certa para uso doméstico exigente e profissionais autônomos — como eletricistas, instaladores e marceneiros — que buscam durabilidade e desempenho consistente em alvenaria, madeira e metal.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para quem não vale a pena: não recomendo se você precisa de liberdade longe das tomadas, já que o cabo elétrico tem apenas 1 metro, ou se o objetivo for perfuração pesada e contínua em concreto estrutural.
              </p>
            </div>

            <AffiliateCard id="Furadeira De Impacto 570W Skil 6555" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Motor 100% rolamentado de alta durabilidade.</li>
                  <li>Mandril metálico resistente de 1/2&quot; (13 mm).</li>
                  <li>Velocidade variável e função reversível.</li>
                  <li>2 anos de garantia de fábrica.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Cabo de alimentação curto (apenas 1 metro).</li>
                  <li>Peso de 1,9 kg pode cansar em furos acima da cabeça.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 2. Mondial FFI-05 */}
          <section id="mondial-ffi-05" className="scroll-mt-24 pt-8 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              2. Mondial FFI-05
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-parafusadeira/Furadeira Elétrica de impacto 13mm 750w Mondial FFI-05.webp"
                alt="Furadeira Elétrica de Impacto 13mm 750W Mondial FFI-05 com empunhadura lateral"
                title="Furadeira Elétrica de Impacto 13mm 750W Mondial FFI-05"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A Mondial FFI-05 chama atenção por entregar 750W de potência em um corpo leve de aproximadamente 1,7 kg.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Com estrutura 100% rolamentada, ela atinge até 2.800 rpm e 44.800 impactos por minuto, encarando alvenaria e pequenas reformas com facilidade.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Seu mandril de 13 mm (1/2&quot;) com chave fura até 25,4 mm em madeira, 10 mm em metal e 13 mm em concreto.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Ela ainda traz velocidade variável e reversível, cabo de 2 metros, empunhadura lateral multiposição e limitador de profundidade para dar mais firmeza e precisão aos furos.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para quem vale a pena: excelente para uso doméstico e pequenas reformas, entregando boa potência, alcance confortável de cabo e acessórios úteis de controle sem complicação.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para quem não vale a pena: não recomendo para rotina profissional pesada em obras nem para quem faz questão de mobilidade sem fio.
              </p>
            </div>

            <AffiliateCard id="Furadeira Elétrica de Impacto 13mm 750W Mondial FFI-05" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Motor potente de 750W e estrutura 100% rolamentada.</li>
                  <li>Cabo elétrico longo de 2 metros.</li>
                  <li>Leve (1,7 kg) e acompanha empunhadura lateral e limitador.</li>
                  <li>Velocidade variável e função reversível.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Mandril exige chave para trocar as brocas.</li>
                  <li>Voltada ao uso doméstico, não para trabalho pesado contínuo.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 3. Bosch GSB 120-LI */}
          <section id="bosch-gsb-120-li" className="scroll-mt-24 pt-8 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              3. Bosch GSB 120-LI
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-parafusadeira/Parafusadeira-Furadeira-12-V-｜-GSB-120-LI.webp"
                alt="Furadeira e Parafusadeira de Impacto Bosch GSB 120-LI 12V com bateria e carregador"
                title="Bosch GSB 120-LI 12V"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A Bosch GSB 120-LI é uma furadeira e parafusadeira de impacto 12V compacta, pesando apenas 900 g sem bateria.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Com torque máximo de 30 Nm, entrega duas velocidades (0 a 400 rpm e 0 a 1.500 rpm), até 22.500 impactos por minuto e 20 posições de ajuste de torque.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Seu mandril de aperto rápido de 10 mm fura até 20 mm em madeira, 10 mm em aço e 8 mm em alvenaria.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Ela ainda conta com sistema de reversão, luz LED, indicador de carga, empunhadura Soft Grip, uma bateria de 2,0Ah e carregador.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para quem vale a pena: ideal para montagem de móveis, instalações rápidas e serviços domésticos onde mobilidade, leveza e precisão no parafusamento fazem diferença.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para quem não vale a pena: não recomendo para furos frequentes em concreto duro ou buchas acima de 8 mm, pois seu foco é versatilidade leve.
              </p>
            </div>

            <AffiliateCard id="Bosch ｜ Parafusadeira Furadeira 12 V ｜ GSB 120-LI" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Muito leve (900 g) e ergonômica com empunhadura Soft Grip.</li>
                  <li>20 ajustes de torque e duas velocidades para parafusar com precisão.</li>
                  <li>Mandril de aperto rápido de 10 mm e iluminação LED.</li>
                  <li>Bateria 12V de 2,0Ah com indicador de carga e carregador inclusos.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Acompanha apenas uma bateria no kit.</li>
                  <li>Perfuração limitada a 8 mm em alvenaria.</li>
                </ul>
              </div>
            </div>
          </section>

          <BunnerDoMeio />

          {/* 4. Bosch GSB 13 RE */}
          <section id="bosch-gsb-13-re" className="scroll-mt-24 pt-8 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              4. Bosch GSB 13 RE — Melhor Custo-Benefício
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-furadeira-e-parafusadeira/Furadeira-de-Impacto-750-W-em-Maleta-127-V-｜-GSB-13-RE-M.webp"
                alt="Furadeira de Impacto Bosch GSB 13 RE 750W com maleta e limitador"
                title="Furadeira de Impacto Bosch GSB 13 RE-M"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A Bosch GSB 13 RE entrega 750W em um corpo compacto de 1,8 kg.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Com velocidade variável de até 3.800 rpm, reversão e 57.000 impactos por minuto, seu mandril de 13 mm fura até 13 mm em concreto, 25 mm em madeira e 10 mm em aço.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Conta com botão trava para uso contínuo e acompanha maleta, empunhadura auxiliar emborrachada e limitador de profundidade.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para quem vale a pena: quem busca potência, precisão e ótimo custo-benefício em reformas domésticas ou uso profissional.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para quem não vale a pena: quem precisa de mobilidade sem fio ou ferramenta bivolt.
              </p>
            </div>

            <AffiliateCard id="Furadeira de Impacto GSB 13 RE-M" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Motor potente de 750W e até 57.000 ipm.</li>
                  <li>Compacta (1,8 kg) e com botão trava.</li>
                  <li>Acompanha maleta, empunhadura emborrachada e limitador.</li>
                  <li>Velocidade variável e função reversível.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Não é bivolt (127V ou 220V).</li>
                  <li>Mandril exige chave para aperto.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 5. DeWalt DCD7781D2BR */}
          <section id="dewalt-dcd7781d2br" className="scroll-mt-24 pt-8 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              5. DeWalt DCD7781D2BR — Melhor Furadeira Sem Fio
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-parafusadeira/Parafusadeira DeWalt DCD7781D2.webp"
                alt="Furadeira e Parafusadeira de Impacto DeWalt DCD7781D2BR 20V MAX Brushless com maleta e duas baterias"
                title="DeWalt DCD7781D2BR 20V MAX Brushless"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A DeWalt DCD7781D2BR é uma furadeira e parafusadeira de impacto 20V MAX com motor Brushless de apenas 1,5 kg.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Entrega 65 Nm de torque, 15 ajustes, duas velocidades (500 a 1.750 rpm) e até 29.750 impactos por minuto.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Seu mandril de aperto rápido de 13 mm fura 38 mm em madeira e 13 mm em metal ou concreto, trazendo LED, maleta, carregador bivolt e duas baterias 2Ah.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para quem vale a pena: profissionais e usuários exigentes que querem força e mobilidade sem fio.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para quem não vale a pena: quem faz uso esporádico e busca uma opção mais barata.
              </p>
            </div>

            <AffiliateCard id="parafusadeira-dewalt-dcd7781d2" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Motor Brushless de alta eficiência e 65 Nm de torque.</li>
                  <li>Mandril de aperto rápido de 13 mm e iluminação LED.</li>
                  <li>Kit completo com duas baterias 2Ah, carregador bivolt e maleta.</li>
                  <li>Leve (1,5 kg), empunhadura emborrachada e recarga em 1 hora.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Investimento mais alto que modelos com fio.</li>
                  <li>Baterias de 2Ah pedem recargas mais frequentes em uso pesado contínuo.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 6. Makita HP1640 */}
          <section id="makita-hp1640" className="scroll-mt-24 pt-8 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              6. Makita HP1640: A Escolha dos Profissionais
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-furadeira-e-parafusadeira/Furadeira Makita HP1640KX.webp"
                alt="Furadeira de Impacto Makita HP1640KX1 760W com maleta e nove brocas"
                title="Furadeira Makita HP1640KX1"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A Makita HP1640KX1 é uma furadeira de impacto de 760W feita para aguentar rotina pesada.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Com mandril de 13 mm, entrega até 2.800 rpm, 44.800 impactos por minuto e capacidade superior: 30 mm em madeira, 13 mm em aço e 16 mm em concreto.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Traz reversão, botão trava, dupla isolação, empunhadura emborrachada, cabo de 2 metros, maleta e nove brocas.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para quem vale a pena: profissionais e usuários exigentes que furam concreto, pedra e metal buscando durabilidade.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para quem não vale a pena: quem prefere ferramentas leves, já que pesa 2 kg, ou precisa de mobilidade sem fio.
              </p>
            </div>

            <AffiliateCard id="Furadeira Makita HP1640" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Motor de 760W e perfuração de até 16 mm em concreto.</li>
                  <li>Kit completo com maleta, nove brocas, empunhadura lateral e limitador.</li>
                  <li>Dupla isolação, botão trava, reversão e empunhadura emborrachada.</li>
                  <li>Cabo elétrico longo de 2 metros.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Peso de 2 kg cansa mais em furos acima da cabeça.</li>
                  <li>Depende de tomada para funcionar.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 7. Bosch GSB 450 */}
          <section id="bosch-gsb-450" className="scroll-mt-24 pt-8 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              7. Bosch GSB 450 é melhor para quem usa pouco
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-furadeira-e-parafusadeira/Furadeira-de-Impacto-Profissional-｜-GSB-450.webp"
                alt="Furadeira de Impacto Bosch GSB 450 RE 450W compacta"
                title="Furadeira de Impacto Bosch GSB 450 RE"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A Bosch GSB 450 RE é uma furadeira de impacto de 450 W feita para quem busca leveza e praticidade em casa.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Com apenas 1,2 kg e corpo compacto, ela facilita furos em espaços estreitos e trabalhos acima da cabeça.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Entrega até 3.100 rpm e 49.600 impactos por minuto, com controle no gatilho, reversão e botão trava para uso contínuo.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Seu mandril de 10 mm fura até 20 mm em madeira, 10 mm em aço e 10 mm em concreto.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                O diferencial fica pelo kit Bosch V-Line de 41 peças, com brocas, bits, soquetes, escareador e suporte magnético, além de 12 meses de garantia.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para quem vale a pena: quem usa pouco a furadeira e quer um kit completo para instalações, marcenaria leve e reparos domésticos.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para quem não vale a pena: quem precisa de potência para obras pesadas, brocas maiores que 10 mm ou uso sem fio.
              </p>
            </div>

            <AffiliateCard id="Bosch ｜ Furadeira de Impacto Profissional ｜ GSB 450" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Muito leve (1,2 kg) e compacta para locais estreitos.</li>
                  <li>Acompanha kit Bosch V-Line completo com 41 peças.</li>
                  <li>Velocidade variável no gatilho, reversão e botão trava.</li>
                  <li>Boa frequência de impacto (49.600 ipm) para uso doméstico.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Motor de 450 W não é indicado para trabalhos pesados.</li>
                  <li>Mandril limitado a 10 mm e exige chave para aperto.</li>
                </ul>
              </div>
            </div>
          </section>
        </section>

        {/* 7. BANNER DE CROSS-SELL */}
        <div className="my-16 p-8 bg-gray-50 border border-gray-200 rounded-2xl shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <ShoppingBag className="text-[#854d0e] w-7 h-7 shrink-0" />
            <h3 className="text-2xl font-bold text-[#1a1a1a]">
              Uma Excelente Furadeira Não Faz Milagres com Brocas Ruins
            </h3>
          </div>
          <div className="space-y-4 text-gray-600 mb-6 text-base">
            <p className="mb-4 leading-relaxed">
              Usar uma ponta cega ou errada força o motor, aumenta o aquecimento e lasca o acabamento mesmo nas máquinas mais potentes.
            </p>
            <p className="mb-4 leading-relaxed">
              Para trabalhar com segurança, vale combinar sua ferramenta com um bom{' '}
              <a href="/melhor-jogo-de-brocas/" className="text-[#854d0e] font-semibold hover:underline">
                jogo de brocas completo
              </a>{' '}
              ou reforçar seu estoque com as{' '}
              <a href="/melhor-broca-para-concreto/" className="text-[#854d0e] font-semibold hover:underline">
                melhores brocas para concreto
              </a>
              .
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-5 rounded-xl border border-gray-200 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <span className="text-xs font-bold bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 py-1 px-3 rounded-full uppercase tracking-wider mb-3 inline-block">
                  Essencial
                </span>
                <div className="h-44 w-full flex items-center justify-center p-3 mb-4 bg-gray-50 rounded-lg border border-gray-100 overflow-hidden">
                  <img
                    src={crossSellProducts["brocas-mistas-bosch"].image}
                    alt="Jogo de Brocas Mistas 15 Peças Bosch para madeira, metal e alvenaria"
                    width={800}
                    height={533}
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <h4 className="text-lg font-bold text-[#1a1a1a] mb-2">
                  {crossSellProducts["brocas-mistas-bosch"].name}
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  Conjunto versátil com brocas de aço rápido, vídea para parede e pontas para madeira em estojo organizado.
                </p>
              </div>
              <a
                href={crossSellProducts["brocas-mistas-bosch"].link}
                target="_blank"
                rel="noopener noreferrer sponsored nofollow"
                aria-label={`Ver preço de ${crossSellProducts["brocas-mistas-bosch"].name}`}
                className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-center font-bold text-sm py-2.5 px-4 rounded-lg block mt-4 transition-all no-underline shadow-sm"
              >
                VER PREÇO
              </a>
            </div>

            <div className="bg-white p-5 rounded-xl border border-gray-200 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <span className="text-xs font-bold bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 py-1 px-3 rounded-full uppercase tracking-wider mb-3 inline-block">
                  Alta Durabilidade
                </span>
                <div className="h-44 w-full flex items-center justify-center p-3 mb-4 bg-gray-50 rounded-lg border border-gray-100 overflow-hidden">
                  <img
                    src={crossSellProducts["kit-makita-34"].image}
                    alt="Conjunto de Brocas e Bits Makita 34 Peças com maleta"
                    width={800}
                    height={533}
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <h4 className="text-lg font-bold text-[#1a1a1a] mb-2">
                  {crossSellProducts["kit-makita-34"].name}
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  Kit robusto com brocas, bits magnéticos, escareador e soquetes pensados para rotina intensa em oficina.
                </p>
              </div>
              <a
                href={crossSellProducts["kit-makita-34"].link}
                target="_blank"
                rel="noopener noreferrer sponsored nofollow"
                aria-label={`Ver preço de ${crossSellProducts["kit-makita-34"].name}`}
                className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-center font-bold text-sm py-2.5 px-4 rounded-lg block mt-4 transition-all no-underline shadow-sm"
              >
                VER PREÇO
              </a>
            </div>

            <div className="bg-white p-5 rounded-xl border border-gray-200 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <span className="text-xs font-bold bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 py-1 px-3 rounded-full uppercase tracking-wider mb-3 inline-block">
                  Kit Completo
                </span>
                <div className="h-44 w-full flex items-center justify-center p-3 mb-4 bg-gray-50 rounded-lg border border-gray-100 overflow-hidden">
                  <img
                    src={crossSellProducts["kit-tramontina-110"].image}
                    alt="Jogo de Brocas e Bits Tramontina 110 Peças com maleta"
                    width={800}
                    height={533}
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <h4 className="text-lg font-bold text-[#1a1a1a] mb-2">
                  {crossSellProducts["kit-tramontina-110"].name}
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  Maleta completa com 110 peças entre brocas, pontas e adaptadores para resolver furos variados em casa.
                </p>
              </div>
              <a
                href={crossSellProducts["kit-tramontina-110"].link}
                target="_blank"
                rel="noopener noreferrer sponsored nofollow"
                aria-label={`Ver preço de ${crossSellProducts["kit-tramontina-110"].name}`}
                className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-center font-bold text-sm py-2.5 px-4 rounded-lg block mt-4 transition-all no-underline shadow-sm"
              >
                VER PREÇO
              </a>
            </div>
          </div>
        </div>

        {/* 8. COMO ESCOLHER A FURADEIRA CERTA */}
        <section className="mt-16 pt-12 border-t border-gray-200 space-y-12">
          <div>
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-8 border-l-4 border-[#FFD700] pl-4">
              Como Escolher a Furadeira Certa
            </h2>

            <div className="space-y-8 prose prose-lg max-w-none text-gray-700">
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                  Velocidade Variável e Controle
                </h3>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  A velocidade variável no gatilho é indispensável para começar furos sem que a broca escorregue na parede ou no azulejo.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Com ela, você usa baixa rotação em metais e parafusamentos, acelerando ao máximo na alvenaria.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Isso garante mais precisão, acabamento limpo e evita queimar brocas.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                  Ergonomia e Recursos Extras
                </h3>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  O peso equilibrado e a empunhadura emborrachada reduzem a fadiga em serviços longos ou acima da cabeça.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Recursos extras como luz LED, limitador de profundidade e empunhadura lateral aumentam a precisão e o controle.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  O botão trava facilita furos contínuos.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-200">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Furadeira ou parafusadeira: qual é melhor para casa?
            </h2>
            <div className="space-y-4 prose prose-lg max-w-none text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A escolha depende do tipo de serviço que você mais faz em casa.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A furadeira de impacto com fio é superior para furar paredes de alvenaria, concreto e instalar prateleiras ou suportes de TV.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Já a{' '}
                <a href="/qual-a-diferenca-entre-parafusadeira-e-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  parafusadeira a bateria
                </a>{' '}
                vence na montagem de móveis, pois tem controle de torque que evita espanar parafusos ou danificar a madeira.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Se você quer apenas uma ferramenta versátil para resolver quase tudo, invista em uma furadeira e parafusadeira de impacto a bateria, que une praticidade e força na medida certa.
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-200">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-8 border-l-4 border-[#FFD700] pl-4">
              Com fio ou sem fio: qual escolher?
            </h2>
            <div className="space-y-8 prose prose-lg max-w-none text-gray-700">
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                  Escolha uma furadeira com fio se:
                </h3>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Você precisa de potência constante para furar concreto e alvenaria pesada sem perder força.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Busca pagar menos por um motor robusto e de longa durabilidade.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Usa a ferramenta poucas vezes por ano e prefere não depender de recarga de baterias.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                  Escolha uma furadeira sem fio se:
                </h3>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Você valoriza mobilidade para trabalhar longe de tomadas ou em locais altos e apertados.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Monta móveis com frequência e quer controle de torque para não espanar parafusos.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Busca praticidade, menos peso e agilidade nos reparos rápidos do dia a dia.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-200">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Mais potência significa uma furadeira melhor?
            </h2>
            <div className="space-y-4 prose prose-lg max-w-none text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Não necessariamente, pois a potência em watts indica o consumo elétrico do motor, e não a eficiência real da ferramenta.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Na prática, uma furadeira de 570 W de marca confiável, com engrenagens resistentes e motor 100% rolamentado, costuma furar muito melhor e durar mais do que um modelo genérico que promete 800 W na caixa.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Além disso, mais potência geralmente traz um corpo maior, mais pesado e menos confortável para serviços domésticos ou furos acima da cabeça.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Em modelos a bateria, o que realmente manda é o torque em Nm e a eficiência do motor, especialmente nos modelos{' '}
                <a href="/o-que-e-uma-parafusadeira-brushless/" className="text-[#854d0e] font-semibold hover:underline">
                  brushless
                </a>
                .
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Por isso, em vez de olhar apenas os watts, avalie o conjunto: rotação, impactos por minuto, qualidade do mandril e o tipo de material que você vai perfurar.
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-200">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Preciso de impacto para usar a furadeira em casa?
            </h2>
            <div className="space-y-4 prose prose-lg max-w-none text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Sim, para a maioria das casas brasileiras, a função de impacto é praticamente obrigatória.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Como nossas paredes costumam ser de alvenaria, tijolo ou concreto, apenas a rotação simples não dá conta de romper o material, acabando por queimar a broca e forçar o motor.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                O sistema de impacto adiciona pequenas batidas rápidas no sentido frontal enquanto a broca gira, triturando o reboco e o tijolo com facilidade.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                O melhor é que você pode desligar essa função na chave seletora sempre que for furar madeira, metal, plástico ou azulejos delicados, garantindo versatilidade total e mais segurança em qualquer reparo doméstico.
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-200">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Qual mandril escolher para uso doméstico?
            </h2>
            <div className="space-y-4 prose prose-lg max-w-none text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para uso doméstico, o{' '}
                <a href="/qual-o-melhor-mandril-1-2-ou-3-8/" className="text-[#854d0e] font-semibold hover:underline">
                  mandril de 10 mm (3/8&quot;)
                </a>{' '}
                já resolve a grande maioria dos reparos, como instalar quadros, prateleiras e suportes de TV com buchas comuns.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Porém, se você pretende usar brocas mais grossas em madeira ou encarar reformas exigentes em alvenaria, o mandril de 13 mm (1/2&quot;) entrega maior versatilidade e firmeza.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Quanto ao sistema de fixação, o aperto rápido agiliza muito a troca de brocas no dia a dia, enquanto o mandril metálico com chave garante travamento superior em perfurações pesadas com impacto.
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-200">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-8 border-l-4 border-[#FFD700] pl-4">
              Quando não vale comprar uma furadeira doméstica
            </h2>
            <div className="space-y-8 prose prose-lg max-w-none text-gray-700">
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                  Se você vai trabalhar principalmente em concreto
                </h3>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Se o foco for concreto estrutural, vigas ou lajes, a furadeira doméstica costuma sofrer bastante.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Nesse cenário, um{' '}
                  <a href="/qual-a-diferenca-entre-furadeira-de-impacto-e-martelete/" className="text-[#854d0e] font-semibold hover:underline">
                    martelete perfurador SDS-Plus
                  </a>{' '}
                  entrega bem mais força, durabilidade e velocidade nos furos.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                  Se você vai principalmente montar móveis
                </h3>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Para montar móveis de MDF ou MDP, a furadeira doméstica comum atrapalha mais do que ajuda.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Sem controle de torque e com rotação alta, ela espana parafusos e danifica a madeira facilmente.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Nesse caso, prefira uma{' '}
                  <a href="/melhor-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    parafusadeira a bateria
                  </a>
                  , que oferece leveza, precisão e praticidade.
                </p>
              </div>
            </div>
          </div>

          {/* Avatar Circular do Autor (Reforço de Autoridade E-E-A-T) */}
          <div className="w-full flex justify-center my-6 not-prose">
            <a href="/author/andre-carvalho/" aria-label="Perfil de André Carvalho">
              <img
                src="/images/autores/andre-carvalho.webp"
                alt="André Carvalho"
                width={128}
                height={128}
                className="w-32 h-32 rounded-full object-cover border-4 border-[#FFD700] hover:scale-105 transition-transform duration-200 shadow-md"
                loading="lazy"
              />
            </a>
          </div>
        </section>

        <BunnerDoMeio />

        {/* 10. PERGUNTAS FREQUENTES */}
        <section className="mt-16 bg-white p-6 md:p-8 rounded-2xl border border-gray-200 shadow-sm">
          <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6 text-center">
            Perguntas Frequentes
          </h2>

          <div className="space-y-4">
            {faqData.map((faq, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden transition-all duration-300"
              >
                <h3 className="m-0">
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    className="w-full text-left px-5 py-4 flex items-center justify-between font-bold text-gray-900 hover:bg-gray-100/80 transition-colors focus:outline-none text-base sm:text-lg"
                  >
                    <span className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-[#FFD700] text-[#1a1a1a] flex items-center justify-center font-bold text-xs shrink-0">
                        {index + 1}
                      </span>
                      <span>{faq.question}</span>
                    </span>
                    {openFaq === index ? (
                      <ChevronUp className="text-gray-600 shrink-0" />
                    ) : (
                      <ChevronDown className="text-gray-600 shrink-0" />
                    )}
                  </button>
                </h3>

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
              Conclusão
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              Escolher a melhor furadeira em 2027 depende diretamente do tipo de serviço que você faz.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              Para equilíbrio entre potência, durabilidade e preço justo, a Bosch GSB 13 RE e a Skil 6555 são apostas certeiras.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              Na rotina profissional pesada, a Makita HP1640 entrega robustez superior, enquanto a DeWalt DCD7781D2BR lidera em mobilidade sem fio.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              Para reparos esporádicos em casa, a Bosch GSB 450 RE ou a GSB 120-LI resolvem tudo com leveza.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Avalie sua real necessidade, escolha o modelo ideal e garanta furos precisos e seguros por muitos anos.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default MelhorFuradeira;
