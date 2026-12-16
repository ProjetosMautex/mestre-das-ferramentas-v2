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

const crossSellProducts = {
  "kit-brocas-bits": {
    name: "Kit Maleta Titânio 103 Peças Bosch",
    link: products["bosch-kit-maleta-titanio-103-pecas"]?.link || "https://meli.la/2enDio3",
    image: "/images/blog/1/kit brocas de titanio.webp"
  },
  "jogo-bits-25": {
    name: "Jogo de Bits Mini X-Line 25 Peças Bosch",
    link: products["BOSCH Kit de Pontas para Parafusar Mini X-Line com 25 Peças ｜ 2 607 017 400"]?.link || "https://meli.la/2e54yAd",
    image: "/images/blog/melhor-furadeira/EDA-Bits-Para-Furadeira-Cromo-Vanadio-Com-31-Pecas-Eda.webp"
  },
  "kit-epi": {
    name: "Óculos de Proteção Antiembaçante",
    link: products["Óculos de proteção"]?.link || "https://meli.la/1XUZWGd",
    image: "/images/blog/1/Kit de Acessórios.webp"
  }
};

export const MelhorParafusadeira: React.FC = () => {
  const featuredIds: ProductId[] = [
    "parafusadeira-bosch-gsb-185-li",
    "parafusadeira-dewalt-dcd7781d2",
    "parafusadeira-wap-bpf-12k3",
    "bosch-gsr-7-14-e-400w",
    "parafusadeira-bosch-gsr-1000",
    "parafusadeira-black-decker-ld12",
    "parafusadeira-vonder-pfv-012i",
    "bosch-go-bivolt",
    "black-decker-kc4815b"
  ];

  const [quizResult, setQuizResult] = useState<'professional' | 'hobby' | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const productMetadata: Record<string, { category: string; score: string; shortName: string }> = {
    "parafusadeira-bosch-gsb-185-li": {
      shortName: "Bosch GSB 185-LI",
      category: "Profissional (Alta Performance)",
      score: "9.8 / 10"
    },
    "parafusadeira-dewalt-dcd7781d2": {
      shortName: "DeWalt DCD7781D2",
      category: "Profissional (Concreto/Impacto)",
      score: "9.7 / 10"
    },
    "parafusadeira-wap-bpf-12k3": {
      shortName: "WAP BPF 12K3",
      category: "Custo-Benefício / Hobby",
      score: "9.1 / 10"
    },
    "bosch-gsr-7-14-e-400w": {
      shortName: "Bosch GSR 7-14 E",
      category: "Profissional / Hobby (Cabo)",
      score: "9.3 / 10"
    },
    "parafusadeira-bosch-gsr-1000": {
      shortName: "Bosch GSR 1000 Smart",
      category: "Custo-Benefício (Montagem)",
      score: "9.4 / 10"
    },
    "parafusadeira-black-decker-ld12": {
      shortName: "Black+Decker LD12SC-BR",
      category: "Custo-Benefício (Leve)",
      score: "9.0 / 10"
    },
    "parafusadeira-vonder-pfv-012i": {
      shortName: "Vonder PFV 012",
      category: "Custo-Benefício (Impacto)",
      score: "9.2 / 10"
    },
    "bosch-go-bivolt": {
      shortName: "Bosch GO 3,6V",
      category: "Precisão / Eletrônicos",
      score: "9.5 / 10"
    },
    "black-decker-kc4815b": {
      shortName: "Black+Decker KC4815B",
      category: "Hobby / Uso Doméstico",
      score: "8.9 / 10"
    }
  };

  const comparativeSpecs = [
    { model: "Bosch GSB 185-LI", voltage: "18V", torque: "50 Nm", impact: "Sim", chuck: '1/2" (13 mm)', weight: "1,3 kg" },
    { model: "DeWalt DCD7781D2", voltage: "20V", torque: "65 Nm", impact: "Sim", chuck: '1/2" (13 mm)', weight: "1,5 kg" },
    { model: "WAP BPF 12K3", voltage: "12V", torque: "17 Nm", impact: "Não", chuck: '3/8" (10 mm)', weight: "1,1 kg" },
    { model: "Bosch GSR 7-14 E", voltage: "Cabo 400W", torque: "10,3 Nm", impact: "Não", chuck: '3/8" (10 mm)', weight: "1,6 kg" },
    { model: "Bosch GSR 1000 Smart", voltage: "12V", torque: "15 Nm", impact: "Não", chuck: '1/4" (6 mm)', weight: "0,9 kg" },
    { model: "Black+Decker LD12SC-BR", voltage: "12V", torque: "16 Nm", impact: "Não", chuck: '3/8" (10 mm)', weight: "1,1 kg" },
    { model: "Vonder PFV 012", voltage: "12V", torque: "23 Nm", impact: "Sim", chuck: '3/8" (10 mm)', weight: "1,1 kg" },
    { model: "Bosch GO 3,6V", voltage: "3,6V", torque: "5 Nm", impact: "Não", chuck: '1/4" Hex', weight: "0,32 kg" },
    { model: "Black+Decker KC4815B", voltage: "4,8V", torque: "3 Nm", impact: "Não", chuck: '1/4" Hex', weight: "0,4 kg" }
  ];

  const faqData: { question: string; answer: React.ReactNode[] }[] = [
    {
      question: "Qual a melhor parafusadeira no geral?",
      answer: [
        "Na soma de força, ergonomia e pacote completo de acessórios, a Bosch GSB 185-LI entrega o conjunto mais equilibrado para quem quer uma máquina definitiva.",
        "O motor sem escovas de carvão aproveita melhor a bateria de 18V e encara tanto parafusos estruturais em madeira quanto furos rápidos em alvenaria.",
        "Se a prioridade for força bruta constante em concreto e tijolo maciço de obra, a DeWalt DCD7781D2 assume a dianteira com duas baterias no kit."
      ]
    },
    {
      question: "Qual a diferença entre parafusadeira e furadeira?",
      answer: [
        "Enquanto a parafusadeira prioriza o controle de torque por embreagem para apertar sem espanar a fenda, a furadeira foca em rotação alta para cortar o material.",
        "Modelos combinados juntam as duas funções na mesma máquina, mas apenas as versões com mecanismo de impacto vencem alvenaria e concreto com segurança.",
        <>
          Para ver todos os detalhes técnicos entre os dois equipamentos, confira nosso guia sobre <a href="/qual-a-diferenca-entre-parafusadeira-e-furadeira/" className="text-[#854d0e] hover:underline font-semibold">qual a diferença entre parafusadeira e furadeira</a>.
        </>
      ]
    },
    {
      question: "Bosch ou DeWalt: qual marca escolher?",
      answer: [
        "Ambas entregam excelente durabilidade e ampla rede de assistência autorizada no Brasil.",
        "A Bosch costuma levar vantagem em ergonomia, peso reduzido e precisão do controle de torque para marcenaria e montagens detalhadas.",
        "Já a DeWalt se destaca pela carcaça robusta e foco em torque bruto para canteiros de obra com poeira intensa e perfuração em concreto.",
        <>
          Veja a comparação direta ponto a ponto em nosso comparativo completo sobre <a href="/qual-a-melhor-parafusadeira-bosch-ou-dewalt/" className="text-[#854d0e] hover:underline font-semibold">qual a melhor parafusadeira: Bosch ou DeWalt</a>.
        </>
      ]
    },
    {
      question: "Como saber se a parafusadeira é forte na prática?",
      answer: [
        "Observe primeiro o torque máximo medido em Newton-metro (Nm) junto da tensão da bateria em volts.",
        "Para reparos leves e móveis em MDF, modelos de 12V entre 15 Nm e 23 Nm resolvem com sobra sem machucar o punho.",
        "Já para madeiras maciças, parafusos longos e alvenaria, dê preferência a ferramentas de 18V ou 20V acima de 45 Nm com motor sem escovas."
      ]
    },
    {
      question: "Posso furar parede com uma parafusadeira comum de 12V?",
      answer: [
        "Se a máquina não tiver a função impacto (marcada com o símbolo de martelo no seletor), ela não deve ser usada em concreto ou tijolo duro.",
        "Forçar uma broca de vídea sem batida mecânica esquenta o motor rapidamente e cega a ponta da broca em poucos segundos.",
        "Para paredes leves eventuais na categoria de 12V, a exceção testada neste guia é a Vonder PFV 012, que já inclui o modo de impacto."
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
            src="/images/blog/melhor-parafusadeira/melhor-parafusadeira.webp"
            srcSet="/images/blog/melhor-parafusadeira/melhor-parafusadeira-small.webp 490w, /images/blog/melhor-parafusadeira/melhor-parafusadeira.webp 667w"
            sizes="(max-width: 768px) 490px, 667px"
            alt="Seleção das melhores parafusadeiras profissionais e domésticas alinhadas na bancada"
            title="Comparativo prático das melhores parafusadeiras"
            width={800}
            height={533}
            className="w-full h-full object-cover opacity-20 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 via-[#1a1a1a]/95 to-[#1a1a1a]"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-5xl font-black mb-6 leading-tight text-white tracking-tight">
            9 Melhores Parafusadeiras 2026: <br />
            <span className="text-[#FFD700]">Bosch, DeWalt ou Outra?</span>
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

      {/* Container Central de Leitura Confortável */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <ExitIntentPopup />

        {/* ===================================================================
            2. INTRODUÇÃO CURTA (Direta de oficina, 1 frase por parágrafo)
            =================================================================== */}
        <div className="space-y-4 prose prose-lg max-w-none text-gray-700 mb-10">
          <p>
            Comprar uma parafusadeira abaixo da força que o seu serviço pede resulta em parafusos travados no meio da madeira e bateria esgotada antes da última prateleira.
          </p>
          <p>
            Por outro lado, levar uma máquina pesada de 20V apenas para apertar dobradiças de armário cansa o punho sem necessidade e pesa no orçamento.
          </p>
          <p>
            Nesta seleção prática, colocamos nove modelos na bancada para comparar torque real, ergonomia, mandril e custo-benefício em cada perfil de uso.
          </p>
          <p>
            Se você também precisa escolher uma máquina dedicada apenas para perfuração pesada, vale conferir antes nosso guia com a{' '}
            <a href="/melhor-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
              seleção das melhores furadeiras
            </a>
            .
          </p>
        </div>

        {/* ===================================================================
            3. SIMULADOR RÁPIDO DE ENGAJAMENTO / ESCOLHA (1 Clique)
            =================================================================== */}
        <div className="my-8 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
          <div className="flex items-center gap-3 mb-4">
            <HelpCircle className="text-[#FFD700] w-6 h-6 animate-pulse shrink-0" />
            <h2 className="text-xl font-bold">Simulador Rápido: Qual parafusadeira é ideal para você?</h2>
          </div>
          <p className="text-gray-300 text-sm mb-4">
            Selecione abaixo a sua rotina principal para ir direto à recomendação certa:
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
              <span>Uso Profissional (Obras e Concreto)</span>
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
              <span>Uso Doméstico (Móveis e Reparos)</span>
              <ArrowRight size={18} />
            </button>
          </div>

          {quizResult && (
            <div className="mt-6 p-4 bg-gray-800/80 border border-gray-700 rounded-xl">
              {quizResult === 'professional' ? (
                <p className="text-sm leading-relaxed text-gray-200">
                  🎯 Recomendação Direta: Priorize a linha peso-pesado com motor brushless e função impacto, como a{' '}
                  <a href="#parafusadeira-bosch-gsb-185-li" className="text-[#FFD700] underline font-bold">
                    Bosch GSB 185-LI
                  </a>{' '}
                  e a{' '}
                  <a href="#parafusadeira-dewalt-dcd7781d2" className="text-[#FFD700] underline font-bold">
                    DeWalt DCD7781D2
                  </a>
                  , que mantêm torque firme em concreto e madeira maciça.
                </p>
              ) : (
                <p className="text-sm leading-relaxed text-gray-200">
                  🎯 Recomendação Direta: Modelos leves de 12V como a{' '}
                  <a href="#parafusadeira-wap-bpf-12k3" className="text-[#FFD700] underline font-bold">
                    WAP BPF 12K3
                  </a>{' '}
                  e a compacta{' '}
                  <a href="#parafusadeira-bosch-gsr-1000" className="text-[#FFD700] underline font-bold">
                    Bosch GSR 1000 Smart
                  </a>{' '}
                  entregam controle preciso em MDF sem pesar na mão.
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
            Resumo Rápido: Melhores Parafusadeiras Analisadas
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
                  const thumbSrc =
                    id === "parafusadeira-vonder-pfv-012i"
                      ? "/images/blog/melhor-furadeira/ParafusadeiraFuradeira-de-Impacto-a-Bateria-12-V-PFV-120I-thumb.webp"
                      : `/images/blog/melhor-parafusadeira/${product.name}-thumb.webp`;

                  return (
                    <tr key={id} className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50/80 transition-colors">
                      <td className="p-2 align-middle text-center">
                        <div className="w-[45px] h-[45px] sm:w-[60px] sm:h-[60px] border border-gray-200 rounded flex items-center justify-center p-0.5 bg-white mx-auto">
                          <img
                            src={thumbSrc}
                            alt={meta?.shortName || product.name}
                            title={meta?.shortName || product.name}
                            width={60}
                            height={60}
                            className="max-w-full max-h-full block object-contain mix-blend-multiply"
                            loading="lazy"
                          />
                        </div>
                      </td>
                      <td className="p-2 align-middle">
                        <a href={`#${id}`} className="text-sm sm:text-base font-bold text-[#1a1a1a] hover:text-[#854d0e] hover:underline leading-tight block">
                          {meta?.shortName || product.name}
                        </a>
                        <div className="text-[11px] text-gray-500 mt-1 md:hidden">
                          {meta?.category}
                        </div>
                        <div className="text-[11px] font-bold text-[#854d0e] mt-0.5 sm:hidden">
                          Nota: {meta?.score}
                        </div>
                      </td>
                      <td className="p-2 align-middle text-gray-600 text-xs sm:text-sm hidden md:table-cell">
                        {meta?.category}
                      </td>
                      <td className="p-2 align-middle text-center hidden sm:table-cell">
                        <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap">
                          {meta?.score}
                        </span>
                      </td>
                      <td className="p-2 align-middle text-center">
                        <a
                          href={product.link}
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

        {/* ===================================================================
            5. CONTEXTO + TABELA COMPARATIVA DE ESPECIFICAÇÕES REAIS
            =================================================================== */}
        <section className="mb-14">
          <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6">
            Quais São as Melhores Parafusadeiras por Perfil de Uso?
          </h2>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
            <p>
              Escolher a máquina certa vai além de olhar a etiqueta de preço na vitrine.
            </p>
            <p>
              O segredo está em alinhar o torque em Nm, o tipo de mandril e a autonomia da bateria com o material que você vai furar ou parafusar toda semana.
            </p>
            <p>
              Separamos os nove modelos avaliados entre a linha profissional de obra pesada e as campeãs de custo-benefício para montagens e reparos residenciais.
            </p>
          </div>

          {/* Tabela Comparativa de Especificações Reais (Information Gain) */}
          <div className="mt-8 overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Modelo</th>
                  <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">Tensão</th>
                  <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">Torque</th>
                  <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">Impacto</th>
                  <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">Mandril</th>
                  <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">Peso</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-sm text-gray-700">
                {comparativeSpecs.map((row) => (
                  <tr key={row.model} className="hover:bg-gray-50/70">
                    <td className="px-4 py-3 font-semibold text-[#1a1a1a] whitespace-nowrap">{row.model}</td>
                    <td className="px-4 py-3 text-center whitespace-nowrap">{row.voltage}</td>
                    <td className="px-4 py-3 text-center font-semibold text-[#854d0e] whitespace-nowrap">{row.torque}</td>
                    <td className="px-4 py-3 text-center whitespace-nowrap">{row.impact}</td>
                    <td className="px-4 py-3 text-center whitespace-nowrap">{row.chuck}</td>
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
            🏆 Categoria Peso-Pesado: Linha Profissional
          </h2>

          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
            <p>
              Quando a rotina em obra ou marcenaria pesada não permite pausas para esfriar o motor, máquinas de entrada mostram logo suas limitações.
            </p>
            <p>
              Esta categoria reúne ferramentas projetadas com engrenagens reforçadas e alto torque contínuo para suportar furos em concreto e madeiras densas.
            </p>
          </div>

          {/* 1. Bosch GSB 185-LI */}
          <section id="parafusadeira-bosch-gsb-185-li" className="scroll-mt-24 pt-6">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Bosch GSB 185-LI e Kit 300 Pecas
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src={`/images/blog/melhor-parafusadeira/${products["parafusadeira-bosch-gsb-185-li"].name}.webp`}
                srcSet={`/images/blog/melhor-parafusadeira/${products["parafusadeira-bosch-gsb-185-li"].name}-small.webp 400w, /images/blog/melhor-parafusadeira/${products["parafusadeira-bosch-gsb-185-li"].name}.webp 800w`}
                sizes="(max-width: 768px) 100vw, 400px"
                alt="Parafusadeira e furadeira de impacto Bosch GSB 185-LI com maleta e kit de 300 acessórios"
                title="Bosch GSB 185-LI e Kit 300 Pecas"
                className="max-h-80 object-contain mix-blend-multiply"
                width={800}
                height={533}
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p>
                A Bosch GSB 185-LI é a escolha mais completa para profissionais que furam alvenaria e montam madeira dura sem querer comprar acessórios avulsos depois.
              </p>
              <p>
                O motor sem escovas de carvão entrega 50 Nm de torque sólido, atinge até 27.000 impactos por minuto na parede e esquenta muito pouco sob carga.
              </p>
              <p>
                Essa versão já sai na maleta acompanhada de 300 acessórios The Black Tools, reunindo buchas, pontas e brocas para metal, madeira e concreto.
              </p>
              <p>
                Mesmo com fôlego de 18V, o corpo enxuto com empunhadura emborrachada evita fadiga excessiva durante montagens longas de armários e cozinhas.
              </p>
            </div>

            <AffiliateCard id="parafusadeira-bosch-gsb-185-li" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Kit completo com 300 acessórios incluso na maleta.</li>
                  <li>Motor brushless com alta eficiência e torque firme.</li>
                  <li>Corpo compacto e confortável no punho (Soft Grip).</li>
                  <li>Dois anos de garantia oficial Bosch via aplicativo.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Investimento inicial mais alto que modelos residenciais.</li>
                  <li>Peso superior ao de parafusadeiras compactas de 12V.</li>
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
                    <td className="px-4 py-3 font-semibold">Força Bruta e Controle de Parafusamento</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.8 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Motor brushless firme com controle de torque sensível de 21 posições.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Desempenho em Furação (Madeira, Metal e Alvenaria)</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.5 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Perfura madeira e metal com rapidez e encara alvenaria sem travar.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Ergonomia, Construção e Qualidade do Mandril</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.5 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Compacta, equilibrada e equipada com mandril metálico firme de aperto rápido.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Autonomia e Pacote de Baterias</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.7 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Ótimo rendimento energético e compatibilidade com a linha 18V Bosch.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Custo-Benefício e Acessórios Inclusos</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">8.5 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Valor de entrada maior, mas compensado pela durabilidade e pelo kit de 300 peças.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 2. DeWalt DCD7781D2 */}
          <section id="parafusadeira-dewalt-dcd7781d2" className="scroll-mt-24 pt-8 border-t border-gray-100">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Parafusadeira DeWalt DCD7781D2
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src={`/images/blog/melhor-parafusadeira/${products["parafusadeira-dewalt-dcd7781d2"].name}.webp`}
                srcSet={`/images/blog/melhor-parafusadeira/${products["parafusadeira-dewalt-dcd7781d2"].name}-small.webp 400w, /images/blog/melhor-parafusadeira/${products["parafusadeira-dewalt-dcd7781d2"].name}.webp 800w`}
                sizes="(max-width: 768px) 100vw, 400px"
                alt="Parafusadeira de impacto DeWalt DCD7781D2 20V com duas baterias e maleta"
                title="Parafusadeira DeWalt DCD7781D2"
                className="max-h-80 object-contain mix-blend-multiply"
                width={800}
                height={533}
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p>
                A DeWalt DCD7781D2 foi construída para enfrentar concreto duro e estruturas rígidas no dia a dia pesado dos canteiros de obra.
              </p>
              <p>
                Seu sistema de impacto entrega quase 30 mil batidas por minuto, fazendo a broca avançar na alvenaria sem exigir esforço excessivo do operador.
              </p>
              <p>
                O kit acompanha duas baterias de 20V e motor sem escovas, garantindo continuidade no trabalho enquanto uma bateria carrega na tomada.
              </p>
              <p>
                O mandril metálico de meia polegada (13 mm) segura brocas grossas sem patinar, tornando o conjunto ideal para instaladores e pedreiros.
              </p>
            </div>

            <AffiliateCard id="parafusadeira-dewalt-dcd7781d2" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Sistema de impacto forte para alvenaria e concreto.</li>
                  <li>Motor sem escovas de longa vida útil.</li>
                  <li>Acompanha duas baterias de 2,0 Ah e carregador rápido.</li>
                  <li>Mandril metálico robusto de 13 mm com ótima trava.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Peso maior para tarefas prolongadas acima dos ombros.</li>
                  <li>Maleta rígida ocupa mais espaço no transporte.</li>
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
                    <td className="px-4 py-3 font-semibold">Força Bruta e Controle de Parafusamento</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.7 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Torque pesado constante, excelente para parafusamentos estruturais exigentes.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Desempenho em Furação (Madeira, Metal e Alvenaria)</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.8 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Alta performance com impacto (29.750 ipm), fura concreto duro e tijolo sem esforço.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Ergonomia, Construção e Qualidade do Mandril</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.0 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Mais pesada pela robustez, mas o mandril de metal oferece excelente trava mecânica.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Autonomia e Pacote de Baterias</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.8 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Excelente autonomia acompanhada de 2 baterias de 2.0 Ah inclusas no kit.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Custo-Benefício e Acessórios Inclusos</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.0 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Preço profissional elevado, porém o kit traz maleta rígida e carregador bivolt rápido.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <h2 className="text-3xl font-extrabold text-[#1a1a1a] border-b-4 border-[#FFD700] pb-2 mt-16 flex items-center gap-2">
            💰 Categoria Custo-Benefício: Campeãs em Montagem e Reparos
          </h2>

          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
            <p>
              Nem todo serviço pede a força bruta e o peso extra de uma máquina industrial de 20V.
            </p>
            <p>
              Para montagem de móveis, pequenos consertos em casa e manutenção elétrica leve, modelos equilibrados oferecem mais conforto por uma fração do preço.
            </p>
          </div>

          {/* 3. WAP BPF 12K3 */}
          <section id="parafusadeira-wap-bpf-12k3" className="scroll-mt-24 pt-6">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Parafusadeira WAP BPF 12K3
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src={`/images/blog/melhor-parafusadeira/${products["parafusadeira-wap-bpf-12k3"].name}.webp`}
                srcSet={`/images/blog/melhor-parafusadeira/${products["parafusadeira-wap-bpf-12k3"].name}-small.webp 400w, /images/blog/melhor-parafusadeira/${products["parafusadeira-wap-bpf-12k3"].name}.webp 800w`}
                sizes="(max-width: 768px) 100vw, 400px"
                alt="Parafusadeira e furadeira WAP BPF 12K3 com maleta e kit de brocas e bits"
                title="Parafusadeira WAP BPF 12K3"
                className="max-h-80 object-contain mix-blend-multiply"
                width={800}
                height={533}
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p>
                A WAP BPF 12K3 é o kit inicial ideal para quem quer resolver pequenos reparos domésticos e montar móveis simples sem gastar muito.
              </p>
              <p>
                Pesando apenas 1,1 kg e trabalhando com baixo ruído, ela se adapta perfeitamente a apartamentos e tarefas rápidas no fim de semana.
              </p>
              <p>
                A maleta já inclui brocas e pontas básicas para você tirar da caixa e começar o serviço sem precisar passar na loja de ferragens.
              </p>
              <p>
                Seus 18 níveis de ajuste de torque protegem chapas de MDF, mas lembre que ela não possui impacto para paredes duras e leva cerca de 3 a 5 horas para recarregar.
              </p>
            </div>

            <AffiliateCard id="parafusadeira-wap-bpf-12k3" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Muito leve, compacta e fácil de manusear.</li>
                  <li>Operação silenciosa para uso em apartamentos.</li>
                  <li>Acompanha maleta com brocas e bits variados.</li>
                  <li>Ótimo custo-benefício para tarefas eventuais.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Carregamento lento entre 3 e 5 horas.</li>
                  <li>Não indicada para perfuração em alvenaria ou concreto.</li>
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
                    <td className="px-4 py-3 font-semibold">Força Bruta e Controle de Parafusamento</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">8.0 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Adequada para parafusamentos leves com controle de torque em 18 níveis.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Desempenho em Furação (Madeira, Metal e Alvenaria)</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">7.0 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Fura bem madeira macia e plástico, mas sem impacto não encara concreto.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Ergonomia, Construção e Qualidade do Mandril</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.0 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Leve (1,1 kg) e confortável, com mandril plástico simples de aperto rápido.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Autonomia e Pacote de Baterias</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">7.5 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Boa autonomia no uso pontual, porém a recarga leva de 3 a 5 horas.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Custo-Benefício e Acessórios Inclusos</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.8 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Excelente custo-benefício com maleta, bits e brocas inclusas.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Ponto Estratégico 1 do Banner do Meio (Após os 3 primeiros modelos) */}
          <BunnerDoMeio />

          {/* 4. Bosch GSR 7-14 E */}
          <section id="bosch-gsr-7-14-e-400w" className="scroll-mt-24 pt-8 border-t border-gray-100">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Bosch GSR 7-14 E 400W
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src={`/images/blog/melhor-parafusadeira/${products["bosch-gsr-7-14-e-400w"].name}.webp`}
                srcSet={`/images/blog/melhor-parafusadeira/${products["bosch-gsr-7-14-e-400w"].name}-small.webp 400w, /images/blog/melhor-parafusadeira/${products["bosch-gsr-7-14-e-400w"].name}.webp 800w`}
                sizes="(max-width: 768px) 100vw, 400px"
                alt="Parafusadeira elétrica com cabo Bosch GSR 7-14 E de 400W"
                title="Bosch GSR 7-14 E 400W"
                className="max-h-80 object-contain mix-blend-multiply"
                width={800}
                height={533}
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p>
                A Bosch GSR 7-14 E com fio de 400W é a opção mais segura para trabalhos contínuos em bancada onde parar para carregar bateria atrasa a produção.
              </p>
              <p>
                Ligada diretamente na tomada, ela mantém a rotação estável durante horas seguidas em marcenarias, serralherias leves e oficinas de montagem.
              </p>
              <p>
                O cabo de 4 metros dá boa liberdade ao redor da mesa, enquanto a embreagem de 24 posições ajuda a parafusar MDF sem espanar a fenda.
              </p>
              <p>
                A limitação natural é depender sempre de energia elétrica por perto, compensada pela durabilidade longa e preço intermediário.
              </p>
            </div>

            <AffiliateCard id="bosch-gsr-7-14-e-400w" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Força contínua de 400W sem depender de bateria.</li>
                  <li>Cabo de 4 metros que amplia o alcance na oficina.</li>
                  <li>Controle fino com 24 níveis de embreagem.</li>
                  <li>Excelente durabilidade mecânica em bancada fixa.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Exige tomada próxima para operar.</li>
                  <li>Menor mobilidade em áreas externas sem energia.</li>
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
                    <td className="px-4 py-3 font-semibold">Força Bruta e Controle de Parafusamento</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.2 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Potência constante de 400W com embreagem precisa de 24 posições.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Desempenho em Furação (Madeira, Metal e Alvenaria)</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">8.5 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Fura madeira e metal de forma constante, sem função impacto para alvenaria dura.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Ergonomia, Construção e Qualidade do Mandril</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">8.8 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Peso equilibrado para bancada e mandril firme na fixação de brocas.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Autonomia e Pacote de Baterias</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">10.0 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Autonomia ilimitada por ser ligada diretamente à rede elétrica com cabo de 4 m.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Custo-Benefício e Acessórios Inclusos</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.5 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Ótimo valor para uso contínuo em oficina com vida útil prolongada.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 5. Bosch GSR 1000 Smart */}
          <section id="parafusadeira-bosch-gsr-1000" className="scroll-mt-24 pt-8 border-t border-gray-100">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Parafusadeira Furadeira Bosch GSR 1000
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src={`/images/blog/melhor-parafusadeira/${products["parafusadeira-bosch-gsr-1000"].name}.webp`}
                srcSet={`/images/blog/melhor-parafusadeira/${products["parafusadeira-bosch-gsr-1000"].name}-small.webp 400w, /images/blog/melhor-parafusadeira/${products["parafusadeira-bosch-gsr-1000"].name}.webp 800w`}
                sizes="(max-width: 768px) 100vw, 400px"
                alt="Parafusadeira compacta Bosch GSR 1000 Smart de 12V para montagem de móveis"
                title="Parafusadeira Furadeira Bosch GSR 1000"
                className="max-h-80 object-contain mix-blend-multiply"
                width={800}
                height={533}
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p>
                Pesando somente 0,9 kg e com corpo curtíssimo, a Bosch GSR 1000 Smart entra facilmente dentro de nichos e gavetas onde máquinas maiores ficam travadas.
              </p>
              <p>
                O gatilho de velocidade variável responde com muita suavidade, ajudando montadores de móveis a encostar dobradiças no MDF sem espanar a madeira.
              </p>
              <p>
                A bateria integrada recarrega por completo em cerca de 1 hora, enquanto a luz de LED ilumina com clareza cantos escuros de armários.
              </p>
              <p>
                Por ser voltada para parafusamento e furos simples em madeira ou plástico, não tente forçá-la em paredes de alvenaria.
              </p>
            </div>

            <AffiliateCard id="parafusadeira-bosch-gsr-1000" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Leveza extrema de apenas 0,9 kg.</li>
                  <li>Dimensões compactas ideais para armários e cantos estreitos.</li>
                  <li>Carga rápida completa em cerca de 1 hora.</li>
                  <li>Gatilho sensível com ótimo controle no MDF.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Limitada a tarefas leves e médias em madeira.</li>
                  <li>Sem função impacto para perfurar concreto.</li>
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
                    <td className="px-4 py-3 font-semibold">Força Bruta e Controle de Parafusamento</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">8.2 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Precisão excelente em móveis planejados com torque controlado que não espana parafusos.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Desempenho em Furação (Madeira, Metal e Alvenaria)</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">7.2 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Fura madeira média e chapas finas, mas não serve para alvenaria.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Ergonomia, Construção e Qualidade do Mandril</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.8 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Super leve (0,9 kg) com empunhadura emborrachada muito confortável.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Autonomia e Pacote de Baterias</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">8.8 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Bateria integrada de bom rendimento com recarga completa em 1 hora.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Custo-Benefício e Acessórios Inclusos</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.0 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Excelente retorno para montadores e instaladores pelo conforto diário.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 6. Black+Decker LD12SC-BR */}
          <section id="parafusadeira-black-decker-ld12" className="scroll-mt-24 pt-8 border-t border-gray-100">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Parafusadeira Furadeira Black &amp; Decker LD12
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src={`/images/blog/melhor-parafusadeira/${products["parafusadeira-black-decker-ld12"].name}.webp`}
                srcSet={`/images/blog/melhor-parafusadeira/${products["parafusadeira-black-decker-ld12"].name}-small.webp 400w, /images/blog/melhor-parafusadeira/${products["parafusadeira-black-decker-ld12"].name}.webp 800w`}
                sizes="(max-width: 768px) 100vw, 400px"
                alt="Parafusadeira e furadeira Black+Decker LD12SC-BR de 12V com kit de 30 acessórios"
                title="Parafusadeira Furadeira Black & Decker LD12"
                className="max-h-80 object-contain mix-blend-multiply"
                width={800}
                height={533}
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p>
                A Black+Decker LD12SC-BR é uma máquina prática de 12V que já sai da loja com 30 acessórios, evitando compras extras de brocas e bits.
              </p>
              <p>
                Equipada com bateria de íon-lítio sem efeito memória e indicador de carga, ela atende muito bem reparos gerais e montagem de móveis em casa.
              </p>
              <p>
                O mandril de aperto rápido agiliza a troca entre broca e ponteira com as mãos, sem depender de chave de aperto antiga.
              </p>
              <p>
                Seus 16 Nm de torque dão conta de madeira e drywall com tranquilidade, desde que você evite forçá-la em paredes de alvenaria dura.
              </p>
            </div>

            <div className="overflow-x-auto mt-6">
              <table className="min-w-full border-collapse bg-white rounded-lg shadow-sm border border-gray-200">
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <th className="px-4 py-3 bg-gray-50 text-left text-sm font-semibold text-gray-700">Força de Torque</th>
                    <td className="px-4 py-3 text-sm text-gray-600">16 Nm</td>
                  </tr>
                  <tr>
                    <th className="px-4 py-3 bg-gray-50 text-left text-sm font-semibold text-gray-700">Velocidade de Rotação</th>
                    <td className="px-4 py-3 text-sm text-gray-600">900 RPM</td>
                  </tr>
                  <tr>
                    <th className="px-4 py-3 bg-gray-50 text-left text-sm font-semibold text-gray-700">Classificação da Ferramenta</th>
                    <td className="px-4 py-3 text-sm text-gray-600">Parafusadeira e furadeira 12V</td>
                  </tr>
                  <tr>
                    <th className="px-4 py-3 bg-gray-50 text-left text-sm font-semibold text-gray-700">Operação sem fio</th>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      <Check className="text-green-600 inline mr-1" size={18} /> Bateria de íon-lítio com indicador de carga
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <AffiliateCard id="parafusadeira-black-decker-ld12" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Kit completo com 30 acessórios e maleta.</li>
                  <li>Corpo leve e confortável no manuseio doméstico.</li>
                  <li>Mandril de aperto rápido manual.</li>
                  <li>Indicador visual do nível de carga da bateria.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Sem impacto para perfurar concreto.</li>
                  <li>Torque moderado não indicado para obras pesadas.</li>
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
                    <td className="px-4 py-3 font-semibold">Força Bruta e Controle de Parafusamento</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">7.8 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Força de 16 Nm adequada para reparos domésticos e móveis básicos.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Desempenho em Furação (Madeira, Metal e Alvenaria)</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">7.0 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Fura gesso, drywall e madeira fina, sem fôlego para alvenaria estrutural.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Ergonomia, Construção e Qualidade do Mandril</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">8.8 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Empunhadura emborrachada confortável e mandril de aperto rápido preciso.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Autonomia e Pacote de Baterias</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">8.2 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Autonomia padrão de 12V com medidor prático do nível útil da bateria.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Custo-Benefício e Acessórios Inclusos</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.6 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Ótimo custo-benefício com maleta e kit de 30 peças incluídos.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 7. Vonder PFV 012 */}
          <section id="parafusadeira-vonder-pfv-012i" className="scroll-mt-24 pt-8 border-t border-gray-100">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Parafusadeira Furadeira Vonder Pfv 012i 12 V
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-parafusadeira/Parafusadeira Furadeira Vonder Pfv 012i 12 V.webp"
                alt="Parafusadeira e furadeira com impacto Vonder PFV 012i 12V"
                title="Parafusadeira Furadeira Vonder Pfv 012i 12 V"
                className="max-h-80 object-contain mix-blend-multiply"
                width={800}
                height={533}
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p>
                A Vonder PFV 012 é a opção econômica mais versátil quando você precisa da função impacto para furar paredes de tijolo de vez em quando.
              </p>
              <p>
                Ao contrário da maioria dos modelos 12V básicos, ela inclui percussão leve suficiente para instalar suportes e prateleiras na parede da sala.
              </p>
              <p>
                O kit acompanha brocas, pontas, prolongador e trena na maleta, evitando gastos extras antes da primeira instalação.
              </p>
              <p>
                Como o carregador leva até 5 horas para completar a carga, vale deixá-la na tomada na véspera do trabalho.
              </p>
            </div>

            <div className="overflow-x-auto mt-6">
              <table className="min-w-full border-collapse bg-white rounded-lg shadow-sm border border-gray-200">
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <th className="px-4 py-3 bg-gray-50 text-left text-sm font-semibold text-gray-700">Força de Aperto (Torque)</th>
                    <td className="px-4 py-3 text-sm text-gray-600">23 Nm</td>
                  </tr>
                  <tr>
                    <th className="px-4 py-3 bg-gray-50 text-left text-sm font-semibold text-gray-700">Velocidade de Rotação</th>
                    <td className="px-4 py-3 text-sm text-gray-600">650 RPM</td>
                  </tr>
                  <tr>
                    <th className="px-4 py-3 bg-gray-50 text-left text-sm font-semibold text-gray-700">Categoria</th>
                    <td className="px-4 py-3 text-sm text-gray-600">Parafusadeira e furadeira com impacto 12V</td>
                  </tr>
                  <tr>
                    <th className="px-4 py-3 bg-gray-50 text-left text-sm font-semibold text-gray-700">Operação Sem Fio</th>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      <Check className="text-green-600 inline mr-1" size={18} /> Bateria de 12V com maleta completa
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <AffiliateCard id="parafusadeira-vonder-pfv-012i" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Possui função de impacto mesmo na faixa de 12V.</li>
                  <li>Kit completo com trena, brocas, bits e prolongador.</li>
                  <li>Corpo leve e muito confortável de segurar.</li>
                  <li>Torque de 23 Nm acima da média dos modelos de entrada.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Tempo de recarga elevado de até 5 horas.</li>
                  <li>Voltada para uso residencial e reparos pontuais.</li>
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
                    <td className="px-4 py-3 font-semibold">Força Bruta e Controle de Parafusamento</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">8.5 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Bom torque de 23 Nm para apertos firmes em MDF sem espanar.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Desempenho em Furação (Madeira, Metal e Alvenaria)</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">8.0 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Fura bem madeira e metal e vence alvenaria leve graças ao impacto embutido.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Ergonomia, Construção e Qualidade do Mandril</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">8.8 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Leve (1,09 kg) e bem balanceada com empunhadura emborrachada.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Autonomia e Pacote de Baterias</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">7.6 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Autonomia adequada de 1.3 Ah, mas o carregamento completo demora até 5 horas.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Custo-Benefício e Acessórios Inclusos</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.7 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Excelente pacote completo por preço acessível com trena, brocas e bits.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 8. Bosch GO 3,6V */}
          <section id="bosch-go-bivolt" className="scroll-mt-24 pt-8 border-t border-gray-100">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Bosch Go Bivolt
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src={`/images/blog/melhor-parafusadeira/${products["bosch-go-bivolt"].name}.webp`}
                srcSet={`/images/blog/melhor-parafusadeira/${products["bosch-go-bivolt"].name}-small.webp 400w, /images/blog/melhor-parafusadeira/${products["bosch-go-bivolt"].name}.webp 800w`}
                sizes="(max-width: 768px) 100vw, 400px"
                alt="Parafusadeira de precisão Bosch GO 3,6V com acionamento por pressão e carregamento USB"
                title="Bosch Go Bivolt"
                className="max-h-80 object-contain mix-blend-multiply"
                width={800}
                height={533}
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p>
                A Bosch GO de 3,6V é uma ferramenta de precisão feita sob medida para eletricistas, instaladores de quadros e técnicos de informática.
              </p>
              <p>
                Graças ao acionamento por pressão, basta encostar a ponteira no parafuso e empurrar levemente para o motor começar a girar no ponto certo.
              </p>
              <p>
                Pesando apenas 320 gramas e com carregamento prático via cabo USB, ela cabe no bolso da calça ou no estojo de ferramentas manuais.
              </p>
              <p>
                Tenha em mente que se trata de uma chave de fenda motorizada de precisão, portanto não substitui uma furadeira em chapas de MDF grossas.
              </p>
            </div>

            <AffiliateCard id="bosch-go-bivolt" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Sistema Push&amp;Go intuitivo acionado por pressão.</li>
                  <li>Embreagem mecânica ajustável de alta precisão.</li>
                  <li>Recarga prática via cabo USB.</li>
                  <li>Peso mínimo de 320 gramas para carregar no bolso.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Força restrita a eletrônicos, quadros elétricos e apertos leves.</li>
                  <li>Não realiza perfurações em alvenaria ou madeira pesada.</li>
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
                    <td className="px-4 py-3 font-semibold">Força Bruta e Controle de Parafusamento</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.5 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Controle eletrônico exato com acionamento inteligente por pressão.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Desempenho em Furação (Madeira, Metal e Alvenaria)</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">0.0 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Projetada exclusivamente para parafusamento ágil em eletrônicos e painéis.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Ergonomia, Construção e Qualidade do Mandril</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.8 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Leve (320 g), cabe no bolso e tem encaixe sextavado magnético firme.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Autonomia e Pacote de Baterias</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.0 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Boa duração por carga e comodidade máxima com recarga via USB.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Custo-Benefício e Acessórios Inclusos</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">8.8 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Retorno excelente para técnicos e eletricistas pela agilidade no serviço.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 9. Black+Decker KC4815B */}
          <section id="black-decker-kc4815b" className="scroll-mt-24 pt-8 border-t border-gray-100">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Black Decker KC4815B
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src={`/images/blog/melhor-parafusadeira/${products["black-decker-kc4815b"].name}.webp`}
                srcSet={`/images/blog/melhor-parafusadeira/${products["black-decker-kc4815b"].name}-small.webp 400w, /images/blog/melhor-parafusadeira/${products["black-decker-kc4815b"].name}.webp 800w`}
                sizes="(max-width: 768px) 100vw, 400px"
                alt="Parafusadeira articulada Black+Decker KC4815B 4,8V com 16 acessórios"
                title="Black Decker KC4815B"
                className="max-h-80 object-contain mix-blend-multiply"
                width={800}
                height={533}
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p>
                A Black+Decker KC4815B é a alternativa mais econômica da lista para apertar parafusos soltos em casa sem cansar o pulso com chaves manuais.
              </p>
              <p>
                Seu grande diferencial é o cabo articulado em duas posições, permitindo trabalhar tanto no formato pistola quanto reto no fundo de gavetas.
              </p>
              <p>
                Com bateria de 4,8V e torque máximo de 3 Nm, ela atende tarefas bem leves como trocar tomadas, instalar maçanetas ou abrir eletrônicos.
              </p>
              <p>
                Para quem busca gastar o mínimo possível apenas em pequenos ajustes domésticos, o conjunto com 16 acessórios resolve com folga.
              </p>
            </div>

            <div className="overflow-x-auto mt-6">
              <table className="min-w-full border-collapse bg-white rounded-lg shadow-sm border border-gray-200">
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <th className="px-4 py-3 bg-gray-50 text-left text-sm font-semibold text-gray-700">Força de Aperto (Torque)</th>
                    <td className="px-4 py-3 text-sm text-gray-600">3 Nm</td>
                  </tr>
                  <tr>
                    <th className="px-4 py-3 bg-gray-50 text-left text-sm font-semibold text-gray-700">Velocidade de Rotação</th>
                    <td className="px-4 py-3 text-sm text-gray-600">200 RPM</td>
                  </tr>
                  <tr>
                    <th className="px-4 py-3 bg-gray-50 text-left text-sm font-semibold text-gray-700">Voltagem Operacional</th>
                    <td className="px-4 py-3 text-sm text-gray-600">4,8 V</td>
                  </tr>
                  <tr>
                    <th className="px-4 py-3 bg-gray-50 text-left text-sm font-semibold text-gray-700">Funcionamento a Bateria</th>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      <Check className="text-green-600 inline mr-1" size={18} /> Cabo articulado com 16 acessórios
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <AffiliateCard id="black-decker-kc4815b" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Cabo articulado para alcançar vãos estreitos.</li>
                  <li>Corpo leve de 400 gramas e fácil de guardar.</li>
                  <li>Inclui maleta organizadora e 16 acessórios.</li>
                  <li>LED frontal embutido para pontos de sombra.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Sem força para perfurações em madeira ou alvenaria.</li>
                  <li>Tempo de recarga demorado na bateria interna.</li>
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
                    <td className="px-4 py-3 font-semibold">Força Bruta e Controle de Parafusamento</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">7.0 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Torque de 3 Nm focado estritamente em parafusos curtos e leves.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Desempenho em Furação (Madeira, Metal e Alvenaria)</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">0.0 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Rotação baixa de 200 RPM, não indicada para perfurações.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Ergonomia, Construção e Qualidade do Mandril</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.2 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Cabo articulado prático e peso muito reduzido (400 g).</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Autonomia e Pacote de Baterias</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">7.2 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Recarga demorada e bateria de 4,8V voltada ao uso eventual.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Custo-Benefício e Acessórios Inclusos</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.5 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Preço de entrada baixo acompanhado de maleta e 16 peças.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* ===================================================================
            7. BANNER DE CROSS-SELL (3 CARDS ESCOLHIDOS APÓS OS 9 MODELOS)
            =================================================================== */}
        <div className="my-16 p-8 bg-gray-50 border border-gray-200 rounded-2xl shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <ShoppingBag className="text-[#854d0e] w-7 h-7 shrink-0" />
            <h3 className="text-2xl font-bold text-[#1a1a1a]">
              Complete sua Caixa de Ferramentas
            </h3>
          </div>
          <div className="space-y-4 text-gray-600 mb-6 text-base">
            <p>
              Sua parafusadeira entrega metade do desempenho se trabalhar com pontas gastas ou sem suporte magnético adequado.
            </p>
            <p>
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
                  Segurança
                </span>
                <div className="h-44 w-full flex items-center justify-center p-3 mb-4 bg-gray-50 rounded-lg border border-gray-100 overflow-hidden">
                  <img
                    src={crossSellProducts["kit-epi"].image}
                    alt="Óculos de proteção transparente contra estilhaços e poeira"
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <h4 className="text-lg font-bold text-[#1a1a1a] mb-2">
                  Óculos de Proteção Antiembaçante
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  Protege os olhos contra cavacos de ferro, pó de concreto em furações acima da cabeça e eventuais quebras de broca.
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

        {/* ===================================================================
            8. MELHORES MARCAS DE PARAFUSADEIRA (SEÇÃO DE AUTORIDADE TÓPICA)
            =================================================================== */}
        <section className="mt-16 pt-12 border-t border-gray-200">
          <h2 className="text-3xl font-bold text-[#1a1a1a] mb-8">
            Melhores Marcas de Parafusadeira
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-3">
              <h3 className="text-xl font-bold text-[#854d0e]">Bosch</h3>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                A fabricante alemã lidera em ergonomia, precisão da embreagem e variedade de linhas que vão desde modelos compactos de 12V até máquinas 18V sem escovas.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                Confira outras opções da marca em nossa seleção de{' '}
                <a href="/melhor-parafusadeira-bosch/" className="text-[#854d0e] font-semibold hover:underline">
                  melhores parafusadeiras Bosch
                </a>
                .
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-3">
              <h3 className="text-xl font-bold text-[#854d0e]">DeWalt</h3>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                Focada no canteiro de obras pesado, a DeWalt entrega carcaças reforçadas, engrenagens de aço duráveis e torque bruto constante em 20V.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                Veja todos os modelos da linha amarela no guia de{' '}
                <a href="/melhor-parafusadeira-dewalt/" className="text-[#854d0e] font-semibold hover:underline">
                  melhores parafusadeiras DeWalt
                </a>
                .
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-3">
              <h3 className="text-xl font-bold text-[#854d0e]">WAP</h3>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                A WAP se consolidou entre quem busca bom acabamento, maleta com acessórios prontos e preço acessível para tarefas residenciais.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                Leia nossa análise prática completa sobre se a{' '}
                <a href="/parafusadeira-wap-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                  parafusadeira WAP é boa
                </a>
                .
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-3">
              <h3 className="text-xl font-bold text-[#854d0e]">Vonder e Black+Decker</h3>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                Ambas oferecem boa disponibilidade nacional de peças e kits práticos de 12V para reparos domésticos e manutenções ocasionais.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                Para ver o desempenho dos modelos de entrada da marca nacional, confira se a{' '}
                <a href="/parafusadeira-vonder-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                  parafusadeira Vonder é boa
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
            Como Escolher a Melhor Parafusadeira
          </h2>

          <div className="space-y-8 prose prose-lg max-w-none text-gray-700">
            <div className="space-y-4">
              <p>
                Comprar ferramenta apenas pela aparência da maleta ou pela cor da carcaça costuma gerar prejuízo logo no primeiro serviço pesado.
              </p>
              <p>
                Avaliar como cada especificação técnica reage na madeira, no ferro e no concreto evita retrabalho e garante uma compra que acompanha seus projetos por anos.
              </p>
            </div>

            {/* Imagem Contextual Otimizada */}
            <div className="w-full flex justify-center my-8">
              <img
                src="/images/blog/melhor-parafusadeira/motor-brushless-parafusadeira.webp"
                alt="Detalhe interno de motor brushless em parafusadeira sem fio moderna"
                title="Motor sem escovas e componentes internos de potência"
                width={800}
                height={533}
                className="rounded-2xl shadow-sm border border-gray-100 max-w-full h-auto"
                loading="lazy"
              />
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                Tensão (Voltagem): 12V, 18V ou Cabo
              </h3>
              <p className="mb-4 leading-relaxed">
                A voltagem funciona como o termômetro direto da capacidade de trabalho da ferramenta.
              </p>
              <p className="mb-4 leading-relaxed">
                Modelos entre 3,6V e 4,8V atuam como chaves de fenda motorizadas para eletrônicos, tomadas e apertos bem leves.
              </p>
              <p className="mb-4 leading-relaxed">
                Para uso doméstico versátil e montagem de móveis, parafusadeiras de 12V entregam leveza e força na medida certa sem cansar o braço.
              </p>
              <p className="mb-4 leading-relaxed">
                Já para obras e materiais densos, a categoria de 18V ou 20V evita travamentos sob carga, enquanto versões com cabo mantêm autonomia infinita em bancada fixa.
              </p>
              <p className="leading-relaxed">
                Veja a comparação prática entre as duas voltagens mais buscadas em nosso artigo sobre{' '}
                <a href="/qual-a-melhor-parafusadeira-12v-ou-20v/" className="text-[#854d0e] font-semibold hover:underline">
                  parafusadeira 12V ou 20V
                </a>
                .
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                Torque (A Força de Aperto)
              </h3>
              <p className="mb-4 leading-relaxed">
                O torque define a força que o motor aplica para vencer a resistência da madeira ou do parafuso estrutural.
              </p>
              <p className="mb-4 leading-relaxed">
                Quando o equipamento engasga ao empurrar um parafuso longo em madeira maciça, insistir no gatilho força as engrenagens e aquece o induzido.
              </p>
              <p className="mb-4 leading-relaxed">
                Em chapas sensíveis como o MDF, regule o anel da embreagem nas posições mais baixas para o giro parar no ponto certo sem afundar a cabeça do parafuso.
              </p>
              <p className="leading-relaxed">
                Entenda como regular esse ajuste por material no guia de{' '}
                <a href="/qual-o-melhor-torque-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  torque para parafusadeira
                </a>
                .
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                Rotação (RPM)
              </h3>
              <p className="mb-4 leading-relaxed">
                A velocidade de giro medida em RPM separa um acabamento limpo de um parafuso com a fenda espanada.
              </p>
              <p className="mb-4 leading-relaxed">
                Para parafusar com controle, trabalhe em rotações baixas entre 200 e 400 RPM na primeira marcha da máquina.
              </p>
              <p className="leading-relaxed">
                Já perfurações em metal ou madeira pedem a segunda marcha acima de 1.000 RPM para que o corte da broca saia limpo sem queimar a ponta.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                Função Impacto: Para Furar Parede
              </h3>
              <p className="mb-4 leading-relaxed">
                Se você precisa instalar prateleiras, quadros ou suportes em alvenaria, o seletor com símbolo de martelo é obrigatório.
              </p>
              <p className="mb-4 leading-relaxed">
                Essa função aplica microbatidas mecânicas que esfarelam o tijolo e o concreto à medida que a broca avança.
              </p>
              <p className="mb-4 leading-relaxed">
                Nunca ative o impacto para furar madeira ou apertar parafusos, pois a vibração excessiva lasca a superfície e perde a precisão do encaixe.
              </p>
              <p className="leading-relaxed">
                Saiba exatamente como operar esse recurso no guia sobre{' '}
                <a href="/o-que-e-funcao-percutor-na-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  função percutor na parafusadeira
                </a>
                .
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                O Tamanho do Mandril
              </h3>
              <p className="mb-4 leading-relaxed">
                O mandril funciona como a garra frontal que segura brocas e adaptadores de bits alinhados ao centro do eixo.
              </p>
              <p className="mb-4 leading-relaxed">
                Na maioria dos reparos domésticos e montagens de marcenaria, o padrão de 3/8 de polegada (10 mm) atende com sobra.
              </p>
              <p className="mb-4 leading-relaxed">
                Para furos largos em alvenaria ou uso frequente de serra copo grande, prefira o mandril metálico de 1/2 polegada (13 mm) com aperto rápido manual.
              </p>
              <p className="leading-relaxed">
                Confira os detalhes práticos entre as duas medidas em{' '}
                <a href="/qual-o-melhor-mandril-1-2-ou-3-8/" className="text-[#854d0e] font-semibold hover:underline">
                  mandril 1/2 ou 3/8: qual é o melhor
                </a>
                .
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                Lanternas Embutidas
              </h3>
              <p className="mb-4 leading-relaxed">
                Um LED bem posicionado logo acima do gatilho faz muita diferença na montagem interna de guarda-roupas e cantos sombreados.
              </p>
              <p className="leading-relaxed">
                Enxergar a fenda do parafuso com clareza impede que o bit escorregue e risque a lâmina do móvel pronto.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                Baterias de Íon-Lítio
              </h3>
              <p className="mb-4 leading-relaxed">
                Dê preferência sempre a conjuntos com células de íon-lítio em vez de modelos antigos de níquel-cádmio.
              </p>
              <p className="mb-4 leading-relaxed">
                Elas não sofrem com efeito memória, mantêm a carga armazenada por meses na maleta e deixam a ferramenta bem mais leve na mão.
              </p>
              <p className="leading-relaxed">
                Veja como escolher e preservar a sua no guia de{' '}
                <a href="/melhor-bateria-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  melhor bateria para parafusadeira
                </a>
                .
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                Acessórios e Maletas
              </h3>
              <p className="mb-4 leading-relaxed">
                Escolher um conjunto que já traga maleta resistente e pontas imantadas reduz gastos extras logo nas primeiras semanas.
              </p>
              <p className="leading-relaxed">
                O suporte magnético segura o parafuso na ponta do bit para você trabalhar com uma mão livre segurando a peça.
              </p>
            </div>

            {/* Quadro Prático: Quando Vale a Pena vs. Quando Evitar */}
            <div className="grid md:grid-cols-2 gap-6 not-prose my-8">
              <div className="bg-green-50 p-6 rounded-2xl border border-green-200">
                <h3 className="text-lg font-bold text-green-900 mb-3">Quando Vale a Pena Investir Mais</h3>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Quando você fura concreto ou madeira maciça toda semana.</li>
                  <li>Quando precisa de duas baterias para não parar no meio do turno.</li>
                  <li>Quando busca motor brushless e mandril metálico de 13 mm.</li>
                </ul>
              </div>
              <div className="bg-amber-50 p-6 rounded-2xl border border-amber-200">
                <h3 className="text-lg font-bold text-amber-900 mb-3">Quando Evitar Modelos Pesados</h3>
                <ul className="space-y-2 text-amber-900 text-sm list-disc list-inside">
                  <li>Quando o foco é apenas montar móveis em apartamento e apertar dobradiças.</li>
                  <li>Quando você trabalha dentro de armários estreitos ou painéis elétricos.</li>
                  <li>Quando o uso ocorre poucas vezes por ano e uma 12V leve já resolve.</li>
                </ul>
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

            {/* Box de Destaque: Dica do Especialista */}
            <div className="my-8 p-6 bg-yellow-50 border-l-4 border-[#FFD700] rounded-r-xl shadow-sm text-gray-800 not-prose">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="text-[#854d0e] shrink-0" size={20} />
                <h3 className="text-lg font-bold text-[#713f12]">
                  Dica Prática do Especialista: Assistência e Ergonomia
                </h3>
              </div>
              <p className="text-base leading-relaxed font-medium text-gray-800 mb-3">
                Priorize marcas com assistência técnica acessível na sua região para encontrar baterias extras e peças de reposição sem dificuldade.
              </p>
              <p className="text-base leading-relaxed font-medium text-gray-800">
                Sempre confira também o equilíbrio de peso na palma da mão e se o carregador é bivolt antes de levar a máquina para a obra.
              </p>
            </div>

            {/* Lista Escaneável de Cuidados */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                Erros Comuns que Você Deve Evitar
              </h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Ativar a função impacto ao apertar parafusos em madeira ou móveis de MDF.</li>
                <li>Forçar o motor em madeira dura usando a segunda marcha (alta velocidade) em vez da primeira.</li>
                <li>Guardar baterias descarregadas por meses em locais úmidos ou sob sol direto.</li>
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
            Clique sobre as perguntas abaixo para ver respostas diretas e esclarecer suas dúvidas antes de escolher.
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
              Conclusão: Qual Parafusadeira Vale Mais a Pena?
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed">
              Ter a máquina certa nas mãos transforma tarefas demoradas em montagens rápidas e sem retrabalho.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Se a sua prioridade é o canteiro de obras e perfuração em alvenaria, uma máquina de 18V ou 20V com impacto como a Bosch GSB 185-LI ou a DeWalt DCD7781D2 entrega produtividade contínua.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Já para móveis delicados e reparos em casa, modelos leves de 12V garantem controle preciso no aperto sem machucar o punho nem gastar além do necessário.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};
export default MelhorParafusadeira;
