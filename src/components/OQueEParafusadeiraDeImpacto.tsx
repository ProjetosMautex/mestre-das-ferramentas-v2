import React, { useState } from 'react';
import { BunnerDoMeio as BannerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface ImpactCompareRow {
  criterion: string;
  regularScrewdriver: string;
  impactDriver: string;
  practicalEffect: string;
}

const impactCompareRows: ImpactCompareRow[] = [
  {
    criterion: 'Forma de entrega da força',
    regularScrewdriver: 'Giro contínuo regulado por anel de embreagem',
    impactDriver: 'Martelo interno golpeia a bigorna em pulsos rotativos (IPM)',
    practicalEffect: 'Vence madeira dura e parafusos longos sem torcer o pulso',
  },
  {
    criterion: 'Encaixe frontal',
    regularScrewdriver: 'Mandril de três castanhas (10 mm ou 13 mm)',
    impactDriver: 'Mandril sextavado de engate rápido 1/4" (hex)',
    practicalEffect: 'Troca rápida de bits e menor comprimento frontal em nichos',
  },
  {
    criterion: 'Controle de acabamento',
    regularScrewdriver: 'Desacopla ao atingir o número da embreagem',
    impactDriver: 'Torque controlado apenas pela sensibilidade no gatilho',
    practicalEffect: 'Ideal para móveis em MDF vs. excelente para carpintaria e aço',
  },
  {
    criterion: 'Exigência nos acessórios',
    regularScrewdriver: 'Aceita brocas cilíndricas e bits convencionais',
    impactDriver: 'Exige pontas reforçadas em aço Cromo-Molibdênio',
    practicalEffect: 'Evita que o bit estilhace sob os golpes de alto torque',
  },
];

const guideSteps = [
  {
    number: 1,
    title: 'Principais aplicações na oficina, carpintaria e manutenção',
    paragraphs: [
      'A parafusadeira de impacto mostra sua vantagem sempre que um parafuso comprido encontra resistência alta em madeira maciça, caibros, decks ou perfis metálicos.',
      'Também facilita a remoção de fixadores oxidados em portões e estruturas automotivas sem exigir que você empurre a máquina com todo o peso do corpo.',
      'Já em chapas finas de MDF ou dobradiças delicadas, modelos convencionais com embreagem graduada ainda oferecem proteção melhor contra espanamentos.',
    ],
    linkNote: {
      href: '/qual-a-diferenca-entre-chave-de-impacto-e-parafusadeira/',
      prefix: 'Ainda confunde o encaixe hex 1/4" com o pino quadrado de 1/2"? Veja ',
      anchor: 'qual a diferença entre chave de impacto e parafusadeira',
      suffix: '.',
    },
  },
  {
    number: 2,
    title: 'Como usar a parafusadeira de impacto passo a passo',
    paragraphs: [
      'Trave o bit sextavado firme no colar de engate rápido e encoste o parafuso manualmente nos primeiros fios de rosca antes de puxar o gatilho.',
      'Comece em giro lento mantendo o eixo alinhado a 90 graus para não entortar o fixador na largada.',
      'Assim que sentir o som característico das marteladas internas entrando em ação, firme apenas a pegada sem forçar o braço contra a carcaça e solte o gatilho assim que a cabeça assentar.',
    ],
    image: {
      src: '/images/blog/melhor-parafusadeira-custo-beneficio/como-escolher-parafusadeira-de-impacto.webp',
      alt: 'Posicionamento correto e acionamento progressivo da parafusadeira de impacto na bancada',
      title: 'Como operar a parafusadeira de impacto corretamente',
    },
  },
  {
    number: 3,
    title: 'Por que você não deve usar qualquer ponteira comum',
    paragraphs: [
      'Os pulsos rápidos de alto torque aplicam trancos sucessivos que rompem rapidamente bits simples de aço comum projetados apenas para giro contínuo.',
      'Para trabalhar sem acidentes, selecione somente ponteiras classificadas para impacto (Impact Ready), fabricadas em ligas tenazes como aço Cromo-Molibdênio com zona de torção flexível.',
      'Além de suportar mais ciclos sem quebrar a ponta dentro do parafuso, o encaixe preciso preserva o colar sextavado da ferramenta.',
    ],
    linkNote: {
      href: '/melhor-bits-para-parafusadeira/',
      prefix: 'Quer saber quais jogos resistem melhor aos golpes internos? Confira os ',
      anchor: 'melhores bits para parafusadeira',
      suffix: '.',
    },
    image: {
      src: '/images/blog/melhor-parafusadeira-custo-beneficio/Pode-utilizar-qualquer-ponteira-em-parafusadeira-de-impacto.webp',
      alt: 'Comparação de ponteiras reforçadas próprias para uso em parafusadeira de impacto',
      title: 'Ponteiras próprias para parafusadeira de impacto',
    },
  },
  {
    number: 4,
    title: 'O que analisar na ficha técnica: alimentação, IPM, RPM e ergonomia',
    paragraphs: [
      'Versões a bateria de íon-lítio oferecem liberdade total em telhados, escadas e obras sem tomada, enquanto opções com fio entregam força constante para bancadas fixas.',
      'Compare sempre a voltagem, o torque máximo em Nm, a taxa de impactos por minuto (IPM) que define o avanço em madeira densa e o RPM para velocidade de aperto.',
      'Avalie também o equilíbrio na empunhadura emborrachada e o peso do conjunto, pois vibração excessiva prejudica a firmeza em jornadas longas.',
    ],
  },
  {
    number: 5,
    title: 'Organização de bancada, escolha por material e rede da marca',
    paragraphs: [
      'Manter bits de impacto separados por encaixe em estojos magnéticos evita pegar pontas comuns por engano na pressa da obra.',
      'Priorize marcas consolidadas com plataforma compartilhada de baterias e fácil acesso a peças de reposição no mercado nacional.',
    ],
    linkNote: {
      href: '/melhor-parafusadeira-de-impacto/',
      prefix: 'Veja os principais modelos profissionais avaliados na lista de ',
      anchor: 'melhor parafusadeira de impacto',
      suffix: '.',
    },
  },
];

const faqItems: { question: string; paragraphs: React.ReactNode[] }[] = [
  {
    question: 'Posso usar parafusadeira de impacto para fixar placas de drywall?',
    paragraphs: [
      'Só com muito controle no gatilho e usando ponteira com limitador de profundidade próprio para gesso acartonado.',
      'Como a maioria não tem anel numérico de embreagem, um segundo a mais no gatilho pode rasgar o papel do drywall e afundar o parafuso.',
    ],
  },
  {
    question: 'Parafusadeira de impacto serve para eletrônicos, gabinetes ou plásticos finos?',
    paragraphs: [
      'Não, o torque alto e os golpes rotativos do mecanismo de martelo quebram facilmente roscas plásticas e danificam placas ou carcaças sensíveis.',
      'Para eletrônicos e montagens delicadas, utilize chave manual ou parafusadeira de precisão com baixo torque.',
    ],
  },
  {
    question: 'Esse tipo de ferramenta precisa de manutenção periódica?',
    paragraphs: [
      'Sim, manter o engate rápido limpo de poeira e lubrificar a caixa de impacto conforme o intervalo indicado pelo fabricante preserva a durabilidade do martelo.',
      'Respeite também o limite de bitola de parafusos recomendado no manual para evitar aquecimento excessivo das bobinas.',
    ],
  },
  {
    question: 'Qual bateria escolher para sustentar trabalhos pesados em impacto?',
    paragraphs: [
      'Packs de íon-lítio a partir de 2,0 Ah (ou 4,0 Ah para turnos longos) oferecem corrente mais estável sob esforço sem cair o rendimento rápido.',
      'Consulte todos os critérios de escolha e autonomia no nosso guia.',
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

export const OQueEParafusadeiraDeImpacto: React.FC = () => {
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
            src="/images/blog/melhor-parafusadeira-custo-beneficio/o-que-e-parafusadeira-de-impacto.webp"
            alt="Parafusadeira de impacto a bateria operando em fixação de madeira pesada"
            title="O Que É Parafusadeira de Impacto"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-25 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black mb-6 leading-tight uppercase tracking-tighter">
            O Que É Parafusadeira de Impacto:
            <span className="block text-[#FFD700] mt-1">Como Funciona e Quando Vale Usar</span>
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
        <section className="space-y-4 prose prose-lg max-w-none text-gray-700 mb-12">
          <p className="lead text-xl md:text-2xl font-medium text-gray-800 border-l-4 border-[#FFD700] pl-6 py-2 mb-5 leading-relaxed">
            Quando um parafuso comprido trava na metade de uma viga de madeira dura, forçar uma parafusadeira comum no braço apenas aquece o motor e espana a ponteira.
          </p>
          <p className="mb-5 leading-relaxed">
            Entender o que é uma parafusadeira de impacto esclarece como o mecanismo de martelo rotacional multiplica o torque útil sem exigir pressão pesada nas suas mãos.
          </p>
          <p className="mb-5 leading-relaxed">
            Conhecer o encaixe sextavado rápido, os acessórios corretos e a hora certa de acionar a máquina evita danos tanto em estruturas grossas quanto em móveis sensíveis.
          </p>

          <div className="w-full flex justify-center my-8">
            <img
              src="/images/blog/melhor-parafusadeira-custo-beneficio/o-que-e-parafusadeira-de-impacto.webp"
              alt="Parafusadeira de impacto em trabalho pesado sobre prancha de madeira na oficina"
              title="Uso prático de parafusadeira de impacto"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-100 max-w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
        </section>

        {/* 3. COMO FUNCIONA + TABELA COMPARATIVA */}
        <section className="mb-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Como Funciona o Mecanismo e O Que Muda Para a Comum
          </h2>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none mb-8">
            <p className="mb-4 leading-relaxed">
              Diferente do giro linear contínuo da parafusadeira tradicional, a parafusadeira de impacto conta com um martelo interno acoplado a uma mola que golpeia a bigorna do eixo dezenas de vezes por segundo.
            </p>
            <p className="mb-4 leading-relaxed">
              Esses golpes rotacionais curtos empurram o parafuso para dentro do material resistente sem devolver o tranco de torção contra o punho de quem opera.
            </p>
            <p className="mb-4 leading-relaxed">
              Por priorizar força bruta em vez de controle fino por embreagem, ela complementa — e não substitui — a parafusadeira comum em trabalhos delicados de marcenaria.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="bg-[#1a1a1a] text-white">
                <tr>
                  <th className="p-3.5 font-bold">Critério Técnico</th>
                  <th className="p-3.5 font-bold">Parafusadeira Comum</th>
                  <th className="p-3.5 font-bold">Parafusadeira de Impacto</th>
                  <th className="p-3.5 font-bold">Efeito Prático</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-gray-700">
                {impactCompareRows.map((row) => (
                  <tr key={row.criterion} className="hover:bg-gray-50 transition-colors">
                    <td className="p-3.5 font-semibold text-[#1a1a1a]">{row.criterion}</td>
                    <td className="p-3.5">{row.regularScrewdriver}</td>
                    <td className="p-3.5">{row.impactDriver}</td>
                    <td className="p-3.5 text-[#713f12] font-medium">{row.practicalEffect}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. CHECKLIST DE COMPRA E USO */}
        <section className="mb-12 bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-[#FFD700] text-[#1a1a1a] p-2.5 rounded-xl shrink-0">
              <Wrench size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-[#1a1a1a] uppercase tracking-tight">
                O Que Analisar Antes de Escolher Sua Parafusadeira de Impacto
              </h2>
              <p className="text-sm text-gray-600 mt-1 mb-1">
                Quatro pontos práticos determinam se a máquina vai suportar sua rotina de obra ou oficina sem engasgar:
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Alimentação (Bateria vs. Fio)</span>
                <span className="text-xs text-gray-600">Bateria Li-ion garante liberdade em altura; fio mantém força contínua em bancada.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Torque, IPM e RPM Reais</span>
                <span className="text-xs text-gray-600">Torque vence parafusos longos; IPM alto acelera a cravação em madeira densa.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Ergonomia e Equilíbrio</span>
                <span className="text-xs text-gray-600">Cabo emborrachado e corpo curto absorvem vibração e alcançam cantos estreitos.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Ponteiras Cr-Mo e Ecossistema</span>
                <span className="text-xs text-gray-600">Plataforma única de baterias e acesso fácil a bits reforçados evitam paradas.</span>
              </div>
            </div>
          </div>
        </section>

        {/* 5. BANNER DO MEIO */}
        <div className="my-12 flex justify-center">
          <BannerDoMeio />
        </div>

        {/* 6. GUIA PRÁTICO NUMERADO */}
        <div className="space-y-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Na Prática: Aplicações, Uso Correto e Escolha de Ponteiras
          </h2>

          {guideSteps.map((step) => (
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
                Risco Real ao Usar Bits Comuns em Ferramentas de Impacto
              </h3>
              <div className="space-y-3 text-sm text-amber-950 font-medium">
                <p className="mb-3 leading-relaxed">
                  Ponteiras comuns de aço carbono duro não têm elasticidade para absorver centenas de marteladas rotativas por minuto e podem partir de repente em estilhaços metálicos.
                </p>
                <p className="mb-3 leading-relaxed">
                  Utilize sempre óculos de proteção e confira a gravação de aço Cromo-Molibdênio ou selo próprio para impacto antes de travar o acessório no engate rápido.
                </p>
                <p className="leading-relaxed">
                  Nunca segure o corpo do parafuso com os dedos perto da ponta depois que o mecanismo começar a martelar.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. ERROS COMUNS VS PRÁTICA RECOMENDADA */}
        <section className="mt-14">
          <h2 className="text-2xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            O Que Evitar vs. Prática Recomendada na Bancada
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-red-50 p-6 rounded-2xl border border-red-200">
              <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
                <AlertTriangle size={20} className="text-red-600" /> O que NÃO Fazer
              </h4>
              <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                <li>Encaixar bits simples de furadeira comum esperando aguentar torque pesado.</li>
                <li>Usar impacto máximo em dobradiças finas, plásticos ou placas eletrônicas.</li>
                <li>Forçar o peso do corpo sobre a máquina depois que o martelo interno aciona.</li>
                <li>Guardar os acessórios soltos misturando pontas comuns com Impact Ready.</li>
              </ul>
            </div>

            <div className="bg-yellow-50 p-6 rounded-2xl border border-[#FFD700]/50">
              <h4 className="font-bold text-[#713f12] mb-3 flex items-center gap-2 text-base">
                <Check size={20} className="text-[#854d0e]" /> Prática Recomendada
              </h4>
              <ul className="space-y-2 text-gray-800 text-sm list-disc list-inside">
                <li>Iniciar o aperto suavemente alinhando a ponta à cabeça do parafuso primeiro.</li>
                <li>Separar estojos dedicados de bits Cromo-Molibdênio e organizá-los por medida.</li>
                <li>Usar o controle eletrônico de marchas quando precisar reduzir o RPM final.</li>
                <li>Manter uma bateria carregada de reserva para não interromper turnos longos.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 9. PERGUNTAS FREQUENTES */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">
            Perguntas Frequentes Sobre Parafusadeira de Impacto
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
                              Consulte todos os critérios de autonomia e capacidade no nosso guia sobre a{' '}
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

        {/* 10. CONSIDERAÇÕES FINAIS */}
        <section className="mt-16 pt-12 border-t-4 border-[#FFD700]">
          <div className="bg-[#1a1a1a] p-8 sm:p-12 rounded-3xl text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-yellow-300 via-[#FFD700] to-amber-500" />

            <h2 className="text-2xl sm:text-3xl font-black text-white mb-6 uppercase tracking-tight">
              Força Rotacional Certa Para Parafusos Pesados
            </h2>

            <div className="prose prose-lg text-gray-300 max-w-none mx-auto font-medium space-y-4 text-sm sm:text-base">
              <p className="mb-4 leading-relaxed">
                A parafusadeira de impacto transforma apertos travados em madeira densa, chapas metálicas e manutenções estruturais em uma operação rápida e sem dor no punho.
              </p>
              <p className="mb-4 leading-relaxed">
                Combinando a máquina com bits reforçados em aço Cromo-Molibdênio e mantendo a manutenção preventiva em dia, você evita quebras e acelera toda a bancada.
              </p>
              <p className="leading-relaxed">
                Reserve a parafusadeira tradicional com embreagem para móveis sensíveis e conte com o impacto sempre que precisar de força máxima sem esforço manual.
              </p>
            </div>
          </div>
        </section>

        {/* 11. DICA DE OURO DA OFICINA */}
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
                Ao soltar parafusos enferrujados ou longos com a parafusadeira de impacto, dê primeiro dois pulsos curtíssimos para apertar antes de acionar a reversão.
              </p>
              <p className="leading-relaxed">
                Esse microtranco inicial rompe a crosta de oxidação na rosca e reduz drasticamente a chance de quebrar a cabeça do parafuso na hora de extrair.
              </p>
            </div>
          </div>
        </div>
      </div>

      <ExitIntentPopup />
    </div>
  );
};

export default OQueEParafusadeiraDeImpacto;
