import React, { useState } from 'react';
import { BunnerDoMeio as BannerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface ChargeSignalRow {
  method: string;
  fullChargeSign: string;
  lowOrFaultSign: string;
  recommendedAction: string;
}

const chargeSignalRows: ChargeSignalRow[] = [
  {
    method: 'LED da máquina ou bateria',
    fullChargeSign: 'Luz verde acesa ou todas as barras cheias no visor',
    lowOrFaultSign: 'LED vermelho/âmbar piscando ou apenas uma barra acesa',
    recommendedAction: 'Interromper o trabalho pesado e conectar ao carregador',
  },
  {
    method: 'Luz do carregador de tomada',
    fullChargeSign: 'LED verde contínuo (ou apagado após ciclo completo, conforme manual)',
    lowOrFaultSign: 'Luz piscando rápido fora do padrão ou alternando vermelho e verde',
    recommendedAction: 'Limpar os contatos metálicos e conferir se a bateria esfriou',
  },
  {
    method: 'Teste em madeira macia',
    fullChargeSign: 'Parafuso entra contínuo, com som uniforme e sem queda de giro',
    lowOrFaultSign: 'Motor engasga antes da cabeça encostar ou perde força no aperto',
    recommendedAction: 'Recarregar antes de cair para menos de 20% de capacidade',
  },
  {
    method: 'Rotação livre sem carga',
    fullChargeSign: 'Atinge a rotação máxima de placa (500 a 2.000 rpm) sem oscilar',
    lowOrFaultSign: 'Giro visivelmente lento, som abafado ou partida hesitante',
    recommendedAction: 'Completar o ciclo de recarga ou checar saúde do pack',
  },
  {
    method: 'Medição com voltímetro (DC)',
    fullChargeSign: 'Pack 12V marca cerca de 12,6V; pack 18V/20V marca entre 20V e 21V',
    lowOrFaultSign: 'Leitura bem abaixo da tensão nominal mesmo após horas na tomada',
    recommendedAction: 'Avaliar falha no carregador ou fim da vida útil das células',
  },
];

const checkSteps = [
  {
    number: 1,
    title: 'Observe os indicadores de carga da ferramenta ou da bateria',
    paragraphs: [
      'A maioria das parafusadeiras modernas traz luzes de LED posicionadas perto do gatilho, na base do punho ou diretamente na lateral do pack de bateria.',
      'No padrão mais comum, o LED verde ou três a quatro barras acesas confirmam carga pronta para trabalho, enquanto luz âmbar ou vermelha alerta que a reserva está no fim.',
      'Modelos equipados com visor digital vão além e exibem a porcentagem restante com precisão numérica.',
      'Acompanhar esses avisos luminosos evita a descarga profunda das células, preserva o rendimento do motor e impede paradas no meio da montagem.',
    ],
  },
  {
    number: 2,
    title: 'Confira o comportamento das luzes no carregador',
    paragraphs: [
      'Ao encaixar a bateria na base carregadora conectada à tomada, observe o sinal luminoso principal indicado no manual do fabricante.',
      'Durante a recarga ativa, o LED costuma piscar em ritmo lento ou permanecer vermelho, passando a verde fixo no momento em que o circuito corta o fornecimento por carga completa.',
      'Carregadores inteligentes mais avançados exibem também percentual ou alerta térmico caso a bateria esteja quente demais para iniciar o ciclo.',
      'Antes de assumir que a bateria não aceita mais carga, verifique sempre se o cabo está firme na tomada e limpe poeira de obra presa nos terminais metálicos.',
    ],
  },
  {
    number: 3,
    title: 'Teste a ferramenta em uma superfície leve de madeira ou plástico',
    paragraphs: [
      'Quando o equipamento não possui medidor visual de nível, um teste rápido de bancada em pinus macio ou chapa plástica revela a energia disponível na hora.',
      'Tente conduzir um parafuso de tamanho médio com pressão firme e controlada no gatilho.',
      'Se a ponta avançar até o fim de forma contínua e o motor mantiver som liso e constante, a bateria tem carga suficiente para o serviço.',
      'Giro fraco, engasgos iniciais ou parada antecipada da máquina indicam que está na hora de recarregar o pack.',
    ],
  },
  {
    number: 4,
    title: 'Avalie a velocidade de rotação sem carga',
    paragraphs: [
      'Em local seguro, livre de qualquer acessório solto no mandril, acione o gatilho totalmente para observar a resposta de giro livre da ferramenta.',
      'Uma bateria bem carregada leva o eixo rapidamente à faixa máxima especificada no corpo da máquina, geralmente entre 500 e 2.000 rpm conforme o modelo e a marcha selecionada.',
      'Caso perceba rotação mais lenta do que o normal ou oscilações no ruído do motor ao segurar o gatilho por dois segundos, a tensão útil das células já caiu.',
      'Esse diagnóstico auditivo e visual leva segundos e evita começar furos exigentes sem fôlego na bateria.',
    ],
  },
  {
    number: 5,
    title: 'Meça a tensão real nos terminais usando um voltímetro',
    paragraphs: [
      'Para obter certeza elétrica exata, utilize um multímetro ou voltímetro ajustado na escala de tensão contínua (DCV).',
      'Retire o pack da ferramenta com cuidado para acessar os terminais metálicos sem pressionar nem torcer as travas plásticas da base.',
      'Encoste a ponta de prova vermelha no terminal positivo (+) e a ponta preta no terminal negativo (-) marcados na carcaça plástica da bateria.',
      'Uma bateria de íon-lítio 12V recém-carregada mostra cerca de 12,6V no visor, enquanto packs de 18V ou 20V Max atingem entre 20V e 21V; valores muito abaixo disso após o carregamento sinalizam desgaste das células internas.',
    ],
    linkNote: {
      href: '/como-tirar-a-bateria-da-parafusadeira/',
      prefix: 'Precisa destravar um encaixe apertado antes de medir os polos? Veja o guia completo de ',
      anchor: 'como tirar a bateria da parafusadeira',
      suffix: '.',
    },
    image: {
      src: '/images/blog/melhor-parafusadeira-custo-beneficio/Como-aumentar-a-vida-util-da-bateria-da-sua-parafusadeira.webp',
      alt: 'Cuidados na bancada para checar carga e conservar a bateria da parafusadeira por mais ciclos',
      title: 'Manutenção e verificação da bateria da parafusadeira',
    },
  },
];

const maintenanceTips = [
  {
    title: 'Carregue com regularidade sem esperar zerar',
    paragraphs: [
      'As baterias de íon-lítio não sofrem com efeito memória, por isso respondem muito melhor a recargas frequentes após tarefas rotineiras.',
      'Assim que os indicadores apontarem nível baixo ou você notar queda sutil no giro, coloque o pack na base ao encerrar o expediente para mantê-lo pronto para o próximo serviço.',
    ],
  },
  {
    title: 'Evite descarregar a bateria até o zero absoluto',
    paragraphs: [
      'Insistir no gatilho depois que a ferramenta começa a perder força submete as células químicas a estresse severo e acelera a perda permanente de capacidade.',
      'Procure recarregar antes de cruzar a faixa crítica dos 20%, garantindo autonomia estável e menos paradas inesperadas.',
    ],
  },
  {
    title: 'Faça o armazenamento adequado entre os projetos',
    paragraphs: [
      'Calor excessivo e umidade são os maiores inimigos silenciosos dos circuitos internos da bateria e dos contatos metálicos.',
      'Se a máquina for ficar guardada por várias semanas, mantenha o pack em local seco e arejado, protegido dentro da maleta e com carga intermediária entre 20% e 80%.',
    ],
  },
  {
    title: 'Use somente carregadores compatíveis e originais',
    paragraphs: [
      'Carregadores genéricos ou de outra voltagem frequentemente entregam corrente instável sem leitura correta do sensor de temperatura.',
      'Utilize sempre o carregador indicado para a sua linha de ferramenta em bom estado de conservação, evitando benjamins frouxos ou extensões finas que oscilem a energia.',
    ],
  },
];

const faqItems: { question: string; paragraphs: React.ReactNode[] }[] = [
  {
    question: 'Como carregar corretamente a parafusadeira sem viciar ou estragar a bateria?',
    paragraphs: [
      'Conecte a bateria limpa e em temperatura ambiente ao carregador original recomendado pelo fabricante, sobre superfície firme e ventilada.',
      'Retire o pack quando o LED sinalizar carga completa em vez de deixá-lo esquecido na tomada por dias seguidos, preservando os ciclos químicos das células.',
    ],
  },
  {
    question: 'Qual a duração média da bateria de uma parafusadeira em uso contínuo?',
    paragraphs: [
      'A autonomia depende diretamente da capacidade em amperes-hora (Ah), do esforço exigido pelo material e do tipo de motor da máquina.',
      'Em geral, pacotes de íon-lítio entre 1,5 Ah e 5,0 Ah rendem de 30 minutos em aperto pesado constante até 3 a 5 horas em montagens domésticas intermitentes.',
    ],
  },
  {
    question: 'Existe risco de superaquecimento ao carregar a parafusadeira?',
    paragraphs: [
      'Sim, especialmente se você tentar recarregar uma bateria que acabou de sair de furações pesadas e ainda está quente ao toque.',
      'Carregue sempre à sombra em local bem ventilado, longe de materiais inflamáveis, e aguarde a peça voltar à temperatura ambiente antes de plugá-la na tomada.',
    ],
  },
  {
    question: 'Posso usar minha parafusadeira enquanto ela está carregando?',
    paragraphs: [
      'Não, modelos a bateria não foram projetados para operar conectados ao carregador de tomada, e tentar forçar esse uso gera calor excessivo e risco de danos ao circuito.',
      'Se a rotina exige trabalho ininterrupto sem pausas de recarga, vale conferir o comparativo entre ',
    ],
  },
  {
    question: 'Como saber se a bateria perdeu a capacidade e precisa ser substituída?',
    paragraphs: [
      'Quando o carregador indica ciclo concluído em poucos minutos, a tensão no voltímetro cai rapidamente sob carga leve ou a bateria esquenta demais sem entregar torque, as células chegaram ao fim da vida útil.',
      'Nesse estágio, faça o descarte consciente em pontos de coleta e avalie opções compatíveis de reposição no nosso guia sobre ',
    ],
  },
];

const Check = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const AlertTriangle = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const Wrench = ({ size = 24, className = '' }: { size?: number; className?: string }) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  </svg>
);

