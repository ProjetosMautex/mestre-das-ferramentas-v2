import React, { useState } from 'react';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface ConcreteSpecRow {
  structure: string;
  machine: string;
  bitAndChuck: string;
  strategy: string;
}

const concreteSpecRows: ConcreteSpecRow[] = [
  {
    structure: 'Parede de alvenaria e reboco firme',
    machine: 'Furadeira de impacto (650W+)',
    bitAndChuck: 'Broca de vídea comum em mandril 3/8" ou 1/2"',
    strategy: 'Início lento sem desviar e impacto após firmar a ponta',
  },
  {
    structure: 'Concreto comum / bloco estrutural',
    machine: 'Furadeira de impacto (750W a 850W) com velocidade variável',
    bitAndChuck: 'Vídea reforçada bem apertada nos 3 furos do mandril',
    strategy: 'Furo-guia fino + pausas curtas para expulsar o pó',
  },
  {
    structure: 'Viga, laje ou coluna de concreto armado',
    machine: 'Martelete eletropneumático (pistão interno)',
    bitAndChuck: 'Broca de vídea com encaixe SDS Plus',
    strategy: 'Deixar o martelete golpear sem forçar com peso do corpo',
  },
];

const steps = [
  {
    number: 1,
    title: 'Coloque a broca e aperte o mandril nos três pontos',
    paragraphs: [
      'Escolha uma broca de vídea (carboneto de tungstênio) exatamente no diâmetro da bucha e centralize a haste dentro das castanhas do mandril.',
      'Se o mandril for de chave, aperte firmemente nos três orifícios laterais para impedir que a broca deslize ou vibre torta quando os golpes de impacto começarem.',
    ],
  },
  {
    number: 2,
    title: 'Marque o ponto exato com nível e crie um sulco guia',
    paragraphs: [
      'Use trena, nível de bolha e lápis para garantir o alinhamento horizontal ou vertical antes de encostar a máquina na parede.',
      'Dê um toque leve com a ponta de um prego ou punção sobre a marcação (ou cole fita crepe) para criar um pequeno guia mecânico que impede a broca de patinar no concreto liso.',
    ],
  },
  {
    number: 3,
    title: 'Comece em baixa rotação a 90 graus e controle o calor',
    paragraphs: [
      'Segure a furadeira perfeitamente perpendicular à superfície, comece devagar até a pastilha de vídea morder o concreto e só então suba a velocidade mantendo pressão constante sem empurrar em excesso.',
      'A cada 10 a 15 segundos de esforço contínuo, recue a broca girando devagar para expulsar o pó quente e dê pausas breves caso sinta aquecimento excessivo no corpo da máquina.',
    ],
  },
  {
    number: 4,
    title: 'Limpe o excesso de poeira do fundo antes da bucha',
    paragraphs: [
      'Após atingir a profundidade marcada, aspire ou sopre toda a poeira fina acumulada no fundo da cavidade antes de inserir a bucha plástica.',
      'Poeira solta dentro do furo reduz o atrito lateral da bucha e faz o parafuso perder ancoragem ao sustentar peso.',
    ],
    image: {
      src: '/images/blog/melhor-furadeira/como-furar-parede-de-concreto.webp',
      alt: 'Limpeza de pó e verificação após perfurar parede de concreto com furadeira',
    },
  },
];

const commonMistakes = [
  'Tentar furar concreto com broca de aço rápido (HSS) de metal ou broca de madeira, o que queima e arredonda o fio no primeiro segundo.',
  'Apertar o mandril de chave em apenas um dos três orifícios, deixando a haste frouxa para escorregar sob impacto.',
  'Pressionar com todo o peso do corpo contra a parede em vez de deixar o impacto golpear e a canaleta helicoidal expulsar o pó.',
  'Continuar forçando no mesmo ponto quando a broca encontra ferro de vergalhão ou começa a soltar faíscas e cheiro de queimado.',
];

