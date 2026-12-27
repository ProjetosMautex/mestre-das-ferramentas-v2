import React, { useState } from 'react';
import { BunnerDoMeio as BannerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface BatteryChemistryRow {
  chemistry: string;
  weightAndMemory: string;
  rechargeSpeed: string;
  idealUse: string;
}

const batteryChemistryRows: BatteryChemistryRow[] = [
  {
    chemistry: 'Íons de Lítio (Li-ion)',
    weightAndMemory: 'Muito leve e sem efeito memória em recargas parciais',
    rechargeSpeed: 'Rápida (30 a 90 minutos em carregadores inteligentes)',
    idealUse: 'Padrão ouro atual para uso doméstico, marcenaria e obra',
  },
  {
    chemistry: 'Níquel-Metal Hidreto (NiMH)',
    weightAndMemory: 'Peso intermediário e menor tendência ao vício que o cádmio',
    rechargeSpeed: 'Moderada (exige controle térmico na tomada)',
    idealUse: 'Substituições específicas em máquinas mais antigas',
  },
  {
    chemistry: 'Níquel-Cádmio (NiCd)',
    weightAndMemory: 'Pesada, volumosa e sujeita a efeito memória severo',
    rechargeSpeed: 'Lenta (frequentemente de 3 a 5 horas em bases simples)',
    idealUse: 'Equipamentos antigos de gerações anteriores já descontinuados',
  },
];

const selectionSteps = [
  {
    number: 1,
    title: 'Considere a voltagem certa para o seu tipo de trabalho',
    paragraphs: [
      'A voltagem indica o nível de força elétrica disponível para o motor vencer materiais mais rígidos sem travar no meio do furo.',
      'Para montagem de móveis, MDF e reparos internos, plataformas compactas de 12V entregam excelente ergonomia sem sobrecarregar o pulso.',
      'Em obras, carpintaria pesada e perfuração de alvenaria, baterias de 18V ou 20V oferecem o fôlego extra necessário sem exigir peso desnecessário em tarefas leves.',
    ],
    linkNote: {
      href: '/qual-a-melhor-parafusadeira-12v-ou-20v/',
      prefix: 'Quer comparar na prática autonomia e peso entre as duas faixas? Confira ',
      anchor: 'parafusadeira 12V ou 20V',
      suffix: '.',
    },
  },
  {
    number: 2,
    title: 'Avalie a capacidade em Ampere-hora (Ah)',
    paragraphs: [
      'Medida em Ah, a capacidade funciona como o tamanho do tanque de combustível do equipamento, determinando quantos parafusos você aperta por carga.',
      'Packs leves de 1,5 Ah ou 2,0 Ah equilibram muito bem o peso para instalações rápidas e montagens acima da cabeça.',
      'Já baterias de 4,0 Ah ou superiores aumentam o volume da base, mas sustentam jornadas contínuas pesadas com muito menos trocas na tomada.',
    ],
  },
  {
    number: 3,
    title: 'Verifique a compatibilidade física e eletrônica com a máquina',
    paragraphs: [
      'Ter a mesma voltagem escrita na etiqueta não torna duas baterias compatíveis, pois trilhos plásticos, travas e pinos térmicos mudam entre fabricantes e linhas.',
      'Consulte sempre o código exato impresso na carcaça ou no manual da ferramenta antes de encomendar um pack de reposição.',
      'Ao retirar uma bateria antiga para conferir o número de série, puxe sempre alinhado pelos trilhos para não forçar as abas plásticas.',
    ],
    linkNote: {
      href: '/como-tirar-a-bateria-da-parafusadeira/',
      prefix: 'Se o encaixe estiver rígido na base, confira antes ',
      anchor: 'como tirar a bateria da parafusadeira',
      suffix: ' sem entortar os terminais.',
    },
  },
  {
    number: 4,
    title: 'Observe o tempo de recarga e a qualidade do carregador',
    paragraphs: [
      'De nada adianta ter uma boa bateria se o carregador demora cinco horas para devolver a carga durante um serviço corrido.',
      'Carregadores rápidos inteligentes monitoram a temperatura interna das células de lítio e reduzem bastante as pausas entre turnos.',
      'Acompanhar os LEDs de status evita deixar o pack conectado sem necessidade depois que o ciclo de carga termina.',
    ],
    linkNote: {
      href: '/como-saber-se-a-parafusadeira-esta-carregada/',
      prefix: 'Aprenda a interpretar cada sinal luminoso em ',
      anchor: 'como saber se a parafusadeira está carregada',
      suffix: '.',
    },
  },
  {
    number: 5,
    title: 'Entenda a vida útil esperada e como fazê-la durar mais ciclos',
    paragraphs: [
      'Uma bateria de íon-lítio bem cuidada suporta em média entre 500 e 1.000 ciclos completos antes de apresentar queda acentuada na retenção de carga.',
      'Para alcançar o teto dessa durabilidade, nunca force a máquina até o corte total em 0%; coloque para recarregar assim que os indicadores apontarem cerca de 20%.',
      'Guarde sempre o pack fora da ferramenta em local seco, ventilado e longe do sol direto, retirando da tomada logo que o carregador indicar carga completa.',
    ],
    image: {
      src: '/images/blog/melhor-parafusadeira-custo-beneficio/Como-aumentar-a-vida-util-da-bateria-da-sua-parafusadeira.webp',
      alt: 'Boas práticas de recarga e armazenamento para prolongar a vida útil da bateria da parafusadeira',
      title: 'Como aumentar a vida útil da bateria de íon-lítio',
    },
  },
  {
    number: 6,
    title: 'Como Bosch, DeWalt e Makita protegem suas baterias',
    paragraphs: [
      'Fabricantes líderes não vendem apenas células 18650 ou 21700 montadas em plástico, mas placas eletrônicas avançadas de proteção contra sobrecarga e superaquecimento.',
      'A Bosch aplica controle térmico ECP para cortar picos de temperatura, a DeWalt foca em alta entrega de corrente contínua para torque pesado e a Makita integra comunicação direta entre chip da bateria e carregador ventilado.',
      'Investir em marcas com ecossistema consolidado garante peças originais fáceis de achar e segurança elétrica confiável por muitos anos.',
    ],
  },
];

const faqItems: { question: string; paragraphs: React.ReactNode[] }[] = [
  {
    question: 'Posso usar uma bateria de outra marca ou voltagem na minha parafusadeira?',
    paragraphs: [
      'Não, os encaixes físicos, a disposição dos polos e os protocolos eletrônicos de proteção variam de fabricante para fabricante e entre linhas de tensão distintas.',
      'Tentar adaptar ou forçar packs incompatíveis pode queimar a placa controladora do gatilho na hora e colocar o operador em risco elétrico.',
    ],
  },
  {
    question: 'Qual é a melhor voltagem para bateria de parafusadeira?',
    paragraphs: [
      'Para montagens de móveis, prateleiras e manutenção residencial, modelos de 12V entregam leveza superior sem cansar o braço.',
      'Já para marcenaria pesada, madeira maciça e perfurações em alvenaria, escolha sistemas de 18V ou 20V.',
    ],
  },
  {
    question: 'Como saber se a bateria da minha parafusadeira está fraca ou gasta?',
    paragraphs: [
      'Queda brusca de rotação logo nos primeiros parafusos, carregador indicando ciclo completo em poucos minutos ou aquecimento anormal são sinais clássicos de células fatigadas.',
      'Antes de descartar o equipamento inteiro, vale checar outras causas mecânicas no guia sobre como aumentar a potência da parafusadeira.',
    ],
  },
  {
    question: 'Vale mais a pena comprar uma bateria de 4,0 Ah ou duas de 2,0 Ah?',
    paragraphs: [
      'Para a maioria das montagens e reformas, duas baterias de 2,0 Ah funcionam melhor porque deixam a máquina mais leve na mão enquanto a segunda recarrega na base.',
      'Packs de 4,0 Ah ou 5,0 Ah compensam principalmente em ferramentas de alto consumo contínuo, como serras e marteletes pesados da mesma linha.',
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

export const MelhorBateriaParaParafusadeira: React.FC = () => {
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
            src="/images/blog/melhor-parafusadeira-custo-beneficio/Melhor-bateria-para-parafusadeira.webp"
            alt="Bateria de íon-lítio conectada à parafusadeira sobre bancada de trabalho"
            title="Melhor Bateria Para Parafusadeira"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-25 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black mb-6 leading-tight uppercase tracking-tighter">
            Melhor Bateria Para Parafusadeira:
            <span className="block text-[#FFD700] mt-1">Como Escolher Voltagem, Ah e Tipo</span>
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
            Quando a parafusadeira começa a perder rotação no meio da montagem, quase sempre o problema está na capacidade ou na saúde do pack de bateria.
          </p>
          <p className="mb-5 leading-relaxed">
            Saber identificar a melhor bateria para parafusadeira exige olhar além do preço, conferindo química das células, tensão nominal, amperagem em Ah e compatibilidade física dos trilhos.
          </p>
          <p className="mb-5 leading-relaxed">
            Alinhar esses critérios técnicos garante energia estável para concluir cada aperto sem paradas constantes na tomada nem desgaste prematuro do motor.
          </p>

          <div className="w-full flex justify-center my-8">
            <img
              src="/images/blog/melhor-parafusadeira-custo-beneficio/Melhor-bateria-para-parafusadeira.webp"
              alt="Análise prática das especificações de bateria de parafusadeira na bancada"
              title="Escolha técnica de bateria para parafusadeira"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-100 max-w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
        </section>

        {/* 3. TIPOS DE BATERIA + TABELA COMPARATIVA */}
        <section className="mb-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Tipos de Bateria Para Parafusadeira e Qual Escolher
          </h2>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none mb-8">
            <p className="mb-4 leading-relaxed">
              A química interna das células determina o peso na mão, a velocidade de recarga e se a peça sofre perda de capacidade quando vai à tomada ainda pela metade.
            </p>
            <p className="mb-4 leading-relaxed">
              Atualmente, pacotes de íon-lítio (Li-ion) dominam o mercado por entregarem alta densidade energética, peso reduzido e zero efeito memória em recargas parciais.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="bg-[#1a1a1a] text-white">
                <tr>
                  <th className="p-3.5 font-bold">Tipo de Célula</th>
                  <th className="p-3.5 font-bold">Peso e Efeito Memória</th>
                  <th className="p-3.5 font-bold">Velocidade de Recarga</th>
                  <th className="p-3.5 font-bold">Indicação na Oficina</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-gray-700">
                {batteryChemistryRows.map((row) => (
                  <tr key={row.chemistry} className="hover:bg-gray-50 transition-colors">
                    <td className="p-3.5 font-semibold text-[#1a1a1a]">{row.chemistry}</td>
                    <td className="p-3.5">{row.weightAndMemory}</td>
                    <td className="p-3.5">{row.rechargeSpeed}</td>
                    <td className="p-3.5 text-[#713f12] font-medium">{row.idealUse}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. CHECKLIST DA ETIQUETA */}
        <section className="mb-12 bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-[#FFD700] text-[#1a1a1a] p-2.5 rounded-xl shrink-0">
              <Wrench size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-[#1a1a1a] uppercase tracking-tight">
                O Que Conferir na Etiqueta Antes de Comprar
              </h2>
              <p className="text-sm text-gray-600 mt-1 mb-1">
                Valide esses quatro dados gravados no pack atual para evitar erros de compra ou incompatibilidade elétrica:
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Química Li-ion (Íon-Lítio)</span>
                <span className="text-xs text-gray-600">Aceita recargas rápidas parciais e mantém a máquina bem mais leve no uso contínuo.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Voltagem Nominal Exata</span>
                <span className="text-xs text-gray-600">12V para mobilidade em móveis ou 18V/20V para madeira densa e furos com impacto.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Amperagem em Ah</span>
                <span className="text-xs text-gray-600">1,5 Ah a 2,0 Ah priorizam leveza; 4,0 Ah+ estendem a autonomia em trabalhos pesados.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Código da Linha e Encaixe</span>
                <span className="text-xs text-gray-600">Trilhos, posição da trava e pinos de controle mudam até dentro da mesma marca.</span>
              </div>
            </div>
          </div>
        </section>

        {/* 5. BANNER DO MEIO */}
        <div className="my-12 flex justify-center">
          <BannerDoMeio />
        </div>

        {/* 6. CRITÉRIOS DETALHADOS EM 6 PASSOS */}
        <div className="space-y-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Passo a Passo Técnico Para Acertar na Escolha e Manutenção
          </h2>

          {selectionSteps.map((step) => (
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

        {/* 7. BOX DE ALERTA ELÉTRICO */}
        <section className="mt-14 bg-amber-50 border-l-4 border-amber-500 p-6 sm:p-8 rounded-r-2xl shadow-sm">
          <div className="flex items-start gap-4">
            <div className="text-amber-600 shrink-0 mt-1">
              <ShieldAlert size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-amber-900 mb-3 uppercase tracking-wide">
                Riscos de Forçar Adaptações e Carregadores Incompatíveis
              </h3>
              <div className="space-y-3 text-sm text-amber-950 font-medium">
                <p className="mb-3 leading-relaxed">
                  Se o encaixe da bateria oferecer qualquer resistência nos trilhos, pare imediatamente em vez de lixar guias ou bater na carcaça plástica.
                </p>
                <p className="mb-3 leading-relaxed">
                  Adaptações improvisadas com packs de tensão diferente queimam o circuito eletrônico da ferramenta, conforme explicamos ao analisar se{' '}
                  <a
                    href="/pode-usar-bateria-18v-em-parafusadeira-12v/"
                    className="text-[#854d0e] font-semibold hover:underline"
                  >
                    pode usar bateria 18V em parafusadeira 12V
                  </a>
                  .
                </p>
                <p className="leading-relaxed">
                  Utilize apenas o carregador original indicado na etiqueta para garantir leitura térmica correta durante todo o ciclo de carga.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. ERROS COMUNS VS PRÁTICA RECOMENDADA */}
        <section className="mt-14">
          <h2 className="text-2xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Hábitos Que Reduzem a Vida Útil vs. Conservação Ideal
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-red-50 p-6 rounded-2xl border border-red-200">
              <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
                <AlertTriangle size={20} className="text-red-600" /> O que NÃO Fazer
              </h4>
              <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                <li>Descarregar a bateria repetidamente até zerar e travar o gatilho.</li>
                <li>Deixar o pack plugado na tomada por dias após o LED verde acender.</li>
                <li>Armazenar em porta-malas quente sob sol forte ou ambiente úmido.</li>
                <li>Comprar baterias genéricas sem proteção térmica confiando só no preço.</li>
              </ul>
            </div>

            <div className="bg-yellow-50 p-6 rounded-2xl border border-[#FFD700]/50">
              <h4 className="font-bold text-[#713f12] mb-3 flex items-center gap-2 text-base">
                <Check size={20} className="text-[#854d0e]" /> Prática Recomendada
              </h4>
              <ul className="space-y-2 text-gray-800 text-sm list-disc list-inside">
                <li>Recarregar assim que o indicador de nível atingir cerca de 20% restantes.</li>
                <li>Esperar 15 minutos após trabalho pesado para o pack esfriar antes da carga.</li>
                <li>Guardar entre 40% e 80% de carga em maleta seca se ficar semanas sem uso.</li>
                <li>Manter dois packs alternados para evitar pausas forçadas na obra.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 9. PERGUNTAS FREQUENTES */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">
            Perguntas Frequentes Sobre Baterias de Parafusadeira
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
                        if (index === 2 && pIndex === 1) {
                          return (
                            <p key={pIndex} className="mb-3 leading-relaxed">
                              Antes de descartar o equipamento inteiro, vale checar outras causas mecânicas no guia sobre{' '}
                              <a
                                href="/como-aumentar-a-potencia-da-parafusadeira/"
                                className="text-[#854d0e] font-semibold hover:underline"
                              >
                                como aumentar a potência da parafusadeira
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

        {/* 10. CONSIDERAÇÕES FINAIS */}
        <section className="mt-16 pt-12 border-t-4 border-[#FFD700]">
          <div className="bg-[#1a1a1a] p-8 sm:p-12 rounded-3xl text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-yellow-300 via-[#FFD700] to-amber-500" />

            <h2 className="text-2xl sm:text-3xl font-black text-white mb-6 uppercase tracking-tight">
              Autonomia Previsível e Carga Segura na Oficina
            </h2>

            <div className="prose prose-lg text-gray-300 max-w-none mx-auto font-medium space-y-4 text-sm sm:text-base">
              <p className="mb-4 leading-relaxed">
                Escolher a bateria certa começa por respeitar o código original da sua ferramenta, priorizar células de íon-lítio e equilibrar voltagem e amperagem ao serviço real.
              </p>
              <p className="mb-4 leading-relaxed">
                Evitar descargas até o zero absoluto e proteger os packs contra calor intenso preserva centenas de ciclos extras sem perda brusca de torque.
              </p>
              <p className="leading-relaxed">
                Com carregadores compatíveis e manutenção simples dos contatos, sua parafusadeira entrega rendimento firme do primeiro ao último parafuso do projeto.
              </p>
            </div>
          </div>
        </section>

        {/* 11. DICA DO ESPECIALISTA */}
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
                Marque a data da compra no verso da bateria com caneta permanente para acompanhar a idade real das células ao longo dos anos.
              </p>
              <p className="leading-relaxed">
                Quando tiver dois packs na maleta, alterne o uso entre eles a cada recarga para que ambos envelheçam por igual sem deixar um parado descarregado por meses.
              </p>
            </div>
          </div>
        </div>
      </div>

      <ExitIntentPopup />
    </div>
  );
};

export default MelhorBateriaParaParafusadeira;
