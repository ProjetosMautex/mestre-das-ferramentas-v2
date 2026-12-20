import React, { useState } from 'react';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface RegulationRow {
  application: string;
  mode: string;
  gear: string;
  torque: string;
  accessory: string;
}

const regulationRows: RegulationRow[] = [
  {
    application: 'Montar móveis em MDF',
    mode: 'Parafuso',
    gear: '1 (baixa RPM)',
    torque: '3 a 7',
    accessory: 'Bit PH2 ou PZ2',
  },
  {
    application: 'Parafusar madeira maciça',
    mode: 'Parafuso',
    gear: '1 (baixa RPM)',
    torque: '10 a 16',
    accessory: 'Pré-furo + bit firme',
  },
  {
    application: 'Furar madeira ou metal fino',
    mode: 'Broca',
    gear: '2 (alta RPM)',
    torque: 'Travado',
    accessory: '3 pontas ou aço rápido',
  },
  {
    application: 'Furar parede ou tijolo',
    mode: 'Martelo (impacto)',
    gear: '2 (ou 1 em broca larga)',
    torque: 'Travado',
    accessory: 'Broca de vídea',
  },
];

const steps = [
  {
    number: 1,
    title: 'Confira a bateria ou alimentação e trave o gatilho',
    paragraphs: [
      'Encaixe a bateria carregada na base da ferramenta até ouvir o clique firme das travas laterais, ou conecte o cabo elétrico caso utilize um modelo com fio.',
      'Antes de encostar qualquer acessório no mandril, coloque a chave seletora de sentido na posição central (trava de segurança) para evitar acionamentos acidentais.',
    ],
  },
  {
    number: 2,
    title: 'Escolha e prenda a broca ou bit de forma centralizada',
    paragraphs: [
      'Selecione a broca compatível com o material ou a ponteira (PH2, PZ2, fenda ou Torx) que encaixe sem folga na cabeça do parafuso.',
      'Abra as castanhas do mandril girando no sentido anti-horário, insira a haste do acessório até o fundo deixando apenas a parte útil exposta e aperte manualmente até sentir firmeza total.',
    ],
  },
  {
    number: 3,
    title: 'Ajuste o seletor de função e o anel de torque',
    paragraphs: [
      'Para fixar ou soltar parafusos, posicione o colar seletor no ícone de parafuso e comece em um nível baixo de torque (entre 3 e 6 para MDF ou pinus), subindo apenas se faltar força antes de o parafuso rentear a peça.',
      'Para perfurar madeira ou metal, gire o anel até o ícone de broca (embreagem travada); em alvenaria ou tijolo, ative o ícone de martelo.',
    ],
  },
  {
    number: 4,
    title: 'Defina a marcha mecânica (1 ou 2) e o sentido de giro',
    paragraphs: [
      'Empurre o seletor superior para a marcha 1 (lenta) sempre que for parafusar ou abrir furos com brocas largas e serras-copo, preservando o controle e multiplicando o torque.',
      'Use o botão lateral de reversão no sentido horário para apertar e furar, ou empurre para o lado oposto (anti-horário) apenas quando precisar remover parafusos.',
    ],
  },
  {
    number: 5,
    title: 'Posicione a ferramenta a 90 graus e controle o gatilho',
    paragraphs: [
      'Apoie a ponta do bit ou da broca exatamente sobre a marcação feita com lápis ou punção, mantendo o punho alinhado no mesmo eixo do furo em ângulo reto.',
      'Pressione o gatilho de forma progressiva para iniciar devagar e aumente a rotação somente após o acessório firmar o caminho, aplicando pressão firme no eixo sem forçar os lados.',
    ],
  },
];

const commonMistakes = [
  'Deixar o anel seletor no modo broca ao parafusar, eliminando o desarme da embreagem e espanando a fenda ou afundando o parafuso no MDF.',
  'Prender a haste do bit ou da broca apoiada em apenas duas castanhas do mandril, fazendo a ponta girar torta e quebrar durante o furo.',
  'Entrar em madeira dura direto com broca de 8 mm ou 10 mm sem abrir antes um furo-guia de 2 mm ou 3 mm, forçando o motor e rachando a borda.',
  'Pressionar o gatilho no máximo logo na largada sobre azulejos, chapas lisas ou cabeças de parafuso antes de a ponta firmar o centro.',
];

