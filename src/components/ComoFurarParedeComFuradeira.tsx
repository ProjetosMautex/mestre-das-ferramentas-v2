import React, { useState } from 'react';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface WallDrillingRow {
  wallType: string;
  bitType: string;
  diameterRule: string;
  machineSetting: string;
}

const wallDrillingRows: WallDrillingRow[] = [
  {
    wallType: 'Alvenaria comum / tijolo',
    bitType: 'Broca de vídea',
    diameterRule: 'Mesmo diâmetro da bucha (ex.: bucha 6 = broca 6 mm)',
    machineSetting: 'Impacto ligado, início lento e firme',
  },
  {
    wallType: 'Concreto estrutural / viga',
    bitType: 'Vídea reforçada (ou SDS Plus)',
    diameterRule: 'Furo-guia fino + broca na medida final',
    machineSetting: 'Impacto ligado com pausas para resfriar',
  },
  {
    wallType: 'Drywall (gesso acartonado)',
    bitType: 'Aço carbono ou broca fina de madeira',
    diameterRule: 'Compatível com bucha borboleta / basculante',
    machineSetting: 'Sem impacto, rotação baixa e mão leve',
  },
  {
    wallType: 'Azulejo, porcelanato ou granito',
    bitType: 'Broca diamantada ou ponta flecha',
    diameterRule: 'Fure o esmalte no diâmetro exato antes da bucha',
    machineSetting: 'Sem impacto até cruzar a peça cerâmica',
  },
];

const practicalSteps = [
  {
    number: 1,
    title: 'Defina a profundidade exata antes de ligar o motor',
    paragraphs: [
      'Apoie a bucha ao lado da ponta da broca e enrole uma tira de fita crepe na haste deixando cerca de 5 mm a 1 cm além do tamanho da bucha para o parafuso avançar livre.',
      'Se a máquina tiver haste limitadora de profundidade, trave-a nessa mesma medida para nunca perfurar além de metade da espessura de uma parede comum de 15 cm.',
    ],
  },
  {
    number: 2,
    title: 'Marque o local com nível de bolha e proteja a pintura',
    paragraphs: [
      'Trace os pontos a lápis mantendo a bolha do nível centralizada entre as linhas pretas para prateleiras e quadros ficarem alinhados.',
      'Cole um pedaço de fita crepe sobre cada marcação a fim de evitar que a broca deslize ou lasque a tinta e o reboco na entrada.',
    ],
  },
  {
    number: 3,
    title: 'Empunhe a furadeira a 90 graus e controle o gatilho',
    paragraphs: [
      'Segure o corpo com as duas mãos mantendo a broca perfeitamente perpendicular à parede, sem inclinar o punho para cima ou para baixo.',
      'Aperte o gatilho devagar nos primeiros milímetros até firmar o guia na alvenaria e só então acelere gradualmente mantendo pressão constante no eixo.',
    ],
  },
  {
    number: 4,
    title: 'Respeite pausas e furo-guia em paredes de concreto duro',
    paragraphs: [
      'Em vigas ou pilares rígidos, abra primeiro um furo-guia com broca fina (4 mm ou 5 mm) antes de entrar com a medida de 8 mm ou 10 mm.',
      'Recue a broca de tempos em tempos para expulsar o pó quente do canal e deixe a ponta esfriar alguns segundos sempre que sentir resistência extrema.',
    ],
  },
];

const commonMistakes = [
  'Furar na linha vertical ou horizontal alinhada com tomadas, interruptores ou registros de água, aumentando muito o risco de atingir eletrodutos e canos.',
  'Usar broca mais larga do que a bucha achando que facilita a entrada, deixando a fixação bamba e sujeita a arrancar da parede.',
  'Acionar a função impacto logo sobre azulejo ou drywall, trincando o esmalte cerâmico ou esfarelando o gesso em segundos.',
  'Balançar a furadeira em círculos para tentar alargar um furo apertado, o que deforma a cavidade e faz a bucha girar em falso.',
];