const faqItems = [
  {
    question: 'Por que não posso usar broca de aço rápido (HSS) para furar concreto?',
    paragraphs: [
      'Brocas HSS foram temperadas para cortar chapas metálicas apenas por cisalhamento giratório e não suportam as batidas nem a abrasão da areia e da brita no concreto.',
      'Em poucos segundos o atrito destempera e derrete a ponta; apenas brocas com pastilha soldada de vídea (carboneto de tungstênio) resistem ao impacto em alvenaria e concreto.',
    ],
  },
  {
    question: 'O que fazer se a broca bater em um vergalhão de ferro dentro da viga?',
    paragraphs: [
      'Se o avanço parar de repente com som metálico agudo ou pequenas faíscas, solte o gatilho imediatamente para não quebrar a pastilha de vídea.',
      'Desloque a marcação do furo de 2 cm a 3 cm para o lado para desviar da barra estrutural de aço em vez de tentar cortar o vergalhão.',
    ],
  },
  {
    question: 'Qual a potência mínima da furadeira para encarar parede de concreto?',
    paragraphs: [
      'Para furos residenciais ocasionais em paredes de concreto com buchas de 6 mm a 8 mm, uma furadeira de impacto com velocidade variável entre 650W e 850W dá conta sem superaquecer.',
      'Para furos em série, diâmetros acima de 10 mm ou vigas de concreto armado muito denso, o ideal é partir para um martelete eletropneumático com encaixe SDS Plus.',
    ],
  },
  {
    question: 'Posso resfriar a ponta da broca de vídea com água fria quando esquentar?',
    paragraphs: [
      'Não mergulhe a pastilha incandescente diretamente em água gelada, pois o choque térmico pode microtrincar ou soltar a solda da ponta de vídea.',
      'O procedimento seguro é parar por alguns segundos ao ar livre e alternar entre duas brocas iguais quando houver muitos furos seguidos.',
    ],
  },
];

const CheckIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const AlertTriangleIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const LightbulbIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M9 18h6" />
    <path d="M10 22h4" />
    <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
  </svg>
);

const ChevronDownIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

