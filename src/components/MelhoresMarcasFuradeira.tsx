import React, { useState } from 'react';
import { products, type ProductId } from '../data/products';
import { AffiliateCard } from './AffiliateCard';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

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
const ArrowRight = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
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

interface BrandShowcaseItem {
  anchorId: string;
  productId: ProductId;
  brand: string;
  modelName: string;
  category: string;
  score: string;
  thumbImage: string;
}

const brandShowcaseItems: BrandShowcaseItem[] = [
  {
    anchorId: "makita",
    productId: "Furadeira Makita HP1640",
    brand: "Makita",
    modelName: "HP1640KX1 (760W)",
    category: "Uso Profissional / Obras",
    score: "9.8 / 10",
    thumbImage: "/images/blog/melhor-furadeira-e-parafusadeira/Furadeira Makita HP1640KX.webp"
  },
  {
    anchorId: "bosch",
    productId: "Furadeira de Impacto 850 W GSB 16 RE",
    brand: "Bosch",
    modelName: "GSB 16 RE (750W)",
    category: "Uso Profissional / Precisão",
    score: "9.8 / 10",
    thumbImage: "/images/blog/melhor-furadeira-e-parafusadeira/Furadeira-de-Impacto-850-W-220-V-｜-GSB-16-RE.webp"
  },
  {
    anchorId: "dewalt",
    productId: "furadeira-dewalt-dwd502",
    brand: "DeWalt",
    modelName: "DWD502 (750W)",
    category: "Obra Pesada / Resistência",
    score: "9.7 / 10",
    thumbImage: "/images/blog/melhor-parafusadeira/DeWalt DWD502.webp"
  },
  {
    anchorId: "black-decker",
    productId: "Furadeira de Impacto Tm500 Elétrica Black Decker",
    brand: "Black & Decker",
    modelName: "TM500 (560W)",
    category: "Uso Doméstico / Bricolagem",
    score: "9.1 / 10",
    thumbImage: "/images/blog/melhores-marcas-de-furadeira/Furadeira-de-Impacto-Black-Decker-500W-TM-500.webp"
  },
  {
    anchorId: "vonder",
    productId: "Furadeira Vonder 450W FSV-450",
    brand: "Vonder",
    modelName: "FSV 450 (450W)",
    category: "Manutenção Leve / Sem Impacto",
    score: "9.0 / 10",
    thumbImage: "/images/blog/melhor-parafusadeira/Furadeira-Vonder-450W-FSV-450.webp"
  },
  {
    anchorId: "einhell",
    productId: "Furadeira Einhell TC-ID 1000 E Kit",
    brand: "Einhell",
    modelName: "TC-ID 1000 E Kit (900W)",
    category: "Semiprofissional / Kit 16 Brocas",
    score: "9.3 / 10",
    thumbImage: "/images/blog/melhor-parafusadeira/Furadeira De Impacto Maleta E Kit 16 Brocas 1010w Tc-id1000e.webp"
  },
  {
    anchorId: "skil",
    productId: "Furadeira Skil 6600",
    brand: "Skil",
    modelName: "6600 / 6602 (570W)",
    category: "Doméstico / Reparos Leves",
    score: "9.0 / 10",
    thumbImage: "/images/blog/melhor-furadeira-e-parafusadeira/Skil-Furadeira-De-Impacto-6600-570W-127V-Preto.webp"
  },
  {
    anchorId: "wesco",
    productId: "Furadeira Wesco WS3176",
    brand: "Wesco",
    modelName: "WS3176U (1.000W)",
    category: "Força Extra / Semiprofissional",
    score: "9.3 / 10",
    thumbImage: "/images/blog/melhor-parafusadeira/Furadeira De Impacto Parafusadeira 1000w Ws3176 Wesco.webp"
  },
  {
    anchorId: "stanley",
    productId: "Furadeira Stanley SDH600B2",
    brand: "Stanley",
    modelName: "SDH600B2 (600W)",
    category: "Doméstico e Profissional",
    score: "9.2 / 10",
    thumbImage: "/images/blog/melhor-parafusadeira/Furadeira Stanley Impacto 600w Sdh600b2.webp"
  },
  {
    anchorId: "tramontina",
    productId: "Furadeira Tramontina 42362021",
    brand: "Tramontina",
    modelName: "42362021 (500W)",
    category: "Uso Doméstico / Rolamentada",
    score: "8.9 / 10",
    thumbImage: "/images/blog/melhor-parafusadeira/Furadeira De Impacto Com Sistema De Reversão De Rotação 500w Cinza Tramontina 42362021.webp"
  },
  {
    anchorId: "philco",
    productId: "Furadeira Philco Force PFU05",
    brand: "Philco",
    modelName: "PFU05 (700W + 300 Peças)",
    category: "Custo-Benefício / Kit Completo",
    score: "9.1 / 10",
    thumbImage: "/images/blog/melhor-parafusadeira/Furadeira de Impacto Philco Force PFU05 700W com Kit de 300 Acessórios.webp"
  },
  {
    anchorId: "mondial",
    productId: "Furadeira Mondial FI-RH-01M",
    brand: "Mondial",
    modelName: "FI-RH-01M (650W + Maleta)",
    category: "Reparos em Casa / 19 Acessórios",
    score: "8.9 / 10",
    thumbImage: "/images/blog/melhor-parafusadeira/Furadeira de Impacto Mondial 650W FI-RH-01M com Maleta + 19 peças.webp"
  },
  {
    anchorId: "wap",
    productId: "Parafusadeira e Furadeira WAP WF 700K10 W2",
    brand: "WAP",
    modelName: "WF 700K10 W2 (700W)",
    category: "Casa e Reformas / 11 Acessórios",
    score: "9.2 / 10",
    thumbImage: "/images/blog/melhor-parafusadeira/Parafusadeira E Furadeira De Impacto Wap Wf 700k10 W2.webp"
  }
];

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

