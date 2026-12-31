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

export const ComoPolirCarroComParafusadeira: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const padSelectionRows = [
    {
      padType: "Boina de Lã Natural ou Sintética",
      cutLevel: "Corte Alto",
      application: "Remoção de riscos mais evidentes, marcas severas e oxidação antiga no verniz",
      caution: "Exige controle rigoroso de rotação por aquecer a peça rapidamente"
    },
    {
      padType: "Boina de Espuma Média",
      cutLevel: "Refino Intermediário",
      application: "Nivelamento de micro-riscos de lavagem e remoção de marcas leves de boina",
      caution: "Mantenha a superfície bem lubrificada para evitar atrito seco"
    },
    {
      padType: "Boina de Espuma Macia",
      cutLevel: "Lustro e Brilho",
      application: "Acabamento espelhado final ou aplicação uniforme de cera e selante",
      caution: "Trabalhe sempre com pressão mínima para revelar o reflexo limpo"
    }
  ];

  const faqData: { question: string; answer: React.ReactNode[] }[] = [
    {
      question: "Posso usar uma parafusadeira sem controle de velocidade para polir o carro?",
      answer: [
        "Não é recomendável usar modelos que ligam direto na rotação máxima sem gatilho progressivo.",
        "Sem dosar a velocidade no começo do espalhamento, o composto respinga pela lataria e o atrito súbito pode aquecer o verniz além do limite seguro."
      ]
    },
    {
      question: "Qual diâmetro de suporte e boina força menos a parafusadeira?",
      answer: [
        "Suportes compactos de 3 polegadas ou no máximo 4 polegadas oferecem o melhor equilíbrio em parafusadeiras domésticas.",
        "Discos maiores criam arrasto excessivo na ponta do mandril, fazem a máquina vibrar na mão e reduzem rapidamente a carga da bateria."
      ]
    },
    {
      question: "A bateria aguenta polir um carro inteiro de uma só vez?",
      answer: [
        "Baterias pequenas de 1,3 Ah ou 1,5 Ah costumam descarregar depois de poucas peças contínuas porque o esforço lateral do polimento consome bastante corrente.",
        <>
          Para fazer áreas maiores sem interrupções longas, tenha uma bateria reserva carregada ou avalie as dicas de autonomia no guia de{' '}
          <a href="/melhor-bateria-para-parafusadeira/" className="text-[#854d0e] hover:underline font-semibold">
            melhor bateria para parafusadeira
          </a>
          .
        </>
      ]
    },
    {
      question: "Quando devo trocar ou limpar a boina durante o polimento?",
      answer: [
        "Sempre que a espuma ficar empastada de composto seco ou escura de sujeira removida, pare e escove suavemente com pano limpo ou troque por outra boina seca.",
        "Continuar polindo com a boina saturada reduz o poder de correção e pode criar marcas circulares difíceis de remover depois."
      ]
    }
  ];

  return (
    <div className="font-sans bg-white text-[#1a1a1a]">
      {/* 1. HERO SECTION */}
      <div className="relative bg-[#1a1a1a] text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blog/melhor-parafusadeira-custo-beneficio/Como-polir-carro-com-parafusadeira.webp"
            alt="Parafusadeira equipada com suporte de velcro e boina de espuma polindo lataria automotiva"
            title="Polimento Automotivo em Casa com Parafusadeira"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-25 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black mb-6 leading-tight uppercase tracking-tighter">
            Polimento Automotivo em Casa:
            <span className="block text-[#FFD700]">Como Polir Carro com Parafusadeira sem Queimar o Verniz</span>
          </h1>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-gray-300 text-sm">
            <div className="flex items-center gap-2">
              <span>Por</span>
              <a
                href="/author/severino-torquato/"
                className="flex items-center gap-3 hover:text-[#FFD700] transition-colors font-bold group bg-white/5 pr-4 rounded-full border border-white/10"
              >
                <img
                  src="/images/autores/severino-torquato-small.webp"
                  alt=""
                  aria-hidden="true"
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full border-2 border-[#FFD700] group-hover:scale-105 transition-transform"
                />
                <span>Severino Torquato</span>
              </a>
            </div>
            <span className="hidden sm:inline text-gray-500">•</span>
            <span className="text-gray-400">Técnico em Manutenção</span>
          </div>
        </div>
      </div>

      {/* Conteúdo Centralizado */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 2. INTRODUÇÃO DIDÁTICA */}
        <section className="space-y-6 prose prose-lg max-w-none text-gray-700 mb-12">
          <p className="lead text-xl md:text-2xl font-medium text-gray-800 border-l-4 border-[#FFD700] pl-6 py-2">
            Encostar uma boina girando em alta velocidade direto sobre a lataria suja ou seca é o erro que cria hologramas e manchas foscas no verniz em poucos segundos.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Sim, é possível polir áreas localizadas do carro com parafusadeira adaptando um suporte com haste sextavada ou pino liso no mandril junto de boinas pequenas.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Para quem busca devolver o brilho a capôs, portas ou pontos com marcas superficiais de uso esporádico, essa adaptação econômica resolve sem exigir compra de politriz profissional.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Já quem pretende corrigir veículos inteiros com frequência sente falta da ergonomia e da rotação estável de uma máquina dedicada para estética automotiva.
          </p>

          <div className="w-full flex justify-center my-8">
            <img
              src="/images/blog/melhor-parafusadeira-custo-beneficio/Como-polir-carro-com-parafusadeira.webp"
              alt="Parafusadeira adaptada com boina automotiva posicionada sobre lataria limpa"
              title="Uso da parafusadeira adaptada para polimento localizado"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-100 max-w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
        </section>

        {/* 3. DIAGNÓSTICO: POLITRIZ VS PARAFUSADEIRA + BOINAS */}
        <section className="mb-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Politriz Dedicada ou Parafusadeira Adaptada: Entenda os Limites
          </h2>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none mb-8">
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              A politriz automotiva trabalha com rotação constante mesmo quando encontra atrito contra o verniz, distribuindo o composto abrasivo sem oscilações bruscas.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              A parafusadeira foi projetada para aplicar torque em fixações e furos, respondendo de forma mais arisca quando o disco inclina sobre curvas da carroceria.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Por isso, escolher a boina e o adaptador corretos faz toda a diferença para suavizar o contato e manter o corte controlado sobre a pintura.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#1a1a1a] text-white">
                  <th className="p-4 font-bold">Tipo de Boina</th>
                  <th className="p-4 font-bold">Agressividade</th>
                  <th className="p-4 font-bold">Quando Utilizar</th>
                  <th className="p-4 font-bold">Cuidado Essencial</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {padSelectionRows.map((row, index) => (
                  <tr key={index} className="hover:bg-yellow-50/40 transition-colors">
                    <td className="p-4 font-bold text-[#1a1a1a]">{row.padType}</td>
                    <td className="p-4 text-gray-700">{row.cutLevel}</td>
                    <td className="p-4 text-gray-700">{row.application}</td>
                    <td className="p-4 text-gray-700">{row.caution}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. MATERIAIS NECESSÁRIOS */}
        <section className="mb-12 bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-[#FFD700] text-[#1a1a1a] p-2.5 rounded-xl">
              <Wrench size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-[#1a1a1a] uppercase tracking-tight">
                Materiais e Acessórios Necessários
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Separe esses quatro itens antes de encostar a máquina na pintura do veículo:
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Parafusadeira com Velocidade Variável</span>
                <span className="text-xs text-gray-600">
                  Permite controlar o giro no gatilho e ajustar a função sem impacto conforme visto em{' '}
                  <a href="/como-usar-parafusadeira/" className="text-[#854d0e] hover:underline font-semibold">
                    como usar parafusadeira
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
                <span className="font-bold text-gray-900 block text-sm">Adaptador de Haste + Suporte Velcro</span>
                <span className="text-xs text-gray-600">Conecta o mandril ao prato de velcro mantendo o giro centralizado sem vibração lateral.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Boinas de Lã e Espuma + Polidor</span>
                <span className="text-xs text-gray-600">Combine boina média ou macia com composto polidor adequado ao nível de oxidação do verniz.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Toalhas de Microfibra Macia</span>
                <span className="text-xs text-gray-600">Essenciais para secar sem arranhar e remover resíduos de polidor ao final de cada quadrante.</span>
              </div>
            </div>
          </div>
        </section>

        {/* 5. BANNER DO MEIO */}
        <div className="my-12 flex justify-center">
          <BannerDoMeio />
        </div>

        {/* 6. PASSO A PASSO NUMERADO */}
        <div className="space-y-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Passo a Passo para Polir o Carro com Segurança
          </h2>

          {/* ETAPA 1 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                1
              </span>
              Lave e Seque Completamente a Lataria na Sombra
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Comece lavando o carro na sombra usando dois baldes para soltar poeira, barro e partículas sólidas da pintura.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Qualquer grão de areia preso sob a boina em movimento risca o verniz na hora e estraga o acabamento da peça inteira.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Seque toda a lataria com toalha de microfibra limpa e espere a chapa ficar fria ao toque antes de ligar a ferramenta.
              </p>
            </div>
          </section>

          {/* ETAPA 2 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                2
              </span>
              Encaixe o Adaptador, o Suporte e a Boina Bem Centralizados
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Prenda a haste adaptadora firmemente nas castanhas e confirme se a rosca do suporte não tem folgas que façam o disco trepidar.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Se notar oscilações na ponta do eixo ou desgaste nas garras, confira antes o guia sobre{' '}
                <a href="/qual-melhor-mandril-para-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  melhor mandril para furadeira
                </a>{' '}
                para evitar vibração sobre a pintura.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Pressione a boina escolhida no centro exato do velcro até alinhar todas as bordas externas com o prato.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Posicione o seletor da ferramenta no modo de perfuração sem impacto para evitar solavancos da embreagem durante o polimento, entendendo melhor como atua o{' '}
                <a href="/qual-o-melhor-torque-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  torque para parafusadeira
                </a>
                .
              </p>
            </div>
          </section>

          {/* ETAPA 3 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                3
              </span>
              Aplique Poucas Gotas do Composto Polidor na Boina
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Coloque apenas três ou quatro gotas pequenas do composto polidor distribuídas na face da boina.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Carregar produto demais empapa os poros da espuma, reduz o corte dos abrasivos e espirra massa branca pelas frestas das portas.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Com dosagem moderada, a lubrificação dura o ciclo inteiro e você enxerga com clareza quando o verniz começa a abrir brilho.
              </p>
            </div>
          </section>

          {/* ETAPA 4 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                4
              </span>
              Espalhe o Produto em Baixa Rotação com a Base Plana
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Com a parafusadeira ainda desligada, encoste a boina em pontos leves dentro de um quadrado de cerca de 40 por 40 centímetros na peça.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Acione o gatilho na velocidade mínima e espalhe o polidor em passadas lentas até formar uma película fina e transparente.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Mantenha a boina totalmente apoiada por igual sobre a lataria para não concentrar atrito em apenas uma quina do disco.
              </p>
            </div>
          </section>

          {/* ETAPA 5 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                5
              </span>
              Suba a Rotação Gradualmente em Movimentos Cruzados
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Depois de espalhar o composto, aumente o giro até uma faixa média confortável e faça passadas lentas na horizontal e depois na vertical.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Não aperte o peso do corpo contra a boina; deixe o composto abrasivo e o movimento uniforme corrigirem os micro-riscos sem forçar o motor.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Se sentir vibração incomum ou notar o produto secando rápido demais, solte o gatilho na hora e avalie a temperatura da chapa.
              </p>
            </div>
          </section>

          {/* ETAPA 6 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                6
              </span>
              Retire o Excesso com Microfibra e Confira o Reflexo
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Ao concluir o quadrante, passe um pano de microfibra macio sem fazer força para remover os restos secos do composto polidor.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Observe a peça contra uma fonte de luz para conferir se o brilho ficou uniforme ou se há necessidade de repetir a passada com boina macia.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Após finalizar toda a área desejada, aplique uma cera ou selante automotivo para proteger o verniz renovado por mais tempo.
              </p>
            </div>

            <div className="w-full flex justify-center my-6">
              <img
                src="/images/blog/melhor-parafusadeira-custo-beneficio/Como-polir-carro-com-parafusadeira-1.webp"
                alt="Cuidados práticos durante o polimento de lataria automotiva com parafusadeira"
                title="Cuidados importantes ao usar a parafusadeira como politriz"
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
                Alerta de Risco Térmico no Verniz
              </h3>
              <div className="space-y-3 text-sm text-amber-950 font-medium">
                <p className="leading-relaxed">
                  Nunca mantenha a boina girando parada no mesmo ponto nem passe com força sobre quinas e vincos da carroceria, onde a camada de verniz é bem mais fina.
                </p>
                <p className="leading-relaxed">
                  Trabalhe sempre à sombra com a chapa fria e faça pausas breves entre os quadrantes tanto para a lataria esfriar quanto para preservar o motor da parafusadeira.
                </p>
                <p className="leading-relaxed">
                  Antes de investir em outro equipamento só para polir, compare também quando{' '}
                  <a href="/vale-a-pena-comprar-parafusadeira/" className="text-[#854d0e] hover:underline font-semibold">
                    vale a pena comprar parafusadeira
                  </a>{' '}
                  e o que cabe na rotina da sua garagem.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. ERROS COMUNS E COMO EVITÁ-LOS */}
        <section className="mt-14">
          <h2 className="text-2xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Erros Frequentes ao Polir com Parafusadeira
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-red-50 p-6 rounded-2xl border border-red-200">
              <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
                <AlertTriangle size={20} className="text-red-600" /> O que NÃO Fazer
              </h4>
              <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                <li>Polir carro ao sol quente ou sem lavar a poeira fina antes da boina.</li>
                <li>Ligar no gatilho máximo logo de cara respingando polidor e marcando o verniz.</li>
                <li>Pressionar o corpo da parafusadeira com força excessiva contra a lataria.</li>
                <li>Usar boina de lã grossa diretamente no lustro final sem etapa de espuma macia.</li>
              </ul>
            </div>

            <div className="bg-green-50 p-6 rounded-2xl border border-green-200">
              <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2 text-base">
                <Check size={20} className="text-green-700" /> Prática Recomendada
              </h4>
              <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                <li>Fazer lavagem completa na sombra e secar bem com microfibra antes de iniciar.</li>
                <li>Dividir portas e capô em quadrantes pequenos de 40 por 40 centímetros.</li>
                <li>Manter suporte pequeno bem centrado e movimentação cruzada constante.</li>
                <li>Inspecionar cada área com boa iluminação após retirar os resíduos com pano limpo.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 9. MANUTENÇÃO DOS ACESSÓRIOS E DA FERRAMENTA */}
        <section className="mt-14">
          <h2 className="text-2xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Cuidados com a Parafusadeira e as Boinas Após o Uso
          </h2>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Ao concluir o polimento, retire a boina do suporte com cuidado para não descolar o velcro das bordas e lave a espuma com sabão neutro e água fria.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Deixe as boinas secarem naturalmente à sombra com a face voltada para cima antes de guardá-las em saco plástico fechado.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Limpe a poeira seca do composto que possa ter entrado nas frestas de ventilação da parafusadeira e solte o adaptador do mandril ao guardar a máquina.
            </p>
          </div>
        </section>

        {/* 10. PERGUNTAS FREQUENTES */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">
            Perguntas Frequentes sobre Polimento com Parafusadeira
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
              Acabamento Limpo Usando o Que Você Já Tem na Garagem
            </h2>

            <div className="prose prose-lg text-gray-300 max-w-none mx-auto font-medium space-y-4 text-sm sm:text-base">
              <p className="leading-relaxed">
                Usar a parafusadeira para polir pequenas partes do carro funciona muito bem quando você respeita a rotação progressiva, trabalha por quadrantes e escolhe boinas pequenas.
              </p>
              <p className="leading-relaxed">
                Sem pressa e sem pressão exagerada sobre a chapa, a máquina recupera o brilho da pintura sem gerar marcas nem exigir gastos altos com equipamentos profissionais.
              </p>
              <p className="leading-relaxed">
                Mantenha a pintura limpa antes de começar, controle o calor na mão e proteja a superfície com cera ao final para conservar o resultado.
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
                Ao terminar cada quadrante de 40 por 40 centímetros, encoste as costas da mão direto na lataria polida para sentir a temperatura real do verniz.
              </p>
              <p className="leading-relaxed">
                Se a chapa parecer quente demais ao toque, pare por alguns minutos antes de continuar para evitar manchas permanentes na pintura e sobrecarga no motor.
              </p>
            </div>
          </div>
        </div>
      </div>

      <ExitIntentPopup />
    </div>
  );
};

export default ComoPolirCarroComParafusadeira;
