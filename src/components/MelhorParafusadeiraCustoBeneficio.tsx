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

export const MelhorParafusadeiraCustoBeneficio: React.FC = () => {
  const [quizResult, setQuizResult] = useState<'leve' | 'pesado' | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const featuredIds: ProductId[] = [
    "parafusadeira-wap-bpf-12k3",
    "parafusadeira-bosch-gsr-1000",
    "WAP K21 ID01",
    "Parafusadeira Furadeira Bosch GSB 120-LI.",
    "parafusadeira-vonder-pfv-012i",
    "parafusadeira-black-decker-ld12",
    "Parafusadeira EINHELL TE-CD 182 LI-I 2B",
    "Parafusadeira-The-Black-Tools-TB-21PX"
  ];

  const productMetadata: Record<string, { shortName: string; category: string; score: string; anchorId: string; thumbSrc: string; fullSrc: string }> = {
    "parafusadeira-wap-bpf-12k3": {
      shortName: "WAP BPF 12K3",
      category: "Kit completo / Reparos em casa",
      score: "9.4 / 10",
      anchorId: "parafusadeira-wap-bpf-12k3",
      thumbSrc: "/images/blog/melhor-parafusadeira/Parafusadeira WAP BPF 12K3-thumb.webp",
      fullSrc: "/images/blog/melhor-parafusadeira/Parafusadeira WAP BPF 12K3.webp"
    },
    "parafusadeira-bosch-gsr-1000": {
      shortName: "Bosch GSR 1000 Smart",
      category: "Ultraleve / Montagem de móveis",
      score: "9.3 / 10",
      anchorId: "parafusadeira-bosch-gsr-1000",
      thumbSrc: "/images/blog/melhor-parafusadeira/Parafusadeira Furadeira Bosch GSR 1000-thumb.webp",
      fullSrc: "/images/blog/melhor-parafusadeira/Parafusadeira Furadeira Bosch GSR 1000.webp"
    },
    "WAP K21 ID01": {
      shortName: "WAP K21 ID01",
      category: "60 Nm com impacto / Alvenaria",
      score: "9.5 / 10",
      anchorId: "wap-k21",
      thumbSrc: "/images/blog/melhor-parafusadeira/WAP K21 ID01.webp",
      fullSrc: "/images/blog/melhor-parafusadeira/WAP K21 ID01.webp"
    },
    "Parafusadeira Furadeira Bosch GSB 120-LI.": {
      shortName: "Bosch GSB 120-LI",
      category: "Compacta com impacto / Profissional",
      score: "9.6 / 10",
      anchorId: "bosch-gsb-120-li",
      thumbSrc: "/images/blog/1/Bosch ｜ Parafusadeira Furadeira 12 V ｜ GSB 120-LI.webp",
      fullSrc: "/images/blog/1/Bosch ｜ Parafusadeira Furadeira 12 V ｜ GSB 120-LI.webp"
    },
    "parafusadeira-vonder-pfv-012i": {
      shortName: "Vonder PFV 012I",
      category: "12V com impacto / Uso versátil",
      score: "9.1 / 10",
      anchorId: "vonder-pfv-120i",
      thumbSrc: "/images/blog/melhor-furadeira/ParafusadeiraFuradeira-de-Impacto-a-Bateria-12-V-PFV-120I-thumb.webp",
      fullSrc: "/images/blog/melhor-parafusadeira/Parafusadeira Furadeira Vonder Pfv 012i 12 V.webp"
    },
    "parafusadeira-black-decker-ld12": {
      shortName: "Black+Decker LD12SC",
      category: "Leve com kit de 30 peças",
      score: "9.0 / 10",
      anchorId: "black-decker-ld12sc",
      thumbSrc: "/images/blog/melhor-parafusadeira/Parafusadeira Furadeira Black & Decker LD12-thumb.webp",
      fullSrc: "/images/blog/melhor-parafusadeira/Parafusadeira Furadeira Black & Decker LD12.webp"
    },
    "Parafusadeira EINHELL TE-CD 182 LI-I 2B": {
      shortName: "Einhell TE-CD 18/2 Li",
      category: "18V / Ecossistema Power X-Change",
      score: "9.2 / 10",
      anchorId: "einhell-te-cd-18-2-li",
      thumbSrc: "/images/blog/1/Parafusadeira EINHELL TE-CD 182 LI-I 2B.webp",
      fullSrc: "/images/blog/1/Parafusadeira EINHELL TE-CD 182 LI-I 2B.webp"
    },
    "Parafusadeira-The-Black-Tools-TB-21PX": {
      shortName: "The Black Tools TB-21PX",
      category: "21V com 2 baterias e impacto",
      score: "8.9 / 10",
      anchorId: "the-black-tools",
      thumbSrc: "/images/blog/melhor-parafusadeira/Parafusadeira-The-Black-Tools-TB-21PX.webp",
      fullSrc: "/images/blog/melhor-parafusadeira/Parafusadeira-The-Black-Tools-TB-21PX.webp"
    }
  };

  const comparativeSpecs = [
    { model: "WAP BPF 12K3", voltage: "12V", torque: "17 Nm", impact: "Não", chuck: '3/8" (10 mm)', weight: "1,1 kg" },
    { model: "Bosch GSR 1000 Smart", voltage: "12V", torque: "15 Nm", impact: "Não", chuck: '1/4" (6 mm)', weight: "0,9 kg" },
    { model: "WAP K21 ID01", voltage: "21V", torque: "60 Nm", impact: "Sim", chuck: '1/2" (13 mm)', weight: "1,2 kg" },
    { model: "Bosch GSB 120-LI", voltage: "12V", torque: "30 Nm", impact: "Sim", chuck: '3/8" (10 mm)', weight: "1,1 kg" },
    { model: "Vonder PFV 012I", voltage: "12V", torque: "23 Nm", impact: "Sim", chuck: '3/8" (10 mm)', weight: "1,09 kg" },
    { model: "Black+Decker LD12SC", voltage: "12V", torque: "16 Nm", impact: "Não", chuck: '3/8" (10 mm)', weight: "0,85 kg" },
    { model: "Einhell TE-CD 18/2 Li", voltage: "18V", torque: "35 Nm", impact: "Não", chuck: '3/8" (10 mm)', weight: "1,4 kg" },
    { model: "The Black Tools TB-21PX", voltage: "21V", torque: "35 Nm", impact: "Sim", chuck: '3/8" (10 mm)', weight: "1,5 kg" }
  ];

  const faqData: { question: string; answer: React.ReactNode[] }[] = [
    {
      question: "Afinal, qual a diferença real na hora de usar 12V ou 20V/21V?",
      answer: [
        "A principal diferença aparece quando a parede endurece ou o parafuso exige mais torque em madeira maciça.",
        "Máquinas de 12V priorizam leveza e conforto para montar móveis o dia inteiro sem cansar o pulso.",
        "Modelos de 18V a 21V entram quando você precisa furar alvenaria ou metal grosso sem que o motor perca giro.",
        <>
          Veja o comparativo técnico completo no guia sobre <a href="/qual-a-melhor-parafusadeira-12v-ou-20v/" className="text-[#854d0e] hover:underline font-semibold">parafusadeira 12V ou 20V</a>.
        </>
      ]
    },
    {
      question: "Vale a pena comprar parafusadeira com fio para ter em casa?",
      answer: [
        "Se você trabalha em bancada fixa de marcenaria sem tirar a ferramenta do lugar, o cabo elétrico entrega força constante por um preço menor.",
        "Por outro lado, para reparos espalhados pelos cômodos da casa, puxar extensão atrasa o serviço e limita cantos apertados dentro de armários.",
        "Hoje a autonomia das células de íon-lítio compensa muito mais para uso residencial e montagens rápidas."
      ]
    },
    {
      question: "O que faz uma parafusadeira custo-benefício chegar perto da linha profissional?",
      answer: [
        "Engrenagens metálicas internas, mandril firme sem folgas e placa eletrônica que protege a bateria contra sobrecarga térmica fazem toda a diferença.",
        "Modelos de categoria superior também adotam motores brushless sem escovas de carvão, que geram menos atrito e aproveitam melhor cada carga.",
        <>
          Entenda como funciona essa tecnologia no artigo sobre <a href="/o-que-e-uma-parafusadeira-brushless/" className="text-[#854d0e] hover:underline font-semibold">o que é uma parafusadeira brushless</a>.
        </>
      ]
    },
    {
      question: "Qual a diferença entre parafusadeira comum e modelo com função impacto?",
      answer: [
        "A versão comum gira apenas no eixo rotativo, sendo mais leve e ideal para MDF, plástico e madeira sem vibrações extras.",
        "Já a função impacto adiciona microbatidas frontais que permitem usar broca de vídea para furar tijolo e alvenaria leve sem queimar o motor.",
        <>
          Confira também os detalhes entre os dois equipamentos no guia sobre <a href="/qual-a-diferenca-entre-parafusadeira-e-furadeira/" className="text-[#854d0e] hover:underline font-semibold">qual a diferença entre parafusadeira e furadeira</a>.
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
            src="/images/blog/melhor-parafusadeira-custo-beneficio/melhor-parafusadeira-custo-beneficio.webp"
            alt="Seleção de parafusadeiras com melhor custo-benefício alinhadas na bancada de testes"
            title="Comparativo das melhores parafusadeiras custo-benefício"
            width={800}
            height={533}
            className="w-full h-full object-cover opacity-20 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 via-[#1a1a1a]/95 to-[#1a1a1a]"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-5xl font-black mb-6 leading-tight text-white tracking-tight">
            8 Melhores Parafusadeira Custo-Benefício 2026: <br />
            <span className="text-[#FFD700]">Bosch, WAP ou Outra?</span>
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
            Pagar barato numa parafusadeira sem embreagem real costuma custar o dobro quando a bateria morre no meio da montagem ou o gatilho trava na segunda dobradiça.
          </p>
          <p>
            Por outro lado, quem faz reparos em casa e monta móveis ocasionais não precisa desembolsar o valor de uma linha industrial de 20V.
          </p>
          <p>
            Para acertar na melhor parafusadeira custo-benefício, reunimos oito modelos que equilibram torque firme, boa pegada e acessórios úteis sem cobrar caro demais.
          </p>
          <p>
            Se você quiser comparar também modelos topo de linha com foco profissional pesado, confira depois nosso ranking com a{' '}
            <a href="/melhor-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
              melhor parafusadeira
            </a>{' '}
            de cada categoria.
          </p>
        </div>

        {/* ===================================================================
            3. SIMULADOR RÁPIDO DE ESCOLHA (1 Clique)
            =================================================================== */}
        <div className="my-8 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
          <div className="flex items-center gap-3 mb-4">
            <HelpCircle className="text-[#FFD700] w-6 h-6 animate-pulse shrink-0" />
            <h2 className="text-xl font-bold">Simulador Rápido: Qual opção combina com o seu uso?</h2>
          </div>
          <p className="text-gray-300 text-sm mb-4">
            Escolha o cenário que mais se parece com o seu dia a dia para ir direto à recomendação:
          </p>

          <div className="grid sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setQuizResult('leve')}
              className={`py-3 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center ${
                quizResult === 'leve'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Reparos em Casa e Móveis (12V)</span>
              <ArrowRight size={18} />
            </button>

            <button
              type="button"
              onClick={() => setQuizResult('pesado')}
              className={`py-3 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center ${
                quizResult === 'pesado'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Parede, Alvenaria e Força Bruta</span>
              <ArrowRight size={18} />
            </button>
          </div>

          {quizResult && (
            <div className="mt-6 p-4 bg-gray-800/80 border border-gray-700 rounded-xl">
              {quizResult === 'leve' ? (
                <p className="text-sm leading-relaxed text-gray-200">
                  🎯 Recomendação Direta: Modelos de 12V como a{' '}
                  <a href="#parafusadeira-wap-bpf-12k3" className="text-[#FFD700] underline font-bold">
                    WAP BPF 12K3
                  </a>{' '}
                  (que já vem com maleta completa) ou a leve{' '}
                  <a href="#parafusadeira-bosch-gsr-1000" className="text-[#FFD700] underline font-bold">
                    Bosch GSR 1000 Smart
                  </a>{' '}
                  resolvem montagens e reparos sem cansar o pulso.
                </p>
              ) : (
                <p className="text-sm leading-relaxed text-gray-200">
                  🎯 Recomendação Direta: Se você quer impacto para furar parede gastando menos, olhe a{' '}
                  <a href="#wap-k21" className="text-[#FFD700] underline font-bold">
                    WAP K21 ID01
                  </a>{' '}
                  (60 Nm) ou a compacta profissional{' '}
                  <a href="#bosch-gsb-120-li" className="text-[#FFD700] underline font-bold">
                    Bosch GSB 120-LI
                  </a>
                  .
                </p>
              )}
            </div>
          )}
        </div>

        {/* ===================================================================
            4. VITRINE MISTA COM TABELA RESUMO (3 colunas no mobile, sem scroll)
            =================================================================== */}
        <div className="mb-12 max-w-[850px] mx-auto bg-white p-3 rounded-2xl sm:p-6 border border-gray-200 shadow-sm">
          <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-4 text-center">
            📊 Comparativo Rápido na Bancada
          </h2>
          <div className="space-y-3 text-gray-600 text-sm sm:text-base mb-6 max-w-2xl mx-auto text-center">
            <p>
              Organizamos abaixo os oito modelos que entregam melhor retorno pelo preço cobrado em cada perfil de serviço.
            </p>
          </div>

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

        {/* Tabela Comparativa de Especificações Reais (Information Gain) */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4">
            Especificações Comparadas na Bancada
          </h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            Compare rapidamente a voltagem, o torque máximo, o tamanho do mandril e a presença de impacto entre os oito modelos analisados antes de ler os testes individuais.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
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
            5. ANÁLISE INDIVIDUAL DOS 8 MODELOS
            =================================================================== */}
        <div className="space-y-16">
          <h2 className="text-3xl font-extrabold text-[#1a1a1a] border-b-4 border-[#FFD700] pb-2 mt-16 flex items-center gap-2">
            Análise Detalhada dos 8 Modelos Selecionados
          </h2>

          {/* 1. WAP BPF 12K3 */}
          <section id="parafusadeira-wap-bpf-12k3" className="scroll-mt-24 pt-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Parafusadeira WAP BPF 12K3
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src={productMetadata["parafusadeira-wap-bpf-12k3"].fullSrc}
                alt="Parafusadeira WAP BPF 12K3 12V com maleta completa e kit de acessórios"
                title="Parafusadeira WAP BPF 12K3"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p>
                A WAP BPF 12K3 assume o topo em custo-benefício porque já sai da caixa com uma maleta organizada de brocas e bits prontos para uso imediato.
              </p>
              <p>
                Enquanto modelos de entrada de marcas mais caras entregam apenas a máquina avulsa, essa opção resolve quase todos os reparos domésticos gastando muito menos.
              </p>
              <p>
                Seu mandril de aperto rápido de 10 mm junto do torque de 17 Nm em 18 níveis oferece controle seguro para montar móveis sem espanar o MDF.
              </p>
              <p>
                O ponto fraco fica no carregador que leva entre 3 e 5 horas e na falta de impacto para paredes duras, detalhes aceitáveis pela proposta acessível.
              </p>
              <p>
                Veja mais detalhes sobre durabilidade e comportamento prático no teste dedicado de{' '}
                <a href="/parafusadeira-wap-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                  parafusadeira WAP é boa
                </a>
                .
              </p>
            </div>

            <AffiliateCard id="parafusadeira-wap-bpf-12k3" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Maleta com kit completo de brocas e bits inclusa.</li>
                  <li>Empunhadura Soft Grip confortável e peso baixo de 1,1 kg.</li>
                  <li>Controle de torque em 18 posições para móveis delicados.</li>
                  <li>Preço de entrada muito competitivo com garantia de 12 meses.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Recarga lenta entre 3 e 5 horas.</li>
                  <li>Sem função impacto para perfurar alvenaria densa.</li>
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
                    <td className="px-4 py-3 text-gray-600">Adequada para reparos leves com controle de embreagem em 18 níveis.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Desempenho em Furação</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">7.0 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Fura bem madeira macia e plástico, mas não vence concreto sem impacto.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Custo-Benefício e Acessórios</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.8 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Pacote muito completo pronto para usar gastando pouco.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 2. Bosch GSR 1000 Smart */}
          <section id="parafusadeira-bosch-gsr-1000" className="scroll-mt-24 pt-8 border-t border-gray-100">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Parafusadeira Furadeira Bosch GSR 1000
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src={productMetadata["parafusadeira-bosch-gsr-1000"].fullSrc}
                alt="Parafusadeira compacta Bosch GSR 1000 Smart de 12V com LED e carregador rápido"
                title="Parafusadeira Furadeira Bosch GSR 1000"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p>
                Para quem busca confiabilidade construtiva em um chassi mínimo de apenas 0,9 kg, a Bosch GSR 1000 Smart se destaca logo no primeiro aperto.
              </p>
              <p>
                O gatilho com resposta eletrônica sensível evita exagerar na pressão ao parafusar dobradiças e corrediças em chapas finas de MDF.
              </p>
              <p>
                Ela entrega autonomia para centenas de parafusos por carga e recarrega por completo em cerca de 1 hora com boa iluminação LED frontal.
              </p>
              <p>
                O limite fica no mandril de 6 mm que restringe brocas grossas, sendo um modelo pensado para montagem e furos leves em madeira.
              </p>
              <p>
                Confira a análise completa na prática em nosso review da{' '}
                <a href="/parafusadeira-bosch-gsr-1000-smart-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                  Bosch GSR 1000 Smart
                </a>
                .
              </p>
            </div>

            <AffiliateCard id="parafusadeira-bosch-gsr-1000" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Extremamente leve e ergonômica com apenas 0,9 kg.</li>
                  <li>Alta autonomia de bateria para até 600 parafusamentos.</li>
                  <li>Carregamento rápido completo em cerca de 1 hora.</li>
                  <li>Acabamento robusto e suporte oficial da linha Bosch.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Mandril de 6 mm limita brocas convencionais maiores.</li>
                  <li>Sem impacto para perfuração em alvenaria.</li>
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
                    <td className="px-4 py-3 font-semibold">Controle de Parafusamento</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">8.8 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Torque suave que protege parafusos pequenos em móveis planejados.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Ergonomia e Peso</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.8 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Compacta para nichos de armários com empunhadura muito firme.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Autonomia e Recarga</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.0 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Bateria integrada confiável que carrega rápido em 1 hora.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 3. WAP K21 ID01 */}
          <section id="wap-k21" className="scroll-mt-24 pt-8 border-t border-gray-100">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              WAP K21 ID01
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src={productMetadata["WAP K21 ID01"].fullSrc}
                alt="Parafusadeira e furadeira de impacto WAP K21 ID01 21V com mandril metálico de 13 mm"
                title="WAP K21 ID01"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p>
                Quando o trabalho exige não só montar móveis, mas também furar paredes e madeiras densas sem perder rotação, a WAP K21 ID01 entra forte na disputa.
              </p>
              <p>
                Ela entrega 60 Nm de torque aliados ao modo de impacto, garantindo força suficiente para vencer tijolo e alvenaria residencial sem forçar o braço.
              </p>
              <p>
                O mandril metálico de 13 mm aceita brocas mais grossas com ótima trava, enquanto o sistema de 21V é compatível com outras ferramentas da linha K21.
              </p>
              <p>
                Por ser mais robusta, o peso sobe para 1,2 kg e a recarga padrão exige planejamento se você pretende trabalhar o dia todo sem bateria reserva.
              </p>
            </div>

            <AffiliateCard id="WAP K21 ID01" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Torque elevado de 60 Nm por valor muito competitivo.</li>
                  <li>Mandril metálico de 13 mm (1/2 polegada) robusto.</li>
                  <li>Função impacto eficiente para furos em alvenaria.</li>
                  <li>Bateria compartilhada com a linha WAP K21.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Tempo de recarga longo no carregador simples.</li>
                  <li>Requer bateria extra se for usada o dia inteiro em obra.</li>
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
                    <td className="px-4 py-3 font-semibold">Força Bruta e Torque</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.6 / 10</td>
                    <td className="px-4 py-3 text-gray-600">60 Nm reais que empurram parafusos estruturais em madeira dura com folga.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Desempenho em Alvenaria</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.5 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Impacto firme junto ao mandril de 13 mm para tijolos e paredes comuns.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Custo-Benefício</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.2 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Entrega potência alta cobrando bem abaixo de linhas industriais premium.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Ponto Estratégico 1 do Banner do Meio (Após os 3 primeiros modelos) */}
          <BunnerDoMeio />

          {/* 4. Bosch GSB 120-LI */}
          <section id="bosch-gsb-120-li" className="scroll-mt-24 pt-8 border-t border-gray-100">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Bosch ｜ Parafusadeira Furadeira 12 V ｜ GSB 120-LI
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src={productMetadata["Parafusadeira Furadeira Bosch GSB 120-LI."].fullSrc}
                alt="Parafusadeira e furadeira de impacto profissional Bosch GSB 120-LI 12V"
                title="Bosch ｜ Parafusadeira Furadeira 12 V ｜ GSB 120-LI"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p>
                A Bosch GSB 120-LI atende quem precisa cruzar a linha do uso eventual e ganhar produtividade diária com precisão profissional num corpo de 12V.
              </p>
              <p>
                Seus 30 Nm de torque são bem escalonados em duas marchas mecânicas, permitindo alternar entre furos com impacto na parede e apertos delicados em móveis finos.
              </p>
              <p>
                O sistema eletrônico ECP protege as células contra superaquecimento e descarga excessiva, prolongando bastante a vida útil do conjunto.
              </p>
              <p>
                Medindo cerca de 17 cm de comprimento, ela alcança facilmente cantos apertados onde máquinas de 18V ou 20V acabam batendo nas laterais.
              </p>
            </div>

            <AffiliateCard id="Parafusadeira Furadeira Bosch GSB 120-LI." />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Duas marchas mecânicas com 30 Nm bem controlados.</li>
                  <li>Sistema eletrônico ECP de proteção das células de lítio.</li>
                  <li>Tamanho compacto ideal para montagens internas.</li>
                  <li>Função impacto integrada em máquina de 12V.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Preço maior que opções domésticas simples de entrada.</li>
                  <li>Não acompanha grande quantidade de bits na versão padrão.</li>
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
                    <td className="px-4 py-3 font-semibold">Força e Precisão</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.2 / 10</td>
                    <td className="px-4 py-3 text-gray-600">30 Nm muito bem aproveitados com excelente embreagem nas duas marchas.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Ergonomia e Compactação</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.6 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Apenas 17 cm de comprimento facilitando acesso dentro de nichos e gavetas.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Autonomia e Proteção</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.3 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Gerenciamento ECP preserva a bateria mesmo em dias quentes na oficina.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 5. Vonder PFV 012I */}
          <section id="vonder-pfv-120i" className="scroll-mt-24 pt-8 border-t border-gray-100">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Parafusadeira Furadeira Vonder Pfv 012i 12 V
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src={productMetadata["parafusadeira-vonder-pfv-012i"].fullSrc}
                alt="Parafusadeira e furadeira com impacto Vonder PFV 012I 12V com maleta e acessórios"
                title="Parafusadeira Furadeira Vonder Pfv 012i 12 V"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p>
                A Vonder PFV 012I é uma alternativa equilibrada para quem faz questão da função impacto em alvenaria leve gastando pouco em uma máquina de 12V.
              </p>
              <p>
                Atingindo até 1.400 RPM com torque de 23 Nm e fonte bivolt automática, ela fura tijolo comum, madeira e chapas finas sem complicação.
              </p>
              <p>
                A maleta vem bem servida com 6 brocas de aço rápido, 6 pontas variadas e soquete magnético, além de luz LED frontal no chassi de 1,09 kg.
              </p>
              <p>
                Sua bateria de 1,3 Ah exige até 5 horas para recarga completa, por isso é recomendada para uso residencial e instalações ocasionais.
              </p>
              <p>
                Confira os testes completos de resistência no review dedicado sobre se a{' '}
                <a href="/parafusadeira-vonder-pfv-012-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                  parafusadeira Vonder PFV 012 é boa
                </a>
                .
              </p>
            </div>

            <AffiliateCard id="parafusadeira-vonder-pfv-012i" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Função impacto embutida útil para tijolo e reboco.</li>
                  <li>Maleta organizada com brocas, bits e soquete inclusos.</li>
                  <li>Mandril de aperto rápido prático e peso leve (1,09 kg).</li>
                  <li>Gatilho com controle variável de rotação.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Carregamento demorado na faixa de 5 horas.</li>
                  <li>Não substitui martelete ou máquina pesada em concreto denso.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 6. Black+Decker LD12SC */}
          <section id="black-decker-ld12sc" className="scroll-mt-24 pt-8 border-t border-gray-100">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Parafusadeira Furadeira Black &amp; Decker LD12
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src={productMetadata["parafusadeira-black-decker-ld12"].fullSrc}
                alt="Parafusadeira e furadeira Black+Decker LD12SC 12V com 30 acessórios"
                title="Parafusadeira Furadeira Black & Decker LD12"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p>
                Com peso próximo de 854 gramas, a Black+Decker LD12SC é uma das máquinas mais leves da categoria para reparos simples sem fadiga no braço.
              </p>
              <p>
                Ela traz um pacote com 30 acessórios dentro da maleta, evitando ter de procurar ponteira certa quando chega um móvel desmontado.
              </p>
              <p>
                O indicador luminoso do nível de carga ajuda a não ficar parado no meio do aperto, enquanto a rotação de 900 RPM facilita o controle em madeira fina.
              </p>
              <p>
                Por não contar com modo de impacto e ter 16 Nm de torque, mantenha seu uso focado em madeira, drywall e pequenos ajustes em casa.
              </p>
            </div>

            <AffiliateCard id="parafusadeira-black-decker-ld12" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Kit completo com 30 acessórios de fábrica.</li>
                  <li>Peso muito baixo que evita cansaço em instalações altas.</li>
                  <li>Indicador de carga visível direto no corpo da máquina.</li>
                  <li>Marca tradicional com ampla assistência técnica nacional.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Rotação de 900 RPM limitada para furos mais rápidos.</li>
                  <li>Sem impacto, inadequada para paredes de concreto.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 7. Einhell TE-CD 18/2 Li */}
          <section id="einhell-te-cd-18-2-li" className="scroll-mt-24 pt-8 border-t border-gray-100">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Parafusadeira EINHELL TE-CD 182 LI-I 2B
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src={productMetadata["Parafusadeira EINHELL TE-CD 182 LI-I 2B"].fullSrc}
                alt="Parafusadeira Einhell TE-CD 18/2 Li 18V do sistema Power X-Change"
                title="Parafusadeira EINHELL TE-CD 182 LI-I 2B"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p>
                A Einhell TE-CD 18/2 Li se destaca pelo ecossistema Power X-Change, permitindo usar a mesma bateria de 18V em diversas outras ferramentas da marca.
              </p>
              <p>
                Com 35 Nm de torque gerenciados por 21 ajustes de embreagem mecânica, ela entrega aperto firme em madeira espessa sem trincar peças finas.
              </p>
              <p>
                O acabamento em Soft Grip traz ótima firmeza no punho, embora o conjunto de 18V seja ligeiramente mais pesado que modelos compactos de 12V.
              </p>
              <p>
                É uma ótima porta de entrada para quem planeja montar uma oficina caseira bem estruturada usando baterias intercambiáveis ao longo do tempo.
              </p>
            </div>

            <AffiliateCard id="Parafusadeira EINHELL TE-CD 182 LI-I 2B" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Bateria compatível com toda a linha 18V Power X-Change.</li>
                  <li>Torque de 35 Nm bem regulado em 21 níveis de embreagem.</li>
                  <li>Construção sólida com empunhadura emborrachada macia.</li>
                  <li>Ótima estabilidade para madeira espessa e chapas metálicas.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Corpo mais pesado que modelos residenciais de 12V.</li>
                  <li>Sem mecanismo de impacto neste conjunto específico.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 8. The Black Tools TB-21PX */}
          <section id="the-black-tools" className="scroll-mt-24 pt-8 border-t border-gray-100">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Parafusadeira-The-Black-Tools-TB-21PX
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src={productMetadata["Parafusadeira-The-Black-Tools-TB-21PX"].fullSrc}
                alt="Parafusadeira de impacto The Black Tools TB-21PX 21V com duas baterias e extensor flexível"
                title="Parafusadeira-The-Black-Tools-TB-21PX"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p>
                A The Black Tools TB-21PX aposta em um pacote completo de 21V com duas baterias inclusas para quem quer resolver imprevistos sem parar na metade.
              </p>
              <p>
                Com torque de 35 Nm e função impacto, ela vence madeira maciça e furos pontuais em paredes comuns com mais facilidade que modelos de 12V.
              </p>
              <p>
                O kit se destaca por incluir um eixo extensor flexível, facilitando apertar parafusos escondidos em quinas estreitas de gabinetes.
              </p>
              <p>
                O acabamento plástico é mais simples e o peso de 1,5 kg cansa um pouco mais no uso longo, mas o custo pelo conjunto com duas baterias chama atenção.
              </p>
            </div>

            <AffiliateCard id="Parafusadeira-The-Black-Tools-TB-21PX" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Acompanha duas baterias de 21V na maleta.</li>
                  <li>Possui função impacto e torque de 35 Nm.</li>
                  <li>Kit completo com conector flexível para cantos difíceis.</li>
                  <li>Bom pacote de acessórios pelo preço cobrado.</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Peso de 1,5 kg cansa mais em serviços demorados.</li>
                  <li>Acabamento e mandril mais simples que marcas profissionais.</li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        {/* ===================================================================
            6. BANNER DE CROSS-SELL (3 CARDS ESCOLHIDOS APÓS OS 8 MODELOS)
            =================================================================== */}
        <div className="my-16 p-8 bg-gray-50 border border-gray-200 rounded-2xl shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <ShoppingBag className="text-[#854d0e] w-7 h-7 shrink-0" />
            <h3 className="text-2xl font-bold text-[#1a1a1a]">
              Complete sua Caixa de Ferramentas Sem Gastar Demais
            </h3>
          </div>
          <div className="space-y-4 text-gray-600 mb-6 text-base">
            <p>
              Mesmo a melhor parafusadeira perde rendimento quando trabalha com pontas moles que espanam na primeira força ou brocas cegas.
            </p>
            <p>
              Para não ficar parado na loja de ferragens no domingo, vale reforçar o estoque com um bom{' '}
              <a href="/melhor-bits-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                jogo de bits para parafusadeira
              </a>{' '}
              ou um{' '}
              <a href="/melhor-jogo-de-brocas/" className="text-[#854d0e] font-semibold hover:underline">
                kit variado de brocas
              </a>
              .
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-5 rounded-xl border border-gray-200 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <span className="text-xs font-bold bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 py-1 px-3 rounded-full uppercase tracking-wider mb-3 inline-block">
                  Kit Completo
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
                  {crossSellProducts["kit-brocas-bits"].name}
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  Maleta organizada com 103 peças para furar madeira, metal e parede além de pontas variadas para móveis.
                </p>
              </div>
              <a
                href={crossSellProducts["kit-brocas-bits"].link}
                target="_blank"
                rel="noopener noreferrer sponsored nofollow"
                aria-label={`Ver preço de ${crossSellProducts["kit-brocas-bits"].name}`}
                className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-center font-bold text-sm py-2.5 px-4 rounded-lg block mt-4 transition-all no-underline shadow-sm"
              >
                VER PREÇO
              </a>
            </div>

            <div className="bg-white p-5 rounded-xl border border-gray-200 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <span className="text-xs font-bold bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 py-1 px-3 rounded-full uppercase tracking-wider mb-3 inline-block">
                  Precisão
                </span>
                <div className="h-44 w-full flex items-center justify-center p-3 mb-4 bg-gray-50 rounded-lg border border-gray-100 overflow-hidden">
                  <img
                    src={crossSellProducts["jogo-bits-25"].image}
                    alt="Jogo de bits Mini X-Line Bosch 25 peças com suporte magnético"
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <h4 className="text-lg font-bold text-[#1a1a1a] mb-2">
                  {crossSellProducts["jogo-bits-25"].name}
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  Conjunto compacto com suporte magnético universal que evita que o parafuso caia da ponteira durante o aperto.
                </p>
              </div>
              <a
                href={crossSellProducts["jogo-bits-25"].link}
                target="_blank"
                rel="noopener noreferrer sponsored nofollow"
                aria-label={`Ver preço de ${crossSellProducts["jogo-bits-25"].name}`}
                className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-center font-bold text-sm py-2.5 px-4 rounded-lg block mt-4 transition-all no-underline shadow-sm"
              >
                VER PREÇO
              </a>
            </div>

            <div className="bg-white p-5 rounded-xl border border-gray-200 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <span className="text-xs font-bold bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 py-1 px-3 rounded-full uppercase tracking-wider mb-3 inline-block">
                  Proteção
                </span>
                <div className="h-44 w-full flex items-center justify-center p-3 mb-4 bg-gray-50 rounded-lg border border-gray-100 overflow-hidden">
                  <img
                    src={crossSellProducts["kit-epi"].image}
                    alt="Óculos de proteção antiembaçante para furação e parafusamento"
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <h4 className="text-lg font-bold text-[#1a1a1a] mb-2">
                  {crossSellProducts["kit-epi"].name}
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  Protege os olhos contra lascas de madeira, pó de gesso e fragmentos metálicos sem embaçar a visão.
                </p>
              </div>
              <a
                href={crossSellProducts["kit-epi"].link}
                target="_blank"
                rel="noopener noreferrer sponsored nofollow"
                aria-label={`Ver preço de ${crossSellProducts["kit-epi"].name}`}
                className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-center font-bold text-sm py-2.5 px-4 rounded-lg block mt-4 transition-all no-underline shadow-sm"
              >
                VER PREÇO
              </a>
            </div>
          </div>
        </div>

        {/* ===================================================================
            7. SEÇÕES EDUCATIVAS / GUIA DE COMPRA (RASCUNHO REESCRITO)
            =================================================================== */}
        <section className="mt-20 pt-12 border-t border-gray-200">
          <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6">
            Por Que Investir em uma Boa Parafusadeira?
          </h2>
          <div className="space-y-4 prose prose-lg max-w-none text-gray-700">
            <p>
              Comprar uma ferramenta descartável parece vantagem até o gatilho travar ou a bateria morrer no meio da montagem de um guarda-roupa.
            </p>
            <p>
              Máquinas confiáveis trazem embreagem de torque real, protegendo chapas de MDF contra furos varados e parafusos espanados.
            </p>
            <p>
              Na prática, uma parafusadeira bem escolhida se paga logo nos primeiros consertos em casa ao evitar gastos com mão de obra terceirizada.
            </p>
          </div>
        </section>

        <section className="mt-16 pt-12 border-t border-gray-200">
          <h2 className="text-3xl font-bold text-[#1a1a1a] mb-8">
            Como Escolher a Melhor Parafusadeira Sem Errar
          </h2>

          <div className="space-y-8 prose prose-lg max-w-none text-gray-700">
            <div className="space-y-4">
              <p>
                Acertar na compra vai além de olhar o adesivo da marca ou escolher o estojo maior na vitrine.
              </p>
              <p>
                Cruzar a força do motor com o material que você enfrenta em casa evita tanto gastar demais quanto travar o eixo na primeira bucha.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                A Potência do Motor (Voltagem)
              </h3>
              <p className="mb-4 leading-relaxed">
                A voltagem funciona como o termômetro direto da capacidade de trabalho da ferramenta.
              </p>
              <p className="mb-4 leading-relaxed">
                Para montar móveis e apertar dobradiças, a linha de{' '}
                <a href="/melhor-parafusadeira-12v/" className="text-[#854d0e] font-semibold hover:underline">
                  parafusadeiras 12V
                </a>{' '}
                entrega agilidade com peso baixo que não cansa o pulso.
              </p>
              <p className="leading-relaxed">
                Já se o serviço incluir perfurações em alvenaria ou metais espessos, subir para 18V ou 21V evita paradas por falta de torque.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                Rotação por Minuto (A Velocidade)
              </h3>
              <p className="mb-4 leading-relaxed">
                A velocidade em RPM define o controle na hora de apertar ou perfurar cada superfície.
              </p>
              <p className="mb-4 leading-relaxed">
                Giro baixo oferece precisão para não espanar parafusos no MDF, enquanto rotações altas aceleram o corte de brocas na madeira e no metal.
              </p>
              <p className="leading-relaxed">
                Dê preferência sempre a modelos com gatilho de velocidade variável para dosar a aceleração diretamente no dedo.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                A Pegada Ergonômica
              </h3>
              <p className="mb-4 leading-relaxed">
                Uma máquina desbalanceada cansa o punho e o ombro depois de meia hora de montagem contínua.
              </p>
              <p className="leading-relaxed">
                Empunhadura emborrachada em Soft Grip junto de boa distribuição de peso entre bateria e mandril dá firmeza e reduz a vibração na mão.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                Kit de Acessórios: A Cereja do Bolo
              </h3>
              <div className="w-full flex justify-center my-6">
                <img
                  src="/images/blog/1/Kit de Acessórios.webp"
                  alt="Maleta com kit completo de brocas, bits e adaptadores para parafusadeira"
                  title="Kit completo de acessórios para agilizar montagens"
                  width={800}
                  height={533}
                  className="rounded-2xl shadow-sm border border-gray-100 max-w-full h-auto"
                  loading="lazy"
                />
              </div>
              <p className="mb-4 leading-relaxed">
                Comprar a máquina pura e depois correr atrás de brocas e pontas avulsas quase sempre encarece o projeto no final.
              </p>
              <p className="leading-relaxed">
                Luz de LED acima do gatilho e extensor flexível na maleta economizam tempo valioso em cantos escuros e fundos de armários.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                Carcaça e Durabilidade
              </h3>
              <p className="mb-4 leading-relaxed">
                Toda ferramenta sofre quedas eventuais na bancada, por isso carcaças com polímeros reforçados e boa ventilação fazem diferença real.
              </p>
              <p className="leading-relaxed">
                Verifique também se o encaixe da bateria fica bem travado sem folgas que possam faiscar ou desgastar os contatos elétricos.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-16 pt-12 border-t border-gray-200">
          <h2 className="text-3xl font-bold text-[#1a1a1a] mb-8">
            Tipos de Parafusadeira: Qual é o Seu Nível?
          </h2>

          <div className="space-y-8 prose prose-lg max-w-none text-gray-700">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                Parafusadeira Comum (Sem Impacto)
              </h3>
              <p className="mb-4 leading-relaxed">
                Focada apenas no giro limpo com controle de torque, ela elimina vibrações extras e mantém o peso bem reduzido.
              </p>
              <p className="leading-relaxed">
                É a escolha certa para montar móveis de MDF, instalar dobradiças e fazer ajustes delicados sem marcar o material.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                Parafusadeira com Função Impacto
              </h3>
              <p className="mb-4 leading-relaxed">
                Soma pequenos golpes axiais ao giro para ajudar a broca de vídea a romper tijolo e alvenaria leve sem fritar o motor.
              </p>
              <p className="leading-relaxed">
                Se você quer entender melhor quando vale investir nesse recurso, veja o guia sobre{' '}
                <a href="/o-que-e-parafusadeira-de-impacto/" className="text-[#854d0e] font-semibold hover:underline">
                  o que é parafusadeira de impacto
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        <section className="mt-16 pt-12 border-t border-gray-200">
          <h2 className="text-3xl font-bold text-[#1a1a1a] mb-8">
            O Coração da Máquina: A Bateria
          </h2>

          <div className="space-y-8 prose prose-lg max-w-none text-gray-700">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                O Domínio do Íon de Lítio
              </h3>
              <p className="mb-4 leading-relaxed">
                Baterias de íon-lítio eliminaram o antigo efeito memória e permitem recarregar a máquina pela metade sem perder capacidade útil.
              </p>
              <p className="leading-relaxed">
                Para uso eventual, pacotes de 1,3 Ah a 1,5 Ah atendem bem, enquanto rotinas intensas pedem baterias de 2,0 Ah ou mais, como explicamos em{' '}
                <a href="/melhor-bateria-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  melhor bateria para parafusadeira
                </a>
                .
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                Como Evitar a Desgaste Prematuro da Bateria
              </h3>
              <p className="mb-4 leading-relaxed">
                Deixar a ferramenta dentro do porta-malas quente ou sob sol direto acelera a degradação química das células de lítio.
              </p>
              <p className="leading-relaxed">
                Quando for guardar a máquina parada por semanas, mantenha cerca de metade da carga em local seco e arejado.
              </p>
            </div>

            {/* Quadro Prático: Quando Escolher 12V vs. 18V/21V */}
            <div className="grid md:grid-cols-2 gap-6 not-prose my-8">
              <div className="bg-green-50 p-6 rounded-2xl border border-green-200">
                <h3 className="text-lg font-bold text-green-900 mb-3">Quando Vale a Pena Ficar nos 12V</h3>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Quando a prioridade é leveza para montar armários e prateleiras em casa.</li>
                  <li>Quando você trabalha dentro de gavetas ou nichos estreitos.</li>
                  <li>Quando o orçamento é enxuto e os furos são em madeira ou tijolo leve.</li>
                </ul>
              </div>
              <div className="bg-amber-50 p-6 rounded-2xl border border-amber-200">
                <h3 className="text-lg font-bold text-amber-900 mb-3">Quando Subir para 18V ou 21V</h3>
                <ul className="space-y-2 text-amber-900 text-sm list-disc list-inside">
                  <li>Quando há furos frequentes em alvenaria firme com brocas maiores.</li>
                  <li>Quando você aperta parafusos longos em madeira maciça.</li>
                  <li>Quando quer compatibilidade com outras ferramentas sem fio da linha.</li>
                </ul>
              </div>
            </div>

            {/* Avatar Circular do Autor (Reforço E-E-A-T) */}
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
                  Dica Prática do Especialista: Cuidado com a Bateria
                </h3>
              </div>
              <p className="text-base leading-relaxed font-medium text-gray-800 mb-3">
                Nunca force a parafusadeira até a bateria zerar por completo e desligar sozinha no meio do aperto.
              </p>
              <p className="text-base leading-relaxed font-medium text-gray-800">
                Assim que perceber queda clara de força, leve a bateria para o carregador para preservar os ciclos úteis das células.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                Manutenção Preventiva e Erros Comuns a Evitar
              </h3>
              <p className="mb-4 leading-relaxed">
                Depois de furar parede, passe um pincel seco nas entradas de ventilação e nas castanhas do mandril para impedir que o pó abrasivo entre nas engrenagens.
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Aplicar solventes fortes sobre a borracha da empunhadura.</li>
                <li>Deixar contatos elétricos da bateria oxidados ou cheios de serragem.</li>
                <li>Usar ajuste de torque máximo ao fixar dobradiças em MDF fino.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Ponto Estratégico 2 do Banner do Meio (Antes do FAQ) */}
        <BunnerDoMeio />

        {/* ===================================================================
            8. PERGUNTAS FREQUENTES (FAQ EM ACORDEÃO EXPANSÍVEL)
            =================================================================== */}
        <section className="mt-16 bg-white p-6 md:p-8 rounded-2xl border border-gray-200 shadow-sm">
          <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4 text-center">
            Tirando as Dúvidas Rápidas (FAQ)
          </h2>
          <p className="text-gray-600 text-center mb-8 max-w-2xl mx-auto">
            Clique sobre as perguntas abaixo para ver respostas diretas e fechar sua escolha sem insegurança.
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
            9. CONCLUSÃO DE ALTO CONTRASTE (VEREDITO DIRETO)
            =================================================================== */}
        <section className="mt-16 bg-[#1a1a1a] text-white p-8 md:p-12 rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#FFD700] opacity-10 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#FFD700] opacity-10 rounded-full blur-3xl -ml-32 -mb-32"></div>

          <div className="relative z-10 space-y-4">
            <h2 className="text-3xl font-black mb-6 text-[#FFD700] tracking-tight">
              Veredito: Qual Levar para Casa?
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed">
              A melhor parafusadeira custo-benefício é aquela que atende a sua rotina real sem cobrar por força que você nunca vai usar nem travar na primeira parede.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Para quem quer um kit completo pronto para montar móveis e resolver reparos no lar gastando pouco, a WAP BPF 12K3 e a Bosch GSR 1000 Smart entregam excelente retorno.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Já se o foco envolver alvenaria recorrente e mais torque, vale escolher a força bruta da WAP K21 ID01 ou a precisão profissional compacta da Bosch GSB 120-LI.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};
export default MelhorParafusadeiraCustoBeneficio;
