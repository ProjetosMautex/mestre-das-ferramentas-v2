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

export const ComoSaberQualBrocaUsarNaFuradeira: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const drillBitMatrixRows = [
    {
      material: "Parede de Tijolo e Reboco",
      bitType: "Broca de Vídea (Alvenaria) ou Multimaterial",
      visualCue: "Aleta ou pastilha saliente soldada na ponta",
      drillMode: "Modo impacto ligado em rotação moderada"
    },
    {
      material: "Concreto Maciço e Lajes",
      bitType: "Vídea Reforçada ou SDS-Plus / SDS-Max",
      visualCue: "Ponta larga de carboneto e sulcos largos na haste",
      drillMode: "Impacto intenso ou martelete conforme encaixe"
    },
    {
      material: "Madeira, MDF e Compensado",
      bitType: "Três Pontas, Chata, Serpentina ou Forstner",
      visualCue: "Pino central bem agudo com espora dupla cortante",
      drillMode: "Apenas rotação (impacto desligado)"
    },
    {
      material: "Aço, Alumínio e Ferro",
      bitType: "Aço Rápido (HSS), Titânio, Cobalto ou Escalonada",
      visualCue: "Cone contínuo afiado sem abas soldadas na ponta",
      drillMode: "Rotação baixa sem impacto e óleo de corte"
    },
    {
      material: "Vidro, Azulejo e Porcelanato",
      bitType: "Ponta de Lança ou Diamantada",
      visualCue: "Ponta triangular achatada ou coroa diamantada",
      drillMode: "Sem impacto, giro lento e refrigeração a água"
    },
    {
      material: "Furos Largos (Tubos e Dutos)",
      bitType: "Serra Copo (Aço Carbono ou Bimetálica)",
      visualCue: "Copo cilíndrico dentado com broca guia central",
      drillMode: "Sem impacto e giro constante controlado"
    }
  ];

  const faqData: { question: string; answer: React.ReactNode[] }[] = [
    {
      question: "Como diferenciar visualmente uma broca para parede de uma broca para metal?",
      answer: [
        "Olhe diretamente para os últimos dois milímetros da ponta da broca antes de prender no mandril.",
        "A broca de parede possui uma pastilha soldada em formato de seta com ombros ligeiramente mais largos que a espiral, enquanto a de metal (HSS) termina em cone liso e cortante sem nenhuma aleta."
      ]
    },
    {
      question: "Posso usar broca de aço rápido (HSS) para furar madeira ou parede?",
      answer: [
        "Na madeira macia a broca de aço rápido até fura em emergências, mas não tem a ponta guia central para travar no lugar e pode lascar a borda do MDF.",
        "Já na parede ou concreto ela nunca deve ser usada porque o reboco destrói o corte metálico em poucos segundos sem conseguir abrir o furo."
      ]
    },
    {
      question: "Qual diâmetro de broca usar para buchas comuns de parede?",
      answer: [
        "A medida da broca deve acompanhar exatamente o número gravado na bucha plástica, geralmente 6 mm, 8 mm ou 10 mm em suportes domésticos.",
        <>
          Veja a relação completa entre peso suportado, bucha e diâmetro no guia sobre{' '}
          <a href="/que-broca-e-bucha-eu-uso-na-parede/" className="text-[#854d0e] hover:underline font-semibold">
            que broca e bucha usar na parede
          </a>
          .
        </>
      ]
    },
    {
      question: "Quando vale a pena comprar um jogo de brocas fechado em vez de peças avulsas?",
      answer: [
        "Quem faz reparos variados entre armários, paredes e suportes metálicos economiza bastante levando um estojo organizado com medidas de 3 mm a 10 mm.",
        <>
          Confira o que avaliar em ligas e estojos antes da compra no comparativo de{' '}
          <a href="/melhor-jogo-de-brocas/" className="text-[#854d0e] hover:underline font-semibold">
            melhor jogo de brocas
          </a>
          .
        </>
      ]
    }
  ];

  return (
    <div className="font-sans bg-white text-[#1a1a1a]">
      {/* 1. HERO SECTION */}
      <div className="relative bg-[#1a1a1a] text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blog/melhor-parafusadeira-custo-beneficio/como-saber-qual-broca-usar-na-furadeira.webp"
            alt="Seleção de brocas para madeira, metal, concreto e vidro organizadas junto à furadeira"
            title="Como Saber Qual Broca Usar na Furadeira"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-25 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black mb-6 leading-tight uppercase tracking-tighter">
            Identificação de Brocas por Material:
            <span className="block text-[#FFD700]">Como Saber Qual Broca Usar na Furadeira Sem Errar</span>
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
            Pegar a primeira broca brilhante da caixa e tentar furar parede de alvenaria, ferro ou porcelanato com a ponta errada queima o aço, entorta o furo e força o motor em poucos segundos.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Cada superfície possui dureza, fibra ou fragilidade própria que exige uma geometria específica de corte na extremidade do acessório.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Sabendo identificar rapidamente a ponta da broca e o formato da haste, você escolhe a peça certa de primeira mesmo quando os rótulos da maleta já apagaram.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Além do material perfurado, o diâmetro do furo e o limite de abertura do mandril determinam até onde sua furadeira trabalha com segurança.
          </p>

          <div className="w-full flex justify-center my-8">
            <img
              src="/images/blog/melhor-parafusadeira-custo-beneficio/como-saber-qual-broca-usar-na-furadeira.webp"
              alt="Comparativo prático de brocas diferentes para parede, madeira, concreto e aço"
              title="Escolha da broca certa conforme o material"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-100 max-w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
        </section>

        {/* 3. DIAGNÓSTICO VISUAL + TABELA COMPARATIVA */}
        <section className="mb-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Como Identificar Cada Broca Pela Ponta e Tabela de Materiais
          </h2>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none mb-8">
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Para não confundir acessórios parecidos fora da embalagem, observe dois pontos na peça: o formato dos últimos milímetros da ponta e o padrão da haste traseira.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Paredes e concreto usam pastilhas duras soldadas na ponta, madeira usa agulha central de guia e metais trazem ângulo cônico contínuo em espiral fechada.
            </p>
          </div>

          <div className="w-full flex justify-center my-8">
            <img
              src="/images/blog/1/Conhecendo a Ponta da Broca.webp"
              alt="Detalhe visual mostrando a diferença entre pontas de brocas para madeira, metal e alvenaria"
              title="Conhecendo a ponta de cada tipo de broca"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-100 max-w-full h-auto object-cover"
              loading="lazy"
            />
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#1a1a1a] text-white">
                  <th className="p-4 font-bold">Superfície</th>
                  <th className="p-4 font-bold">Broca Indicada</th>
                  <th className="p-4 font-bold">Sinal Visual na Ponta</th>
                  <th className="p-4 font-bold">Ajuste da Furadeira</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {drillBitMatrixRows.map((row, index) => (
                  <tr key={index} className="hover:bg-yellow-50/40 transition-colors">
                    <td className="p-4 font-bold text-[#1a1a1a]">{row.material}</td>
                    <td className="p-4 text-gray-700">{row.bitType}</td>
                    <td className="p-4 text-gray-700">{row.visualCue}</td>
                    <td className="p-4 text-gray-700">{row.drillMode}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. TAMANHOS E CAPACIDADE DO MANDRIL */}
        <section className="mb-12 bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-[#FFD700] text-[#1a1a1a] p-2.5 rounded-xl">
              <Wrench size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-[#1a1a1a] uppercase tracking-tight">
                Tamanhos de Broca e Limite do Mandril
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Escolha o diâmetro conforme a carga da fixação e o encaixe disponível na máquina:
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Brocas Pequenas (1 mm a 3 mm)</span>
                <span className="text-xs text-gray-600">Indicadas para furos-guia finos, pregos pequenos e dobradiças delicadas em madeira.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Brocas Médias (4 mm a 8 mm)</span>
                <span className="text-xs text-gray-600">Cobertura padrão para buchas domésticas de prateleiras, madeira e chapas metálicas leves.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Brocas Grandes (Acima de 10 mm)</span>
                <span className="text-xs text-gray-600">Voltadas a suportes pesados, chumbadores estruturais e perfurações em vigas ou chapas grossas.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Abertura do Mandril (10, 13 ou 16 mm)</span>
                <span className="text-xs text-gray-600">Verifique se sua máquina aceita hastes de 3/8, 1/2 ou 5/8 polegada antes de comprar a broca.</span>
              </div>
            </div>
          </div>
        </section>

        {/* 5. BANNER DO MEIO */}
        <div className="my-12 flex justify-center">
          <BannerDoMeio />
        </div>

        {/* 6. OS 6 TIPOS PRINCIPAIS DE BROCA */}
        <div className="space-y-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Os 6 Tipos de Broca e Para Que Serve Cada Um
          </h2>

          {/* TIPO 1 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                1
              </span>
              Broca para Parede e Alvenaria (Vídea e Multimaterial)
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Conhecida popularmente como{' '}
                <a href="/o-que-e-broca-de-videa/" className="text-[#854d0e] font-semibold hover:underline">
                  broca de vídea
                </a>
                , ela traz uma pastilha de carboneto de tungstênio na ponta para quebrar reboco, bloco cerâmico e tijolo sem arredondar rápido.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Os canais helicoidais ao longo do corpo expulsam o pó solto de alvenaria conforme a furadeira avança no modo impacto.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Também existem versões multimaterial muito úteis quando você precisa atravessar azulejo ou drywall e alcançar a parede logo atrás sem trocar de acessório no meio do furo.
              </p>
            </div>
          </section>

          {/* TIPO 2 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                2
              </span>
              Broca para Madeira (Três Pontas, Chata, Serpentina e Forstner)
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A broca três pontas é a mais versátil em MDF, compensado e pinus porque seu pino central crava no ponto marcado enquanto as duas esporas externas cortam a fibra sem lascar a borda.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para furos largos e profundos em vigas ou madeiras maciças entram a broca chata e a serpentina; já em copo de dobradiça de armário a broca Forstner garante fundo plano e diâmetro exato.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Quando precisar embutir a cabeça cônica de um parafuso rente à tábua, finalize o furo com uma broca escariadora e confira os cuidados em{' '}
                <a href="/como-furar-madeira-com-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  como furar madeira com parafusadeira
                </a>
                .
              </p>
            </div>
          </section>

          {/* TIPO 3 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                3
              </span>
              Broca para Concreto (Vídea Pesada, SDS-Plus e SDS-Max)
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Em pilares, vigas e lajes de concreto estrutural, a broca comum de haste lisa pode patinar no mandril se a máquina não for de encaixe rápido industrial.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para marteletes rotativos entram as brocas de encaixe SDS-Plus em equipamentos leves até 4 kg e SDS-Max em máquinas maiores para ancoragens pesadas.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Entenda todas as diferenças de haste e aplicação entre os padrões no guia de{' '}
                <a href="/o-que-sao-as-brocas-sds-e-hss-e-qual-e-a-diferenca-entre-elas/" className="text-[#854d0e] font-semibold hover:underline">
                  brocas SDS e HSS
                </a>
                .
              </p>
            </div>
          </section>

          {/* TIPO 4 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                4
              </span>
              Broca para Metal (Aço Rápido HSS, Titânio, Cobalto e Escalonada)
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                As brocas de aço rápido (HSS) suportam atrito em alumínio, ferro e chapas metálicas leves mantendo o corte firme sem perder a têmpera logo nas primeiras rotações.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Versões com banho de nitreto de titânio duram mais tempo em uso recorrente, ligas com cobalto encaram aço inoxidável duro e brocas escalonadas abrem vários diâmetros em chapas finas sem trocar a peça.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para não queimar a ponta nem travar na chapa, trabalhe em velocidade reduzida e aplique óleo lubrificante conforme o passo a passo de{' '}
                <a href="/como-furar-ferro-com-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  como furar ferro com furadeira
                </a>
                .
              </p>
            </div>
          </section>

          {/* TIPO 5 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                5
              </span>
              Broca para Vidro e Cerâmica (Ponta de Lança ou Diamantada)
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Materiais vítreos e esmaltados não toleram pancada: a perfuração funciona por desgaste lento com ponta de lança de carboneto ou coroa com grãos de diamante.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Use sempre rotação baixa, pressão leve e água constante sobre o ponto para resfriar o corte e impedir trincas térmicas; confira os cuidados práticos em{' '}
                <a href="/como-furar-vidro-com-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  como furar vidro com furadeira
                </a>
                .
              </p>
            </div>
          </section>

          {/* TIPO 6 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                6
              </span>
              Serra Copo para Furos Grandes em Tubulações e Dutos
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Quando o projeto exige passagem de canos de PVC, dutos de exaustor ou furos largos em gabinetes, as brocas comuns ficam curtas e entram as serras copo cilíndricas.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Modelos em aço-carbono resolvem bem madeira e gesso, enquanto linhas bimetálicas cortam chapas de alumínio e ferro em rotação moderada; veja todos os ajustes em{' '}
                <a href="/como-usar-serra-copo-na-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  como usar serra copo na furadeira
                </a>
                .
              </p>
            </div>

            <div className="w-full flex justify-center my-6">
              <img
                src="/images/blog/melhor-parafusadeira-custo-beneficio/como-usar-serra-copo-na-furadeira-1.webp"
                alt="Serra copo acoplada à furadeira realizando abertura circular larga"
                title="Uso de serra copo para furos de grande diâmetro"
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
                Alerta de Compatibilidade e Segurança
              </h3>
              <div className="space-y-3 text-sm text-amber-950 font-medium">
                <p className="leading-relaxed">
                  Nunca acione o modo impacto ao usar brocas de madeira, brocas HSS de metal ou pontas de vidro e cerâmica porque as batidas quebram o corte e podem trincar a peça inteira.
                </p>
                <p className="leading-relaxed">
                  Sempre tire a furadeira da tomada ou desconecte a bateria antes de abrir o mandril para trocar de broca e use óculos de proteção contra cavacos lançados.
                </p>
                <p className="leading-relaxed">
                  Prenda chapas metálicas e blocos soltos com grampos na bancada e confira se a haste está totalmente centrada antes de acionar o gatilho.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. ERROS COMUNS E COMO EVITÁ-LOS */}
        <section className="mt-14">
          <h2 className="text-2xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Erros Frequentes na Escolha de Brocas vs. Prática Recomendada
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-red-50 p-6 rounded-2xl border border-red-200">
              <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
                <AlertTriangle size={20} className="text-red-600" /> O que NÃO Fazer
              </h4>
              <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                <li>Furar metal no máximo sem óleo lubrificante queimando e azulando a ponta HSS.</li>
                <li>Insistir em parede de concreto usando broca de aço rápido liso ou modo rotação simples.</li>
                <li>Usar broca cega apertando com todo o peso até entortar a haste ou forçar o motor.</li>
                <li>Tentar encaixar broca de haste cilíndrica ou SDS em mandril incompatível sem adaptador.</li>
              </ul>
            </div>

            <div className="bg-green-50 p-6 rounded-2xl border border-green-200">
              <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2 text-base">
                <Check size={20} className="text-green-700" /> Prática Recomendada
              </h4>
              <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                <li>Identificar primeiro a ponta certa pela geometria antes de fechar o mandril.</li>
                <li>Fazer furo-piloto com broca fina antes de abrir diâmetros grandes em ferro ou concreto.</li>
                <li>Recuar a broca periodicamente durante o furo para limpar serragem, cavaco ou pó.</li>
                <li>Guardar as brocas limpas em estojo separado por diâmetro e finalidade.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 9. RECOMENDAÇÕES DE VELOCIDADE E MANUTENÇÃO */}
        <section className="mt-14">
          <h2 className="text-2xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Velocidade, Furo-Piloto e Cuidados ao Usar Diferentes Brocas
          </h2>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Ajuste sempre a rotação à dureza do material: velocidade baixa e lubrificação para ferro ou aço inoxidável, e giro mais alto e suave para madeira seca.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Em furos acima de 8 mm em metal ou concreto duro, abrir antes um furo-guia fino reduz pela metade o esforço da máquina e evita que a ponta maior escorregue.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Mantenha as brocas limpas sem resina de madeira ou massa endurecida e substitua imediatamente pontas trincadas ou sem corte para preservar os rolamentos da furadeira.
            </p>
          </div>
        </section>

        {/* 10. PERGUNTAS FREQUENTES */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">
            Perguntas Frequentes sobre Escolha de Brocas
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
              A Ponta Certa Poupa Tempo, Material e Motor
            </h2>

            <div className="prose prose-lg text-gray-300 max-w-none mx-auto font-medium space-y-4 text-sm sm:text-base">
              <p className="leading-relaxed">
                Saber qual broca usar na furadeira deixa qualquer reparo mais limpo porque casa a geometria de corte com a densidade exata da superfície.
              </p>
              <p className="leading-relaxed">
                Identificando pela ponta se a peça pertence a alvenaria, madeira, metal ou vidro e respeitando o modo de impacto, você elimina lascas, trincas e brocas queimadas.
              </p>
              <p className="leading-relaxed">
                Organize seu estojo por aplicação e revise o fio das pontas antes de começar para furar com firmeza e segurança em casa.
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
                Se você encontrou brocas soltas misturadas na caixa sem gravação legível na haste, segure a ponta contra uma folha branca: as abinhas salientes entregam na hora a broca de parede, a agulha central fina entrega madeira e o cone liso sem ressalto entrega metal HSS.
              </p>
              <p className="leading-relaxed">
                Marque um anel com fita isolante colorida na base das brocas mais usadas para identificar a categoria em segundos antes de prender no mandril.
              </p>
            </div>
          </div>
        </div>
      </div>

      <ExitIntentPopup />
    </div>
  );
};

export default ComoSaberQualBrocaUsarNaFuradeira;
