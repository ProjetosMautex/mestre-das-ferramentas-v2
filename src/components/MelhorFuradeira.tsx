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
const Sparkles = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"></path>
    <path d="M20 3v4"></path>
    <path d="M22 5h-4"></path>
    <path d="M4 17v2"></path>
    <path d="M5 18H3"></path>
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
const ShieldAlert = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    <line x1="12" y1="8" x2="12" y2="12"></line>
    <line x1="12" y1="16" x2="12.01" y2="16"></line>
  </svg>
);

const crossSellProducts = {
  "brocas-mistas-bosch": {
    name: "Jogo de Brocas Mistas 15 Peças – Bosch",
    link: products["Jogo de Brocas mistas 15 peças – Bosch"]?.link || "https://meli.la/1E3Yzex",
    image: "/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Brocas-mistas-15-psecas-Bosch.webp"
  },
  "kit-makita-34": {
    name: "Conjunto de Brocas e Bits 34 Peças – Makita",
    link: products["Conjunto de Brocas e Bits Makita – 34 Peças"]?.link || "https://meli.la/2jcLSKS",
    image: "/images/blog/melhor-furadeira-e-parafusadeira/Conjunto de Brocas e Bits Makita – 34 Peças.webp"
  },
  "kit-tramontina-110": {
    name: "Jogo de Brocas e Bits Tramontina com Maleta – 110 Peças",
    link: products["Jogo de Brocas e Bits Tramontina com Maleta – 110 Peças"]?.link || "https://meli.la/2zZ3wdx",
    image: "/images/blog/melhor-furadeira-e-parafusadeira/Jogo de Brocas e Bits Tramontina com Maleta – 110 Peças.webp"
  }
};

