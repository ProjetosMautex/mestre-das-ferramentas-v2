import React, { useState } from 'react';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface WallHardwareRow {
  surface: string;
  bit: string;
  anchor: string;
  drillMode: string;
}

const wallHardwareRows: WallHardwareRow[] = [
  {
    surface: 'Alvenaria comum ou tijolo maciço',
    bit: 'Broca de vídea (6 mm ou 8 mm)',
    anchor: 'Bucha plástica com anel (S6 ou S8)',
    drillMode: 'Função impacto ligada',
  },
  {
    surface: 'Tijolo furado / bloco oco',
    bit: 'Broca de vídea no diâmetro exato',
    anchor: 'Bucha universal expansível em nó (MU)',
    drillMode: 'Rotação firme sem martelar forte no início',
  },
  {
    surface: 'Drywall ou teto de gesso',
    bit: 'Broca fina para drywall ou madeira',
    anchor: 'Bucha borboleta ou basculante para oco',
    drillMode: 'Sem impacto e velocidade baixa',
  },
  {
    surface: 'Painel ou viga de madeira',
    bit: 'Broca três pontas fina (pré-furo)',
    anchor: 'Parafuso direto para madeira (sem bucha)',
    drillMode: 'Sem impacto, marcha lenta ao parafusar',
  },
];

const steps = [
  {
    number: 1,
    title: 'Marque a altura com nível, fure a parede e encaixe as buchas',
    paragraphs: [
      'Posicione o primeiro suporte no ponto planejado e use o nível de bolha para transferir a marcação do segundo suporte perfeitamente alinhada ao piso.',
      'Com a furadeira no modo impacto e fita crepe sobre o lápis, fure mantendo a máquina a 90 graus até a profundidade da bucha e bata suavemente com o martelo até deixá-la rente ao reboco.',
    ],
  },
  {
    number: 2,
    title: 'Fixe os suportes com aperto firme sem espanar',
    paragraphs: [
      'Alinhe a base do suporte sobre as buchas e aperte os parafusos com chave adequada ou parafusadeira em torque médio até eliminar qualquer jogo.',
      'Confira o nível de bolha mais uma vez antes do aperto final para evitar que um suporte fique milímetros acima do outro.',
    ],
  },
  {
    number: 3,
    title: 'Centralize o varão com sobra de 10 cm nas laterais',
    paragraphs: [
      'Encaixe a barra nos suportes deixando cerca de 10 cm de sobra para fora de cada lado da janela, garantindo bloqueio de luz nas bordas e simetria visual.',
      'Ajuste os parafusos trava laterais dos suportes assim que confirmar o nivelamento horizontal do tubo.',
    ],
  },
  {
    number: 4,
    title: 'Instale as ponteiras e teste o deslizamento da barra',
    paragraphs: [
      'Prenda as ponteiras decorativas nas extremidades e confira se o conjunto permanece firme sem rangidos metálicos nem folgas nos encaixes.',
    ],
    image: {
      src: '/images/blog/melhor-furadeira/colocar-cortina-com-parafusadeira.webp',
      alt: 'Fixação dos suportes do varão de cortina com parafusadeira na parede',
    },
  },
  {
    number: 5,
    title: 'Passe o tecido distribuindo os ilhoses por igual',
    paragraphs: [
      'Deslize a cortina pelo varão mantendo o primeiro e o último ilhós do lado de fora de cada suporte para que o tecido abra suavemente e o peso não concentre em um ponto só.',
    ],
  },
  {
    number: 6,
    title: 'Confira o paralelismo do varão com o nível de bolha',
    paragraphs: [
      'Se notar atrito nos ilhoses ou queda visual em um dos lados, apoie o nível de bolha sobre o tubo e corrija pequenas folgas nos suportes antes de concluir.',
    ],
    image: {
      src: '/images/blog/melhor-furadeira/Ajuste-a-altura-do-varao-com-nivel-de-bolha.webp',
      alt: 'Ajuste preciso da altura e alinhamento do varão de cortina com nível de bolha',
    },
  },
  {
    number: 7,
    title: 'Avalie a altura final em relação à janela e ao rodapé',
    paragraphs: [
      'Observe de longe se a barra ficou paralela à esquadria superior da janela e se a barra inferior do tecido não arrasta de forma desigual no piso.',
    ],
  },
  {
    number: 8,
    title: 'Limpe o pó da parede antes de manipular tecidos claros',
    paragraphs: [
      'Recolha os detritos do chão e passe um pano levemente úmido nos suportes e na pintura para remover pó de tijolo ou marcas de lápis.',
    ],
  },
  {
    number: 9,
    title: 'Faça o teste completo de abertura e fechamento',
    paragraphs: [
      'Puxe a cortina de ponta a ponta algumas vezes para garantir deslizamento contínuo sem que o varão ceda ou balance nos apoios.',
    ],
  },
  {
    number: 10,
    title: 'Realize a vistoria final de travas, ponteiras e comprimento',
    paragraphs: [
      'Confirme que todas as ponteiras estão travadas e que eventuais excessos de comprimento do tubo foram acertados dentro das medidas planejadas.',
    ],
  },
];