const faqItems = [
  {
    question: 'Qual broca devo usar para cada tipo de material na furadeira com parafusadeira?',
    paragraphs: [
      'Para madeira e MDF, utilize brocas de três pontas ou ponta chata, que centralizam o corte sem lascar a superfície.',
      'Em metais, prefira brocas de aço rápido (HSS), e para paredes de alvenaria ou tijolo escolha brocas de vídea com ponta de metal duro.',
    ],
  },
  {
    question: 'Qual velocidade usar para parafusar e qual usar para furar?',
    paragraphs: [
      'Para parafusar, selecione sempre a marcha 1 (rotação baixa e maior torque), garantindo controle para não espanar a cabeça do parafuso nem afundar o bit na madeira.',
      'Para furar madeira fina, plástico ou metais leves com brocas pequenas, mude para a marcha 2 (rotação alta).',
    ],
  },
  {
    question: 'A furadeira deve ser mantida sempre reta durante o furo?',
    paragraphs: [
      'Sim, o eixo da broca precisa permanecer perpendicular (em ângulo de 90 graus) à superfície trabalhada do início ao fim da operação.',
      'Inclinar a máquina no meio do furo força as paredes da broca, alarga o buraco além do diâmetro da bucha e pode quebrar o acessório dentro do material.',
    ],
  },
  {
    question: 'Consigo furar parede de concreto com uma furadeira parafusadeira a bateria?',
    paragraphs: [
      'Sim, desde que o modelo conte com função impacto (ícone de martelo no seletor) e torque suficiente para empurrar a broca de vídea sem travar o motor.',
      'Em concretos estruturais muito densos ou vigas antigas, faça primeiro um furo-guia fino ou utilize uma furadeira com fio mais potente.',
    ],
  },
  {
    question: 'Como evitar que os bits e o mandril se desgastem rápido?',
    paragraphs: [
      'Alinhe sempre a ponteira exatamente com a fenda do parafuso antes de apertar o gatilho e regule o limitador de torque conforme a dureza da peça.',
      'Ao terminar o serviço, limpe o pó de madeira, gesso ou alvenaria das castanhas com um pincel seco para não travar a rosca interna do mandril.',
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

export const ComoUsarFuradeiraComParafusadeira: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira/como-usar-furadeira-com-parafusadeira.webp"
            alt="Uso prático de furadeira com parafusadeira em projeto doméstico na bancada"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 via-[#1a1a1a]/95 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Guia Prático de Operação
            </span>
            <h1 className="text-3xl md:text-5xl font-black mb-6 leading-tight tracking-tight text-white">
              Como Usar Furadeira com Parafusadeira:{' '}
              <span className="text-[#FFD700]">Do Mandril ao Torque Ideal</span>
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Aprenda a prender brocas e bits sem folga, regular o anel de torque, escolher entre a marcha lenta e a rápida e executar furos e montagens com segurança.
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
              Na bancada, quem pega uma máquina combinada pela primeira vez costuma travar justamente nos três ajustes que separam um furo limpo de um parafuso espanado: o aperto correto do mandril, o seletor de torque e a escolha entre a marcha lenta e a rápida.
            </p>
            <p className="leading-relaxed">
              Aprender como usar furadeira com parafusadeira exige menos força no braço e mais atenção à ordem das regulagens antes mesmo de encostar o gatilho na peça.
            </p>
            <p className="leading-relaxed">
              Se você ainda tem dúvidas sobre quando a função mista substitui máquinas dedicadas, confira também nosso guia sobre a{' '}
              <a href="/qual-a-diferenca-entre-parafusadeira-e-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                diferença entre parafusadeira e furadeira
              </a>
              .
            </p>
          </div>

          {/* Tabela Resumo de Regulagem */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
              Resumo Rápido de Regulagem por Tarefa
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Consulte esta tabela antes de começar qualquer reparo para alinhar modo, marcha e acessório sem forçar o motor.
            </p>
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-[#1a1a1a] text-white">
                  <tr>
                    <th className="p-3 font-bold">Aplicação</th>
                    <th className="p-3 font-bold">Seletor de Função</th>
                    <th className="p-3 font-bold">Marcha</th>
                    <th className="p-3 font-bold">Torque</th>
                    <th className="p-3 font-bold">Acessório</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  {regulationRows.map((row) => (
                    <tr key={row.application} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#1a1a1a]">{row.application}</td>
                      <td className="p-3">{row.mode}</td>
                      <td className="p-3">{row.gear}</td>
                      <td className="p-3">{row.torque}</td>
                      <td className="p-3">{row.accessory}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Passo a passo numerado */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
              Passo a Passo para Utilizar a Furadeira com Parafusadeira
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Seguir esta sequência mantém a broca centralizada, evita desperdício de carga e protege o acabamento da superfície.
            </p>

            <div className="space-y-6">
              {steps.map((step) => (
                <div key={step.number} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-3">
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
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-4 text-gray-700 leading-relaxed text-base">
              <p className="leading-relaxed">
                Caso tenha dúvida sobre qual diâmetro e ponta combinam com a bucha ou parafuso da sua instalação, consulte nosso guia sobre{' '}
                <a href="/como-saber-qual-broca-usar-na-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  como saber qual broca usar na furadeira
                </a>
                .
              </p>
              <p className="leading-relaxed">
                Para calibrar o anel de força sem afundar cabeças em móveis delicados, veja também nossa tabela completa de{' '}
                <a href="/qual-o-melhor-torque-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  torque ideal para parafusadeira
                </a>
                .
              </p>
            </div>
          </section>

          <BunnerDoMeio />

          {/* Segurança */}
          <section className="my-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
              Dicas de Segurança ao Utilizar a Furadeira com Parafusadeira
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base mb-6">
              <p className="leading-relaxed">
                Mesmo máquinas compactas de 12V geram rotação suficiente para lançar cavacos nos olhos ou torcer o punho quando uma broca trava em metal ou concreto.
              </p>
              <p className="leading-relaxed">
                Adotar cuidados simples antes de apertar o gatilho elimina quase todos os acidentes comuns em oficinas domésticas.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 flex items-start gap-3">
                <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                <p className="text-gray-700 text-sm leading-relaxed">
                  Use óculos de proteção em todas as perfurações e coloque protetor auricular ao acionar o modo impacto em alvenaria ou aço.
                </p>
              </div>
              <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 flex items-start gap-3">
                <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                <p className="text-gray-700 text-sm leading-relaxed">
                  Prenda peças soltas de madeira ou perfil metálico na bancada com sargentos em vez de segurá-las com a outra mão perto da broca.
                </p>
              </div>
              <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 flex items-start gap-3">
                <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                <p className="text-gray-700 text-sm leading-relaxed">
                  Evite roupas largas, relógios ou luvas folgadas próximas ao mandril giratório, pois o eixo pode puxar o tecido instantaneamente.
                </p>
              </div>
              <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 flex items-start gap-3">
                <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                <p className="text-gray-700 text-sm leading-relaxed">
                  Verifique o alinhamento de tomadas e registros na parede para não perfurar eletrodutos energizados ou canos de água, e retire a bateria antes de trocar pontas.
                </p>
              </div>
            </div>
          </section>

          {/* Projetos DIY */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Projetos DIY que Podem Ser Realizados com Segurança
            </h2>

            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-4 border border-gray-100">
              <img
                src="/images/blog/melhor-furadeira/Projetos-DIY-que-podem-ser-realizados-utilizando-furadeira-com-parafusadeira-1.webp"
                alt="Projetos DIY de marcenaria e montagem executados com furadeira e parafusadeira"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-96 w-auto object-contain rounded-xl"
              />
            </div>

            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Unir perfuração e aperto de parafusos na mesma ferramenta agiliza quase toda manutenção doméstica sem exigir duas caixas separadas.
              </p>
              <p className="leading-relaxed">
                Na prática diária, você resolve desde a fixação de prateleiras e suportes de TV na parede até a montagem completa de mesas, nichos e armários planos.
              </p>
              <p className="leading-relaxed">
                Em marcenaria leve, a máquina permite construir painéis ripados, floreiras de pinus, organizadores de oficina e quadros decorativos com furos escareados e acabamento limpo.
              </p>
              <p className="leading-relaxed">
                Ela também facilita a instalação de luminárias no teto, a fixação de canaletas elétricas, a troca de dobradiças frouxas e pequenos ajustes em brinquedos de madeira.
              </p>
              <p className="leading-relaxed">
                Antes de furar qualquer projeto novo, meça o centro dos apoios com trena e nível de bolha e marque cada ponto com lápis para evitar correções na parede depois.
              </p>
            </div>
          </section>

          {/* Diferenças entre Furadeira e Parafusadeira */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Diferenças Entre Furadeira e Parafusadeira na Prática
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Embora a maioria dos modelos atuais a bateria combine as duas funções no mesmo corpo, a mecânica dedicada de cada ferramenta responde a prioridades opostas.
              </p>
              <p className="leading-relaxed">
                Uma furadeira convencional prioriza rotações altas (acima de 2.500 RPM) e percussão forte para romper concreto duro, ferro espesso e vigas com brocas longas.
              </p>
              <p className="leading-relaxed">
                Já a parafusadeira entrega mais controle em baixa velocidade, freio eletrônico instantâneo e um colar de embreagem que desarma o giro assim que o parafuso encosta na superfície.
              </p>
              <p className="leading-relaxed">
                Na máquina 2 em 1 (furadeira/parafusadeira), você alterna entre esses dois comportamentos girando apenas o colar do mandril e a alavanca de duas marchas no topo da carcaça.
              </p>
              <p className="leading-relaxed">
                Para aprofundar cada recurso isolado, confira nossos guias dedicados sobre{' '}
                <a href="/como-usar-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  como usar parafusadeira passo a passo
                </a>{' '}
                e{' '}
                <a href="/como-usar-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  como usar furadeira com segurança
                </a>
                .
              </p>
            </div>
          </section>

          {/* Como Escolher e Regular Recursos */}
          <section className="mb-14 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Como Escolher e Regular os Principais Recursos da Ferramenta
            </h2>
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
              Avaliar três especificações técnicas antes da compra ou do ajuste na bancada evita que o motor falhe no meio de uma instalação pesada; compare os modelos testados no guia de{' '}
              <a href="/melhor-furadeira-e-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                melhor furadeira e parafusadeira
              </a>
              .
            </p>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                <h3 className="text-lg font-bold text-[#1a1a1a]">
                  Torque e Níveis de Embreagem (Nm)
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Medido em newton-metro (Nm), o torque indica a força de torção entregue ao bit ou à broca quando encontra resistência no material.
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Posições baixas protegem MDF e compensado fino, enquanto níveis altos puxam parafusos longos em madeira maciça sem travar.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                <h3 className="text-lg font-bold text-[#1a1a1a]">
                  Rotação do Motor (RPM) e Velocidade
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  A rotação por minuto (RPM) define o ritmo de corte da broca e a sensibilidade na entrada de parafusos.
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Rotações baixas oferecem controle ao iniciar em metal ou azulejo, ao passo que rotações elevadas aceleram furos limpos em madeira.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                <h3 className="text-lg font-bold text-[#1a1a1a]">
                  Autonomia de Bateria e Acessórios
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Baterias de íon de lítio mantêm carga armazenada sem efeito memória e entregam potência estável até perto do fim da descarga.
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Ter duas baterias no kit, luz de LED frontal e um jogo organizado de bits magnéticos evita pausas no meio da montagem.
                </p>
              </div>
            </div>
          </section>

          {/* Erros Comuns na Bancada */}
          <section className="mb-14 bg-amber-50 border border-amber-200 rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
              <AlertTriangleIcon className="w-6 h-6 text-[#854d0e] shrink-0" />
              <span>Erros Comuns na Bancada que Estragam Bits e Superfícies</span>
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
                    Quando for montar móveis em MDF ou compensado pela primeira vez, deixe o colar de torque inicialmente na posição 4 e faça um teste rápido em uma sobra de madeira.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Se a cabeça do parafuso ficar 1 mm para fora quando a embreagem estalar, suba apenas um ou dois cliques no anel até assentar perfeitamente rente sem afundar o laminado.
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
              Perguntas Frequentes Sobre Como Usar Furadeira com Parafusadeira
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
              Conclusão: Precisão Vem do Ajuste Antes do Gatilho
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Dominar como usar furadeira com parafusadeira depende de três hábitos rápidos antes de encostar na peça: prender a broca ou o bit alinhado no mandril, alternar entre o ícone de parafuso, broca ou martelo e casar a marcha com o material.
              </p>
              <p className="leading-relaxed">
                Respeitando a rotação certa para cada superfície e a posição reta de 90 graus, você evita parafusos espanados, protege móveis delicados e aproveita a máquina por muitos anos em projetos DIY e manutenções domésticas.
              </p>
            </div>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
