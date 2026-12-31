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

export const FuradeiraComOuSemImpacto: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const impactComparisonRows = [
    {
      criterion: "Mecanismo de Trabalho",
      withImpact: "Rotação contínua com catracas de golpes axiais",
      withoutImpact: "Apenas giro liso e contínuo do mandril"
    },
    {
      criterion: "Tamanho e Peso",
      withImpact: "Corpo um pouco maior e mais pesado na frente",
      withoutImpact: "Mais leve, curta e fácil de manobrar em vãos estreitos"
    },
    {
      criterion: "Materiais Onde Rende Mais",
      withImpact: "Parede de alvenaria, tijolo, reboco e concreto leve",
      withoutImpact: "Madeira, MDF, plástico, alumínio, ferro e acrílico"
    },
    {
      criterion: "Controle em Peças Frágeis",
      withImpact: "Exige desligar a trava de martelo para não lascar ou trincar",
      withoutImpact: "Entrada natural suave sem vibração axial no material"
    }
  ];

  const faqData: { question: string; answer: React.ReactNode[] }[] = [
    {
      question: "A furadeira de impacto pode ser usada em todos os tipos de materiais?",
      answer: [
        "Ela pode atuar em vários materiais apenas porque quase todo modelo traz uma chave seletora que desliga o mecanismo de percussão.",
        "Deixar o impacto ligado ao furar madeira maciça, chapas de metal ou azulejos provoca lascas nas bordas e trincas imediatas na peça."
      ]
    },
    {
      question: "Entre furadeira com impacto e sem impacto, qual dura mais tempo?",
      answer: [
        "Como o modelo sem impacto possui menos peças móveis internas, tende a sofrer menos desgaste mecânico em trabalhos leves.",
        "Na prática, porém, forçar uma furadeira comum sem impacto contra paredes de alvenaria queima o motor muito rápido, então a durabilidade depende sempre de respeitar a superfície certa."
      ]
    },
    {
      question: "Se eu comprar uma furadeira com impacto que desliga na chave, ainda preciso de outro modelo?",
      answer: [
        "Para quem resolve reparos domésticos variados entre parede e móveis, uma boa furadeira com seletor de impacto já substitui a furadeira simples com folga.",
        "Você só sentirá necessidade de um modelo sem impacto dedicado se trabalhar diariamente em marcenaria fina onde o peso menor faz diferença."
      ]
    },
    {
      question: "Para uso doméstico em apartamento, qual vale mais a pena escolher?",
      answer: [
        "Como quase todo apartamento tem paredes de tijolo ou concreto para pendurar quadros, cortinas e armários, o modelo com função impacto selecionável é o mais prático.",
        <>
          Veja outros critérios técnicos de potência e mandril no guia completo de{' '}
          <a href="/como-escolher-furadeira/" className="text-[#854d0e] hover:underline font-semibold">
            como escolher furadeira
          </a>{' '}
          antes de fechar a compra.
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
            src="/images/blog/melhor-parafusadeira-custo-beneficio/furadeira-com-ou-sem-impacto_.webp"
            alt="Comparação visual entre furadeira com seletor de impacto e furadeira rotativa simples"
            title="Furadeira Com ou Sem Impacto: Entenda a Diferença"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-25 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black mb-6 leading-tight uppercase tracking-tighter">
            Impacto vs. Rotação Pura:
            <span className="block text-[#FFD700]">Furadeira Com ou Sem Impacto — Como Escolher</span>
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
            Tentar atravessar tijolo ou concreto com uma furadeira rotativa comum queima a broca antes de abrir o furo, assim como deixar o impacto ligado sobre madeira laminada lasca o acabamento no primeiro giro.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            A diferença real entre furadeira com ou sem impacto não está apenas na potência em watts, mas na forma como a energia mecânica chega até a ponta da broca.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Modelos sem impacto entregam giro contínuo e liso, priorizando precisão em superfícies macias ou metálicas com corpo mais leve e compacto.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Já as furadeiras com impacto somam pequenos golpes frontais de martelamento à rotação para quebrar a dureza mineral de paredes e alvenaria.
          </p>

          <div className="w-full flex justify-center my-8">
            <img
              src="/images/blog/melhor-parafusadeira-custo-beneficio/furadeira-com-ou-sem-impacto_.webp"
              alt="Furadeira com chave seletora de impacto ao lado de brocas para diferentes superfícies"
              title="Diferença prática entre furadeira com e sem impacto"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-100 max-w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
        </section>

        {/* 3. DIAGNÓSTICO E TABELA COMPARATIVA */}
        <section className="mb-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Diferenças Mecânicas, Peso e Ergonomia Entre os Dois Tipos
          </h2>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none mb-8">
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Dentro de uma furadeira de impacto existem duas engrenagens dentadas que esbarram uma contra a outra quando você empurra a broca contra a parede.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Esse detalhe construtivo acrescenta peso na dianteira e torna a máquina um pouco mais volumosa, detalhes que cansam mais rápido em furos altos ou contínuos de marcenaria — explicamos todo o mecanismo em{' '}
              <a href="/como-funciona-furadeira-de-impacto/" className="text-[#854d0e] font-semibold hover:underline">
                como funciona a furadeira de impacto
              </a>
              .
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Em contrapartida, a furadeira sem impacto gira sobre rolamento direto sem vibração axial, entregando manobrabilidade superior em bancadas e armários apertados.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#1a1a1a] text-white">
                  <th className="p-4 font-bold">Critério</th>
                  <th className="p-4 font-bold">Furadeira Com Impacto</th>
                  <th className="p-4 font-bold">Furadeira Sem Impacto</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {impactComparisonRows.map((row, index) => (
                  <tr key={index} className="hover:bg-yellow-50/40 transition-colors">
                    <td className="p-4 font-bold text-[#1a1a1a]">{row.criterion}</td>
                    <td className="p-4 text-gray-700">{row.withImpact}</td>
                    <td className="p-4 text-gray-700">{row.withoutImpact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. CHECKLIST DE CRITÉRIOS DE DECISÃO */}
        <section className="mb-12 bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-[#FFD700] text-[#1a1a1a] p-2.5 rounded-xl">
              <Wrench size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-[#1a1a1a] uppercase tracking-tight">
                O Que Avaliar Antes de Definir Entre Com ou Sem Impacto
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Cruze esses quatro pontos com a sua rotina real para não errar na escolha:
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Tipo de Material Predominante</span>
                <span className="text-xs text-gray-600">
                  Quem fura paredes de vez em quando precisa da função impacto conforme os modelos em{' '}
                  <a href="/melhor-furadeira/" className="text-[#854d0e] hover:underline font-semibold">
                    melhor furadeira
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
                <span className="font-bold text-gray-900 block text-sm">Chave Seletora no Topo da Máquina</span>
                <span className="text-xs text-gray-600">Permite desligar o martelo na hora para trabalhar também em madeira, plástico e aço fino.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Peso e Alcance em Locais Estreitos</span>
                <span className="text-xs text-gray-600">Marceneiros e montadores preferem o corpo compacto sem impacto para horas seguidas na mão.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Controle Eletrônico de Velocidade</span>
                <span className="text-xs text-gray-600">Gatilho progressivo ajuda tanto no início lento do furo em parede quanto no controle em metal.</span>
              </div>
            </div>
          </div>
        </section>

        {/* 5. BANNER DO MEIO */}
        <div className="my-12 flex justify-center">
          <BannerDoMeio />
        </div>

        {/* 6. QUANDO USAR CADA MODO E MANUTENÇÃO (4 ETAPAS) */}
        <div className="space-y-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Quando Usar Cada Sistema e Como Cuidar do Equipamento
          </h2>

          {/* CENÁRIO 1 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                1
              </span>
              Quando Acionar o Modo Com Impacto
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Ative o modo impacto sempre que enfrentar tijolo, bloco cerâmico, reboco, pedra ou concreto leve para instalar buchas, prateleiras e suportes na parede.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                As microbatidas axiais fragmentam a superfície mineral à medida que a broca gira, reduzindo bastante o tempo de perfuração em furos médios e fundos — confira a técnica correta em{' '}
                <a href="/como-furar-parede-com-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  como furar parede com furadeira
                </a>
                .
              </p>
            </div>

            <div className="w-full flex justify-center my-6">
              <img
                src="/images/blog/melhor-parafusadeira-custo-beneficio/Quando-usar-uma-furadeira-de-impacto.webp"
                alt="Aplicação prática da furadeira de impacto em parede de alvenaria firme"
                title="Quando usar a função impacto na furadeira"
                width={800}
                height={533}
                className="rounded-2xl shadow-sm border border-gray-100 max-w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
          </section>

          {/* CENÁRIO 2 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                2
              </span>
              Quando Usar Apenas Rotação Sem Impacto
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Em madeira maciça, MDF, plástico, alumínio, ferro ou furos rasos de acabamento, o giro liso sem percussão garante borda limpa sem lascas.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Se sua máquina for combinada, mude a chave para o ícone de broca simples antes de começar e revise os cuidados descritos em{' '}
                <a href="/como-furar-madeira-com-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  como furar madeira com parafusadeira
                </a>
                .
              </p>
            </div>
          </section>

          {/* CENÁRIO 3 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                3
              </span>
              Combine o Modo Selecionado com a Broca Certa
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Não adianta ligar o impacto usando broca de ferro nem desligá-lo usando broca de parede cega; a geometria do acessório precisa casar com a escolha mecânica.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Antes de fechar o mandril, confirme qual ponta atende a superfície desejada no guia sobre{' '}
                <a href="/como-saber-qual-broca-usar-na-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  como saber qual broca usar na furadeira
                </a>
                .
              </p>
            </div>
          </section>

          {/* CENÁRIO 4 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                4
              </span>
              Manutenção das Saídas de Ar, Seletor e Escovas de Carvão
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Depois de furar parede, limpe com pincel seco ou ar comprimido as frestas de ventilação e o corpo do mandril para que a poeira mineral não trave a abertura nem superaqueça o motor.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Mantenha a chave seletora de impacto limpa, guarde a máquina em local seco sem umidade e confira o desgaste interno quando houver faíscas como explicamos em{' '}
                <a href="/como-trocar-o-carvao-da-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  como trocar o carvão da furadeira
                </a>
                .
              </p>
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
                Alerta de Segurança na Operação
              </h3>
              <div className="space-y-3 text-sm text-amber-950 font-medium">
                <p className="leading-relaxed">
                  Nunca aperte a furadeira com força exagerada contra a parede tentando compensar broca cega porque o excesso de peso apenas aquece o mandril e entorta a haste dentro do furo.
                </p>
                <p className="leading-relaxed">
                  Trabalhe sempre com óculos de proteção e máscara contra poeira mineral ou cavacos metálicos, fazendo pausas breves quando sentir a ponta aquecer demais.
                </p>
                <p className="leading-relaxed">
                  Revise sempre fiação e desconexão elétrica ao trocar brocas seguindo o checklist de{' '}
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
            Erros Frequentes ao Usar Furadeiras vs. Prática Recomendada
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-red-50 p-6 rounded-2xl border border-red-200">
              <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
                <AlertTriangle size={20} className="text-red-600" /> O que NÃO Fazer
              </h4>
              <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                <li>Furar azulejo, vidro ou madeira macia com a trava de impacto ligada.</li>
                <li>Forçar uma furadeira rotativa sem impacto contra concreto e tijolo maciço.</li>
                <li>Aplicar pressão excessiva sem pausas até superaquecer o mandril e a broca.</li>
                <li>Dispensar óculos de proteção e máscara durante perfurações em reboco ou ferro.</li>
              </ul>
            </div>

            <div className="bg-green-50 p-6 rounded-2xl border border-green-200">
              <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2 text-base">
                <Check size={20} className="text-green-700" /> Prática Recomendada
              </h4>
              <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                <li>Deixar o giro e o mecanismo de impacto fazerem o avanço sem peso exagerado.</li>
                <li>Desligar a percussão ao passar para madeira, drywall, alumínio e cerâmica.</li>
                <li>Manter o eixo alinhado em 90 graus para que a broca não prenda nem quebre no furo.</li>
                <li>Escovar o pó do mandril e das entradas de ar ao final de cada trabalho.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 9. RESUMO DE VANTAGENS E DESVANTAGENS */}
        <section className="mt-14">
          <h2 className="text-2xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Vantagens e Desvantagens na Decisão Final
          </h2>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              A furadeira com impacto vence em versatilidade doméstica e reformas de alvenaria porque resolve paredes firmes sem impedir furos em madeira quando a percussão é desativada.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Seu contraponto é o corpo um pouco maior, o nível sonoro mais alto no modo martelo e o cansaço maior em séries longas de bancada.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              A furadeira sem impacto ganha em leveza, silêncio e precisão para oficinas de marcenaria e serralheria leve, ficando restrita apenas quando encontra concreto ou alvenaria dura.
            </p>
          </div>
        </section>

        {/* 10. PERGUNTAS FREQUENTES */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">
            Perguntas Frequentes sobre Furadeira Com ou Sem Impacto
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
              O Sistema Certo Evita Peça Lascada e Motor Queimado
            </h2>

            <div className="prose prose-lg text-gray-300 max-w-none mx-auto font-medium space-y-4 text-sm sm:text-base">
              <p className="leading-relaxed">
                A escolha entre furadeira com ou sem impacto se resolve ao mapear o que você fura com mais frequência: paredes de alvenaria pedem percussão selecionável, enquanto marcenaria contínua pede leveza rotativa.
              </p>
              <p className="leading-relaxed">
                Respeitando a posição da chave seletora, combinando a broca correta para cada densidade e limpando a poeira do mandril após o uso, qualquer uma das duas entrega resultado limpo e longa vida útil.
              </p>
              <p className="leading-relaxed">
                Evite forçar o equipamento fora do material indicado e garanta furos alinhados e seguros em casa ou na oficina.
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
                Crie o hábito de olhar sempre para o símbolo do seletor superior toda vez que trocar uma broca de parede por uma broca de madeira ou metal.
              </p>
              <p className="leading-relaxed">
                Esquecer o ícone de martelo ativado após instalar uma prateleira na parede é suficiente para estragar um tampo de MDF ou trincar um azulejo no primeiro segundo de gatilho.
              </p>
            </div>
          </div>
        </div>
      </div>

      <ExitIntentPopup />
    </div>
  );
};

export default FuradeiraComOuSemImpacto;