const curtainRodTypes = [
  {
    title: '1. Varão de plástico',
    description:
      'Econômico e imune à umidade, funciona bem em banheiros e áreas de serviço com cortinas leves, mas enverga se receber tecidos pesados.',
  },
  {
    title: '2. Varão de alumínio',
    description:
      'Leve, resistente à corrosão em regiões litorâneas e robusto o bastante para sustentar blackouts sem enferrujar ao longo dos anos.',
  },
  {
    title: '3. Varão de madeira',
    description:
      'Entrega acabamento clássico e acolhedor, exigindo verniz ou selador contra umidade e suportes reforçados pelo peso maior da barra maciça.',
  },
  {
    title: '4. Varão de aço',
    description:
      'Opção de alta rigidez estrutural para vãos largos e cortinas volumosas de sarja ou veludo, mantendo o tubo reto sem ceder no meio.',
  },
  {
    title: '5. Varão em zamac',
    description:
      'Liga metálica densa de zinco, alumínio, magnésio e cobre que combina alta resistência mecânica com banhos sofisticados em níquel escovado ou dourado.',
  },
  {
    title: '6. Suporte simples vs. duplo e triplo',
    description:
      'O suporte simples atende tecidos leves como voil; suportes duplos ou triplos somam blackout atrás e voil na frente com buchas de alta expansão.',
  },
];

const commonMistakes = [
  'Furar a parede sem passar detector de metais ou conferir o alinhamento de tomadas e registros, arriscando atingir canos ou eletrodutos.',
  'Usar bucha comum de parede em teto de gesso ou drywall em vez de bucha tipo borboleta ou basculante, causando quedas com o peso do tecido.',
  'Marcar os furos olhando só a distância do teto com trena em prédios antigos, já que lajes muitas vezes têm desnível e deixam o varão visivelmente torto.',
  'Deixar os ilhoses das pontas presos entre os dois suportes em vez de colocá-los para fora, travando a abertura completa da cortina.',
];