export const MelhorFuradeira: React.FC = () => {
  const [quizResult, setQuizResult] = useState<'professional' | 'hobby' | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const featuredIds: ProductId[] = [
    "furadeira-impacto-bosch-850w",
    "furadeira-impacto-makita-760w",
    "furadeira-dewalt-dwd502",
    "furadeira-impacto-mondial-650w",
    "parafusadeira-bosch-gsb-185-li",
    "furadeira-bosch-gsb-550-re",
    "bosch-gsr-7-14-e-400w",
    "parafusadeira-vonder-pfv-012i",
    "furadeira Mondial FFI-09"
  ];

  const productMetadata: Record<string, { shortName: string; category: string; score: string; anchorId: string; thumbSrc: string }> = {
    "furadeira-impacto-bosch-850w": {
      shortName: "Bosch GSB 16 RE (850W)",
      category: "Profissional (Concreto / Obra)",
      score: "9.8 / 10",
      anchorId: "furadeira-impacto-bosch-850w",
      thumbSrc: "/images/blog/melhor-parafusadeira/Furadeira de Impacto 850W – Bosch.webp"
    },
    "furadeira-impacto-makita-760w": {
      shortName: "Makita HP1640K (760W)",
      category: "Profissional (Uso Severo)",
      score: "9.7 / 10",
      anchorId: "furadeira-impacto-makita-760w",
      thumbSrc: "/images/blog/melhor-parafusadeira/Furadeira Impacto 760W – Makita.webp"
    },
    "furadeira-dewalt-dwd502": {
      shortName: "DeWalt DWD502 (750W)",
      category: "Profissional (Compacta / Obra)",
      score: "9.6 / 10",
      anchorId: "furadeira-dewalt-dwd502",
      thumbSrc: "/images/blog/melhor-parafusadeira/DeWalt DWD502.webp"
    },
    "furadeira-impacto-mondial-650w": {
      shortName: "Mondial NFFI-07M (650W)",
      category: "Custo-Benefício (Com Maleta)",
      score: "9.0 / 10",
      anchorId: "furadeira-impacto-mondial-650w",
      thumbSrc: "/images/blog/melhor-parafusadeira/Furadeira de Impacto com Maleta 650W – Mondial.webp"
    },
    "parafusadeira-bosch-gsb-185-li": {
      shortName: "Bosch GSB 185-LI (18V)",
      category: "Sem Fio (Brushless / Impacto)",
      score: "9.5 / 10",
      anchorId: "parafusadeira-bosch-gsb-185-li",
      thumbSrc: "/images/blog/melhor-parafusadeira/Bosch GSB 185-LI e Kit 300 Pecas-thumb.webp"
    },
    "furadeira-bosch-gsb-550-re": {
      shortName: "Bosch GSB 550 RE (550W)",
      category: "Doméstico / Manutenção Leve",
      score: "9.3 / 10",
      anchorId: "furadeira-bosch-gsb-550-re",
      thumbSrc: "/images/blog/melhor-parafusadeira/Bosch GSB 550 RE.webp"
    },
    "bosch-gsr-7-14-e-400w": {
      shortName: "Bosch GSR 7-14 E (400W)",
      category: "Marcenaria / Montagem (Cabo)",
      score: "9.4 / 10",
      anchorId: "bosch-gsr-7-14-e-400w",
      thumbSrc: "/images/blog/melhor-parafusadeira/Bosch GSR 7-14 E 400W-thumb.webp"
    },
    "parafusadeira-vonder-pfv-012i": {
      shortName: "Vonder PFV 012 (12V)",
      category: "Compacta Sem Fio / Reparos",
      score: "9.1 / 10",
      anchorId: "parafusadeira-vonder-pfv-012i",
      thumbSrc: "/images/blog/melhor-furadeira/ParafusadeiraFuradeira-de-Impacto-a-Bateria-12-V-PFV-120I-thumb.webp"
    },
    "furadeira Mondial FFI-09": {
      shortName: "Mondial FFI-09 (550W)",
      category: "Entrada / Uso Ocasional",
      score: "8.8 / 10",
      anchorId: "furadeira-mondial-ffi-09",
      thumbSrc: "/images/blog/melhor-parafusadeira/furadeira Mondial FFI-09.webp"
    }
  };

  const comparativeSpecs = [
    { model: "Bosch GSB 16 RE", power: "850W", impact: "Sim (47.600 ipm)", chuck: '1/2" (13 mm)', feed: "Cabo", weight: "2,2 kg" },
    { model: "Makita HP1640K", power: "760W", impact: "Sim (44.800 ipm)", chuck: '1/2" (13 mm)', feed: "Cabo", weight: "2,0 kg" },
    { model: "DeWalt DWD502", power: "750W", impact: "Sim (47.600 ipm)", chuck: '1/2" (13 mm)', feed: "Cabo", weight: "1,9 kg" },
    { model: "Mondial NFFI-07M", power: "650W", impact: "Sim", chuck: '3/8" (10 mm)', feed: "Cabo", weight: "1,6 kg" },
    { model: "Bosch GSB 185-LI", power: "18V (60 Nm)", impact: "Sim (27.000 ipm)", chuck: '1/2" (13 mm)', feed: "Bateria", weight: "1,3 kg" },
    { model: "Bosch GSB 550 RE", power: "550W", impact: "Sim (41.600 ipm)", chuck: '1/2" (13 mm)', feed: "Cabo", weight: "1,3 kg" },
    { model: "Bosch GSR 7-14 E", power: "400W", impact: "Não", chuck: '3/8" (10 mm)', feed: "Cabo (4 m)", weight: "1,6 kg" },
    { model: "Vonder PFV 012", power: "12V (23 Nm)", impact: "Sim", chuck: '3/8" (10 mm)', feed: "Bateria", weight: "1,09 kg" },
    { model: "Mondial FFI-09", power: "550W", impact: "Sim", chuck: '3/8" (10 mm)', feed: "Cabo", weight: "1,5 kg" }
  ];

  const faqData: { question: string; answer: React.ReactNode[] }[] = [
    {
      question: "Qual a melhor furadeira para furar concreto duro?",
      answer: [
        "Para furar vigas, pilares e concreto estrutural com frequência, dê preferência a modelos com alta potência e alto índice de impactos por minuto (IPM).",
        "A Bosch GSB 16 RE (850W), a Makita HP1640K (760W) e a DeWalt DWD502 (750W) entregam mandril de meia polegada e resistência mecânica para não superaquecer sob pressão.",
        <>
          Veja também o passo a passo técnico para evitar desgaste da broca no artigo sobre <a href="/como-furar-parede-de-concreto-com-furadeira/" className="text-[#854d0e] hover:underline font-semibold">como furar parede de concreto com furadeira</a>.
        </>
      ]
    },
    {
      question: "Furadeira Mondial é boa para uso diário em obra?",
      answer: [
        "Não para rotina pesada de canteiro de obras.",
        "Modelos como a Mondial NFFI-07M (650W) e a FFI-09 (550W) entregam ótimo custo-benefício para instalações pontuais em casa, como colocar cortinas, quadros e suportes de TV.",
        "Para uso contínuo em concreto fechado todo dia, marcas profissionais como Bosch, Makita ou DeWalt têm engrenagens e isolamento térmico superiores."
      ]
    },
    {
      question: "Posso usar a furadeira para parafusar móveis?",
      answer: [
        "Apenas se o equipamento contar com rotação reversível e controle sensível de velocidade no gatilho.",
        "Furadeiras de impacto com fio sem embreagem de torque giram muito rápido e podem espanar a fenda ou rachar chapas de MDF facilmente.",
        "Para montagens recorrentes, prefira um modelo com ajuste de torque por níveis, como a Bosch GSR 7-14 E ou a Bosch GSB 185-LI."
      ]
    },
    {
      question: "Qual tamanho de mandril devo escolher: 3/8\" ou 1/2\"?",
      answer: [
        "O mandril de 3/8 de polegada (10 mm) atende reparos residenciais comuns com brocas mais finas.",
        "Já o mandril de 1/2 polegada (13 mm) aceita brocas mais grossas para alvenaria pesada e serras copo maiores, oferecendo melhor trava em obras.",
        <>
          Compare todas as diferenças práticas no nosso guia sobre <a href="/qual-o-melhor-mandril-1-2-ou-3-8/" className="text-[#854d0e] hover:underline font-semibold">mandril 1/2 ou 3/8: qual é o melhor</a>.
        </>
      ]
    }
  ];

  return (
    <div className="font-sans bg-gray-50 text-[#1a1a1a]">
      {/* =====================================================================
          1. HERO SECTION (LCP Otimizado + Título H1 + Assinatura do Autor)
          ===================================================================== */}
      <div className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            fetchPriority="high"
            src="/images/blog/melhor-parafusadeira/melhor-furadeira-hero.webp"
            alt="Furadeiras de impacto profissionais e residenciais organizadas para teste em bancada"
            title="Comparativo técnico das melhores furadeiras"
            width={800}
            height={533}
            className="w-full h-full object-cover opacity-20 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 via-[#1a1a1a]/95 to-[#1a1a1a]"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-5xl font-black mb-6 leading-tight text-white tracking-tight">
            9 Melhores Furadeiras de 2026: <br />
            <span className="text-[#FFD700]">Bosch, Makita, DeWalt ou Outra?</span>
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

      {/* Container Central de Leitura Confortável */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <ExitIntentPopup />

        {/* ===================================================================
            2. INTRODUÇÃO CURTA (Direta de oficina, 1 frase por parágrafo)
            =================================================================== */}
        <div className="space-y-4 prose prose-lg max-w-none text-gray-700 mb-10">
          <p>
            Encostar uma furadeira fraca numa viga de concreto faz a broca patinar, aquece o induzido e transforma a instalação de uma simples prateleira em dor de cabeça.
          </p>
          <p>
            Por outro lado, carregar uma máquina de quase três quilos com cabo rígido apenas para furos leves em madeira e parede de tijolo cansa o braço sem necessidade.
          </p>
          <p>
            Acertar na escolha exige cruzar a potência real do motor, a presença de mecanismo de impacto e a firmeza do mandril com o tipo de superfície que você enfrenta.
          </p>
          <p>
            Se a sua rotina envolve também apertar muitos parafusos em móveis planejados, vale olhar em paralelo nosso comparativo com as{' '}
            <a href="/melhor-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
              melhores parafusadeiras
            </a>{' '}
            testadas na bancada.
          </p>
        </div>

        {/* ===================================================================
            3. SIMULADOR RÁPIDO DE ENGAJAMENTO / ESCOLHA (1 Clique)
            =================================================================== */}
        <div className="my-8 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
          <div className="flex items-center gap-3 mb-4">
            <HelpCircle className="text-[#FFD700] w-6 h-6 animate-pulse shrink-0" />
            <h2 className="text-xl font-bold">Simulador Rápido: Qual será o seu nível de exigência?</h2>
          </div>
          <p className="text-gray-300 text-sm mb-4">
            Selecione abaixo a sua demanda principal para ir direto à indicação certa:
          </p>

          <div className="grid sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setQuizResult('professional')}
              className={`py-3 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center ${
                quizResult === 'professional'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Obras e Concreto Armado</span>
              <ArrowRight size={18} />
            </button>

            <button
              type="button"
              onClick={() => setQuizResult('hobby')}
              className={`py-3 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center ${
                quizResult === 'hobby'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Reformas, Casa e Madeira</span>
              <ArrowRight size={18} />
            </button>
          </div>

          {quizResult && (
            <div className="mt-6 p-4 bg-gray-800/80 border border-gray-700 rounded-xl">
              {quizResult === 'professional' ? (
                <p className="text-sm leading-relaxed text-gray-200">
                  🎯 Recomendação Direta: Priorize o Top 3 da linha profissional pesada com mandril de 13 mm, como a{' '}
                  <a href="#furadeira-impacto-bosch-850w" className="text-[#FFD700] underline font-bold">
                    Bosch GSB 16 RE (850W)
                  </a>
                  , a{' '}
                  <a href="#furadeira-impacto-makita-760w" className="text-[#FFD700] underline font-bold">
                    Makita HP1640K (760W)
                  </a>{' '}
                  ou a{' '}
                  <a href="#furadeira-dewalt-dwd502" className="text-[#FFD700] underline font-bold">
                    DeWalt DWD502 (750W)
                  </a>
                  .
                </p>
              ) : (
                <p className="text-sm leading-relaxed text-gray-200">
                  🎯 Recomendação Direta: A{' '}
                  <a href="#furadeira-impacto-mondial-650w" className="text-[#FFD700] underline font-bold">
                    Mondial NFFI-07M (650W)
                  </a>{' '}
                  já vem com maleta de acessórios, enquanto a{' '}
                  <a href="#furadeira-bosch-gsb-550-re" className="text-[#FFD700] underline font-bold">
                    Bosch GSB 550 RE
                  </a>{' '}
                  oferece maior precisão no gatilho em reparos residenciais.
                </p>
              )}
            </div>
          )}
        </div>

        {/* ===================================================================
            4. VITRINE MISTA COM TABELA RESUMO (3 colunas no mobile, sem scroll)
            =================================================================== */}
        <div className="mb-16 max-w-[850px] mx-auto bg-white p-3 rounded-2xl sm:p-6 border border-gray-200 shadow-sm">
          <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
            Melhores Furadeiras para Comprar Online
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
                {featuredIds.map((id) => {
                  const product = products[id];
                  const meta = productMetadata[id];

                  return (
                    <tr key={id} className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50/80 transition-colors">
                      <td className="p-2 align-middle text-center">
                        <div className="w-[45px] h-[45px] sm:w-[60px] sm:h-[60px] border border-gray-200 rounded flex items-center justify-center p-0.5 bg-white mx-auto">
                          <img
                            src={meta.thumbSrc}
                            alt={meta.shortName}
                            title={meta.shortName}
                            width={60}
                            height={60}
                            className="max-w-full max-h-full block object-contain mix-blend-multiply"
                            loading="lazy"
                          />
                        </div>
                      </td>
                      <td className="p-2 align-middle">
                        <a href={`#${meta.anchorId}`} className="text-sm sm:text-base font-bold text-[#1a1a1a] hover:text-[#854d0e] hover:underline leading-tight block">
                          {meta.shortName}
                        </a>
                        <div className="text-[11px] text-gray-500 mt-1 md:hidden">
                          {meta.category}
                        </div>
                        <div className="text-[11px] font-bold text-[#854d0e] mt-0.5 sm:hidden">
                          Nota: {meta.score}
                        </div>
                      </td>
                      <td className="p-2 align-middle text-gray-600 text-xs sm:text-sm hidden md:table-cell">
                        {meta.category}
                      </td>
                      <td className="p-2 align-middle text-center hidden sm:table-cell">
                        <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap">
                          {meta.score}
                        </span>
                      </td>
                      <td className="p-2 align-middle text-center">
                        <a
                          href={product.link}
                          target="_blank"
                          rel="noopener noreferrer sponsored nofollow"
                          aria-label={`Ver preço de ${meta.shortName}`}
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

        {/* ===================================================================
            5. CONTEXTO + TABELA COMPARATIVA DE ESPECIFICAÇÕES REAIS
            =================================================================== */}
        <section className="mb-14">
          <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6">
            Como Comparamos Cada Modelo na Prática
          </h2>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
            <p>
              Avaliar apenas a potência anunciada na caixa não mostra se o mandril segura firme uma broca de 12 mm ou se o gatilho permite furar azulejo sem escorregar.
            </p>
            <p>
              Nesta seleção, cruzamos durabilidade mecânica, suporte de assistência no Brasil e comportamento real em madeira, chapa metálica e alvenaria.
            </p>
            <p>
              Na tabela abaixo, você confere rapidamente os números principais que separam a linha profissional pesada dos modelos voltados para reparos domésticos.
            </p>
          </div>

          {/* Tabela Comparativa Completa (Information Gain) */}
          <div className="mt-8 overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Modelo</th>
                  <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">Potência</th>
                  <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">Impacto</th>
                  <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">Mandril</th>
                  <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">Alimentação</th>
                  <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">Peso</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-sm text-gray-700">
                {comparativeSpecs.map((row) => (
                  <tr key={row.model} className="hover:bg-gray-50/70">
                    <td className="px-4 py-3 font-semibold text-[#1a1a1a] whitespace-nowrap">{row.model}</td>
                    <td className="px-4 py-3 text-center font-semibold text-[#854d0e] whitespace-nowrap">{row.power}</td>
                    <td className="px-4 py-3 text-center whitespace-nowrap">{row.impact}</td>
                    <td className="px-4 py-3 text-center whitespace-nowrap">{row.chuck}</td>
                    <td className="px-4 py-3 text-center whitespace-nowrap">{row.feed}</td>
                    <td className="px-4 py-3 text-center whitespace-nowrap">{row.weight}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ===================================================================
            6. ANÁLISE INDIVIDUAL DOS 9 MODELOS
            =================================================================== */}
        <div className="space-y-16">
          <h2 className="text-3xl font-extrabold text-[#1a1a1a] border-b-4 border-[#FFD700] pb-2 mt-16 flex items-center gap-2">
            🏆 O Top 3: Linha Profissional Pesada
          </h2>

          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
            <p>
              Quando o serviço exige furos diários em concreto armado e metais espessos, ferramentas de entrada perdem força e aquecem rápido.
            </p>
            <p>
              Os três modelos abaixo foram projetados com engrenagens reforçadas, boa refrigeração interna e mandril de 13 mm para suportar rotina pesada de obra.
            </p>
          </div>

          {/* 1. Furadeira de Impacto 850W – Bosch */}
          <section id="furadeira-impacto-bosch-850w" className="scroll-mt-24 pt-6">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Furadeira de Impacto 850W – Bosch
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-parafusadeira/Furadeira de Impacto 850W – Bosch.webp"
                alt="Furadeira de impacto profissional Bosch GSB 16 RE de 850W com mandril metálico"
                title="Furadeira de Impacto 850W – Bosch"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p>
                A Bosch GSB 16 RE é a escolha certa para quem encara concreto duro diariamente e precisa de rendimento constante sem perda de giro.
              </p>
              <p>
                Com motor de 850W, ela traz controle eletrônico sensível no gatilho que facilita iniciar furos em superfícies lisas como azulejos sem deixar a ponta escorregar.
              </p>
              <p>
                O mandril metálico robusto mantém a broca travada no centro do eixo mesmo sob pressão elevada na alvenaria.
              </p>
              <p>
                Em contrapartida, toda essa estrutura reforçada cobra seu preço no peso, exigindo mais fôlego do braço em furações verticais acima dos ombros.
              </p>
            </div>

            <AffiliateCard id="furadeira-impacto-bosch-850w" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Potência de 850W com sobra para materiais densos.</li>
                  <li>Precisão eletrônica no acionamento do gatilho.</li>
                  <li>Mandril de metal resistente de 13 mm sem folgas.</li>
                  <li>Sistema de rotação reversível para soltar brocas presas.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Peso elevado em jornadas contínuas acima da cabeça.</li>
                  <li>Dependência de tomada por ser modelo com cabo.</li>
                </ul>
              </div>
            </div>

            <div className="mt-8 overflow-x-auto rounded-xl border border-gray-200 bg-white">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Critério avaliado</th>
                    <th className="px-4 py-3 text-center text-xs font-bold text-gray-500 uppercase tracking-wider w-[100px]">Nota</th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">O que percebemos</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-sm text-gray-700">
                  <tr>
                    <td className="px-4 py-3 font-semibold">Desempenho em Concreto e Alvenaria</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.9 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Fura vigas e concreto fechado com rapidez sem queda brusca de rotação.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Controle Eletrônico e Qualidade do Mandril</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.8 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Gatilho progressivo muito preciso e mandril metálico firme de 1/2 polegada.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Durabilidade e Custo-Benefício Profissional</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.6 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Construção robusta preparada para anos de serviço intenso em obras.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 2. Furadeira Impacto 760W – Makita */}
          <section id="furadeira-impacto-makita-760w" className="scroll-mt-24 pt-8 border-t border-gray-100">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Furadeira Impacto 760W – Makita
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-parafusadeira/Furadeira Impacto 760W – Makita.webp"
                alt="Furadeira de impacto Makita HP1640K de 760W com maleta e limitador"
                title="Furadeira Impacto 760W – Makita"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p>
                A Makita HP1640K foi projetada para aguentar o desgaste pesado de canteiros de obras com poeira constante, quedas eventuais e furos em sequência.
              </p>
              <p>
                Com motor de 760W e cadência de até 44.800 impactos por minuto, ela rompe concreto e aço com facilidade mantendo boa estabilidade nas mãos.
              </p>
              <p>
                O corpo bem balanceado com empunhadura emborrachada ajuda a manter o controle em perfurações mais demoradas sem escorregar.
              </p>
              <p>
                Por focar em resistência bruta, o gatilho é menos sensível para partidas suaves em materiais frágeis, mas a maleta e o limitador incluídos tornam o pacote muito sólido.
              </p>
            </div>

            <AffiliateCard id="furadeira-impacto-makita-760w" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Resistência mecânica superior para uso diário contínuo.</li>
                  <li>Alta cadência de impactos por minuto no concreto.</li>
                  <li>Ergonomia equilibrada com empunhadura emborrachada.</li>
                  <li>Kit prático acompanhado de maleta e limitador.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Gatilho com menor sensibilidade eletrônica no início do furo.</li>
                  <li>Menos indicada para acabamentos delicados e materiais frágeis.</li>
                </ul>
              </div>
            </div>

            <div className="mt-8 overflow-x-auto rounded-xl border border-gray-200 bg-white">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Critério avaliado</th>
                    <th className="px-4 py-3 text-center text-xs font-bold text-gray-500 uppercase tracking-wider w-[100px]">Nota</th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">O que percebemos</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-sm text-gray-700">
                  <tr>
                    <td className="px-4 py-3 font-semibold">Desempenho em Concreto e Alvenaria</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.8 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Excelente ritmo de avanço em blocos e concreto armado com 44.800 ipm.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Ergonomia e Robustez do Mandril</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.6 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Pegada confortável e mandril resistente de 13 mm com ótimo alinhamento.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Durabilidade e Custo-Benefício Profissional</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.7 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Referência de obra pela longa vida útil e facilidade de reposição de peças.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 3. DeWalt DWD502 */}
          <section id="furadeira-dewalt-dwd502" className="scroll-mt-24 pt-8 border-t border-gray-100">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              DeWalt DWD502
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-parafusadeira/DeWalt DWD502.webp"
                alt="Furadeira de impacto profissional DeWalt DWD502 de 750W com haste limitadora"
                title="DeWalt DWD502"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p>
                A DeWalt DWD502 atende profissionais que exigem força de obra aliada a um corpo mais compacto e fácil de posicionar em cantos apertados.
              </p>
              <p>
                Com motor de 750W e peso na casa de 1,9 kg, ela reduz o cansaço em instalações sobre escadas ou paredes altas onde máquinas pesadas atrapalham.
              </p>
              <p>
                O sistema de ventilação eficiente controla bem a temperatura durante furos repetidos, enquanto a haste limitadora ajuda a acertar a profundidade exata das buchas.
              </p>
              <p>
                Vale apenas prever uma extensão elétrica em ambientes amplos, já que o cabo de alimentação próximo de 2 metros limita o alcance direto na tomada.
              </p>
            </div>

            <AffiliateCard id="furadeira-dewalt-dwd502" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Bom equilíbrio entre força profissional e leveza (1,9 kg).</li>
                  <li>Ventilação eficiente contra superaquecimento.</li>
                  <li>Haste limitadora de profundidade precisa para buchas.</li>
                  <li>Empunhadura lateral e acabamento Soft Grip firme.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Cabo elétrico curto de cerca de 2 metros.</li>
                  <li>Exige uso de extensão em cômodos maiores.</li>
                </ul>
              </div>
            </div>

            <div className="mt-8 overflow-x-auto rounded-xl border border-gray-200 bg-white">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Critério avaliado</th>
                    <th className="px-4 py-3 text-center text-xs font-bold text-gray-500 uppercase tracking-wider w-[100px]">Nota</th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">O que percebemos</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-sm text-gray-700">
                  <tr>
                    <td className="px-4 py-3 font-semibold">Desempenho em Concreto e Alvenaria</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.6 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Encara concreto e madeira espessa sem aquecimento excessivo.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Ergonomia e Qualidade do Mandril</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.5 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Mais ágil em locais altos que concorrentes maiores e mandril de 13 mm firme.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Custo-Benefício Profissional</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.5 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Excelente durabilidade com foco em instalações técnicas e obras.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Ponto Estratégico 1 do Banner do Meio (Após o Top 3) */}
          <BunnerDoMeio />

          <h2 className="text-3xl font-extrabold text-[#1a1a1a] border-b-4 border-[#FFD700] pb-2 mt-16 flex items-center gap-2">
            💰 Custo-Benefício e Uso Doméstico
          </h2>

          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
            <p>
              Para manutenção residencial, instalação de prateleiras e montagem de móveis, praticidade e peso baixo valem mais do que força bruta de canteiro de obras.
            </p>
            <p>
              Os modelos desta categoria equilibram o preço com kits úteis de acessórios para você resolver quase qualquer reparo em casa com autonomia.
            </p>
          </div>

          {/* 4. Furadeira de Impacto com Maleta 650W – Mondial */}
          <section id="furadeira-impacto-mondial-650w" className="scroll-mt-24 pt-6">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Furadeira de Impacto com Maleta 650W – Mondial
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-parafusadeira/Furadeira de Impacto com Maleta 650W – Mondial.webp"
                alt="Furadeira de impacto Mondial NFFI-07M 650W com maleta e 11 acessórios"
                title="Furadeira de Impacto com Maleta 650W – Mondial"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p>
                A Mondial Power Tools NFFI-07M é uma opção direta e econômica para resolver furos domésticos sem precisar montar um kit do zero.
              </p>
              <p>
                Com motor de 650W 100% rolamentado e função impacto, ela perfura paredes de tijolo comuns, madeira e chapas leves com boa desenvoltura.
              </p>
              <p>
                A maleta acompanha 11 acessórios prontos para uso junto da empunhadura lateral multiposição, garantindo apoio firme mesmo para iniciantes.
              </p>
              <p>
                Por ser voltada para reparos residenciais eventuais, o cabo de 1 metro pede extensão e ela não deve ser forçada em concreto estrutural denso.
              </p>
            </div>

            <AffiliateCard id="furadeira-impacto-mondial-650w" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Maleta completa com 11 acessórios incluída.</li>
                  <li>Motor 100% rolamentado com função impacto.</li>
                  <li>Empunhadura lateral multiposição para maior firmeza.</li>
                  <li>Excelente custo-benefício para reparos no lar.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Cabo de alimentação curto de 1 metro.</li>
                  <li>Limitada para furos contínuos em concreto armado.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 5. Bosch GSB 185-LI e Kit 300 Pecas */}
          <section id="parafusadeira-bosch-gsb-185-li" className="scroll-mt-24 pt-8 border-t border-gray-100">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Bosch GSB 185-LI e Kit 300 Pecas
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-parafusadeira/Bosch GSB 185-LI e Kit 300 Pecas.webp"
                srcSet="/images/blog/melhor-parafusadeira/Bosch GSB 185-LI e Kit 300 Pecas-small.webp 400w, /images/blog/melhor-parafusadeira/Bosch GSB 185-LI e Kit 300 Pecas.webp 800w"
                sizes="(max-width: 768px) 100vw, 400px"
                alt="Furadeira e parafusadeira de impacto a bateria Bosch GSB 185-LI 18V com kit 300 peças"
                title="Bosch GSB 185-LI e Kit 300 Pecas"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p>
                Para quem trabalha longe de tomadas ou detesta desenrolar extensões durante montagens, a Bosch GSB 185-LI entrega autonomia sem fio com fôlego real.
              </p>
              <p>
                Seu motor brushless elimina a troca de escovas de carvão, aproveita melhor a carga da bateria de 18V e alcança até 60 Nm de torque máximo com impacto para alvenaria.
              </p>
              <p>
                O pacote já acompanha um kit de 300 peças The Black Tools com buchas, brocas e pontas variadas na maleta.
              </p>
              <p>
                O valor de entrada é mais alto que o das máquinas com cabo, mas a liberdade de movimento e a durabilidade compensam para montadores e instaladores.
              </p>
            </div>

            <AffiliateCard id="parafusadeira-bosch-gsb-185-li" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Mobilidade total sem fios com bateria de 18V.</li>
                  <li>Motor brushless econômico e de longa durabilidade.</li>
                  <li>Alto torque e função impacto para alvenaria leve e média.</li>
                  <li>Kit completo com 300 acessórios na maleta.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Preço superior ao de furadeiras elétricas com fio.</li>
                  <li>Inclui apenas uma bateria no conjunto padrão.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 6. Bosch GSB 550 RE */}
          <section id="furadeira-bosch-gsb-550-re" className="scroll-mt-24 pt-8 border-t border-gray-100">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Bosch GSB 550 RE
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-parafusadeira/Bosch GSB 550 RE.webp"
                alt="Furadeira de impacto Bosch GSB 550 RE de 550W para uso doméstico e manutenção"
                title="Bosch GSB 550 RE"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p>
                A Bosch GSB 550 RE combina a confiabilidade construtiva da linha azul com o peso baixo de 1,3 kg pensado para reparos residenciais.
              </p>
              <p>
                Com motor de 550W e gatilho progressivo bem macio, ela permite furar madeira, metal e parede de alvenaria comum com controle firme desde o primeiro toque.
              </p>
              <p>
                A pegada emborrachada reduz o cansaço e a chave de reversão torna o retorno da broca simples quando houver travamento.
              </p>
              <p>
                Não é uma máquina dimensionada para concreto estrutural pesado, mas entrega o melhor equilíbrio para quem quer uma Bosch confiável em casa.
              </p>
            </div>

            <AffiliateCard id="furadeira-bosch-gsb-550-re" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Corpo leve de 1,3 kg que facilita o controle.</li>
                  <li>Ótima sensibilidade de velocidade no gatilho.</li>
                  <li>Empunhadura confortável com revestimento Soft Grip.</li>
                  <li>Sistema de reversão preciso para soltar brocas.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Potência limitada para concreto armado denso.</li>
                  <li>Possui apenas uma marcha mecânica e cabo curto.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 7. Bosch GSR 7-14 E 400W */}
          <section id="bosch-gsr-7-14-e-400w" className="scroll-mt-24 pt-8 border-t border-gray-100">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Bosch GSR 7-14 E 400W
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-parafusadeira/Bosch GSR 7-14 E 400W.webp"
                srcSet="/images/blog/melhor-parafusadeira/Bosch GSR 7-14 E 400W-small.webp 400w, /images/blog/melhor-parafusadeira/Bosch GSR 7-14 E 400W.webp 800w"
                sizes="(max-width: 768px) 100vw, 400px"
                alt="Furadeira e parafusadeira elétrica com cabo de 4 metros Bosch GSR 7-14 E 400W"
                title="Bosch GSR 7-14 E 400W"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p>
                A Bosch GSR 7-14 E é uma especialista em marcenaria e montagem de móveis planejados para quem não quer ficar preso à recarga de baterias.
              </p>
              <p>
                Sua embreagem de 24+1 posições interrompe o aperto no ponto certo, evitando estragar chapas de MDF ou espanar parafusos delicados.
              </p>
              <p>
                O cabo elétrico de 4 metros oferece ótima movimentação pela oficina sem precisar emendar extensões a todo momento.
              </p>
              <p>
                Como não possui mecanismo de impacto, ela não deve ser usada em paredes de alvenaria, concentrando seu brilho em madeira e chapas metálicas leves.
              </p>
            </div>

            <AffiliateCard id="bosch-gsr-7-14-e-400w" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Controle de torque fino com 24+1 posições.</li>
                  <li>Cabo longo de 4 metros de fábrica.</li>
                  <li>Embreagem de segurança que protege o MDF.</li>
                  <li>Mandril de aperto rápido prático e firme.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Não possui função impacto para concreto ou tijolo.</li>
                  <li>Motor de 400W focado em madeira e serralheria leve.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 8. Parafusadeira Furadeira Vonder Pfv 012i 12 V */}
          <section id="parafusadeira-vonder-pfv-012i" className="scroll-mt-24 pt-8 border-t border-gray-100">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Parafusadeira Furadeira Vonder Pfv 012i 12 V
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-parafusadeira/Parafusadeira Furadeira Vonder Pfv 012i 12 V.webp"
                alt="Parafusadeira e furadeira compacta Vonder PFV 012 de 12V com LED e maleta"
                title="Parafusadeira Furadeira Vonder Pfv 012i 12 V"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p>
                A Vonder PFV 012 atende quem precisa eliminar fios da rotina de reparos leves dentro de armários, gavetas e cantos apertados.
              </p>
              <p>
                Pesando cerca de 1,09 kg, ela combina mandril de aperto rápido, 18 ajustes de torque e iluminação LED frontal para enxergar fendas no escuro.
              </p>
              <p>
                O kit acompanha brocas, pontas e acessórios práticos para resolver instalações rápidas pela casa logo ao abrir a maleta.
              </p>
              <p>
                Como o conjunto de 12V foi dimensionado para uso residencial ocasional, evite utilizá-la em alvenaria densa contínua.
              </p>
            </div>

            <AffiliateCard id="parafusadeira-vonder-pfv-012i" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Corpo leve de 1,09 kg e fácil de manobrar.</li>
                  <li>Controle com 18 posições de torque.</li>
                  <li>Luz de LED embutida para áreas sombreadas.</li>
                  <li>Kit completo de acessórios incluso.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Potência e autonomia limitadas ao uso ocasional.</li>
                  <li>Tempo de recarga lento na bateria de entrada.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 9. furadeira Mondial FFI-09 */}
          <section id="furadeira-mondial-ffi-09" className="scroll-mt-24 pt-8 border-t border-gray-100">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Furadeira Mondial FFI-09
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-parafusadeira/furadeira Mondial FFI-09.webp"
                alt="Furadeira elétrica residencial Mondial FFI-09 de 550W com limitador de profundidade"
                title="furadeira Mondial FFI-09"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p>
                A Mondial FFI-09 é a alternativa mais enxuta da lista para manter na gaveta e resolver furos ocasionais gastando o mínimo possível.
              </p>
              <p>
                Com 550W de potência e velocidade variável no gatilho, ela vence madeira, chapas finas e paredes comuns de alvenaria em instalações rápidas.
              </p>
              <p>
                O botão trava facilita furações contínuas sem cansar o dedo, enquanto o limitador de profundidade ajuda a controlar o furo da bucha.
              </p>
              <p>
                Por ser um modelo básico com mandril de 10 mm, não deve ser submetida a pilares de concreto armado nem a jornadas diárias de obra.
              </p>
            </div>

            <AffiliateCard id="furadeira Mondial FFI-09" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Preço de entrada muito competitivo.</li>
                  <li>Corpo compacto e fácil de guardar em casa.</li>
                  <li>Velocidade variável com trava de gatilho.</li>
                  <li>Acompanha empunhadura lateral e limitador.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Não indicada para concreto denso ou uso contínuo.</li>
                  <li>Mandril de 10 mm limita o uso de brocas grossas.</li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        {/* ===================================================================
            7. BANNER DE CROSS-SELL (ACESSÓRIOS COMPLEMENTARES)
            =================================================================== */}
        <div className="my-16 p-8 bg-gray-50 border border-gray-200 rounded-2xl shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <ShoppingBag className="text-[#854d0e] w-7 h-7 shrink-0" />
            <h3 className="text-2xl font-bold text-[#1a1a1a]">
              Uma Excelente Furadeira Não Faz Milagres com Brocas Ruins
            </h3>
          </div>
          <div className="space-y-4 text-gray-600 mb-6 text-base">
            <p>
              Usar uma ponta cega ou errada força o motor, aumenta o aquecimento e lasca o acabamento mesmo nas máquinas mais potentes.
            </p>
            <p>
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

        {/* ===================================================================
            8. MELHORES MARCAS DE FURADEIRA (AUTORIDADE TÓPICA)
            =================================================================== */}
        <section className="mt-16 pt-12 border-t border-gray-200">
          <h2 className="text-3xl font-bold text-[#1a1a1a] mb-8">
            Melhores Marcas de Furadeira
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-3">
              <h3 className="text-xl font-bold text-[#854d0e]">Bosch</h3>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                Combina controle eletrônico sensível no gatilho, boa ergonomia e modelos consagrados tanto para casa quanto para canteiro pesado.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                Veja nossa seleção dedicada com as{' '}
                <a href="/melhor-furadeira-bosch/" className="text-[#854d0e] font-semibold hover:underline">
                  melhores furadeiras Bosch
                </a>{' '}
                ou leia a análise da{' '}
                <a href="/furadeira-bosch-550w-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                  Bosch GSB 550 RE
                </a>
                .
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-3">
              <h3 className="text-xl font-bold text-[#854d0e]">Makita</h3>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                Referência em resistência bruta, vedação contra poeira de cimento e longevidade das engrenagens sob uso intenso diário.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                Confira outras opções no guia de{' '}
                <a href="/melhor-furadeira-makita/" className="text-[#854d0e] font-semibold hover:underline">
                  melhores furadeiras Makita
                </a>{' '}
                e o teste completo da{' '}
                <a href="/furadeira-makita-hp1640-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                  Makita HP1640
                </a>
                .
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-3">
              <h3 className="text-xl font-bold text-[#854d0e]">DeWalt</h3>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                Entrega carcaça resistente, ótima refrigeração do motor e excelente retenção de brocas no mandril para instaladores exigentes.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                Compare todas as grandes fabricantes no ranking das{' '}
                <a href="/melhores-marcas-de-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  melhores marcas de furadeira
                </a>
                .
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-3">
              <h3 className="text-xl font-bold text-[#854d0e]">Mondial e Vonder</h3>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                Atendem bem quem precisa de máquina acessível para manutenções residenciais com kits prontos de brocas e pontas.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                Confira também o teste prático da{' '}
                <a href="/parafusadeira-vonder-pfv-012-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                  Vonder PFV 012
                </a>{' '}
                e da{' '}
                <a href="/parafusadeira-bosch-gsr-7-14e-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                  Bosch GSR 7-14E
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        {/* ===================================================================
            9. GUIA DE COMPRA (RASCUNHO REESCRITO NO PADRÃO LIMPO)
            =================================================================== */}
        <section className="mt-20 pt-12 border-t border-gray-200">
          <h2 className="text-3xl font-bold text-[#1a1a1a] mb-8">
            Como Escolher a Melhor Furadeira do Mercado
          </h2>

          <div className="space-y-8 prose prose-lg max-w-none text-gray-700">
            <div className="space-y-4">
              <p>
                Olhar apenas os watts estampados na embalagem leva muita gente a levar uma máquina pesada demais ou fraca para a parede de casa.
              </p>
              <p>
                Analisar frequência de uso, tipo de mandril e controle de rotação garante um equipamento confortável e durável para o seu perfil real.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                Uso Profissional ou Doméstico: O Que Você Realmente Precisa?
              </h3>
              <p className="mb-4 leading-relaxed">
                Máquinas profissionais como Bosch GSB 16 RE e Makita HP1640K contam com rolamentos reforçados e melhor dissipação térmica para trabalhar todo dia em concreto duro.
              </p>
              <p className="mb-4 leading-relaxed">
                Já furadeiras residenciais apostam em peso baixo e operação simples para instalações pontuais em alvenaria leve e madeira.
              </p>
              <p className="leading-relaxed">
                Comprar uma máquina pesada apenas para pendurar dois quadros por ano desperdiça orçamento, enquanto forçar um modelo básico em obra queima o motor rápido.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                Potência e Velocidade: O Que Isso Muda na Prática?
              </h3>
              <div className="w-full flex justify-center my-6">
                <img
                  src="/images/blog/melhor-parafusadeira/Potencia-e-velocidade.webp"
                  alt="Operador ajustando controle de velocidade e potência ao furar superfície"
                  title="Relação entre potência em Watts e rotação RPM"
                  width={800}
                  height={533}
                  className="rounded-2xl shadow-sm border border-gray-100 max-w-full h-auto"
                  loading="lazy"
                />
              </div>
              <p className="mb-4 leading-relaxed">
                A potência em watts indica a força bruta que o motor mantém quando a broca encontra concreto rígido ou ferro espesso sem perder rotação.
              </p>
              <p className="mb-4 leading-relaxed">
                Já a velocidade em RPM controla a limpeza do corte na madeira e no metal, evitando que o atrito destempere a ponta da broca.
              </p>
              <p className="leading-relaxed">
                Usar gatilho progressivo para dosar o giro conforme a dureza do material reduz vibração e garante furos muito mais precisos.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                A Importância de Uma Boa Pegada (Ergonomia)
              </h3>
              <p className="mb-4 leading-relaxed">
                Empunhadura emborrachada com sistema Soft Grip absorve parte da trepidação do impacto e evita que a mão escorregue com suor ou poeira.
              </p>
              <p className="leading-relaxed">
                Um corpo bem equilibrado junto da alça auxiliar permite aplicar pressão reta sem sobrecarregar punhos e antebraços.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                Recursos Extras que Facilitam a Vida
              </h3>
              <p className="mb-4 leading-relaxed">
                A haste limitadora de profundidade evita perfurar além do comprimento da bucha e protege tubulações escondidas na parede.
              </p>
              <p className="mb-4 leading-relaxed">
                Já a função reversível ajuda a retirar brocas presas no concreto e permite soltar parafusos com facilidade quando necessário.
              </p>

              {/* Alerta de Segurança */}
              <div className="bg-amber-50 border-l-4 border-amber-500 p-5 rounded-r-xl my-6 flex gap-4 items-start shadow-sm not-prose">
                <ShieldAlert className="text-amber-600 shrink-0 w-6 h-6 mt-0.5" />
                <div>
                  <h4 className="font-bold text-amber-900 text-base mb-1">Aviso de Segurança Importante</h4>
                  <p className="text-amber-900 text-sm leading-relaxed">
                    Modelos sem controle de velocidade variável no gatilho não devem ser usados para apertar parafusos, pois o giro alto instantâneo espana a fenda e racha a madeira.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                Tipos de Furadeiras
              </h3>
              <div className="w-full flex justify-center my-6">
                <img
                  src="/images/blog/melhor-parafusadeira/Tipos de furadeiras.webp"
                  alt="Comparativo visual entre furadeira de impacto, furadeira a bateria e furadeira de bancada"
                  title="Principais tipos de furadeiras para cada aplicação"
                  width={800}
                  height={533}
                  className="rounded-2xl shadow-sm border border-gray-100 max-w-full h-auto"
                  loading="lazy"
                />
              </div>
              <p className="mb-4 leading-relaxed">
                As furadeiras de impacto combinam rotação e batida axial para vencer tijolo, reboco e concreto sem exigir força física exagerada.
              </p>
              <p className="mb-4 leading-relaxed">
                Já versões combinadas a bateria priorizam mobilidade e controle de torque para marcenaria, enquanto furadeiras de bancada garantem furos em série no esquadro exato.
              </p>
              <p className="leading-relaxed">
                Se você quer unir os dois mundos num único equipamento portátil, veja também nossa análise de{' '}
                <a href="/melhor-furadeira-e-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  melhor furadeira e parafusadeira
                </a>
                .
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                A Importância de Usar a Broca Certa
              </h3>
              <p className="mb-4 leading-relaxed">
                Use sempre brocas de aço rápido (HSS) para chapas metálicas, brocas de vídea para concreto e pontas de três pontas ou chatas para madeira.
              </p>
              <p className="leading-relaxed">
                Se tiver dúvida na hora de separar o acessório, consulte o guia sobre{' '}
                <a href="/como-saber-qual-broca-usar-na-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  como saber qual broca usar na furadeira
                </a>
                .
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                Dicas Práticas Antes de Furar
              </h3>
              <div className="w-full flex justify-center my-6">
                <img
                  src="/images/blog/melhor-parafusadeira/As-etapas-para-fazer-um-furo-com-uma-broca.webp"
                  alt="Etapas práticas para iniciar e concluir um furo limpo com furadeira"
                  title="Etapas para furar com precisão sem danificar a superfície"
                  width={800}
                  height={533}
                  className="rounded-2xl shadow-sm border border-gray-100 max-w-full h-auto"
                  loading="lazy"
                />
              </div>
              <p className="mb-4 leading-relaxed">
                Ao furar pisos e revestimentos cerâmicos, aplique fita crepe no ponto marcado e comece sem impacto até ultrapassar o esmalte, seguindo nosso passo a passo de{' '}
                <a href="/como-furar-azulejo-com-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  como furar azulejo com furadeira
                </a>
                .
              </p>
              <p className="mb-4 leading-relaxed">
                Em paredes de alvenaria, inicie em baixa rotação para firmar a ponta no centro da marcação antes de acelerar totalmente.
              </p>
              <p className="leading-relaxed">
                Durante furos fundos, recue a broca brevemente algumas vezes com ela girando para expulsar o pó e evitar superaquecimento.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                Como Fazer Furos Perfeitamente Retos?
              </h3>
              <div className="w-full flex justify-center my-6">
                <img
                  src="/images/blog/melhor-parafusadeira/gabarito_furacao_mdf.webp"
                  alt="Uso de gabarito em MDF para guiar a broca em ângulo reto de 90 graus"
                  title="Gabarito de furação para manter o esquadro exato"
                  width={800}
                  height={533}
                  className="rounded-2xl shadow-sm border border-gray-100 max-w-full h-auto"
                  loading="lazy"
                />
              </div>
              <p className="mb-4 leading-relaxed">
                Confiar apenas no olho em furações de marcenaria costuma entortar cavilhas e desalinhar prateleiras na montagem final.
              </p>
              <p className="leading-relaxed">
                Utilizar um bloco guia de madeira furado no esquadro ou conferir o nível bolha da carcaça mantém a broca a 90 graus do início ao fim.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                Segurança na Obra ou em Casa
              </h3>
              <p className="mb-4 leading-relaxed">
                Mapeie canos de água e eletrodutos antes de furar qualquer parede usando um detector simples para evitar curtos e vazamentos.
              </p>
              <p className="leading-relaxed">
                Use sempre óculos de proteção contra lascas e prenda cabelos ou mangas soltas, seguindo todas as orientações de{' '}
                <a href="/seguranca-com-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  segurança com furadeira
                </a>
                .
              </p>
            </div>

            {/* Quadro Prático: Quando Vale a Pena vs. Quando Evitar */}
            <div className="grid md:grid-cols-2 gap-6 not-prose my-8">
              <div className="bg-green-50 p-6 rounded-2xl border border-green-200">
                <h3 className="text-lg font-bold text-green-900 mb-3">Quando Vale a Pena Linha Profissional</h3>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Quando há furação diária em concreto armado ou metal espesso.</li>
                  <li>Quando você precisa de mandril metálico de 13 mm para brocas largas.</li>
                  <li>Quando a máquina não pode parar por aquecimento no meio da instalação.</li>
                </ul>
              </div>
              <div className="bg-amber-50 p-6 rounded-2xl border border-amber-200">
                <h3 className="text-lg font-bold text-amber-900 mb-3">Quando Evitar Modelos Pesados</h3>
                <ul className="space-y-2 text-amber-900 text-sm list-disc list-inside">
                  <li>Quando os furos ocorrem apenas em reparos eventuais no apartamento.</li>
                  <li>Quando você trabalha muito tempo em cima de escadas segurando com uma mão.</li>
                  <li>Quando a prioridade principal é montar móveis de MDF sem espanar parafusos.</li>
                </ul>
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

            {/* Box de Destaque: Dica do Especialista */}
            <div className="my-8 p-6 bg-yellow-50 border-l-4 border-[#FFD700] rounded-r-xl shadow-sm text-gray-800 not-prose">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="text-[#854d0e] shrink-0" size={20} />
                <h3 className="text-lg font-bold text-[#713f12]">
                  Dica Prática do Especialista: Resfriamento e Vida Útil
                </h3>
              </div>
              <p className="text-base leading-relaxed font-medium text-gray-800 mb-3">
                Após terminar furos seguidos em concreto ou aço, deixe a furadeira girar no vazio por cinco segundos antes de desligá-la completamente.
              </p>
              <p className="text-base leading-relaxed font-medium text-gray-800">
                Esse giro curto sem carga acelera a ventilação interna do motor e reduz a temperatura das bobinas, preservando o verniz e os rolamentos.
              </p>
            </div>

            {/* Lista Escaneável de Erros Comuns */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                Erros Comuns que Você Deve Evitar
              </h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Furar madeira ou azulejo com a chave seletora travada no modo impacto.</li>
                <li>Forçar broca de aço rápido em parede de alvenaria ou vídea em chapa metálica.</li>
                <li>Deixar o pó de cimento acumulado dentro do mandril sem limpar após o serviço.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Ponto Estratégico 2 do Banner do Meio (Antes do FAQ) */}
        <BunnerDoMeio />

        {/* ===================================================================
            10. PERGUNTAS FREQUENTES (FAQ EM ACORDEÃO EXPANSÍVEL)
            =================================================================== */}
        <section className="mt-16 bg-white p-6 md:p-8 rounded-2xl border border-gray-200 shadow-sm">
          <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4 text-center">
            Perguntas Frequentes (FAQ)
          </h2>
          <p className="text-gray-600 text-center mb-8 max-w-2xl mx-auto">
            Clique sobre as perguntas abaixo para ver respostas diretas e esclarecer suas dúvidas antes da compra.
          </p>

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
                    {faq.question}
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
                      <p key={pIndex} className="leading-relaxed text-sm">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ===================================================================
            11. CONCLUSÃO DE ALTO CONTRASTE (VEREDITO DIRETO)
            =================================================================== */}
        <section className="mt-16 bg-[#1a1a1a] text-white p-8 md:p-12 rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#FFD700] opacity-10 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#FFD700] opacity-10 rounded-full blur-3xl -ml-32 -mb-32"></div>

          <div className="relative z-10 space-y-4">
            <h2 className="text-3xl font-black mb-6 text-[#FFD700] tracking-tight">
              Conclusão: Qual Furadeira Escolher Afinal?
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed">
              Escolher a furadeira ideal significa equilibrar a dureza dos materiais que você vai perfurar com o conforto de manuseio no seu ritmo de serviço.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Para obras diárias em concreto armado e aço, a Bosch GSB 16 RE, a Makita HP1640K e a DeWalt DWD502 garantem força contínua sem falhar na mão do cliente.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Já para manutenção residencial e instalações leves, modelos acessíveis como a Mondial NFFI-07M ou a Bosch GSB 550 RE resolvem tudo com folga sem pesar no bolso.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};
export default MelhorFuradeira;
