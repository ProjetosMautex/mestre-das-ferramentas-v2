import React, { useState } from 'react';
import { BunnerDoMeio as BannerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

const Check = ({ size = 20, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const AlertTriangle = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path>
    <line x1="12" y1="9" x2="12" y2="13"></line>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
  </svg>
);

const Wrench = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
  </svg>
);

const ChevronDown = ({ size = 20, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
);

const ChevronUp = ({ size = 20, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="18 15 12 9 6 15"></polyline>
  </svg>
);

const ShieldAlert = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    <line x1="12" y1="8" x2="12" y2="12"></line>
    <line x1="12" y1="16" x2="12.01" y2="16"></line>
  </svg>
);

const Lightbulb = ({ size = 28, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path>
    <path d="M9 18h6"></path>
    <path d="M10 22h4"></path>
  </svg>
);

export const QualADiferencaEntreFuradeiraDeImpactoEMartelete: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const toolComparisonRows = [
    {
      criterion: "Perfil de Operação",
      impactDrill: "Leve a intermediária",
      rotaryHammer: "Intermediária a pesada"
    },
    {
      criterion: "Mecanismo de Impacto",
      impactDrill: "Leve por vibração de catracas serrilhadas",
      rotaryHammer: "Golpe direto por pistão eletropneumático"
    },
    {
      criterion: "Superfícies Compatíveis",
      impactDrill: "Alvenaria comum, tijolo, madeira e metal",
      rotaryHammer: "Concreto denso, vigas, lajes e demolição pontual"
    },
    {
      criterion: "Sistema de Encaixe",
      impactDrill: "Mandril tradicional de três castanhas",
      rotaryHammer: "Engate rápido SDS-plus ou SDS-max"
    },
    {
      criterion: "Peso e Investimento",
      impactDrill: "Mais leve, compacta e acessível",
      rotaryHammer: "Mais robusta, pesada e de custo maior"
    }
  ];

  const applicationGuideRows = [
    {
      task: "Montagem de prateleiras em alvenaria comum",
      recommended: "Furadeira de impacto"
    },
    {
      task: "Furos fundos e em série em concreto estrutural",
      recommended: "Martelete"
    },
    {
      task: "Perfuração de chapas metálicas, ferro e madeira",
      recommended: "Furadeira de impacto (com modo martelo desligado)"
    },
    {
      task: "Abertura de rasgos, remoção de piso e quebra de vigas",
      recommended: "Martelete"
    },
    {
      task: "Reparos domésticos esporádicos em apartamento",
      recommended: "Furadeira de impacto"
    }
  ];

  const faqData: { question: string; answer: React.ReactNode[] }[] = [
    {
      question: "Posso usar brocas comuns de mandril no martelete SDS-plus?",
      answer: [
        "Diretamente no encaixe SDS-plus não é possível prender broca de haste lisa, porque o sistema precisa das ranhuras laterais para travar e deslizar com o golpe do pistão.",
        "Adaptadores de mandril existem apenas para furos leves sem impacto em madeira ou metal; ativar a percussão com adaptador comum pode quebrar a peça na hora."
      ]
    },
    {
      question: "A furadeira de impacto consegue furar laje ou viga de concreto armado?",
      answer: [
        "Em um furo pequeno isolado até vence com paciência e broca de vídea nova, mas em concreto estrutural muito duro ela aquece rápido e exige bastante força no braço.",
        "Quando há vários furos de 8 mm, 10 mm ou 12 mm em vigas, o martelete eletropneumático faz o serviço em poucos segundos sem cansar o operador."
      ]
    },
    {
      question: "O martelete rotativo também fura madeira e metal ou serve apenas para concreto?",
      answer: [
        "Vários marteletes permitem desligar o impacto e acoplar um adaptador de mandril para furos simples ocasionais em madeira ou aço.",
        "Contudo, pelo peso maior e pela rotação mais baixa em relação à furadeira comum, ele continua menos prático para marcenaria delicada."
      ]
    },
    {
      question: "Todo martelete tem a função rompedor para arrancar azulejos e quebrar piso?",
      answer: [
        "Não são todos: os modelos básicos de duas funções oferecem apenas giro simples e giro com impacto para perfuração.",
        "Para usar ponteiro e talhadeira parados sem rotação na remoção de pisos ou rasgos em parede, confira na ficha técnica se o martelete conta com seletor de três modos (rotação, perfuração com impacto e rompimento)."
      ]
    }
  ];

  return (
    <div className="font-sans bg-white text-[#1a1a1a]">
      {/* 1. HERO SECTION */}
      <div className="relative bg-[#1a1a1a] text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blog/melhor-parafusadeira-custo-beneficio/qual-a-diferenca-entre-furadeira-de-impacto-e-martelete_.webp"
            alt="Furadeira de impacto e martelete rotativo posicionados lado a lado para comparação técnica"
            title="Diferença Entre Furadeira de Impacto e Martelete"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-25 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black mb-6 leading-tight uppercase tracking-tighter">
            Catraca Mecânica vs. Pistão Eletropneumático:
            <span className="block text-[#FFD700]">Diferença Entre Furadeira de Impacto e Martelete</span>
          </h1>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-gray-300 text-sm">
            <div className="flex items-center gap-2">
              <span>Por</span>
              <a
                href="/author/andre-carvalho/"
                className="flex items-center gap-3 hover:text-[#FFD700] transition-colors font-bold group bg-white/5 pr-4 rounded-full border border-white/10"
              >
                <img
                  src="/images/autores/andre-carvalho-small.webp"
                  alt=""
                  aria-hidden="true"
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full border-2 border-[#FFD700] group-hover:scale-105 transition-transform"
                />
                <span>André Carvalho</span>
              </a>
            </div>
            <span className="hidden sm:inline text-gray-500">•</span>
            <span className="text-gray-400">Especialista em Ferramentas</span>
          </div>
        </div>
      </div>

      {/* Conteúdo Centralizado */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 2. INTRODUÇÃO DIDÁTICA */}
        <section className="space-y-6 prose prose-lg max-w-none text-gray-700 mb-12">
          <p className="lead text-xl md:text-2xl font-medium text-gray-800 border-l-4 border-[#FFD700] pl-6 py-2">
            Quando você apoia uma furadeira de impacto contra uma viga de concreto armado e a broca patina esquentando sem avançar, o limite não está no operador — falta a energia de golpe de um pistão pneumático.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            A diferença entre furadeira de impacto e martelete começa na engenharia interna e no tipo de resistência que cada equipamento suporta sem forçar o motor.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            A furadeira de impacto atende reparos domésticos em madeira, metal, tijolo e alvenaria leve com mais agilidade e menor peso nas mãos.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            O martelete nasce focado em concreto denso, lajes e demolições pontuais, entregando impacto direto sem exigir pressão pesada do braço.
          </p>

          <div className="w-full flex justify-center my-8">
            <img
              src="/images/blog/melhor-parafusadeira-custo-beneficio/qual-a-diferenca-entre-furadeira-de-impacto-e-martelete_.webp"
              alt="Comparativo entre furadeira de impacto residencial e martelete eletropneumático de obra"
              title="Furadeira de impacto e martelete lado a lado"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-100 max-w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
        </section>

        {/* 3. MECANISMO INTERNO E TABELAS COMPARATIVAS */}
        <section className="mb-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Como Funciona Cada Mecanismo e Comparação Direta
          </h2>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none mb-8">
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Na furadeira convencional com impacto, um par de engrenagens serrilhadas vibra o mandril axialmente conforme você pressiona a máquina contra a parede — entenda os detalhes em{' '}
              <a href="/como-funciona-furadeira-de-impacto/" className="text-[#854d0e] font-semibold hover:underline">
                como funciona a furadeira de impacto
              </a>
              .
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Já no martelete eletropneumático, um pistão comprime ar dentro do cilindro e impulsiona o percussor direto na traseira da broca, multiplicando a força de impacto por joules.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Por isso, enquanto a furadeira exige força contínua de avanço na alvenaria, o martelete perfura o concreto quase apenas pelo próprio peso e cadência do pistão.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-8">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#1a1a1a] text-white">
                  <th className="p-4 font-bold">Critério de Comparação</th>
                  <th className="p-4 font-bold">Furadeira de Impacto</th>
                  <th className="p-4 font-bold">Martelete Rotativo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {toolComparisonRows.map((row, index) => (
                  <tr key={index} className="hover:bg-yellow-50/40 transition-colors">
                    <td className="p-4 font-bold text-[#1a1a1a]">{row.criterion}</td>
                    <td className="p-4 text-gray-700">{row.impactDrill}</td>
                    <td className="p-4 text-gray-700">{row.rotaryHammer}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#1a1a1a] text-white">
                  <th className="p-4 font-bold">Aplicação Prática</th>
                  <th className="p-4 font-bold">Equipamento Recomendado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {applicationGuideRows.map((row, index) => (
                  <tr key={index} className="hover:bg-yellow-50/40 transition-colors">
                    <td className="p-4 font-semibold text-[#1a1a1a]">{row.task}</td>
                    <td className="p-4 text-gray-700">{row.recommended}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. CHECKLIST TÉCNICO DE ESCOLHA */}
        <section className="mb-12 bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-[#FFD700] text-[#1a1a1a] p-2.5 rounded-xl">
              <Wrench size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-[#1a1a1a] uppercase tracking-tight">
                O Que Conferir Antes de Escolher Entre as Duas
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Analise esses quatro pontos práticos para não comprar equipamento fraco demais nem pesado sem necessidade:
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Dureza Real do Material</span>
                <span className="text-xs text-gray-600">Tijolo e reboco aceitam furadeira de impacto; vigas e lajes estruturais pedem pistão de martelete.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Encaixe SDS-Plus vs. Mandril Comum</span>
                <span className="text-xs text-gray-600">
                  Marteletes usam haste estriada SDS-plus que evita patinar — confira os padrões em{' '}
                  <a href="/o-que-sao-as-brocas-sds-e-hss-e-qual-e-a-diferenca-entre-elas/" className="text-[#854d0e] hover:underline font-semibold">
                    brocas SDS e HSS
                  </a>
                  .
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Necessidade de Rompimento</span>
                <span className="text-xs text-gray-600">Só o martelete com função talhadeira remove azulejos, reboco antigo ou abre canaletas em alvenaria.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Versatilidade em Madeira e Ferro</span>
                <span className="text-xs text-gray-600">Para móveis, chapas finas e pequenas fixações em casa, a furadeira de impacto é bem mais leve e prática.</span>
              </div>
            </div>
          </div>
        </section>

        {/* 5. BANNER DO MEIO */}
        <div className="my-12 flex justify-center">
          <BannerDoMeio />
        </div>

        {/* 6. DETALHAMENTO PRÁTICO EM 4 TÓPICOS NUMERADOS */}
        <div className="space-y-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Quando Usar Cada Ferramenta e Como Combinar Acessórios
          </h2>

          {/* TÓPICO 1 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                1
              </span>
              Quando Acionar a Função Martelo na Furadeira de Impacto
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Ligue a chave de impacto apenas quando for perfurar parede de alvenaria, reboco ou tijolo comum para colocar buchas e suportes — confira os passos em{' '}
                <a href="/como-furar-parede-com-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  como furar parede com furadeira
                </a>
                .
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Sempre que alternar para madeira, alumínio, ferro ou azulejos delicados, volte o seletor para o modo de rotação pura descrito em{' '}
                <a href="/furadeira-com-ou-sem-impacto/" className="text-[#854d0e] font-semibold hover:underline">
                  furadeira com ou sem impacto
                </a>{' '}
                para não lascar nem rachar a superfície.
              </p>
            </div>
          </section>

          {/* TÓPICO 2 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                2
              </span>
              Quando o Martelete Eletropneumático Se Torna Indispensável
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                O martelete é insubstituível em concreto armado, colunas, lajes espessas e séries longas de furação onde uma furadeira comum queimaria o motor pelo esforço prolongado.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Modelos de três funções ainda permitem travar o giro e operar no modo rompimento com talhadeira para retirar revestimentos antigos ou abrir rasgos de conduíte — veja mais sobre concreto rígido em{' '}
                <a href="/como-furar-parede-de-concreto-com-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  como furar parede de concreto
                </a>
                .
              </p>
            </div>

            <div className="w-full flex justify-center my-6">
              <img
                src="/images/blog/2/como usar martelete.webp"
                alt="Operador utilizando martelete eletropneumático com as duas mãos e EPIs em estrutura de concreto"
                title="Martelete eletropneumático operando em concreto denso"
                width={800}
                height={533}
                className="rounded-2xl shadow-sm border border-gray-100 max-w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
          </section>

          {/* TÓPICO 3 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                3
              </span>
              SDS-Plus e Mandril Comum: A Broca Precisa Combinar
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Enquanto o mandril tradicional usa três garras para segurar hastes cilíndricas de ferro ou madeira, o encaixe SDS-plus trava pelas estrias longitudinais para transferir o golpe do pistão sem escorregar.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Nunca force brocas incompatíveis nem acione impacto pesado em adaptadores comuns de mandril, pois o choque pode partir a haste e soltar fragmentos na hora.
              </p>
            </div>
          </section>

          {/* TÓPICO 4 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                4
              </span>
              Como Escolher na Obra e o Limite das Máquinas Híbridas
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Existem furadeiras reforçadas chamadas híbridas que resolvem bem tijolos firmes, mas não substituem o pistão pneumático de um martelete legítimo quando a obra exige furos repetidos em vigas estruturais.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Cruze sua frequência de trabalho com a dureza das paredes: para casa e manutenção geral escolha furadeira de impacto leve; para obra pesada contínua invista em martelete dedicado.
              </p>
            </div>

            <div className="w-full flex justify-center my-6">
              <img
                src="/images/blog/melhor-parafusadeira-custo-beneficio/Como-escolher-entre-furadeira-e-martelete.webp"
                alt="Guia visual para decidir entre furadeira de impacto e martelete conforme o material da obra"
                title="Como escolher entre furadeira e martelete"
                width={800}
                height={533}
                className="rounded-2xl shadow-sm border border-gray-100 max-w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
          </section>
        </div>

        {/* 7. BOX DE ALERTA DE SEGURANÇA */}
        <section className="mt-14 bg-amber-50 border-l-4 border-amber-500 p-6 sm:p-8 rounded-r-2xl shadow-sm">
          <div className="flex items-start gap-4">
            <div className="text-amber-600 shrink-0 mt-1">
              <ShieldAlert size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-amber-900 mb-2 uppercase tracking-wide">
                Cuidados Obrigatórios Antes de Ligar na Parede
              </h3>
              <div className="space-y-3 text-sm text-amber-950 font-medium">
                <p className="leading-relaxed">
                  Consulte sempre o manual da máquina e mapeie a passagem de eletrodutos e canos hidráulicos antes de perfurar ou romper alvenaria.
                </p>
                <p className="leading-relaxed">
                  Use óculos de proteção, protetor auricular, máscara contra poeira mineral e segure sempre a empunhadura auxiliar com as duas mãos para conter o tranco se a broca agarrar em ferragem.
                </p>
                <p className="leading-relaxed">
                  Desconecte o plugue ou a bateria antes de encaixar brocas ou talhadeiras e revise todas as boas práticas em{' '}
                  <a href="/seguranca-com-furadeira/" className="text-[#854d0e] hover:underline font-semibold">
                    segurança com furadeira
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. ERROS COMUNS E COMO EVITÁ-LOS */}
        <section className="mt-14">
          <h2 className="text-2xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Erros Frequentes na Escolha e Uso vs. Prática Recomendada
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-red-50 p-6 rounded-2xl border border-red-200">
              <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
                <AlertTriangle size={20} className="text-red-600" /> O que NÃO Fazer
              </h4>
              <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                <li>Forçar furadeira doméstica em vigas de concreto armado até derreter o porta-escovas.</li>
                <li>Tentar romper piso ou abrir rasgos em tijolo usando broca comum em modo impacto.</li>
                <li>Usar martelete em madeira fina ou chapa metálica esperando precisão de bancada.</li>
                <li>Trocar broca SDS-plus quente com a mão nua ou com a máquina ainda plugada na tomada.</li>
              </ul>
            </div>

            <div className="bg-green-50 p-6 rounded-2xl border border-green-200">
              <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2 text-base">
                <Check size={20} className="text-green-700" /> Prática Recomendada
              </h4>
              <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                <li>Reservar a furadeira de impacto para reparos domésticos, madeira, aço e alvenaria leve.</li>
                <li>Partir para o martelete SDS-plus sempre que enfrentar concreto estrutural ou demolição leve.</li>
                <li>Deixar o pistão do martelete bater sem jogar o peso do corpo contra o punho.</li>
                <li>Limpar poeira do encaixe SDS e aplicar leve graxa própria na haste ao montar a broca.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 9. ORIENTAÇÃO SOBRE HÍBRIDAS E MANUTENÇÃO */}
        <section className="mt-14">
          <h2 className="text-2xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Vale a Pena Comprar Modelos Híbridos ou Equipamento Dedicado?
          </h2>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Para quem instala prateleiras, varões e suportes ocasionais em casa, uma furadeira de impacto robusta já cobre quase todas as demandas com peso confortável.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Em obras frequentes, reformas de banheiro ou fixações estruturais em concreto maciço, comprar um martelete SDS-plus dedicado sai mais barato a médio prazo do que queimar duas furadeiras comuns.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Qualquer uma das opções dura muito mais quando você limpa as entradas de ar e guarda as brocas limpas após o término do serviço.
            </p>
          </div>
        </section>

        {/* 10. PERGUNTAS FREQUENTES */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">
            Perguntas Frequentes sobre Furadeira de Impacto e Martelete
          </h2>

          <div className="space-y-4">
            {faqData.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm transition-all"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-5 text-left font-bold text-gray-900 flex justify-between items-center gap-4 hover:bg-gray-50 transition-colors"
                  >
                    <span className="text-base sm:text-lg">{faq.question}</span>
                    <span className="text-[#854d0e] shrink-0">
                      {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </span>
                  </button>

                  {openFaq === index && (
                    <div className="px-6 pb-6 pt-2 text-gray-700 text-sm leading-relaxed border-t border-gray-100 bg-gray-50/50 space-y-3">
                      {faq.answer.map((p, pIndex) => (
                        <p key={pIndex} className="leading-relaxed">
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

        {/* 11. CONSIDERAÇÕES FINAIS */}
        <section className="mt-16 pt-12 border-t-4 border-[#FFD700]">
          <div className="bg-[#1a1a1a] p-8 sm:p-12 rounded-3xl text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-yellow-300 via-[#FFD700] to-amber-500"></div>

            <h2 className="text-2xl sm:text-3xl font-black text-white mb-6 uppercase tracking-tight">
              A Ferramenta Certa para Cada Resistência de Obra
            </h2>

            <div className="prose prose-lg text-gray-300 max-w-none mx-auto font-medium space-y-4 text-sm sm:text-base">
              <p className="leading-relaxed">
                Furadeira de impacto e martelete não competem pelo mesmo trabalho: a primeira vence pela leveza em reparos variados e alvenaria leve, enquanto o segundo domina concreto armado e demolições pontuais.
              </p>
              <p className="leading-relaxed">
                Respeitar o limite de cada mecanismo e combinar corretamente mandril comum ou SDS-plus preserva brocas, evita trancos no punho e impede desgaste precoce do motor.
              </p>
              <p className="leading-relaxed">
                Use sempre os EPIs adequados, verifique tubulações ocultas e execute suas perfurações com controle e segurança.
              </p>
            </div>
          </div>
        </section>

        {/* 12. DICA DE OURO DA OFICINA */}
        <div className="mt-12 bg-yellow-50 border-l-4 border-[#FFD700] p-6 sm:p-8 rounded-r-2xl shadow-sm flex flex-col sm:flex-row gap-5 items-start">
          <div className="bg-yellow-100 p-3 rounded-full text-[#854d0e] shrink-0 hidden sm:block">
            <Lightbulb size={32} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#713f12] mb-2">
              Dica de Ouro da Oficina
            </h3>
            <div className="space-y-3 text-gray-800 text-sm leading-relaxed">
              <p className="leading-relaxed">
                Se você estiver furando uma viga com furadeira de impacto e notar que após quinze segundos a broca de vídea nova quase não entrou na parede, pare antes de empurrar com o peso do corpo.
              </p>
              <p className="leading-relaxed">
                Esse sinal mostra concreto estrutural denso além do alcance da catraca mecânica, onde partir logo para um martelete SDS-plus evita queimar a furadeira e economiza tempo.
              </p>
            </div>
          </div>
        </div>
      </div>

      <ExitIntentPopup />
    </div>
  );
};

export default QualADiferencaEntreFuradeiraDeImpactoEMartelete;