const faqItems = [
  {
    question: 'Qual a medida certa de altura e largura para furar o suporte da cortina?',
    paragraphs: [
      'Em paredes padrão, deixe o varão de 10 cm a 15 cm acima da moldura da janela (ou próximo ao teto para alongar o pé-direito) e avance pelo menos 10 cm a 15 cm para cada lateral.',
      'Essa sobra lateral evita que frestas de luz escapem pelas beiradas quando a cortina estiver fechada.',
    ],
  },
  {
    question: 'Como evitar muita sujeira de pó na hora de furar a parede?',
    paragraphs: [
      'Dobre um pedaço de papel em formato de envelope ou post-it e cole logo abaixo da marcação feita a lápis com fita crepe para aparar todo o pó que cai do furo.',
      'Você também pode manter o bocal do aspirador de pó encostado abaixo da broca durante a perfuração.',
    ],
  },
  {
    question: 'Por que colar fita crepe antes de encostar a broca na parede?',
    paragraphs: [
      'A fita crepe cria atrito na entrada da broca, impedindo que a ponta patine sobre tinta acetinada ou azulejo e reduzindo lascas no reboco ao redor do furo.',
    ],
  },
  {
    question: 'Posso usar bucha comum para colocar varão de cortina no gesso?',
    paragraphs: [
      'Não, buchas comuns não têm onde expandir em placas finas de gesso e acabam arrancando um pedaço do forro assim que a cortina é puxada.',
      'Use sempre buchas específicas para superfície oca, como o modelo borboleta ou basculante, respeitando distância mínima de 5 cm a 10 cm da parede.',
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

export const ComoUsarFuradeiraParaColocarCortina: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira/como-usar-furadeira-para-colocar-cortina_.webp"
            alt="Instalação de suporte de cortina com furadeira e nível de bolha"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 via-[#1a1a1a]/95 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Guia de Instalação Residencial
            </span>
            <h1 className="text-3xl md:text-5xl font-black mb-6 leading-tight tracking-tight text-white">
              Como Usar a Furadeira para Colocar Cortina:{' '}
              <span className="text-[#FFD700]">Nivelamento, Buchas e Fixação Segura</span>
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Veja o passo a passo completo para marcar com nível de bolha, escolher broca e bucha por tipo de parede ou teto de gesso e instalar varões e persianas sem erro.
            </p>
            <div className="inline-flex items-center justify-center gap-3 bg-white/10 border border-white/15 px-4 py-2 rounded-full">
              <a
                href="/author/severino-torquato/"
                className="inline-flex items-center gap-2.5 text-sm font-semibold text-white hover:text-[#FFD700] transition-colors"
              >
                <img
                  src="/images/autores/severino-torquato.webp"
                  alt=""
                  aria-hidden="true"
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full object-cover border border-[#FFD700]/60"
                />
                <span>Por Severino Torquato</span>
              </a>
            </div>
          </div>
        </section>

        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Introdução direta de bancada */}
          <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-12">
            <p className="leading-relaxed">
              Na hora de pendurar um varão novo, o problema quase nunca está no peso do tecido, mas em três descuidos fáceis de evitar: furar sem conferir o nível de bolha, errar a bucha da parede e atingir algum conduíte atrás do reboco.
            </p>
            <p className="leading-relaxed">
              Entender como usar a furadeira para colocar cortina com método garante suportes firmes desde o primeiro furo, alinhamento perfeito com a janela e deslizamento leve sem precisar refazer a pintura depois.
            </p>
            <p className="leading-relaxed">
              Se você ainda vai equipar a maleta para unir furação e aperto em casa, confira modelos indicados no guia de{' '}
              <a href="/melhor-furadeira-e-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                melhor furadeira e parafusadeira
              </a>
              .
            </p>
          </div>

          {/* Tabela Resumo por Tipo de Parede */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
              Qual Broca, Bucha e Modo Usar em Cada Parede
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Confira a combinação correta de ferragem antes de encostar a máquina na superfície.
            </p>
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-[#1a1a1a] text-white">
                  <tr>
                    <th className="p-3 font-bold">Tipo de Parede / Teto</th>
                    <th className="p-3 font-bold">Broca Indicada</th>
                    <th className="p-3 font-bold">Bucha Recomendada</th>
                    <th className="p-3 font-bold">Ajuste da Furadeira</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  {wallHardwareRows.map((row) => (
                    <tr key={row.surface} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#1a1a1a]">{row.surface}</td>
                      <td className="p-3">{row.bit}</td>
                      <td className="p-3">{row.anchor}</td>
                      <td className="p-3">{row.drillMode}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-gray-700 mt-4 text-sm sm:text-base leading-relaxed">
              Para acertar exatamente o diâmetro entre bucha e parafuso conforme a carga do varão, veja também nosso guia sobre{' '}
              <a href="/que-broca-e-bucha-eu-uso-na-parede/" className="text-[#854d0e] font-semibold hover:underline">
                qual broca e bucha usar na parede
              </a>
              .
            </p>
          </section>

          {/* O que precisa e Preparação */}
          <section className="mb-14 grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
              <h2 className="text-2xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
                O Que Você Precisa Antes de Furar
              </h2>
              <ul className="space-y-2.5 text-gray-700 text-sm sm:text-base">
                <li className="flex items-start gap-2.5">
                  <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>Furadeira (ou parafusadeira de impacto) e brocas compatíveis com alvenaria, drywall ou madeira.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>Trena metálica, lápis de marcação e nível de bolha para alinhar os suportes.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>Suportes, parafusos e buchas dimensionados para o peso total do tecido e do varão.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>Chave de fenda ou bits compatíveis, martelo leve e óculos de proteção.</span>
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
              <h2 className="text-2xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
                Preparação Segura do Ambiente
              </h2>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Antes de acionar o gatilho, faça uma varredura com detector de metais ao redor da janela para garantir que não existem eletrodutos ou canos atrás dos pontos marcados.
              </p>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Forre móveis ou sofás abaixo da janela com plástico, feche as folhas de vidro para não espalhar pó fino e cole fita crepe exatamente sobre a marcação do lápis para não lascar a pintura.
              </p>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Se ainda tiver dúvidas sobre postura e pressão ao perfurar reboco, veja nossas dicas de{' '}
                <a href="/como-furar-parede-com-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  como furar parede com furadeira
                </a>
                .
              </p>
            </div>
          </section>

          {/* Passo a Passo Completo */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
              Passo a Passo para Instalar o Varão de Cortina Sem Errar
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Siga esta ordem prática para marcar, furar, nivelar e pendurar a cortina com estabilidade duradoura.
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
          </section>

          <BunnerDoMeio />

          {/* Teto de gesso, cortina no varão e 2 cortinas */}
          <section className="my-14 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Teto de Gesso, Ajuste do Tecido e Cortina Dupla
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                <h3 className="text-lg font-bold text-[#1a1a1a]">
                  Fixar no Teto de Gesso
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Mantenha os suportes de 5 cm a 10 cm afastados da parede e utilize sempre buchas borboleta ou basculantes para distribuir a tração atrás da placa sem rachar o forro.
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Veja cuidados extras ao trabalhar nesse material em{' '}
                  <a href="/pode-furar-drywall-com-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    como furar drywall com furadeira
                  </a>
                  .
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                <h3 className="text-lg font-bold text-[#1a1a1a]">
                  Caimento do Tecido no Varão
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Distribua os ilhoses de modo uniforme alternando os dois lados da janela para manter as ondas simétricas sem tencionar o centro.
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Sempre deixe o primeiro e o último ilhós pelo lado de fora dos suportes para impedir que a cortina enrosque na hora de fechar.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                <h3 className="text-lg font-bold text-[#1a1a1a]">
                  Duas Cortinas Juntas
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Com suporte duplo, instale primeiro o blackout ou tecido leve na barra traseira junto à janela e deixe o voil decorativo na haste dianteira.
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Como a carga dobra sobre os parafusos, prefira buchas de 8 mm de boa expansão na alvenaria.
                </p>
              </div>
            </div>
          </section>

          {/* Tipos de varão */}
          <section className="mb-14 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Tipos de Varão de Cortina: Como Escolher pelo Peso
            </h2>
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
              Escolher o material certo evita que o tubo envergue no meio do vão após alguns meses de uso.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {curtainRodTypes.map((rod) => (
                <div key={rod.title} className="bg-gray-50 p-5 rounded-xl border border-gray-200 space-y-2">
                  <h3 className="text-lg font-bold text-[#1a1a1a]">{rod.title}</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">{rod.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Como instalar persiana */}
          <section className="mb-14 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Como Instalar Cortina Persiana com a Furadeira
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Antes de marcar os furos de uma persiana, defina se ela ficará embutida dentro do vão da janela ou fixada por fora cobrindo a moldura lateral.
              </p>
              <p className="leading-relaxed">
                Como o peso da peça se concentra integralmente nos dois ou três suportes das extremidades, use o nível de bolha para zerar qualquer inclinação e garanta buchas totalmente firmes antes de encaixar o comando de recolhimento.
              </p>
              <p className="leading-relaxed">
                Para revisar todos os cuidados de empunhadura segura da máquina em altura, consulte o guia de{' '}
                <a href="/como-usar-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  como usar furadeira com segurança
                </a>
                .
              </p>
            </div>
          </section>

          {/* Erros Comuns */}
          <section className="mb-14 bg-amber-50 border border-amber-200 rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
              <AlertTriangleIcon className="w-6 h-6 text-[#854d0e] shrink-0" />
              <span>Erros Comuns ao Instalar Varão de Cortina</span>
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
                  src="/images/autores/severino-torquato.webp"
                  alt="Severino Torquato, especialista em ferramentas elétricas"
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
                    Em vez de confiar só na trena medindo do teto para baixo, marque o primeiro suporte com lápis e transfira a altura do outro lado usando um nível de bolha ou mangueira de nível, pois muitas vigas e tetos têm diferença de até 1 cm entre os cantos.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Também vale enrolar uma tira de fita crepe na broca na mesma medida do comprimento da bucha para saber a hora exata de parar o furo sem atravessar um tijolo fino ou fazer buraco fundo demais.
                  </p>
                  <p className="text-xs text-[#713f12] font-semibold">
                    Assinado por{' '}
                    <a href="/author/severino-torquato/" className="underline hover:text-[#1a1a1a]">
                      Severino Torquato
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
              Perguntas Frequentes Sobre Instalar Cortina com Furadeira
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
              Conclusão: Medida Certa Garante Suporte Firme por Anos
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Saber como usar a furadeira para colocar cortina depende mais de preparação cuidadosa do que de força no gatilho: conferir tubulações, alinhar tudo com nível de bolha e casar a bucha com alvenaria ou gesso garante fixação segura.
              </p>
              <p className="leading-relaxed">
                Escolhendo o varão compatível com o peso do tecido e testando o deslizamento antes da limpeza final, você transforma o ambiente em poucos minutos com acabamento limpo e duradouro.
              </p>
            </div>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
