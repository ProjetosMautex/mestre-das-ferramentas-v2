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

export const ComoFuncionaFuradeiraDeImpacto: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const drillComparisonRows = [
    {
      tool: "Furadeira Comum (Sem Impacto)",
      mechanism: "Apenas giro contínuo do mandril",
      bestFor: "Madeira, MDF, plástico, chapas metálicas e cerâmica",
      limitation: "Patina e superaquece a broca ao tentar furar tijolo ou concreto"
    },
    {
      tool: "Furadeira de Impacto",
      mechanism: "Rotação combinada a catracas axiais (liga/desliga)",
      bestFor: "Alvenaria, concreto leve e madeira/metal com impacto desligado",
      limitation: "Menos precisa em aperto fino de móveis por não ter embreagem dedicada"
    },
    {
      tool: "Parafusadeira de Impacto",
      mechanism: "Golpes rotativos tangenciais no eixo sextavado",
      bestFor: "Parafusos longos, decks de madeira dura e porcas travadas",
      limitation: "Não foi feita para abrir furos grandes com impacto axial em alvenaria"
    }
  ];

  const faqData: { question: string; answer: React.ReactNode[] }[] = [
    {
      question: "Qual a potência mínima recomendada para furar concreto com furadeira de impacto?",
      answer: [
        "Para uso residencial ocasional em paredes comuns, motores a partir de 650W dão conta de buchas médias com tranquilidade.",
        "Se a tarefa envolver lajes rígidas ou furos mais frequentes em concreto denso, modelos entre 750W e 850W trabalham com muito mais folga térmica sem forçar as engrenagens."
      ]
    },
    {
      question: "Posso usar a furadeira de impacto no lugar da parafusadeira?",
      answer: [
        "Em apertos pontuais até quebra um galho usando rotação bem baixa no gatilho e o modo impacto desligado, desde que o modelo tenha função reversível.",
        "Porém, sem embreagem numerada de torque, fica fácil espanar parafusos ou afundar o MDF em montagens repetitivas de móveis."
      ]
    },
    {
      question: "Existe furadeira de impacto a bateria e ela funciona bem?",
      answer: [
        "Sim, modelos a bateria com função impacto entregam mobilidade total para trabalhar longe de tomadas e resolvem quase toda demanda doméstica.",
        "Para manter força constante em paredes firmes, priorize plataformas de 18V ou 20V acompanhadas de duas baterias de boa capacidade."
      ]
    },
    {
      question: "Qual é a diferença prática entre furadeira de impacto e martelete?",
      answer: [
        "A furadeira de impacto usa duas engrenagens dentadas que geram microgolpes leves na ponta da broca, suficientes para tijolo, reboco e concreto moderado.",
        <>
          O martelete emprega sistema eletropneumático com muito mais energia por batida para vigas maciças e demolição leve — veja quando cada um vence em{' '}
          <a href="/como-furar-parede-de-concreto-com-furadeira/" className="text-[#854d0e] hover:underline font-semibold">
            como furar parede de concreto
          </a>
          .
        </>
      ]
    },
    {
      question: "Furadeira de impacto consegue furar cerâmica e azulejo sem quebrar?",
      answer: [
        "Sim, desde que você coloque a chave seletora na posição sem impacto antes de encostar na peça.",
        "Cole um pedaço de fita crepe sobre a marcação, use broca própria para cerâmica ou vidro e comece em rotação bem baixa com pressão suave."
      ]
    }
  ];

  return (
    <div className="font-sans bg-white text-[#1a1a1a]">
      {/* 1. HERO SECTION */}
      <div className="relative bg-[#1a1a1a] text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blog/melhor-parafusadeira-custo-beneficio/como-funciona-furadeira-de-impacto_.webp"
            alt="Furadeira de impacto em ação perfurando parede de alvenaria com controle firme"
            title="Como Funciona a Furadeira de Impacto na Prática"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-25 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black mb-6 leading-tight uppercase tracking-tighter">
            Mecanismo e Aplicação na Prática:
            <span className="block text-[#FFD700]">Como Funciona a Furadeira de Impacto e Quando Usar</span>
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
            Quando uma furadeira gira no máximo contra a parede de alvenaria, faz barulho agudo e sai fumaça da broca sem entrar nem dois milímetros, o que falta não é força no braço — é o mecanismo de percussão.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            A furadeira de impacto combina a rotação contínua do mandril com pequenas batidas axiais para frente acionadas por duas engrenagens dentadas internas.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Esses golpes rápidos fragmentam o reboco, o tijolo e o concreto na ponta da broca de vídea enquanto o giro expulsa o pó pelo canal helicoidal.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Quando você desliga a chave seletora no topo da carcaça, o conjunto desacopla a catraca e a máquina passa a funcionar como furadeira convencional para madeira, plástico e chapas metálicas.
          </p>

          <div className="w-full flex justify-center my-8">
            <img
              src="/images/blog/melhor-parafusadeira-custo-beneficio/como-funciona-furadeira-de-impacto_.webp"
              alt="Visão prática de furadeira de impacto com chave seletora de modo percussivo"
              title="Funcionamento interno e seletor da furadeira de impacto"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-100 max-w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
        </section>

        {/* 3. DIAGNÓSTICO E COMPARATIVO DE FERRAMENTAS */}
        <section className="mb-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Diferença entre Furadeira Normal, de Impacto e Parafusadeira
          </h2>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none mb-8">
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Confundir ferramentas com nomes parecidos é muito comum, mas cada mecanismo aplica energia de um jeito bem diferente na ponta do acessório.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Enquanto a furadeira comum apenas gira e a de impacto golpeia para frente contra a alvenaria, a{' '}
              <a href="/o-que-e-parafusadeira-de-impacto/" className="text-[#854d0e] font-semibold hover:underline">
                parafusadeira de impacto
              </a>{' '}
              aplica batidas laterais no sentido do giro para cravar parafusos longos sem torcer o punho.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Para aprofundar o contraste entre modelos sem percussão e máquinas com seletor de martelo, veja também o guia{' '}
              <a href="/furadeira-com-ou-sem-impacto/" className="text-[#854d0e] font-semibold hover:underline">
                furadeira com ou sem impacto
              </a>
              .
            </p>
          </div>

          <div className="w-full flex justify-center my-8">
            <img
              src="/images/blog/melhor-parafusadeira-custo-beneficio/parafusadeira-de-impacto.webp"
              alt="Comparativo entre parafusadeira e furadeira de impacto para diferentes materiais"
              title="Parafusadeira e furadeira de impacto: aplicações distintas"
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
                  <th className="p-4 font-bold">Equipamento</th>
                  <th className="p-4 font-bold">Mecanismo de Força</th>
                  <th className="p-4 font-bold">Melhor Aplicação</th>
                  <th className="p-4 font-bold">Ponto de Limite</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {drillComparisonRows.map((row, index) => (
                  <tr key={index} className="hover:bg-yellow-50/40 transition-colors">
                    <td className="p-4 font-bold text-[#1a1a1a]">{row.tool}</td>
                    <td className="p-4 text-gray-700">{row.mechanism}</td>
                    <td className="p-4 text-gray-700">{row.bestFor}</td>
                    <td className="p-4 text-gray-700">{row.limitation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. CRITÉRIOS PARA ESCOLHER E FAIXA DE VALOR */}
        <section className="mb-12 bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-[#FFD700] text-[#1a1a1a] p-2.5 rounded-xl">
              <Wrench size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-[#1a1a1a] uppercase tracking-tight">
                O Que Avaliar Antes de Escolher Sua Furadeira de Impacto
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Para uso doméstico equilibrado (faixa de 200 a 500 reais na entrada e de 600 a 1.200 reais nas linhas robustas), observe estes quatro pontos:
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Potência na Medida (500W a 700W+)</span>
                <span className="text-xs text-gray-600">Entre 500W e 700W resolve bem em casa; acima de 700W trabalha com mais folga em concreto duro.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Gatilho Variável (RPM) e Reversão</span>
                <span className="text-xs text-gray-600">
                  Começa furos devagar e ajuda a soltar broca presa conforme mostramos em{' '}
                  <a href="/o-que-e-furadeira-reversivel/" className="text-[#854d0e] hover:underline font-semibold">
                    furadeira reversível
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
                <span className="font-bold text-gray-900 block text-sm">Ergonomia, Peso e Empunhadura Auxiliar</span>
                <span className="text-xs text-gray-600">Cabo emborrachado e punho lateral distribuem melhor a força em furos altos ou no teto.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Acessórios, Garantia e Assistência</span>
                <span className="text-xs text-gray-600">Marcas consolidadas garantem reposição fácil de mandril, escovas e limitador de profundidade.</span>
              </div>
            </div>
          </div>
        </section>

        {/* 5. BANNER DO MEIO */}
        <div className="my-12 flex justify-center">
          <BannerDoMeio />
        </div>

        {/* 6. PASSO A PASSO PARA USAR NA PRÁTICA */}
        <div className="space-y-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Como Usar a Furadeira de Impacto em 5 Etapas
          </h2>

          {/* ETAPA 1 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                1
              </span>
              Escolha a Broca Compatível e Confira o Mandril
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Alvenaria e tijolo exigem broca de vídea com ponta de metal duro, madeira pede broca de três pontas e metais pedem broca de aço rápido (HSS).
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Consulte o guia de{' '}
                <a href="/como-saber-qual-broca-usar-na-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  qual broca usar na furadeira
                </a>{' '}
                e verifique se a haste está presa com firmeza nas três castanhas antes de religar a energia.
              </p>
            </div>
          </section>

          {/* ETAPA 2 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                2
              </span>
              Ajuste o Seletor de Impacto e a Velocidade no Gatilho
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Em paredes de reboco, tijolo ou concreto, deixe a chave superior no símbolo de martelo e evite disparar no giro máximo logo na partida.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Em madeira, plástico, metal ou revestimento cerâmico, deslize o seletor obrigatoriamente para o modo liso de apenas perfuração rotativa.
              </p>
            </div>
          </section>

          {/* ETAPA 3 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                3
              </span>
              Marque o Ponto Exato e Fixe Peças Soltas
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Use trena e lápis para definir o local, cole fita crepe em superfícies escorregadias como azulejos e prenda tábuas ou chapas soltas com grampos na bancada.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Regule o limitador de profundidade da empunhadura auxiliar com o comprimento exato da bucha para não abrir um buraco fundo além do necessário.
              </p>
            </div>
          </section>

          {/* ETAPA 4 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                4
              </span>
              Posicione em 90 Graus com Postura Equilibrada
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Afaste os pés na largura dos ombros e apoie as duas mãos na máquina mantendo o eixo da broca perpendicular à parede ou bancada.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Inclinar a furadeira entorta o furo, alarga a entrada da bucha e aumenta o risco de tranco caso a ponta prenda em uma pedra interna.
              </p>
            </div>
          </section>

          {/* ETAPA 5 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                5
              </span>
              Perfure com Pressão Moderada e Recue para Limpar o Pó
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Comece devagar para abrir o sulco inicial e só então acelere gradualmente mantendo pressão constante para que o próprio impacto faça o trabalho.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Recue a broca girando a cada poucos centímetros para expulsar o pó acumulado e interrompa imediatamente se bater em ferro ou vergalhão para não cegar a ponta.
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
                Alerta de Segurança na Operação e Revisão
              </h3>
              <div className="space-y-3 text-sm text-amber-950 font-medium">
                <p className="leading-relaxed">
                  Opere sempre com óculos de proteção, protetor auricular e calçado fechado antiderrapante, evitando luvas folgadas que possam enroscar no mandril girando.
                </p>
                <p className="leading-relaxed">
                  Desconecte o cabo ou a bateria antes de trocar brocas, ajustar a empunhadura lateral ou inspecionar falhas simples, seguindo os protocolos de{' '}
                  <a href="/seguranca-com-furadeira/" className="text-[#854d0e] hover:underline font-semibold">
                    segurança com furadeira
                  </a>
                  .
                </p>
                <p className="leading-relaxed">
                  Se o motor apresentar faíscas fortes no coletor, ruído metálico anormal ou perda brusca de força, não desmonte o induzido sem experiência; encaminhe para assistência autorizada.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. ERROS COMUNS E COMO EVITÁ-LOS */}
        <section className="mt-14">
          <h2 className="text-2xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Erros Frequentes vs. Prática Recomendada
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-red-50 p-6 rounded-2xl border border-red-200">
              <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
                <AlertTriangle size={20} className="text-red-600" /> O que NÃO Fazer
              </h4>
              <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                <li>Deixar o modo impacto ligado para furar azulejo, madeira ou chapa metálica.</li>
                <li>Insistir no gatilho máximo contra concreto com broca cega até queimar o corte.</li>
                <li>Guardar a furadeira no chão úmido ainda com a broca travada no mandril.</li>
                <li>Tentar quebrar vigas estruturais pesadas forçando furadeira doméstica como martelete.</li>
              </ul>
            </div>

            <div className="bg-green-50 p-6 rounded-2xl border border-green-200">
              <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2 text-base">
                <Check size={20} className="text-green-700" /> Prática Recomendada
              </h4>
              <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                <li>Usar impacto apenas em alvenaria e com broca de vídea bem afiada.</li>
                <li>Iniciar em baixa velocidade sobre marcação com fita crepe e limitador regulado.</li>
                <li>Soprar o pó das entradas de ventilação após o furo e retirar a broca ao guardar.</li>
                <li>Manter a ferramenta limpa dentro da maleta original em local seco e arejado.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 9. LIMPEZA, ARMAZENAMENTO E MANUTENÇÃO */}
        <section className="mt-14">
          <h2 className="text-2xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Cuidados, Armazenamento e Manutenção Preventiva
          </h2>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Após cada serviço, aspire o ambiente, passe pano seco na carcaça e desobstrua as saídas de refrigeração para que o pó fino de cimento não aqueça o motor na próxima obra.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Retire a broca do mandril, inspecione o cabo elétrico contra dobras ou cortes e guarde o conjunto na maleta original em prateleira seca sem objetos pesados por cima.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Substituir brocas gastas na hora certa preserva as engrenagens de impacto e evita que você faça força exagerada para vencer a parede.
            </p>
          </div>
        </section>

        {/* 10. PERGUNTAS FREQUENTES */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">
            Perguntas Frequentes sobre Furadeira de Impacto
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
              A Versatilidade Certa Entre Alvenaria e Bancada
            </h2>

            <div className="prose prose-lg text-gray-300 max-w-none mx-auto font-medium space-y-4 text-sm sm:text-base">
              <p className="leading-relaxed">
                Entender como o mecanismo de catracas da furadeira de impacto atua muda completamente a precisão com que você fura paredes, madeira e metal.
              </p>
              <p className="leading-relaxed">
                Alternando o seletor conforme a dureza do material, usando a broca correta e mantendo ventilação e mandril limpos, a máquina entrega anos de uso confiável.
              </p>
              <p className="leading-relaxed">
                Respeite o ritmo de perfuração sem forçar contra concreto armado ou ferro e garanta furos alinhados e fixações firmes em casa.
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
                Ao furar parede revestida com azulejo ou porcelanato, deixe o modo impacto desligado no começo e cole um X de fita crepe sobre a marca para vencer primeiro o esmalte liso sem trincar a peça.
              </p>
              <p className="leading-relaxed">
                Somente depois de atravessar toda a espessura da cerâmica e alcançar o reboco por trás é que você liga a função impacto para avançar com rapidez na alvenaria.
              </p>
            </div>
          </div>
        </div>
      </div>

      <ExitIntentPopup />
    </div>
  );
};

export default ComoFuncionaFuradeiraDeImpacto;