const faqItems = [
  {
    question: 'Como saber onde passam canos e fios na parede antes de furar?',
    paragraphs: [
      'Consulte a planta hidráulica e elétrica do imóvel se estiver disponível e passe sempre um detector de metais ou scanner de parede sobre os pontos marcados.',
      'Na falta da planta, evite furar exatamente acima, abaixo ou na linha horizontal de tomadas, interruptores, caixas de passagem, registros e torneiras.',
    ],
  },
  {
    question: 'Qual o tamanho da broca em relação à bucha na alvenaria?',
    paragraphs: [
      'Em regra geral, a broca de vídea deve ter exatamente o mesmo diâmetro nominal da bucha: bucha S6 pede broca de 6 mm, e bucha S8 pede broca de 8 mm.',
      'Se o reboco estiver muito arenoso e o furo alargar um pouco, teste uma broca 1 mm menor antes de partir para buchas maiores ou massa reparadora.',
    ],
  },
  {
    question: 'O que fazer se a bucha girar em falso ou o furo ficar largo demais?',
    paragraphs: [
      'Retire a bucha frouxa, limpe o pó de dentro da cavidade e aplique massa epóxi ou preencha com palitos de madeira ajustados antes de recolocar uma bucha nova firme.',
      'Outra saída segura em tijolo furado é trocar a bucha comum por uma bucha universal tipo nó (MU), que trava por trás da parede oca.',
    ],
  },
  {
    question: 'Posso usar o modo impacto ao furar parede de drywall ou azulejo?',
    paragraphs: [
      'Não, no drywall o impacto estoura o verso da placa de gesso, e no azulejo ou porcelanato as batidas racham a peça no primeiro toque.',
      'Desative o martelinho no drywall usando apenas rotação baixa, e em paredes revestidas de cerâmica desligue o impacto até atravessar todo o esmalte com broca apropriada.',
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

export const ComoFurarParedeComFuradeira: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira/Como-furar-parede-com-furadeira.webp"
            alt="Perfuração segura em parede de alvenaria com furadeira"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 via-[#1a1a1a]/95 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Guia de Perfuração em Casa
            </span>
            <h1 className="text-3xl md:text-5xl font-black mb-6 leading-tight tracking-tight text-white">
              Como Furar Parede com Furadeira:{' '}
              <span className="text-[#FFD700]">Broca Certa, Profundidade e Zero Danos</span>
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Descubra como identificar o tipo de parede, desviar de canos e fios, controlar a profundidade da bucha e evitar poeira espalhada pelo cômodo.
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
              O receio de acertar um cano escondido ou esfarelar o reboco ao pendurar uma prateleira desaparece quando você segue uma sequência técnica simples antes de encostar a máquina na parede.
            </p>
            <p className="leading-relaxed">
              Aprender como furar parede com furadeira consiste em identificar a composição da superfície, casar o diâmetro exato da broca com a bucha e limitar a profundidade sem forçar o motor.
            </p>
            <p className="leading-relaxed">
              Se você ainda está montando o kit básico de casa, veja quais máquinas entregam melhor controle no guia de{' '}
              <a href="/melhor-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                melhores furadeiras
              </a>
              .
            </p>
          </div>

          {/* Tabela Resumo por Tipo de Parede */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
              Qual Broca e Ajuste Usar em Cada Composição de Parede
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Use este resumo técnico para alinhar acessório, diâmetro da bucha e seletor de impacto conforme o material por trás da tinta.
            </p>
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-[#1a1a1a] text-white">
                  <tr>
                    <th className="p-3 font-bold">Tipo de Parede</th>
                    <th className="p-3 font-bold">Broca Indicada</th>
                    <th className="p-3 font-bold">Relação com a Bucha</th>
                    <th className="p-3 font-bold">Ajuste da Máquina</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  {wallDrillingRows.map((row) => (
                    <tr key={row.wallType} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#1a1a1a]">{row.wallType}</td>
                      <td className="p-3">{row.bitType}</td>
                      <td className="p-3">{row.diameterRule}</td>
                      <td className="p-3">{row.machineSetting}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Materiais, Escolha de Broca e Tamanhos */}
          <section className="mb-14 space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
                <h2 className="text-2xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
                  Ferramentas e Materiais Necessários
                </h2>
                <ul className="space-y-2.5 text-gray-700 text-sm sm:text-base">
                  <li className="flex items-start gap-2.5">
                    <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                    <span>Furadeira de impacto para alvenaria ou furadeira comum sem impacto para drywall e madeira.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                    <span>Brocas específicas no mesmo diâmetro das buchas e parafusos adequados ao peso do item.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                    <span>Trena, lápis, nível de bolha, fita crepe e detector de metais para checagem prévia.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                    <span>Óculos de proteção, máscara contra poeira e protetor auricular.</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
                <h2 className="text-2xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
                  Tamanhos de Brocas e Buchas
                </h2>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                  A regra básica de fixação segura é igualar o milímetro da broca ao número da bucha: bucha 6 exige broca 6 mm, e bucha 8 exige broca 8 mm.
                </p>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                  Buchas finas cedem sob prateleiras carregadas, enquanto brocas largas demais deixam a ancoragem bamba; confira a tabela completa em{' '}
                  <a href="/que-broca-e-bucha-eu-uso-na-parede/" className="text-[#854d0e] font-semibold hover:underline">
                    que broca e bucha usar na parede
                  </a>
                  .
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                Escolhendo o Tipo de Broca Certo para Cada Superfície
              </h2>

              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-4 border border-gray-100">
                <img
                  src="/images/blog/melhor-furadeira/Como-furar-parede.webp"
                  alt="Tipos de brocas para alvenaria, concreto, drywall e cerâmica"
                  width={800}
                  height={533}
                  loading="lazy"
                  className="max-h-96 w-auto object-contain rounded-xl"
                />
              </div>

              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Cada parede responde bem apenas à ponta projetada para ela: use brocas de vídea para concreto e alvenaria comum, aço carbono ou ponta de madeira para drywall e chapas leves, e brocas diamantadas ou ponta flecha quando houver revestimento de cerâmica, porcelanato ou granito.
                </p>
                <p className="leading-relaxed">
                  Bater na parede com os nós dos dedos ajuda a identificar se o ponto é oco ou maciço antes de furar; para técnicas específicas em placas de gesso e revestimentos lisos, consulte{' '}
                  <a href="/pode-furar-drywall-com-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    como furar drywall com furadeira
                  </a>{' '}
                  e{' '}
                  <a href="/como-furar-azulejo-com-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    como furar azulejo sem trincar
                  </a>
                  .
                </p>
              </div>
            </div>
          </section>

          <BunnerDoMeio />

          {/* Saiba onde está furando */}
          <section className="my-14 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Saiba Onde Está Furando Para Evitar Canos e Fiação
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Antes de marcar qualquer ponto, confira a planta baixa elétrica e hidráulica do imóvel sempre que possível e faça uma varredura com detector de metais ao redor da área escolhida.
              </p>
              <p className="leading-relaxed">
                Como conduítes costumam seguir em cruz vertical e horizontal a partir de interruptores e tomadas, jamais fure alinhado acima, abaixo ou exatamente na reta lateral desses pontos.
              </p>
              <p className="leading-relaxed">
                Em cozinhas, banheiros e áreas de serviço, evite também perfurar entre registros de água, torneiras e caixas de esgoto onde tubulações correm logo sob o reboco.
              </p>
            </div>
          </section>

          {/* Passo a Passo: Profundidade, Marcação, Uso e Paredes Duras */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
              Como Medir, Marcar e Furar a Parede na Prática
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Siga estas quatro etapas na ordem para furar reto, preservar a broca e parar exatamente na medida da bucha.
            </p>

            <div className="space-y-6">
              {practicalSteps.map((step) => (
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

            <p className="text-gray-700 mt-6 text-base leading-relaxed">
              Se você vai encarar vigas maciças ou pilares de alta densidade, veja detalhes extras no guia dedicado de{' '}
              <a href="/como-furar-parede-de-concreto-com-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                como furar parede de concreto com furadeira
              </a>
              .
            </p>
          </section>

          {/* Evitando sujeira */}
          <section className="mb-14 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Como Evitar Sujeira de Pó Durante o Furo
            </h2>

            <div className="w-full flex justify-center bg-gray-50 rounded-xl p-4 border border-gray-100">
              <img
                src="/images/blog/melhor-furadeira/Evitando-Sujeira-Durante-o-Furo.webp"
                alt="Método prático com coletor abaixo da broca para evitar sujeira ao furar parede"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-96 w-auto object-contain rounded-xl"
              />
            </div>

            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Dobre um envelope de papel ou prenda um saquinho plástico aberto logo abaixo da marcação com fita crepe para capturar todo o pó de tijolo ou gesso antes que caia no piso e nos móveis.
              </p>
              <p className="leading-relaxed">
                Para furos maiores em ambientes já decorados, peça ajuda para segurar o bocal do aspirador de pó logo abaixo da broca enquanto você fura em baixa rotação inicial.
              </p>
            </div>
          </section>

          {/* Aplicações específicas */}
          <section className="mb-14 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Aplicações Específicas: Mangueira de Gás e Serra Copo
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
                <h3 className="text-xl font-bold text-[#1a1a1a]">
                  Passagem para Mangueira de Gás
                </h3>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                  Confira rigorosamente se não há fios ou canos de água no trajeto, faça a abertura ligeiramente maior que o diâmetro da mangueira para não comprimir a borracha e vede as bordas com silicone ou selante apropriado.
                </p>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                  Finalize sempre realizando o teste de estanqueidade com espuma após reconectar a instalação.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
                <h3 className="text-xl font-bold text-[#1a1a1a]">
                  Aberturas Largas com Serra Copo
                </h3>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                  Centralize a broca piloto no mandril bem apertado, mantenha a máquina em ângulo reto e avance em baixa rotação sem forçar para evitar trancos no punho ou superaquecimento.
                </p>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                  Veja o passo a passo detalhado de fixação e corte no guia de{' '}
                  <a href="/como-usar-serra-copo-na-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    como usar serra copo na furadeira
                  </a>
                  .
                </p>
              </div>
            </div>
          </section>

          {/* Manutenção e Segurança */}
          <section className="mb-14 grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
              <h2 className="text-2xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
                EPIs Obrigatórios na Operação
              </h2>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Use sempre óculos de segurança contra estilhaços de alvenaria, máscara contra poeira fina e protetores auriculares quando o modo impacto estiver ligado.
              </p>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Vista roupas ajustadas sem mangas soltas, trabalhe em apoio firme e desligue a ferramenta da tomada ou remova a bateria antes de trocar brocas.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
              <h2 className="text-2xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
                Cuidados com Furadeira e Brocas
              </h2>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Inspecione cabo, plugue e carcaça antes de ligar e, ao concluir o trabalho, escove o pó das entradas de ar e do mandril para não prender as castanhas.
              </p>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Seque bem as brocas com pano limpo e guarde tudo em estojo seco para evitar ferrugem no aço rápido e na vídea.
              </p>
            </div>
          </section>

          {/* Erros Comuns */}
          <section className="mb-14 bg-amber-50 border border-amber-200 rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
              <AlertTriangleIcon className="w-6 h-6 text-[#854d0e] shrink-0" />
              <span>Erros Comuns ao Furar Parede em Casa</span>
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
                    Para impedir que o reboco velho esfarele e alargue o furo na entrada, comece os primeiros 5 mm com a função impacto desligada e velocidade baixa, ligando o martelinho somente depois que a broca estiver guiada dentro do tijolo.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Antes de inserir a bucha, assopre ou aspire o pó solto de dentro do buraco — bucha colocada sobre pó fino perde atrito lateral e tende a escorregar quando você aperta o parafuso.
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
              Perguntas Frequentes Sobre Como Furar Parede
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
              Conclusão: Preparação Garante Furo Limpo e Seguro
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Saber como furar parede com furadeira resume-se a respeitar a ordem certa antes de apertar o gatilho: identificar a parede, desviar de tomadas e registros, marcar a profundidade na broca e manter a máquina reta a 90 graus.
              </p>
              <p className="leading-relaxed">
                Somando EPIs básicos, coletor de pó e igualdade exata entre bucha e broca, qualquer instalação residencial ganha acabamento firme sem sustos nem retrabalho.
              </p>
            </div>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