const ShieldAlert = ({ size = 32, className = '' }: { size?: number; className?: string }) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

const Lightbulb = ({ size = 32, className = '' }: { size?: number; className?: string }) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
    <path d="M9 18h6" />
    <path d="M10 22h4" />
  </svg>
);

const ChevronDown = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const ChevronUp = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="18 15 12 9 6 15" />
  </svg>
);

export const ComoSaberSeAParafusadeiraEstaCarregada: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="font-sans bg-white text-[#1a1a1a]">
      {/* 1. HERO ESCURO */}
      <div className="relative bg-[#1a1a1a] text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blog/melhor-parafusadeira-custo-beneficio/como-saber-se-a-parafusadeira-esta-carregada_.webp"
            alt="Verificação prática do nível de carga e indicadores de bateria em parafusadeira na bancada"
            title="Como Saber se a Parafusadeira Está Carregada"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-25 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black mb-6 leading-tight uppercase tracking-tighter">
            Como Saber se a Parafusadeira Está Carregada:
            <span className="block text-[#FFD700] mt-1">5 Sinais Práticos de Carga</span>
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
        <section className="space-y-4 prose prose-lg max-w-none text-gray-700 mb-12">
          <p className="lead text-xl md:text-2xl font-medium text-gray-800 border-l-4 border-[#FFD700] pl-6 py-2 mb-5 leading-relaxed">
            Começar uma montagem com a bateria pela metade costuma derrubar o torque no meio do aperto e interromper o serviço na hora errada.
          </p>
          <p className="mb-5 leading-relaxed">
            Entender como saber se a parafusadeira está carregada evita pausas inesperadas e protege as células de íon-lítio contra descargas profundas.
          </p>
          <p className="mb-5 leading-relaxed">
            Mesmo em modelos simples sem visor digital, você consegue confirmar o nível real de energia observando os LEDs, a resposta do motor e a leitura nos polos.
          </p>
          <p className="mb-5 leading-relaxed">
            Caso a máquina já pareça fraca mesmo após horas ligada à tomada, confira também nosso guia sobre{' '}
            <a
              href="/como-aumentar-a-potencia-da-parafusadeira/"
              className="text-[#854d0e] font-semibold hover:underline"
            >
              como recuperar a potência da parafusadeira
            </a>
            {' '}para checar outros sintomas comuns na bancada.
          </p>

          <div className="w-full flex justify-center my-8">
            <img
              src="/images/blog/melhor-parafusadeira-custo-beneficio/como-saber-se-a-parafusadeira-esta-carregada_.webp"
              alt="Parafusadeira na bancada durante conferência dos indicadores luminosos de bateria carregada"
              title="Conferência de carga em bateria de parafusadeira"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-100 max-w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
        </section>

        {/* 3. QUADRO DE DIAGNÓSTICO */}
        <section className="mb-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-4 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Resumo Rápido: Sinais de Bateria Cheia vs. Fraca
          </h2>
          <p className="mb-6 leading-relaxed text-gray-700 text-base sm:text-lg">
            Compare os cinco pontos de verificação abaixo para identificar em segundos se a ferramenta já completou o ciclo de carga ou pede recarga imediata.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="bg-[#1a1a1a] text-white">
                <tr>
                  <th className="p-3.5 font-bold">Forma de Verificação</th>
                  <th className="p-3.5 font-bold">Sinal de Carga Completa</th>
                  <th className="p-3.5 font-bold">Sinal de Carga Baixa ou Falha</th>
                  <th className="p-3.5 font-bold">Ação Recomendada</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-gray-700">
                {chargeSignalRows.map((row) => (
                  <tr key={row.method} className="hover:bg-gray-50 transition-colors">
                    <td className="p-3.5 font-semibold text-[#1a1a1a]">{row.method}</td>
                    <td className="p-3.5">{row.fullChargeSign}</td>
                    <td className="p-3.5">{row.lowOrFaultSign}</td>
                    <td className="p-3.5 text-[#713f12] font-medium">{row.recommendedAction}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. O QUE CONFERIR ANTES DA MEDIÇÃO */}
        <section className="mb-12 bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-[#FFD700] text-[#1a1a1a] p-2.5 rounded-xl shrink-0">
              <Wrench size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-[#1a1a1a] uppercase tracking-tight">
                O Que Conferir na Bancada Antes de Testar
              </h2>
              <p className="text-sm text-gray-600 mt-1 mb-1">
                Revise esses quatro pontos simples para evitar leituras enganosas no carregador ou no multímetro:
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Contatos Metálicos Limpos</span>
                <span className="text-xs text-gray-600">Poeira de gesso ou serragem nos pinos impede o LED do carregador de ler a carga real.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Carregador Original Compatível</span>
                <span className="text-xs text-gray-600">Confere a tensão e a corrente exatas exigidas pela placa BMS do pack.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Voltímetro na Escala DCV</span>
                <span className="text-xs text-gray-600">Mede a voltagem exata entre os polos sem depender apenas dos LEDs externos.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Sobra de Madeira Macia</span>
                <span className="text-xs text-gray-600">Serve para validar na prática se o motor mantém firmeza sob esforço leve.</span>
              </div>
            </div>
          </div>
        </section>

        {/* 5. BANNER DO MEIO */}
        <div className="my-12 flex justify-center">
          <BannerDoMeio />
        </div>

        {/* 6. AS 5 FORMAS DE VERIFICAR */}
        <div className="space-y-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            5 Formas Confiáveis de Verificar a Carga da Parafusadeira
          </h2>

          {checkSteps.map((step) => (
            <section key={step.number} className="space-y-4">
              <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                  {step.number}
                </span>
                {step.title}
              </h3>
              <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
                {step.paragraphs.map((paragraph, index) => (
                  <p key={index} className="mb-4 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
                {step.linkNote && (
                  <p className="mb-4 leading-relaxed">
                    {step.linkNote.prefix}
                    <a
                      href={step.linkNote.href}
                      className="text-[#854d0e] font-semibold hover:underline"
                    >
                      {step.linkNote.anchor}
                    </a>
                    {step.linkNote.suffix}
                  </p>
                )}
              </div>

              {step.image && (
                <div className="w-full flex justify-center my-6">
                  <img
                    src={step.image.src}
                    alt={step.image.alt}
                    title={step.image.title}
                    width={800}
                    height={533}
                    className="rounded-2xl shadow-sm border border-gray-100 max-w-full h-auto object-cover"
                    loading="lazy"
                  />
                </div>
              )}
            </section>
          ))}
        </div>

        {/* 7. BOX DE ALERTA DE SEGURANÇA */}
        <section className="mt-14 bg-amber-50 border-l-4 border-amber-500 p-6 sm:p-8 rounded-r-2xl shadow-sm">
          <div className="flex items-start gap-4">
            <div className="text-amber-600 shrink-0 mt-1">
              <ShieldAlert size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-amber-900 mb-3 uppercase tracking-wide">
                Cuidados Elétricos Durante a Verificação e Recarga
              </h3>
              <div className="space-y-3 text-sm text-amber-950 font-medium">
                <p className="mb-3 leading-relaxed">
                  Nunca encoste objetos metálicos soltos ou chaves de fenda entre os contatos da bateria, pois um curto-circuito pode derreter os terminais e causar faíscas intensas.
                </p>
                <p className="mb-3 leading-relaxed">
                  Não coloque a bateria imediatamente no carregador rápido logo após trabalho pesado contínuo se a carcaça estiver quente ao toque.
                </p>
                <p className="leading-relaxed">
                  Jamais tente acionar ou operar a parafusadeira enquanto o conjunto estiver conectado à tomada de recarga.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. ERROS COMUNS E COMO EVITÁ-LOS */}
        <section className="mt-14">
          <h2 className="text-2xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Hábitos que Danificam a Bateria vs. Prática Recomendada
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-red-50 p-6 rounded-2xl border border-red-200">
              <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
                <AlertTriangle size={20} className="text-red-600" /> O que NÃO Fazer
              </h4>
              <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                <li>Forçar o gatilho até esgotar a última gota de energia e travar o motor.</li>
                <li>Deixar a bateria esquecida na tomada por dias ou sob o sol direto.</li>
                <li>Guardar a ferramenta parada por meses com a bateria em 0% de carga.</li>
                <li>Adaptar carregadores genéricos com voltagem diferente da original.</li>
              </ul>
            </div>

            <div className="bg-yellow-50 p-6 rounded-2xl border border-[#FFD700]/50">
              <h4 className="font-bold text-[#713f12] mb-3 flex items-center gap-2 text-base">
                <Check size={20} className="text-[#854d0e]" /> Prática Recomendada
              </h4>
              <ul className="space-y-2 text-gray-800 text-sm list-disc list-inside">
                <li>Colocar na recarga assim que os LEDs indicarem menos de 20% de reserva.</li>
                <li>Carregar sobre bancada plana, seca e bem ventilada longe de calor.</li>
                <li>Armazenar o pack desconectado com carga intermediária entre 20% e 80%.</li>
                <li>Limpar os trilhos e contatos com pincel seco antes de guardar a maleta.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 9. DICAS DE MANUTENÇÃO PREVENTIVA */}
        <section className="mt-14 space-y-8">
          <h2 className="text-2xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Dicas para Manter Sua Parafusadeira Sempre Pronta para o Uso
          </h2>

          {maintenanceTips.map((tip) => (
            <div key={tip.title} className="space-y-3">
              <h3 className="text-xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
                {tip.title}
              </h3>
              <div className="space-y-3 prose prose-lg text-gray-700 max-w-none">
                {tip.paragraphs.map((paragraph, pIdx) => (
                  <p key={pIdx} className="mb-4 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* 10. PERGUNTAS FREQUENTES */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">
            Perguntas Frequentes Sobre Carga e Bateria
          </h2>

          <div className="space-y-4">
            {faqItems.map((faq, index) => {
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
                      {faq.paragraphs.map((p, pIndex) => {
                        if (index === 3 && pIndex === 1) {
                          return (
                            <p key={pIndex} className="mb-3 leading-relaxed">
                              {p}
                              <a
                                href="/qual-melhor-compra-parafusadeira-a-bateria-ou-a-eletrica/"
                                className="text-[#854d0e] font-semibold hover:underline"
                              >
                                parafusadeira a bateria ou elétrica
                              </a>
                              {' '}antes de escolher seu próximo equipamento.
                            </p>
                          );
                        }
                        if (index === 4 && pIndex === 1) {
                          return (
                            <p key={pIndex} className="mb-3 leading-relaxed">
                              {p}
                              <a
                                href="/melhor-bateria-para-parafusadeira/"
                                className="text-[#854d0e] font-semibold hover:underline"
                              >
                                melhor bateria para parafusadeira
                              </a>
                              .
                            </p>
                          );
                        }
                        return (
                          <p key={pIndex} className="mb-3 leading-relaxed">
                            {p}
                          </p>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* 11. CONSIDERAÇÕES FINAIS (BOX ESCURO NOBRE) */}
        <section className="mt-16 pt-12 border-t-4 border-[#FFD700]">
          <div className="bg-[#1a1a1a] p-8 sm:p-12 rounded-3xl text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-yellow-300 via-[#FFD700] to-amber-500" />

            <h2 className="text-2xl sm:text-3xl font-black text-white mb-6 uppercase tracking-tight">
              Carga Conferida e Ferramenta Pronta na Bancada
            </h2>

            <div className="prose prose-lg text-gray-300 max-w-none mx-auto font-medium space-y-4 text-sm sm:text-base">
              <p className="mb-4 leading-relaxed">
                Confirmar antes se a parafusadeira está carregada evita interrupções no meio da fixação e garante torque firme do primeiro ao último parafuso.
              </p>
              <p className="mb-4 leading-relaxed">
                Combinando a leitura dos LEDs do carregador, testes simples de giro e a medição eventual com voltímetro, você identifica rápido tanto bateria fraca quanto células cansadas.
              </p>
              <p className="leading-relaxed">
                Com recargas frequentes antes de zerar e armazenamento longe do calor, seu conjunto entrega autonomia previsível por muitos anos.
              </p>
            </div>
          </div>
        </section>

        {/* 12. BOX DICA DO ESPECIALISTA */}
        <div className="mt-12 bg-yellow-50 border-l-4 border-[#FFD700] p-6 sm:p-8 rounded-r-2xl shadow-sm flex flex-col sm:flex-row gap-5 items-start">
          <div className="bg-yellow-100 p-3 rounded-full text-[#854d0e] shrink-0 hidden sm:block">
            <Lightbulb size={32} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#713f12] mb-2">
              Dica de Ouro da Oficina
            </h3>
            <div className="space-y-3 text-gray-800 text-sm leading-relaxed">
              <p className="mb-3 leading-relaxed">
                Se o carregador piscar um erro de temperatura logo que você encaixa a bateria recém-retirada do serviço, não significa que o pack queimou.
              </p>
              <p className="leading-relaxed">
                Deixe a bateria descansar na sombra por cerca de 15 a 20 minutos para que o sensor térmico interno libere o carregamento completo com segurança.
              </p>
            </div>
          </div>
        </div>
      </div>

      <ExitIntentPopup />
    </div>
  );
};

export default ComoSaberSeAParafusadeiraEstaCarregada;
