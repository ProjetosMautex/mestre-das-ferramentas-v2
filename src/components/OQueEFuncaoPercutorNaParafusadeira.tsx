import React, { useState } from 'react';
import { BunnerDoMeio as BannerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface MaterialModeRow {
  surface: string;
  usePercutor: string;
  bitOrAccessory: string;
  reason: string;
}

const materialModeRows: MaterialModeRow[] = [
  {
    surface: 'Concreto, tijolo maciço e bloco',
    usePercutor: 'Sim (ícone de martelo)',
    bitOrAccessory: 'Broca de vídea para alvenaria',
    reason: 'Golpes frontais pulverizam o mineral sem queimar a ponta da broca',
  },
  {
    surface: 'Madeira, MDF e compensado',
    usePercutor: 'Não (modo broca pura)',
    bitOrAccessory: 'Broca de três pontas ou chata',
    reason: 'Impacto lasca as fibras da madeira e tira precisão do furo',
  },
  {
    surface: 'Ferro, alumínio e aço fino',
    usePercutor: 'Não (modo broca pura)',
    bitOrAccessory: 'Broca de aço rápido (HSS)',
    reason: 'Batida frontal cega ou quebra o fio cortante da broca metálica',
  },
  {
    surface: 'Azulejo e cerâmica esmaltada',
    usePercutor: 'Não (desligar impacto)',
    bitOrAccessory: 'Broca ponta de flecha ou diamantada',
    reason: 'Percussão estilhaça o esmalte e trinca a peça inteira na parede',
  },
  {
    surface: 'Parafusamento em geral',
    usePercutor: 'Não (ícone de parafuso)',
    bitOrAccessory: 'Bit ajustado no anel de embreagem',
    reason: 'Impacto axial espana a cabeça do fixador e destrói o bit',
  },
];

const practicalSteps = [
  {
    number: 1,
    title: 'Quando usar a função percutor — e quando desligá-la',
    paragraphs: [
      'Ative o modo percussão somente diante de superfícies minerais rígidas como alvenaria, reboco duro, blocos de cimento e tijolos maciços.',
      'Ao trabalhar em madeira, chapas de metal, plástico ou cerâmicas delicadas, mantenha o colar estritamente no modo de rotação pura para evitar trincas e lascas.',
      'Quando o furo exigir atravessar vigas de concreto denso, respeite as técnicas de avanço sem superaquecer a broca de vídea.',
    ],
    linkNote: {
      href: '/como-furar-parede-de-concreto-com-furadeira/',
      prefix: 'Precisa abrir furos para buchas pesadas em viga ou bloco? Veja ',
      anchor: 'como furar parede de concreto com furadeira',
      suffix: '.',
    },
  },
  {
    number: 2,
    title: 'Como executar a perfuração com percutor na parafusadeira',
    paragraphs: [
      'Prenda uma broca de vídea afiada no mandril, coloque o anel seletor no símbolo de martelo e mantenha o corpo da ferramenta perfeitamente perpendicular a 90 graus da parede.',
      'Comece em velocidade baixa sem forçar o braço até abrir uma pequena marca guia na superfície, evitando que a ponta deslize fora do lápis.',
      'Aumente o gatilho gradualmente exercendo pressão moderada e constante para que o próprio mecanismo de catraca fragmente o material sem sobrecarregar o motor.',
    ],
  },
  {
    number: 3,
    title: 'Como escolher uma parafusadeira equipada com percussão',
    paragraphs: [
      'Dê prioridade a modelos de 18V ou 20V com torque elevado, duas marchas mecânicas e controle variável no gatilho para equilibrar força em parede com leveza em montagens.',
      'Prefira baterias de íon-lítio (Li-ion) com carregador ágil, mandril metálico firme de 13 mm e marcas com rede de assistência e peças fáceis de repor no país.',
      'Avalie também ergonomia e peso do conjunto na mão se costuma instalar suportes ou prateleiras acima da altura dos ombros.',
    ],
    linkNote: {
      href: '/melhor-parafusadeira-de-impacto/',
      prefix: 'Quer comparar os modelos com melhor entrega em obra e alvenaria? Confira o guia de ',
      anchor: 'melhor parafusadeira de impacto',
      suffix: '.',
    },
    image: {
      src: '/images/blog/melhor-parafusadeira-custo-beneficio/o-que-e-funcao-percutor-na-parafusadeira_.webp',
      alt: 'Parafusadeira com função percutor ajustada no seletor para perfuração em alvenaria',
      title: 'Seleção e uso de parafusadeira com função percutor',
    },
  },
  {
    number: 4,
    title: 'Dicas de uso seguro ao perfurar superfícies minerais',
    paragraphs: [
      'Use sempre óculos de proteção e luvas com boa aderência, porque os golpes de impacto lançam partículas de reboco e pó abrasivo durante o corte.',
      'Antes de encostar a broca na parede, verifique alinhamentos de tomadas, registros de água e interruptores para não atingir tubulações ou fios ocultos.',
      'Mantenha os dois pés firmes no chão (ou escada travada) e retire sempre a bateria antes de trocar ou tocar em qualquer broca aquecida.',
    ],
  },
  {
    number: 5,
    title: 'Entenda a diferença entre furadeira com impacto e parafusadeira de impacto',
    paragraphs: [
      'A função percutor (axial) aplica batidas frontais para trás e para frente no eixo com mandril comum, sendo feita para perfurar alvenaria com vídea.',
      'Já a parafusadeira de impacto dedicada usa golpes rotacionais (tangenciais) em engate sextavado de 1/4" exclusivamente para cravar parafusos longos sem torcer o punho.',
      'Saber separar os dois recursos impede erros tanto ao comprar quanto na hora de escolher a máquina certa na bancada.',
    ],
    linkNote: {
      href: '/o-que-e-parafusadeira-de-impacto/',
      prefix: 'Quer entender em detalhe como funciona o impacto rotacional? Leia ',
      anchor: 'o que é parafusadeira de impacto',
      suffix: ' e compare com a função martelete.',
    },
  },
];

const faqItems: { question: string; paragraphs: React.ReactNode[] }[] = [
  {
    question: 'Usar a função percutor danifica a parafusadeira com o tempo?',
    paragraphs: [
      'Quando utilizada corretamente com brocas de vídea em alvenaria e sem forçar o peso do corpo contra o mandril, a função percutor não danifica o equipamento.',
      'O desgaste prematuro acontece apenas ao insistir com broca cega, furar concreto estrutural sem pausas ou ligar o impacto em materiais inadequados.',
    ],
  },
  {
    question: 'Qual a diferença entre uma parafusadeira comum e uma percussora?',
    paragraphs: [
      'A versão comum entrega apenas movimento rotacional regulado por embreagem para fixar parafusos e furar madeira ou metais leves.',
      'Já a percussora acrescenta o conjunto interno de catraca axial (símbolo de martelo) para romper blocos, tijolos e concreto leve — confira também nossa comparação de ',
    ],
  },
  {
    question: 'Posso usar o modo percutor para apertar parafusos ou em qualquer material?',
    paragraphs: [
      'Não, os golpes frontais do percutor existem apenas para quebrar alvenaria e acabam espanando cabeças de parafusos, destruindo bits e rachando madeira ou azulejos.',
      'Para fixar parafusos ou furar metais, plásticos e revestimentos cerâmicos, mantenha o seletor fora do ícone de martelo.',
    ],
  },
  {
    question: 'Existe um limite de tempo contínuo ao usar a função percutor?',
    paragraphs: [
      'Sim, séries longas e ininterruptas em concreto geram muito calor na caixa de impacto e nas bobinas do motor.',
      'Faça pausas curtas de cinco minutos em sequências pesadas ou ao sentir a carcaça muito quente para permitir o resfriamento natural.',
    ],
  },
  {
    question: 'Qual manutenção evita falhas na parafusadeira percussora?',
    paragraphs: [
      'Mantenha as saídas de ar limpas do pó de alvenaria, utilize apenas brocas de vídea afiadas e verifique o desgaste das escovas nos modelos que não são brushless.',
      'Para saber como substituir o grafite no momento certo, veja o guia de ',
    ],
  },
  {
    question: 'O percutor diminui a precisão inicial e toda parafusadeira possui esse modo?',
    paragraphs: [
      'Nem toda parafusadeira traz percutor — apenas modelos combinados 3 em 1 marcados com o símbolo de martelo no seletor de função.',
      'Como o golpe frontal vibra no começo do furo, inicie sempre em baixa velocidade sem impacto até formar um guia e só então ligue a percussão.',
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

export const OQueEFuncaoPercutorNaParafusadeira: React.FC = () => {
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
            src="/images/blog/melhor-parafusadeira-custo-beneficio/o-que-e-funcao-percutor-na-parafusadeira_-2.webp"
            alt="Parafusadeira com função percutor ativada perfurando parede de alvenaria"
            title="Função Percutor na Parafusadeira"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-25 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black mb-6 leading-tight uppercase tracking-tighter">
            Função Percutor na Parafusadeira:
            <span className="block text-[#FFD700] mt-1">Como Funciona e Quando Ativar o Impacto</span>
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
            Encostar a broca na parede sem ativar o símbolo de martelo faz a ponta apenas patinar no reboco até superaquecer e perder o corte.
          </p>
          <p className="mb-5 leading-relaxed">
            Entender o que é a função percutor na parafusadeira explica como um mecanismo interno de catracas soma pequenos golpes frontais ao giro contínuo para pulverizar alvenaria e concreto leve.
          </p>
          <p className="mb-5 leading-relaxed">
            Saber o momento certo de ligar essa percussão — e quando mantê-la desligada — protege tanto o motor da máquina quanto superfícies delicadas como madeira, metal e azulejos.
          </p>

          <div className="w-full flex justify-center my-8">
            <img
              src="/images/blog/melhor-parafusadeira-custo-beneficio/o-que-e-funcao-percutor-na-parafusadeira_-2.webp"
              alt="Parafusadeira com seletor de função percutor posicionado para perfurar parede"
              title="Uso do modo percutor em alvenaria"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-100 max-w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
        </section>

        {/* 3. O QUE É, PARA QUE SERVE + TABELA POR MATERIAL */}
        <section className="mb-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Afinal, O Que É e Para Que Serve a Função Percutor
          </h2>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none mb-8">
            <p className="mb-4 leading-relaxed">
              Ao girar o anel seletor para o ícone de martelo, dois discos dentados internos passam a deslizar um sobre o outro, criando impactos axiais curtos para frente e para trás simultâneos à rotação do mandril.
            </p>
            <p className="mb-4 leading-relaxed">
              Essa percussão mecânica funciona como microgolpes de cinzel que fragmentam tijolos, argamassa e blocos de concreto enquanto os sulcos da broca expulsam o pó do furo.
            </p>
            <p className="mb-4 leading-relaxed">
              Por isso, o recurso amplia a versatilidade de uma parafusadeira comum, permitindo instalar prateleiras, varões de cortina e suportes sem exigir uma segunda furadeira exclusiva para paredes.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="bg-[#1a1a1a] text-white">
                <tr>
                  <th className="p-3.5 font-bold">Material ou Tarefa</th>
                  <th className="p-3.5 font-bold">Ativar Percutor?</th>
                  <th className="p-3.5 font-bold">Acessório Correto</th>
                  <th className="p-3.5 font-bold">Por Que Proceder Assim</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-gray-700">
                {materialModeRows.map((row) => (
                  <tr key={row.surface} className="hover:bg-gray-50 transition-colors">
                    <td className="p-3.5 font-semibold text-[#1a1a1a]">{row.surface}</td>
                    <td className="p-3.5">{row.usePercutor}</td>
                    <td className="p-3.5">{row.bitOrAccessory}</td>
                    <td className="p-3.5 text-[#713f12] font-medium">{row.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. CHECKLIST DE BANCADA */}
        <section className="mb-12 bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-[#FFD700] text-[#1a1a1a] p-2.5 rounded-xl shrink-0">
              <Wrench size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-[#1a1a1a] uppercase tracking-tight">
                Checklist Antes de Ativar o Modo Percutor na Parede
              </h2>
              <p className="text-sm text-gray-600 mt-1 mb-1">
                Confirme estes quatro passos antes de puxar o gatilho para garantir furos limpos e seguros:
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Broca de Vídea Instalada</span>
                <span className="text-xs text-gray-600">Só pastilhas de metal duro suportam impactos frontais contra tijolo ou cimento.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Seletor no Ícone de Martelo</span>
                <span className="text-xs text-gray-600">Certifique-se de que o colar encaixou firme no símbolo de percussão.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Marcação Guia Sem Impacto</span>
                <span className="text-xs text-gray-600">Abra um pequeno sulco devagar antes de acelerar para a ponta não correr.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Óculos e Checagem da Parede</span>
                <span className="text-xs text-gray-600">Evite alinhamentos de tomadas ou canos e proteja os olhos contra pó mineral.</span>
              </div>
            </div>
          </div>
        </section>

        {/* 5. BANNER DO MEIO */}
        <div className="my-12 flex justify-center">
          <BannerDoMeio />
        </div>

        {/* 6. BLOCOS PRÁTICOS NUMERADOS */}
        <div className="space-y-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Como Usar, Escolher e Proteger Sua Ferramenta Percussora
          </h2>

          {practicalSteps.map((step) => (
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

        {/* 7. BOX DE ALERTA DE USO */}
        <section className="mt-14 bg-amber-50 border-l-4 border-amber-500 p-6 sm:p-8 rounded-r-2xl shadow-sm">
          <div className="flex items-start gap-4">
            <div className="text-amber-600 shrink-0 mt-1">
              <ShieldAlert size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-amber-900 mb-3 uppercase tracking-wide">
                Atenção ao Calor Contínuo e Superfícies Frágeis
              </h3>
              <div className="space-y-3 text-sm text-amber-950 font-medium">
                <p className="mb-3 leading-relaxed">
                  Jamais ative o percutor sobre azulejos esmaltados ou pisos cerâmicos no início do furo, pois o impacto frontal trinca o revestimento instantaneamente.
                </p>
                <p className="mb-3 leading-relaxed">
                  Em sequências pesadas de vários furos na parede, faça pausas curtas de cinco minutos sempre que notar a carcaça quente para preservar a graxa e as bobinas do motor.
                </p>
                <p className="leading-relaxed">
                  Se a broca travar no concreto por excesso de resistência, alivie o gatilho na hora em vez de forçar lateralmente.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. ERROS COMUNS VS PRÁTICA RECOMENDADA */}
        <section className="mt-14">
          <h2 className="text-2xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            O Que Evitar vs. Prática Recomendada Com o Percutor
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-red-50 p-6 rounded-2xl border border-red-200">
              <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
                <AlertTriangle size={20} className="text-red-600" /> O que NÃO Fazer
              </h4>
              <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                <li>Deixar o modo martelo ligado para apertar parafusos em móveis ou madeira.</li>
                <li>Usar broca de aço rápido (HSS) ou três pontas com a percussão ativada.</li>
                <li>Furar azulejo esmaltado com impacto antes de atravessar a camada cerâmica.</li>
                <li>Pressionar todo o peso do corpo sobre a máquina bloqueando as saídas de ar.</li>
              </ul>
            </div>

            <div className="bg-yellow-50 p-6 rounded-2xl border border-[#FFD700]/50">
              <h4 className="font-bold text-[#713f12] mb-3 flex items-center gap-2 text-base">
                <Check size={20} className="text-[#854d0e]" /> Prática Recomendada
              </h4>
              <ul className="space-y-2 text-gray-800 text-sm list-disc list-inside">
                <li>Reservar a percussão exclusivamente para tijolo, bloco, reboco e concreto leve.</li>
                <li>Começar devagar sem impacto em azulejo e ligar o martelo só ao atingir a alvenaria.</li>
                <li>Recuar a broca ligada durante o furo para expulsar o pó mineral acumulado.</li>
                <li>Limpar o mandril e as entradas de ventilação com pincel seco após cada obra.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 9. PERGUNTAS FREQUENTES */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">
            Perguntas Frequentes Sobre Função Percutor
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
                        if (index === 1 && pIndex === 1) {
                          return (
                            <p key={pIndex} className="mb-3 leading-relaxed">
                              {p}
                              <a
                                href="/furadeira-com-ou-sem-impacto/"
                                className="text-[#854d0e] font-semibold hover:underline"
                              >
                                furadeira com ou sem impacto
                              </a>
                              .
                            </p>
                          );
                        }
                        if (index === 4 && pIndex === 1) {
                          return (
                            <p key={pIndex} className="mb-3 leading-relaxed">
                              {p}
                              <a
                                href="/como-trocar-o-carvao-da-furadeira/"
                                className="text-[#854d0e] font-semibold hover:underline"
                              >
                                como trocar o carvão da furadeira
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
              Furos Seguros em Alvenaria Com Controle Total
            </h2>

            <div className="prose prose-lg text-gray-300 max-w-none mx-auto font-medium space-y-4 text-sm sm:text-base">
              <p className="mb-4 leading-relaxed">
                Saber exatamente para que serve a função percutor permite aproveitar a mesma ferramenta em montagens de madeira e em instalações na parede sem forçar o motor.
              </p>
              <p className="mb-4 leading-relaxed">
                Combinando o modo martelo exclusivamente com brocas de vídea em alvenaria, fazendo furos-guia lentos e respeitando pausas térmicas, você obtém resultados limpos e duradouros.
              </p>
              <p className="leading-relaxed">
                Desative a percussão sempre que voltar para madeira, metal ou parafusos e mantenha o mandril e as ventoinhas limpos após cada serviço.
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
                Quando precisar furar uma parede revestida com azulejo ou porcelanato, cole um pequeno quadrado de fita crepe sobre a marcação e comece no modo broca sem percussão até vencer todo o esmalte cerâmico.
              </p>
              <p className="leading-relaxed">
                Só então mude o seletor para o ícone de martelo e conclua a profundidade na alvenaria traseira, garantindo furos limpos sem lascar nem rachar o revestimento.
              </p>
            </div>
          </div>
        </div>
      </div>

      <ExitIntentPopup />
    </div>
  );
};

export default OQueEFuncaoPercutorNaParafusadeira;