export const MelhoresMarcasFuradeira: React.FC = () => {
  const [quizResult, setQuizResult] = useState<'professional' | 'semi' | 'domestic' | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqData: { question: string; answer: string[] }[] = [
    {
      question: "Qual é a melhor furadeira para uso doméstico?",
      answer: [
        "Para uso doméstico, a melhor opção é uma furadeira de impacto entre 500 W e 700 W, com função reversível e velocidade variável.",
        "Essa configuração resolve facilmente furos em madeira, metal e alvenaria, além de ajudar a montar móveis.",
        "Marcas como WAP, Black & Decker, Skil e Mondial entregam ótimo custo-benefício."
      ]
    },
    {
      question: "Qual a potência boa para furadeira?",
      answer: [
        "Para uso doméstico e pequenos reparos, uma furadeira entre 500 W e 650 W já atende muito bem.",
        "Para trabalhos frequentes, concreto mais duro ou uso profissional, o ideal é buscar modelos a partir de 750 W."
      ]
    },
    {
      question: "Quando escolher uma furadeira com impacto?",
      answer: [
        "Escolha uma furadeira com impacto sempre que precisar furar alvenaria, tijolos ou concreto.",
        "Para madeira e metal, basta desligar o impacto."
      ]
    },
    {
      question: "Quais recursos tornam a furadeira mais prática e segura?",
      answer: [
        "Empunhadura emborrachada, velocidade variável e botão trava trazem mais praticidade.",
        "Já o punho auxiliar e a dupla isolação garantem mais segurança."
      ]
    },
    {
      question: "Como garantir melhor custo-benefício e suporte pós-compra?",
      answer: [
        "Verifique a garantia e a rede de assistência técnica antes de comprar.",
        "Sempre escolha lojas confiáveis e guarde a nota fiscal."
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
            src="/images/blog/melhores-marcas-de-furadeira/melhores-marcas-de-furadeira.webp"
            alt="Bancada com furadeiras de diferentes marcas em teste comparativo"
            title="Melhor Marca de Furadeira: As 13 Melhores em 2027"
            width={800}
            height={533}
            className="w-full h-full object-cover opacity-20 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 via-[#1a1a1a]/95 to-[#1a1a1a]"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-5xl font-black mb-6 leading-tight text-white tracking-tight">
            Melhor Marca de Furadeira:
            <span className="block text-[#FFD700]">As 13 Melhores em 2027</span>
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
            Escolher a melhor marca de furadeira faz toda a diferença entre ter uma ferramenta confiável por anos ou passar raiva no meio de um serviço.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Depois de muito tempo lidando com{' '}
            <a href="/melhor-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
              furadeiras e parafusadeiras
            </a>{' '}
            no dia a dia, aprendi que não basta olhar apenas para a potência no rótulo.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Durabilidade, ergonomia, facilidade para encontrar peças de reposição e um bom pós-venda pesam muito na prática.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Neste guia completo, reuni as melhores marcas de furadeira, desde opções profissionais de alto desempenho até modelos ideais para uso doméstico, para você investir certo e sem dor de cabeça.
          </p>
        </div>

        {/* 3. SIMULADOR RÁPIDO */}
        <div className="my-8 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
          <div className="flex items-center gap-3 mb-4">
            <HelpCircle className="text-[#FFD700] w-6 h-6 animate-pulse shrink-0" />
            <h2 className="text-xl font-bold">Simulador Rápido: Qual marca combina com a sua rotina?</h2>
          </div>
          <p className="text-gray-300 text-sm mb-4">
            Selecione o seu perfil abaixo para ir direto às fabricantes recomendadas:
          </p>

          <div className="grid sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setQuizResult('professional')}
              className={`py-3 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center ${
                quizResult === 'professional'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Uso Profissional / Obras</span>
              <ArrowRight size={18} className="shrink-0 ml-2" />
            </button>

            <button
              type="button"
              onClick={() => setQuizResult('semi')}
              className={`py-3 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center ${
                quizResult === 'semi'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Reformas e Força Extra</span>
              <ArrowRight size={18} className="shrink-0 ml-2" />
            </button>

            <button
              type="button"
              onClick={() => setQuizResult('domestic')}
              className={`py-3 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center ${
                quizResult === 'domestic'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Casa e Custo-Benefício</span>
              <ArrowRight size={18} className="shrink-0 ml-2" />
            </button>
          </div>

          {quizResult && (
            <div className="mt-6 p-4 bg-gray-800/80 border border-gray-700 rounded-xl">
              {quizResult === 'professional' && (
                <p className="text-sm leading-relaxed text-gray-200">
                  🎯 Recomendação Direta: Para obra pesada e máxima durabilidade, vá de{' '}
                  <a href="#makita" className="text-[#FFD700] underline font-bold">Makita</a>,{' '}
                  <a href="#bosch" className="text-[#FFD700] underline font-bold">Bosch</a> ou{' '}
                  <a href="#dewalt" className="text-[#FFD700] underline font-bold">DeWalt</a>.
                </p>
              )}
              {quizResult === 'semi' && (
                <p className="text-sm leading-relaxed text-gray-200">
                  🎯 Recomendação Direta: Para reformas exigentes e boa potência na faixa intermediária, olhe{' '}
                  <a href="#einhell" className="text-[#FFD700] underline font-bold">Einhell</a>,{' '}
                  <a href="#wesco" className="text-[#FFD700] underline font-bold">Wesco</a>,{' '}
                  <a href="#stanley" className="text-[#FFD700] underline font-bold">Stanley</a> e{' '}
                  <a href="#skil" className="text-[#FFD700] underline font-bold">Skil</a>.
                </p>
              )}
              {quizResult === 'domestic' && (
                <p className="text-sm leading-relaxed text-gray-200">
                  🎯 Recomendação Direta: Para reparos domésticos com ótimo preço e kits completos, confira{' '}
                  <a href="#wap" className="text-[#FFD700] underline font-bold">WAP</a>,{' '}
                  <a href="#philco" className="text-[#FFD700] underline font-bold">Philco</a>,{' '}
                  <a href="#mondial" className="text-[#FFD700] underline font-bold">Mondial</a>,{' '}
                  <a href="#black-decker" className="text-[#FFD700] underline font-bold">Black &amp; Decker</a>,{' '}
                  <a href="#vonder" className="text-[#FFD700] underline font-bold">Vonder</a> e{' '}
                  <a href="#tramontina" className="text-[#FFD700] underline font-bold">Tramontina</a>.
                </p>
              )}
            </div>
          )}
        </div>

        {/* 4. VITRINE / TABELA RESUMO */}
        <div className="mb-16 max-w-[850px] mx-auto bg-white p-3 rounded-2xl sm:p-6 border border-gray-200 shadow-sm">
          <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
            Resumo Rápido: As 13 Melhores Marcas de Furadeira
          </h2>

          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
            <table className="w-full border-collapse">
              <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold border-b border-gray-200">
                <tr>
                  <th className="p-3 text-center w-[70px] sm:w-[90px]">Foto</th>
                  <th className="p-3 text-left">Marca / Modelo</th>
                  <th className="p-3 text-left hidden md:table-cell">Perfil Indicado</th>
                  <th className="p-3 text-center hidden sm:table-cell">Nota</th>
                  <th className="p-3 text-center w-[100px] sm:w-[150px]">Ação</th>
                </tr>
              </thead>
              <tbody>
                {brandShowcaseItems.map((item) => {
                  const prod = products[item.productId];
                  const affiliateUrl = prod?.link || '#';

                  return (
                    <tr key={item.anchorId} className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50/80 transition-colors">
                      <td className="p-2 align-middle text-center">
                        <div className="w-[45px] h-[45px] sm:w-[60px] sm:h-[60px] border border-gray-200 rounded flex items-center justify-center p-0.5 bg-white mx-auto">
                          <img
                            src={item.thumbImage}
                            alt={`Furadeira ${item.brand} ${item.modelName}`}
                            title={`${item.brand} ${item.modelName}`}
                            width={60}
                            height={60}
                            className="max-w-full max-h-full block object-contain mix-blend-multiply"
                            loading="lazy"
                          />
                        </div>
                      </td>
                      <td className="p-2 align-middle">
                        <a href={`#${item.anchorId}`} className="text-sm sm:text-base font-bold text-[#1a1a1a] hover:text-[#854d0e] hover:underline leading-tight block">
                          {item.brand}
                        </a>
                        <div className="text-[11px] text-gray-600 mt-0.5">{item.modelName}</div>
                        <div className="text-[11px] text-gray-500 mt-0.5 md:hidden">{item.category}</div>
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
                          aria-label={`Ver preço de ${item.brand} ${item.modelName}`}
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

        {/* 5. ANÁLISE DAS 13 MARCAS */}
        <section className="space-y-14">
          <h2 className="text-3xl font-extrabold text-[#1a1a1a] border-b-4 border-[#FFD700] pb-2">
            Quais são as melhores marcas de furadeira e parafusadeira
          </h2>

          {/* 1. Makita */}
          <section id="makita" className="scroll-mt-24 pt-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              1. Makita
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-furadeira-e-parafusadeira/Furadeira Makita HP1640KX.webp"
                alt="Furadeira de Impacto Makita HP1640KX1 760W com maleta e kit de nove brocas"
                title="Furadeira de Impacto Makita HP1640KX1"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A Makita é referência mundial quando o assunto é durabilidade e desempenho em ferramentas elétricas.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Quem trabalha no dia a dia com{' '}
                <a href="/melhor-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  furadeiras
                </a>{' '}
                sabe que a marca japonesa entrega motores resistentes, excelente ergonomia e grande facilidade para encontrar peças de reposição e assistência técnica em todo o Brasil.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Por isso, ela se destaca tanto em canteiros de obras quanto nas mãos de quem busca uma ferramenta definitiva para casa.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                O controle de qualidade da marca garante máquinas precisas, com baixa vibração e ótima vida útil mesmo sob uso intenso.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Como principal representante da marca, a{' '}
                <a href="/furadeira-makita-hp1640-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                  Furadeira de Impacto Makita HP1640KX1
                </a>{' '}
                resume bem esse padrão.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Com motor de 760 W com fio, velocidade variável de até 2.800 rpm e até 44.800 impactos por minuto, ela opera com ou sem impacto, perfurando até 16 mm em concreto, 13 mm em aço e 30 mm em madeira.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Pesando cerca de 2 kg, traz mandril de aperto rápido de 13 mm, rotação reversível, botão de trava, dupla isolação, punho lateral e empunhadura emborrachada.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Disponível em 127 V e 220 V, ainda acompanha limitador de profundidade, maleta e kit com nove brocas.
              </p>
            </div>

            <AffiliateCard id="Furadeira Makita HP1640" />
          </section>

          {/* 2. Bosch */}
          <section id="bosch" className="scroll-mt-24 pt-8 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              2. Bosch
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-furadeira-e-parafusadeira/Furadeira-de-Impacto-850-W-220-V-｜-GSB-16-RE.webp"
                alt="Furadeira de Impacto Bosch GSB 16 RE Professional com maleta"
                title="Furadeira de Impacto Bosch GSB 16 RE Professional"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A Bosch é sinônimo de engenharia alemã, robustez e precisão no mercado de ferramentas elétricas.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                No uso profissional, a marca se destaca pela ampla rede de assistência técnica no Brasil, confiabilidade e ergonomia pensada para reduzir a fadiga em longas jornadas.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Um ótimo exemplo desse padrão é a Furadeira de Impacto Bosch GSB 16 RE Professional.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Com motor elétrico de 750 W, alcança até 3.250 rpm, 48.500 impactos por minuto e torque máximo de 39 Nm.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Traz mandril de 13 mm, função parafusadeira, reversão, trava contínua e sistema antivibração, perfurando até 30 mm em madeira, 16 mm em concreto e 12 mm em aço.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Pesando 1,9 kg, está disponível em 127 V e 220 V, acompanha empunhadura auxiliar emborrachada, maleta de transporte e manual, somando nota média de 4,8 de 5 em 1.674 avaliações.
              </p>
            </div>

            <AffiliateCard id="Furadeira de Impacto 850 W GSB 16 RE" />
          </section>

          {/* 3. DeWalt */}
          <section id="dewalt" className="scroll-mt-24 pt-8 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              3. DeWalt
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-parafusadeira/DeWalt DWD502.webp"
                alt="Furadeira de Impacto DeWALT DWD502 750W com mandril de 13 mm"
                title="Furadeira de Impacto DeWALT DWD502"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A DeWalt é amplamente reconhecida pela força bruta e resistência extrema em obras pesadas.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Na prática, suas ferramentas suportam rotinas exigentes em oficinas, reformas e construções sem perder desempenho.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Um grande destaque da marca é a Furadeira de Impacto DeWALT DWD502, indicada para instalações, montagens e manutenções.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Equipada com motor elétrico de 750 W e cabo de 2 metros, ela entrega velocidade variável de até 2.600 rpm, rotação reversível e função impacto de até 44.200 impactos por minuto.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Com mandril de aperto de 13 mm, executa perfurações convencionais em madeira e metal, além de alvenaria com impacto usando a broca adequada.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Pesando cerca de 1,9 kg, oferece empunhadura Soft Grip e botão de bloqueio que garantem mais conforto e praticidade.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                O modelo conta com garantia de fábrica de 1 ano e está disponível em 127 V ou 220 V, exigindo atenção à voltagem na compra.
              </p>
            </div>

            <AffiliateCard id="furadeira-dewalt-dwd502" />
          </section>

          {/* 4. Black & Decker */}
          <section id="black-decker" className="scroll-mt-24 pt-8 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              4. Black &amp; Decker
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhores-marcas-de-furadeira/Furadeira-de-Impacto-Black-Decker-500W-TM-500.webp"
                alt="Furadeira de Impacto Black+Decker TM500 560W com cabo"
                title="Furadeira de Impacto Black+Decker TM500"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A Black &amp; Decker é uma marca muito tradicional e querida por quem busca praticidade e bom custo-benefício em reparos domésticos.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                No dia a dia residencial, suas ferramentas se destacam pela simplicidade de uso e confiabilidade para tarefas de bricolagem.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Um excelente exemplo dessa proposta é a Furadeira de Impacto Black+Decker TM500.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Equipada com motor elétrico de 560 W e alimentação por cabo, ela atinge até 2.800 rpm e 47.400 impactos por minuto.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Conta com mandril de aperto com chave de 10 mm (3/8&quot;), função percutor para paredes e alvenaria, além de função parafusadeira.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Sua capacidade máxima de perfuração chega a 10 mm em aço, 10 mm em alvenaria e 20 mm em madeira.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Pesando cerca de 1,9 kg, oferece empunhadura ergonômica Soft Grip, trava para uso contínuo, chave de mandril e porta-chave integrado ao cabo.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Disponível em 127V e 220V, não possui luz LED, controle de torque ou sistema de reversão.
              </p>
            </div>

            <AffiliateCard id="Furadeira de Impacto Tm500 Elétrica Black Decker" />
          </section>

          {/* 5. Vonder */}
          <section id="vonder" className="scroll-mt-24 pt-8 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              5. Vonder
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-parafusadeira/Furadeira-Vonder-450W-FSV-450.webp"
                alt="Furadeira Reversível Vonder FSV 450 450W com empunhadura Soft Grip"
                title="Furadeira Reversível Vonder FSV 450"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A Vonder conquistou um espaço muito sólido no Brasil por oferecer ferramentas honestas, acessíveis e com excelente rede de assistência técnica.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Na prática, é uma marca muito presente em oficinas, manutenções leves e projetos domésticos que pedem bom custo-benefício sem abrir mão de confiabilidade.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Um modelo que representa bem essa versatilidade é a Furadeira Reversível Vonder FSV 450.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Com motor elétrico de 450 W e cabo de 2 metros, ela entrega velocidade variável de 0 a 2.800 rpm, função reversível e função parafusadeira para furar, apertar ou soltar parafusos com facilidade.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Equipada com mandril de aperto de 3/8&quot; (10 mm), sua capacidade máxima de perfuração chega a 20 mm em madeira e 10 mm em metal.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Vale destacar que ela não possui função impacto, sendo voltada para materiais menos densos e trabalhos mais precisos.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Pesando aproximadamente 1,5 kg, traz empunhadura emborrachada Soft Grip, botão de bloqueio para mais conforto e garantia de fábrica de 12 meses.
              </p>
            </div>

            <AffiliateCard id="Furadeira Vonder 450W FSV-450" />
          </section>

          {/* 6. Einhell */}
          <section id="einhell" className="scroll-mt-24 pt-8 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              6. Einhell
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-parafusadeira/Furadeira De Impacto Maleta E Kit 16 Brocas 1010w Tc-id1000e.webp"
                alt="Furadeira de Impacto Einhell TC-ID 1000 E Kit com maleta e 16 brocas"
                title="Furadeira de Impacto Einhell TC-ID 1000 E Kit"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A Einhell é uma marca alemã que se destaca pelo ótimo equilíbrio entre força, acabamento e custo-benefício para uso doméstico e semiprofissional.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Um modelo que representa bem essa proposta é a Furadeira de Impacto Einhell TC-ID 1000 E Kit.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Com fio, traz motor de 900 W (anunciado como 1.010 W no título), velocidade variável e reversível de até 3.200 rpm e 48.000 impactos por minuto.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Seu mandril de 13 mm permite furar até 25 mm em madeira, 10 mm em metal e 13 mm em concreto.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Traz empunhadura auxiliar ajustável, Soft Grip, botão de bloqueio, limitador de profundidade, maleta rígida, 16 brocas, versões 127 V ou 220 V e 12 meses de garantia.
              </p>
            </div>

            <AffiliateCard id="Furadeira Einhell TC-ID 1000 E Kit" />
          </section>

          <BunnerDoMeio />

          {/* 7. Skil */}
          <section id="skil" className="scroll-mt-24 pt-8 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              7. Skil
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-furadeira-e-parafusadeira/Skil-Furadeira-De-Impacto-6600-570W-127V-Preto.webp"
                alt="Furadeira de Impacto Skil 6600 570W com mandril de 10 mm"
                title="Furadeira de Impacto Skil 6600 570W"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A Skil é uma marca tradicional e respeitada por entregar ferramentas práticas, leves e com ótimo custo-benefício para o dia a dia.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                No uso doméstico e em pequenos reparos, seus equipamentos chamam atenção pela facilidade de manuseio e pela confiabilidade em tarefas rotineiras.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Um ótimo representante dessa proposta é a Furadeira de Impacto Skil 3/8&quot; 6600 (127V) ou 6602 (220V).
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Equipada com motor de 570 W e alimentação elétrica por cabo de 1 metro, ela oferece velocidade variável entre 2.750 e 3.100 rpm.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                O modelo traz mandril de 10 mm com chave inclusa, função percutor para alvenaria, sistema de reversão e botão de bloqueio para uso contínuo.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Sua capacidade máxima de perfuração chega a 20 mm em madeira, 10 mm em metal e 10 mm em concreto.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Compacta, mede 24 cm de comprimento, 7 cm de largura e 23 cm de altura, pesando aproximadamente 1,2 kg.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Não possui iluminação LED nem controle de torque, contando com garantia de 90 dias informada pelo vendedor.
              </p>
            </div>

            <AffiliateCard id="Furadeira Skil 6600" />
          </section>

          {/* 8. Wesco */}
          <section id="wesco" className="scroll-mt-24 pt-8 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              8. Wesco
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-parafusadeira/Furadeira De Impacto Parafusadeira 1000w Ws3176 Wesco.webp"
                alt="Furadeira de Impacto e Parafusadeira Wesco WS3176U 1000W com limitador metálico e empunhadura"
                title="Furadeira de Impacto Wesco WS3176U 1000W"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A Wesco vem ganhando espaço no Brasil por entregar ferramentas modernas, bem construídas e com ótimo custo-benefício para uso doméstico e semiprofissional.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Quem precisa de força extra encontra na marca opções com bom acabamento na faixa de preço.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Um excelente exemplo disso é a Furadeira de Impacto e Parafusadeira Wesco WS3176U.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Com motor elétrico de 1.000 W e cabo de 2 metros, ela oferece velocidade variável e reversível de até 3.000 rpm, além de função impacto com até 48.000 batidas por minuto.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Seu mandril de 13 mm com chave permite perfurações com e sem impacto de até 40 mm em madeira, 13 mm em metal e 13 mm em concreto.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Pesando aproximadamente 2,05 kg, traz carcaça de alumínio, trava de segurança no interruptor, empunhadura auxiliar Soft Grip com compartimento para brocas, limitador de profundidade metálico, chave de mandril e versões 127V e 220V.
              </p>
            </div>

            <AffiliateCard id="Furadeira Wesco WS3176" />
          </section>

          {/* 9. Stanley */}
          <section id="stanley" className="scroll-mt-24 pt-8 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              9. Stanley
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-parafusadeira/Furadeira Stanley Impacto 600w Sdh600b2.webp"
                alt="Furadeira de Impacto Stanley SDH600B2 600W com mandril de 13 mm e empunhadura auxiliar"
                title="Furadeira de Impacto Stanley SDH600B2 600W"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A Stanley é uma marca tradicional e muito respeitada no mercado de ferramentas, reconhecida pela robustez e pela ótima relação entre durabilidade e preço.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Na prática, seus equipamentos atendem muito bem tanto quem faz reparos em casa quanto profissionais que precisam de máquinas confiáveis para a rotina de trabalho.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Um ótimo destaque da linha é a Furadeira de Impacto Stanley SDH600B2.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Equipada com motor de 600 W e alimentação elétrica em 220 V, ela traz mandril de 1/2&quot; (13 mm), garantindo firmeza para diferentes tipos de brocas.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Seu sistema de impacto facilita perfurações em concreto e alvenaria, além de atuar com eficiência em madeira e metal.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Com design compacto e ergonômico, oferece ótimo conforto no manuseio em serviços domésticos e profissionais.
              </p>
            </div>

            <AffiliateCard id="Furadeira Stanley SDH600B2" />
          </section>

          {/* 10. Tramontina */}
          <section id="tramontina" className="scroll-mt-24 pt-8 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              10. Tramontina
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-parafusadeira/Furadeira De Impacto Com Sistema De Reversão De Rotação 500w Cinza Tramontina 42362021.webp"
                alt="Furadeira de Impacto Tramontina 42362021 500W cinza com reversão"
                title="Furadeira de Impacto Tramontina 42362021 500W"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A Tramontina é uma das marcas mais tradicionais do Brasil, reconhecida pela confiabilidade e ótima durabilidade em ferramentas para uso doméstico e pequenos reparos.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Um bom exemplo dessa proposta é a Furadeira de Impacto Tramontina 42362021.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Com motor elétrico de 500 W, cabo de 1,2 m e sistema interno 100% rolamentado, ela atinge até 3.000 rpm e 48.000 ipm.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Oferece modos com e sem impacto, velocidade variável no gatilho, reversão e trava contínua.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Seu mandril de 3/8&quot; (10 mm) com chave perfura até 10 mm em madeira, metal e concreto.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Pesando cerca de 1,23 kg, acompanha chave do mandril e manual, estando disponível em 127V e 220V, o que exige atenção à voltagem na compra.
              </p>
            </div>

            <AffiliateCard id="Furadeira Tramontina 42362021" />
          </section>

          {/* 11. Philco */}
          <section id="philco" className="scroll-mt-24 pt-8 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              11. Philco
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-parafusadeira/Furadeira de Impacto Philco Force PFU05 700W com Kit de 300 Acessórios.webp"
                alt="Furadeira de Impacto Philco Force PFU05 700W com estojo de 300 acessórios"
                title="Furadeira de Impacto Philco Force PFU05 700W"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A Philco é muito conhecida pelos eletrodomésticos, mas também conquistou espaço nas ferramentas elétricas com opções práticas e acessíveis para reparos domésticos, instalações, montagens e pequenas reformas.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Um ótimo exemplo dessa linha é a Furadeira de Impacto Philco Force PFU05.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Com fio e motor de 700W com função percussora, ela oferece velocidade variável de 2.200 a 2.800 rpm e até 48.000 impactos por minuto.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Seu mandril de 13 mm (1/2&quot;) perfura até 25 mm em madeira, 10 mm em aço e 13 mm em concreto e alvenaria.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Traz função reversa, controle de velocidade, trava de gatilho para uso contínuo e empunhadura ergonômica emborrachada.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Além dos 365 dias de garantia de fábrica, acompanha estojo organizador com kit de 300 acessórios da The Black Tools, incluindo brocas, bits, adaptador e buchas.
              </p>
            </div>

            <AffiliateCard id="Furadeira Philco Force PFU05" />
          </section>

          {/* 12. Mondial */}
          <section id="mondial" className="scroll-mt-24 pt-8 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              12. Mondial
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-parafusadeira/Furadeira de Impacto Mondial 650W FI-RH-01M com Maleta + 19 peças.webp"
                alt="Furadeira de Impacto Mondial FI-RH-01M 650W com empunhadura auxiliar e limitador"
                title="Furadeira de Impacto Mondial 650W FI-RH-01M"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A Mondial é popular no Brasil por oferecer ferramentas acessíveis e práticas para reparos domésticos.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Um destaque da marca é a Furadeira de Impacto Mondial FI-RH-01M.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Com fio, motor de 650W e construção 100% rolamentada, entrega velocidade variável e reversível de 2.200 a 2.800 rpm e função impacto para alvenaria e concreto.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Seu mandril de aperto rápido de 10 mm (3/8&quot;) perfura até 20 mm em madeira, 10 mm em aço e 10 mm em concreto.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Pesando cerca de 1,2 kg, traz trava de gatilho, empunhadura auxiliar, versões 127V e 220V e maleta com 19 acessórios, incluindo 13 brocas, duas chaves, martelo, régua e trena.
              </p>
            </div>

            <AffiliateCard id="Furadeira Mondial FI-RH-01M" />
          </section>

          {/* 13. WAP */}
          <section id="wap" className="scroll-mt-24 pt-8 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              13. WAP
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-parafusadeira/Parafusadeira E Furadeira De Impacto Wap Wf 700k10 W2.webp"
                alt="Parafusadeira e Furadeira de Impacto WAP WF 700K10 W2 700W com maleta e 11 acessórios"
                title="Parafusadeira e Furadeira de Impacto WAP WF 700K10 W2"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A WAP se destaca no Brasil por entregar ferramentas práticas e com ótimo custo-benefício para reparos domésticos.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Um bom representante da marca é a Parafusadeira e Furadeira de Impacto WAP WF 700K10 W2.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Com fio de 2 metros e motor de 700W, oferece torque de 40 Nm, velocidade variável de até 3.000 rpm, reversão e função com ou sem impacto.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Seu mandril de 3/8&quot; (10 mm) perfura até 20 mm em madeira, 13 mm em alvenaria e 10 mm em aço.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Pesando 1,6 kg, conta com empunhadura emborrachada, trava contínua, versões 127V e 220V e maleta com 11 acessórios, incluindo brocas, chaves, trena e martelo.
              </p>
            </div>

            <AffiliateCard id="Parafusadeira e Furadeira WAP WF 700K10 W2" />
          </section>
        </section>

        {/* BANNER DE CROSS-SELL */}
        <div className="my-16 p-8 bg-gray-50 border border-gray-200 rounded-2xl shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <ShoppingBag className="text-[#854d0e] w-7 h-7 shrink-0" />
            <h3 className="text-2xl font-bold text-[#1a1a1a]">
              Aviso do Especialista: A Furadeira é Só o Motor
            </h3>
          </div>
          <div className="space-y-4 text-gray-600 mb-6 text-base">
            <p className="mb-4 leading-relaxed">
              Usar broca cega ou inadequada para o material faz até o melhor motor aquecer, queimar madeira ou lascar porcelanato caro na primeira tentativa.
            </p>
            <p className="mb-4 leading-relaxed">
              Garanta furos limpos combinando a sua máquina com um{' '}
              <a href="/melhor-jogo-de-brocas/" className="text-[#854d0e] font-semibold hover:underline">
                jogo de brocas resistente
              </a>{' '}
              para madeira, metal e concreto.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-5 rounded-xl border border-gray-200 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <span className="text-xs font-bold bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 py-1 px-3 rounded-full uppercase tracking-wider mb-3 inline-block">
                  Uso Misto
                </span>
                <div className="h-44 w-full flex items-center justify-center p-3 mb-4 bg-gray-50 rounded-lg border border-gray-100 overflow-hidden">
                  <img
                    src={crossSellProducts["brocas-mistas-bosch"].image}
                    alt="Jogo de Brocas Mistas 15 Peças Bosch"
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
                  Brocas de aço rápido, vídea e três pontas com estojo prático.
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
                  Linha Profissional
                </span>
                <div className="h-44 w-full flex items-center justify-center p-3 mb-4 bg-gray-50 rounded-lg border border-gray-100 overflow-hidden">
                  <img
                    src={crossSellProducts["kit-makita-34"].image}
                    alt="Conjunto de Brocas e Bits Makita 34 Peças"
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
                  Kit versátil com brocas, pontas magnéticas e escareador em maleta.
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
                    alt="Jogo de Brocas e Bits Tramontina 110 Peças"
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
                  Maleta completa para reparos variados em casa sem faltar medidas.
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

        {/* 6. COMPARATIVOS E DICAS */}
        <section className="mt-16 pt-12 border-t border-gray-200 space-y-12">
          <div>
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Bosch ou WAP: qual vale mais a pena
            </h2>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Essa é uma dúvida muito comum, mas a resposta depende diretamente da sua rotina de trabalho.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Bosch e WAP são excelentes marcas, porém atendem públicos e propostas bem diferentes na prática.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A Bosch faz muito mais sentido para quem exige desempenho constante, precisão e alta durabilidade.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Seus motores mais robustos, a construção reforçada e os recursos de proteção garantem uma vida útil longa mesmo sob uso pesado e frequente.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Já a WAP brilha quando o foco é praticidade, preço acessível e ótimo custo-benefício.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Por ser muito presente no mercado brasileiro, facilita encontrar acessórios e assistência sem dor de cabeça.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para tarefas residenciais, como instalar prateleiras, montar móveis e fazer reparos pontuais, ela resolve tudo com tranquilidade.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Na hora de decidir, não tem segredo.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Se o uso for profissional ou intenso, vá de Bosch sem medo.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para uso doméstico e esporádico, a WAP entrega exatamente o que você precisa.
              </p>
            </div>
            <div className="w-full flex justify-center my-6">
              <img
                src="/images/blog/melhores-marcas-de-furadeira/bosch-ou-wap-comparativo.webp"
                alt="Comparativo visual entre furadeira profissional robusta para concreto e furadeira compacta para uso doméstico"
                title="Diferença prática entre linha profissional e linha residencial"
                width={800}
                height={533}
                className="rounded-2xl shadow-sm border border-gray-100 max-w-full h-auto"
                loading="lazy"
              />
            </div>
          </div>

          <div className="pt-8 border-t border-gray-200">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              DeWalt ou Makita: qual é a melhor marca profissional
            </h2>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Escolher entre DeWalt e Makita é uma das decisões mais difíceis para qualquer profissional da construção ou marcenaria.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                As duas marcas ocupam o topo do mercado mundial e entregam ferramentas feitas para aguentar o tranco diário sem perder o ritmo.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A DeWalt costuma se destacar pela força bruta, carcaças extremamente resistentes a quedas e ótimo torque para serviços pesados em obras.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Já a Makita conquista muitos profissionais pela ergonomia refinada, menor vibração e precisão impecável em trabalhos longos e detalhados.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Além disso, a marca japonesa oferece uma das maiores linhas de baterias intercambiáveis e uma rede de assistência técnica muito fácil de encontrar no Brasil.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Na prática, não existe uma vencedora absoluta nesse duelo.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Se você prioriza robustez extrema para impacto pesado, a DeWalt tende a agradar mais.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Se prefere conforto, leveza e versatilidade no dia a dia, a Makita é difícil de superar.
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-200">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Qual é a marca de furadeira mais vendida no Brasil
            </h2>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                No mercado brasileiro, a liderança em vendas de furadeiras costuma ficar concentrada entre a Bosch e a Makita, variando conforme o canal de compra e a faixa de preço.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A Bosch se destaca tanto em lojas físicas quanto no comércio eletrônico, pois oferece linhas muito bem estruturadas para o público profissional e também para o uso doméstico.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A Makita aparece logo ao lado, mantendo uma base fiel de marceneiros, instaladores e profissionais da construção civil que priorizam durabilidade e precisão.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Já nos rankings de volume dos grandes marketplaces, marcas de entrada como Mondial, WAP e Black &amp; Decker também figuram constantemente entre as mais vendidas.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Isso acontece porque grande parte dos compradores busca uma furadeira acessível para resolver pequenos reparos residenciais sem gastar muito.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                No balanço geral, a Bosch costuma liderar a preferência no Brasil ao unir tradição, assistência técnica ampla e modelos para todos os bolsos.
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-200">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-8 border-l-4 border-[#FFD700] pl-4">
              Dicas para escolher a melhor marca de furadeira
            </h2>

            <div className="space-y-8 prose prose-lg max-w-none text-gray-700">
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                  História da marca
                </h3>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Conhecer a história da marca ajuda a entender o nível de confiança que ela construiu ao longo dos anos.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Fabricantes tradicionais costumam investir mais em engenharia, controle de qualidade e evolução constante das ferramentas.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Na prática, empresas com longa trajetória oferecem maior segurança de durabilidade e peças de reposição no mercado.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                  Reputação da marca: opinião dos compradores
                </h3>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Ler as avaliações de quem já comprou e usou a furadeira no dia a dia revela detalhes que a ficha técnica nunca mostra.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Nos comentários de lojas e fóruns, você descobre rapidamente se o mandril folga, se o motor esquenta demais ou se o pós-venda realmente funciona.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Vale sempre observar o padrão das reclamações, e não apenas uma crítica isolada.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Quando centenas de usuários elogiam a durabilidade e a força da marca, o risco de errar cai drasticamente.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                  Oferta de garantia
                </h3>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  A oferta de garantia mostra o quanto a fabricante realmente confia na durabilidade da própria ferramenta.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  No mercado de furadeiras, prazos de 12 meses costumam ser o padrão, mas marcas profissionais frequentemente oferecem extensões gratuitas mediante cadastro.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Antes de fechar a compra, verifique sempre o que a cobertura inclui e se o processo de acionamento é simples.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                  Suporte técnico
                </h3>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Ter um suporte técnico acessível faz toda a diferença quando a furadeira precisa de manutenção.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Marcas com ampla rede de assistências autorizadas facilitam a troca de{' '}
                  <a href="/para-que-serve-o-carvao-da-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    escovas de carvão
                  </a>{' '}
                  e mandris.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Assim, você evita que a ferramenta fique parada ou vire sucata por falta de peças.
                </p>
                <div className="w-full flex justify-center my-6">
                  <img
                    src="/images/blog/melhores-marcas-de-furadeira/suporte-tecnico-manutencao-furadeira.webp"
                    alt="Técnico de assistência autorizada realizando manutenção e troca de escovas de carvão e mandril em furadeira"
                    title="Importância do suporte técnico e reposição de peças originais"
                    width={800}
                    height={533}
                    className="rounded-2xl shadow-sm border border-gray-100 max-w-full h-auto"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                  Custo-benefício
                </h3>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Avaliar o custo-benefício não significa escolher a furadeira mais barata da prateleira, mas sim a que entrega mais valor pelo preço pago.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  No dia a dia, uma ferramenta muito barata que queima rápido ou perde precisão acaba saindo caro no médio prazo.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  O ideal é equilibrar o valor investido com a sua frequência de uso, a durabilidade dos componentes e os acessórios inclusos no kit.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Para reparos esporádicos em casa, marcas acessíveis resolvem perfeitamente.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Já para uso frequente ou profissional, investir um pouco mais em uma marca consolidada garante economia real e menos dor de cabeça.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                  Sustentabilidade
                </h3>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  sustentabilidade vem ganhando espaço importante na escolha de ferramentas elétricas modernas.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Marcas comprometidas com o meio ambiente investem em baterias de maior vida útil, embalagens recicláveis e processos produtivos com menor impacto ambiental.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Além disso, fabricar furadeiras mais duráveis e fáceis de consertar evita o descarte precoce de equipamentos eletrônicos.
                </p>
                <p className="mb-5 leading-relaxed text-base sm:text-lg">
                  Optar por uma fabricante responsável garante qualidade e ainda reduz a geração de lixo.
                </p>
              </div>
            </div>
          </div>

          {/* Avatar Circular do Autor (Reforço de Autoridade E-E-A-T) */}
          <div className="w-full flex justify-center my-6 not-prose">
            <a href="/author/severino-torquato/" aria-label="Perfil de Severino Torquato">
              <img
                src="/images/autores/severino-torquato.webp"
                alt="Severino Torquato"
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
            Perguntas frequentes sobre furadeiras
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
              Escolher a marca certa faz toda a diferença
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              Escolher a marca certa de furadeira vai muito além de olhar apenas para o preço na vitrine.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              Na prática, essa decisão define a segurança, a precisão e a tranquilidade que você terá em cada serviço.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              Para uso intenso e profissional, marcas como Makita, Bosch e DeWalt entregam a robustez necessária para aguentar o tranco por muitos anos.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              Já para reparos domésticos e projetos pontuais, opções como WAP, Black &amp; Decker, Vonder, Skil e Mondial oferecem praticidade e ótimo custo-benefício.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              Avalie sempre sua frequência de uso, os materiais que pretende perfurar e a rede de assistência técnica disponível.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Com a ferramenta certa em mãos, qualquer trabalho rende muito mais e sem dor de cabeça.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default MelhoresMarcasFuradeira;