export const ComoFurarParedeDeConcretoComFuradeira: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira/como-furar-parede-de-concreto-com-furadeira.webp"
            alt="Perfuração de parede de concreto resistente com furadeira de impacto e broca de vídea"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 via-[#1a1a1a]/95 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Guia Técnico em Concreto e Vigas
            </span>
            <h1 className="text-3xl md:text-5xl font-black mb-6 leading-tight tracking-tight text-white">
              Como Furar Parede de Concreto com Furadeira:{' '}
              <span className="text-[#FFD700]">Broca de Vídea, Percussão e Resfriamento</span>
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Veja como escolher entre furadeira de impacto e martelete, usar broca de vídea sem queimar a ponta, fazer o furo piloto e limpar o canal para a bucha travar firme.
            </p>
            <div className="inline-flex items-center justify-center gap-3 bg-white/10 border border-white/15 px-4 py-2 rounded-full">
              <a
                href="/author/andre-carvalho/"
                className="inline-flex items-center gap-2.5 text-sm font-semibold text-white hover:text-[#FFD700] transition-colors"
              >
                <img
                  src="/images/autores/andre-carvalho.webp"
                  alt=""
                  aria-hidden="true"
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full object-cover border border-[#FFD700]/60"
                />
                <span>Por André Carvalho</span>
              </a>
            </div>
          </div>
        </section>

        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Introdução direta de bancada */}
          <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-12">
            <p className="leading-relaxed">
              Quando a ponta patina fazendo barulho agudo e a parede mal sai do lugar, o problema quase nunca é falta de força no braço, mas tentar vencer concreto rígido sem impacto ativo ou usando a broca errada.
            </p>
            <p className="leading-relaxed">
              Dominar como furar parede de concreto com furadeira depende de alinhar quatro peças na bancada: função percussão ligada, broca de vídea com canaleta helicoidal limpa, sulco guia no ponto marcado e pausas curtas para não destemperar o metal duro.
            </p>
            <p className="leading-relaxed">
              Se você ainda não sabe se a parede é de alvenaria comum, tijolo furado ou concreto armado, vale revisar antes o guia geral de{' '}
              <a href="/como-furar-parede-com-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                como furar parede com furadeira
              </a>
              .
            </p>
          </div>

          {/* Tabela Resumo */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
              Equipamento e Broca Certos para Cada Dureza de Parede
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Compare o nível de exigência da estrutura para escolher entre furadeira de impacto tradicional ou martelete antes de forçar o motor.
            </p>
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-[#1a1a1a] text-white">
                  <tr>
                    <th className="p-3 font-bold">Tipo de Estrutura</th>
                    <th className="p-3 font-bold">Máquina Indicada</th>
                    <th className="p-3 font-bold">Broca e Mandril</th>
                    <th className="p-3 font-bold">Técnica de Avanço</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  {concreteSpecRows.map((row) => (
                    <tr key={row.structure} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#1a1a1a]">{row.structure}</td>
                      <td className="p-3">{row.machine}</td>
                      <td className="p-3">{row.bitAndChuck}</td>
                      <td className="p-3">{row.strategy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Acessórios, Broca e Furadeira */}
          <section className="mb-14 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Acessórios, Broca de Vídea e Máquina Ideal para Concreto
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                <h3 className="text-lg font-bold text-[#1a1a1a]">
                  Acessórios e EPIs
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Reúna furadeira de impacto ou martelete, trena, nível, lápis, fita crepe, detector de metais e um prego ou punção para o sulco piloto.
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Óculos de segurança, máscara contra poeira e protetor auricular são obrigatórios antes de começar.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                <h3 className="text-lg font-bold text-[#1a1a1a]">
                  Broca de Vídea ou SDS
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Use exclusivamente pontas soldadas de carboneto de tungstênio (vídea), com canaleta helicoidal limpa para expulsar o pó e evitar superaquecimento — saiba mais em{' '}
                  <a href="/o-que-e-broca-de-videa/" className="text-[#854d0e] font-semibold hover:underline">
                    o que é broca de vídea
                  </a>
                  .
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Para marteletes em vigas rígidas, entenda o encaixe em{' '}
                  <a href="/o-que-sao-as-brocas-sds-e-hss-e-qual-e-a-diferenca-entre-elas/" className="text-[#854d0e] font-semibold hover:underline">
                    diferença entre brocas SDS e HSS
                  </a>
                  .
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                <h3 className="text-lg font-bold text-[#1a1a1a]">
                  Furadeira para Concreto
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Para uso doméstico em concreto, priorize modelos com função impacto entre 650W e 850W e gatilho com velocidade variável para não derrapar na entrada.
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Veja modelos testados para alvenaria pesada no ranking da{' '}
                  <a href="/melhor-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    melhor furadeira
                  </a>
                  .
                </p>
              </div>
            </div>
          </section>

          <BunnerDoMeio />

          {/* Passo a Passo */}
          <section className="my-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
              Como Furar Parede de Concreto: Passo a Passo em 4 Etapas
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Siga esta sequência técnica para evitar que a broca escorregue na pintura, alargue o furo ou superaqueça dentro da parede.
            </p>

            <div className="space-y-6">
              {steps.map((step) => (
                <div key={step.number} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-[#FFD700] text-[#1a1a1a] font-extrabold text-sm flex items-center justify-center shrink-0">
                      {step.number}
                    </span>
                    <h3 className="text-xl font-bold text-[#1a1a1a]">{step.title}</h3>
                  </div>
                  {step.paragraphs.map((text, idx) => (
                    <p key={idx} className="text-gray-700 leading-relaxed text-base">
                      {text}
                    </p>
                  ))}
                  {step.image && (
                    <div className="w-full flex justify-center bg-gray-50 rounded-xl p-4 border border-gray-100 mt-4">
                      <img
                        src={step.image.src}
                        alt={step.image.alt}
                        width={800}
                        height={533}
                        loading="lazy"
                        className="max-h-96 w-auto object-contain rounded-xl"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <p className="text-gray-700 mt-6 text-base leading-relaxed">
              Para acertar a combinação exata entre milímetro da broca de vídea, bucha e peso suportado no concreto, consulte nossa tabela de{' '}
              <a href="/que-broca-e-bucha-eu-uso-na-parede/" className="text-[#854d0e] font-semibold hover:underline">
                que broca e bucha usar na parede
              </a>
              .
            </p>
          </section>

          {/* Furadeira Impacto vs Martelete */}
          <section className="mb-14 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Furadeira com Função Martelete ou Martelete Perfurador Rompedor?
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
                <h3 className="text-xl font-bold text-[#1a1a1a]">
                  Furadeira de Impacto (Mecânica)
                </h3>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                  Gera pequenos socos mecânicos por duas catracas dentadas combinados com alta rotação, sendo ágil e econômica para tijolo, reboco e furos pontuais em paredes comuns de concreto.
                </p>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                  Em vigas de concreto armado muito denso ou brocas largas de 10 mm a 12 mm, costuma exigir esforço pesado e pode aquecer o motor rápido.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
                <h3 className="text-xl font-bold text-[#1a1a1a]">
                  Martelete Eletropneumático (Pistão)
                </h3>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                  Utiliza um pistão pneumático interno que dispara golpes secos de alta energia cinética enquanto gira a broca SDS Plus, vencendo concreto estrutural denso em segundos quase sem pressão do operador.
                </p>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                  É a ferramenta recomendada sempre que houver sequência contínua de furos ou instalação de suportes pesados em colunas e lajes.
                </p>
              </div>
            </div>
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              Se quiser comparar em detalhes a energia de golpe, os encaixes e os limites de cada máquina, confira também o guia sobre{' '}
              <a href="/qual-a-diferenca-entre-furadeira-de-impacto-e-martelete/" className="text-[#854d0e] font-semibold hover:underline">
                diferença entre furadeira de impacto e martelete
              </a>
              .
            </p>
          </section>

          {/* Dicas de mestre para segurança */}
          <section className="mb-14 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Dicas de Mestre para Segurança ao Furar Concreto
            </h2>
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 space-y-3">
              <ul className="space-y-3 text-gray-800 text-sm sm:text-base">
                <li className="flex items-start gap-2.5">
                  <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>Passe sempre um detector de metais ou scanner de parede antes de furar para localizar conduítes elétricos, canos de água e ferragens da viga.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>Mantenha os dois pés firmes no chão, corpo equilibrado e empunhadura auxiliar bem apertada para segurar trancos se a broca travar em uma brita.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>Não dispense óculos de proteção e protetor auricular, e interrompa imediatamente se notar faíscas metálicas, barulho estridente ou cheiro de queimado.</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Erros Comuns */}
          <section className="mb-14 bg-amber-50 border border-amber-200 rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
              <AlertTriangleIcon className="w-6 h-6 text-[#854d0e] shrink-0" />
              <span>Erros Comuns que Queimam a Broca no Concreto</span>
            </h2>
            <ul className="space-y-3 text-gray-800 text-sm sm:text-base list-disc pl-5">
              {commonMistakes.map((mistake, idx) => (
                <li key={idx}>{mistake}</li>
              ))}
            </ul>
          </section>

          {/* Dica Prática do Especialista */}
          <section className="mb-16">
            <div className="bg-yellow-50 border border-[#FFD700] rounded-2xl p-6 sm:p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <img
                  src="/images/autores/andre-carvalho.webp"
                  alt="André Carvalho, especialista em ferramentas elétricas"
                  width={128}
                  height={128}
                  loading="lazy"
                  className="w-20 h-20 rounded-full object-cover border-2 border-[#FFD700] shrink-0"
                />
                <div className="space-y-3">
                  <h2 className="text-xl font-bold text-[#1a1a1a] flex items-center gap-2">
                    <LightbulbIcon className="w-5 h-5 text-[#854d0e] shrink-0" />
                    <span>Dica Prática do Especialista na Bancada</span>
                  </h2>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Ao precisar abrir um furo de 8 mm ou 10 mm em viga de concreto estrutural usando uma furadeira comum de impacto, não tente entrar direto com a broca grossa.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Abra primeiro um furo piloto com broca de vídea de 4 mm ou 5 mm até a profundidade marcada e só então alargue para 8 mm ou 10 mm — a ponta grossa entra guiada, vence a brita muito mais rápido e o motor trabalha frio.
                  </p>
                  <p className="text-xs text-[#713f12] font-semibold">
                    Assinado por{' '}
                    <a href="/author/andre-carvalho/" className="underline hover:text-[#1a1a1a]">
                      André Carvalho
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </section>

          <BunnerDoMeio />

          {/* FAQ Acordeão */}
          <section className="my-16">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-8 text-center">
              Perguntas Frequentes Sobre Furar Concreto
            </h2>
            <div className="space-y-4">
              {faqItems.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors"
                    >
                      <span className="flex items-center gap-3 font-bold text-[#1a1a1a] text-base sm:text-lg">
                        <span className="w-7 h-7 rounded-full bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <span>{item.question}</span>
                      </span>
                      <ChevronDownIcon
                        className={`w-5 h-5 text-gray-600 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-gray-100 space-y-3 text-gray-700 leading-relaxed text-sm sm:text-base">
                        {item.paragraphs.map((p, pIdx) => (
                          <p key={pIdx} className="leading-relaxed">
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

          {/* Conclusão */}
          <section className="mt-14 bg-[#1a1a1a] text-white p-8 md:p-10 rounded-2xl shadow-lg">
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#FFD700] mb-5">
              Conclusão: Técnica e Broca Certa Vencem o Concreto
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Saber como furar parede de concreto com furadeira troca o esforço exaustivo por método preciso: escolher a broca de vídea correta, apertar firme no mandril, fazer a marcação guia e respeitar pausas para expulsar o pó.
              </p>
              <p className="leading-relaxed">
                Alinhando a potência da furadeira de impacto — ou partindo para o martelete em vigas densas — às regras de detecção de canos e uso de EPIs, você consegue furos limpos e fixações seguras por muitos anos.
              </p>
            </div>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
