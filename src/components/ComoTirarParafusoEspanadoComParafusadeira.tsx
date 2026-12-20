import React, { useState } from 'react';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface ExtractionMatrixRow {
  damageLevel: string;
  recommendedMethod: string;
  rotationAndCare: string;
}

const extractionMatrixRows: ExtractionMatrixRow[] = [
  {
    damageLevel: 'Fenda levemente gasta (bit ainda apoia um pouco)',
    recommendedMethod: 'Torque controlado, elástico largo ou borracha',
    rotationAndCare: 'Rotação bem baixa no sentido anti-horário com forte pressão axial',
  },
  {
    damageLevel: 'Cabeça saliente com fenda totalmente lisa',
    recommendedMethod: 'Sulco reto com arco de serra + chave de fenda',
    rotationAndCare: 'Usar óculos de proteção e cortar apenas a cabeça sem riscar a peça',
  },
  {
    damageLevel: 'Parafuso leve em canto apertado sem apoio',
    recommendedMethod: 'Cola quente moldada sobre a fenda antes de girar',
    rotationAndCare: 'Esperar esfriar por completo e girar devagar sem trancos',
  },
  {
    damageLevel: 'Parafuso emperrado por ferrugem ou tinta',
    recommendedMethod: 'Desengripante + chave de impacto manual ou extrator',
    rotationAndCare: 'Furo-guia bem centralizado no eixo antes de rosquear o extrator',
  },
];

const faqItems = [
  {
    question: 'Para que lado girar a parafusadeira ou o extrator ao tirar parafuso espanado?',
    paragraphs: [
      'Tanto a parafusadeira quanto a maioria dos extratores de rosca inversa trabalham girando no sentido anti-horário para soltar parafusos convencionais de rosca direita.',
      'Mantenha o gatilho em velocidade bem lenta e aplique pressão firme perpendicular para a ponta não pular da cabeça enquanto inicia o giro.',
    ],
  },
  {
    question: 'Posso aplicar óleo desengripante antes de usar elástico ou borracha?',
    paragraphs: [
      'Aplique o óleo desengripante apenas na base da rosca — por baixo da cabeça do parafuso — aguardando alguns minutos e limpando qualquer excesso de óleo da fenda superior com pano seco.',
      'Se a cabeça do parafuso ficar engordurada por cima, tanto o elástico quanto a borracha escolar vão deslizar e perder atrito na hora de girar.',
    ],
  },
  {
    question: 'O que fazer se a cabeça do parafuso espanado quebrar por completo?',
    paragraphs: [
      'Se ainda houver uma ponta de haste para fora da madeira ou metal, segure firme com alicate de pressão travado e desenrosque girando o corpo inteiro.',
      'Caso a quebra tenha ocorrido rente à superfície, use um kit extrator de rosca inversa abrindo antes um furo-guia exatamente no centro da haste partida com broca fina de metal.',
    ],
  },
  {
    question: 'Qual tipo de bit ajuda a evitar que o parafuso espane de novo na montagem?',
    paragraphs: [
      'Utilize pontas de aço temperado (como aço S2) no tamanho exato da fenda — especialmente diferenciando Phillips PH1, PH2 e Pozidriv PZ2 em ferragens de móveis.',
      'Evite pontas baratas moles ou gastas, porque qualquer quina arredondada no bit desliza sobre o parafuso e desgasta a cabeça metálica rapidamente.',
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

export const ComoTirarParafusoEspanadoComParafusadeira: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira/como-tirar-parafuso-espanado-com-parafusadeira.webp"
            alt="Remoção segura de parafuso espanado utilizando parafusadeira e técnicas de aderência"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Manutenção e Reparos
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight tracking-tight text-white">
              Como Tirar Parafuso Espanado com Parafusadeira: 7 Técnicas Seguras
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Do elástico de borracha e corte com arco de serra até o extrator de rosca inversa: escolha o método certo pelo nível de desgaste sem estragar a peça.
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
              Quando a ponta do bit patina dentro da fenda soltando limalha fina, acelerar o gatilho da parafusadeira apenas lixa o restante da cruz e transforma um parafuso fácil em um furo liso sem apoio.
            </p>
            <p className="leading-relaxed">
              Aprender como tirar parafuso espanado com parafusadeira consiste em recuperar atrito antes de girar — combinando baixa rotação, pressão vertical firme ou ferramentas de extração adequadas ao estado da cabeça.
            </p>
            <p className="leading-relaxed">
              Muitos espanamentos começam ainda na montagem por causa da escolha errada da ponteira; vale conferir sempre qual encaixe usar no guia de{' '}
              <a href="/como-saber-qual-bit-usar-para-cada-parafuso/" className="text-[#854d0e] font-semibold hover:underline">
                qual bit usar para cada parafuso
              </a>
              .
            </p>
          </div>

          {/* Por que espana + Tabela de diagnóstico */}
          <section className="mb-14 space-y-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
                Por Que o Parafuso Espana na Bancada?
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  O desgaste da fenda acontece quase sempre quando você usa um bit menor do que a cabeça (como PH1 em parafuso PH2), forçando apenas as quinas finas do encaixe metálico.
                </p>
                <p className="leading-relaxed">
                  Somam-se a isso o gatilho acionado em velocidade alta sem pressão firme para baixo, excesso de{' '}
                  <a href="/qual-o-melhor-torque-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    torque na parafusadeira
                  </a>
                  , ferrugem travando a rosca e parafusos de aço mole que deformam antes mesmo de encostar na chapa.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-4">
                Escolha o Método Conforme o Desgaste da Cabeça
              </h3>
              <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead className="bg-[#1a1a1a] text-white">
                    <tr>
                      <th className="p-3 font-bold">Estado do Parafuso</th>
                      <th className="p-3 font-bold">Técnica Indicada Primeiro</th>
                      <th className="p-3 font-bold">Rotação e Cuidado</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 text-gray-700">
                    {extractionMatrixRows.map((row) => (
                      <tr key={row.damageLevel} className="hover:bg-gray-50">
                        <td className="p-3 font-bold text-[#1a1a1a]">{row.damageLevel}</td>
                        <td className="p-3">{row.recommendedMethod}</td>
                        <td className="p-3">{row.rotationAndCare}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* 7 Técnicas para remover parafusos espanados */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              7 Técnicas para Tirar Parafuso Espanado com Segurança
            </h2>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhor-furadeira/como-tirar-parafuso-espanado-com-parafusadeira.webp"
                alt="Técnicas práticas para remover parafuso espanado sem danificar o móvel"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain rounded-xl mix-blend-multiply"
              />
            </div>

            <div className="space-y-5">
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-2">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#FFD700] text-[#1a1a1a] font-extrabold text-sm flex items-center justify-center shrink-0">
                    1
                  </span>
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Parafusadeira com controle de torque em marcha lenta</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-base">
                  Se a fenda ainda conserva cantos inteiros, coloque um bit novo do tamanho exato no mandril, selecione a marcha lenta no sentido anti-horário e apoie firme sobre o eixo antes de pulsar o gatilho devagar.
                </p>
                <p className="text-gray-700 leading-relaxed text-base">
                  Máquinas combinadas de qualidade facilitam esse controle fino — veja como dosar a aceleração no guia de{' '}
                  <a href="/como-usar-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    como usar parafusadeira
                  </a>
                  .
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-2">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#FFD700] text-[#1a1a1a] font-extrabold text-sm flex items-center justify-center shrink-0">
                    2
                  </span>
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Elástico largo de borracha sobre a fenda</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-base">
                  Estique uma tira larga de elástico de borracha sobre a cabeça danificada do parafuso e empurre o bit da parafusadeira contra ela preenchendo as folgas desgastadas.
                </p>
                <p className="text-gray-700 leading-relaxed text-base">
                  Mantenha forte pressão para baixo enquanto aciona o giro anti-horário bem devagar, permitindo que a borracha morda as paredes internas da fenda sem rasgar logo na saída.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-2">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#FFD700] text-[#1a1a1a] font-extrabold text-sm flex items-center justify-center shrink-0">
                    3
                  </span>
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Abrir nova fenda com arco de serra</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-base">
                  Quando o parafuso está com a cabeça saliente e totalmente redonda por dentro, coloque óculos de proteção e serre um sulco reto central com arco de serra fino apenas no metal do parafuso.
                </p>
                <p className="text-gray-700 leading-relaxed text-base">
                  Depois do corte limpo, encaixe uma chave de fenda larga ou bit reto bem firme dentro da ranhura e gire aplicando pressão vertical constante até vencer a trava.
                </p>
              </div>

              <BunnerDoMeio />

              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-2">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#FFD700] text-[#1a1a1a] font-extrabold text-sm flex items-center justify-center shrink-0">
                    4
                  </span>
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Truque da cola quente como molde temporário</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-base">
                  Para parafusos pequenos pouco apertados cuja fenda perdeu profundidade, pingue uma gota controlada de cola quente sobre a cabeça limpa e pressione o bit da parafusadeira no centro antes que esfrie.
                </p>
                <p className="text-gray-700 leading-relaxed text-base">
                  Aguarde a solidificação completa da cola formando um bloco sólido ao redor da ponta e gire devagar no sentido anti-horário sem solavancos laterais.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-2">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#FFD700] text-[#1a1a1a] font-extrabold text-sm flex items-center justify-center shrink-0">
                    5
                  </span>
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Kit extrator de parafusos (rosca cônica inversa)</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-base">
                  Em parafusos muito presos ou com cabeça rente à peça, abra primeiro um furo-guia exatamente no centro da cabeça utilizando uma{' '}
                  <a href="/melhor-broca-para-ferro/" className="text-[#854d0e] font-semibold hover:underline">
                    broca para ferro (aço rápido HSS)
                  </a>{' '}
                  em rotação baixa com gota de óleo.
                </p>
                <p className="text-gray-700 leading-relaxed text-base">
                  Em seguida, inverta para a ponta do extrator cônico e gire no sentido anti-horário em marcha lenta para a rosca esquerda morder dentro do furo e sacar o parafuso sem danificar a peça.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-2">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#FFD700] text-[#1a1a1a] font-extrabold text-sm flex items-center justify-center shrink-0">
                    6
                  </span>
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Chave de impacto manual para parafusos oxidados</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-base">
                  Quando há ferrugem travando o parafuso em peças metálicas firmes, a chave de impacto manual transforma uma batida de martelo na traseira em giro de alto torque no exato instante do golpe.
                </p>
                <p className="text-gray-700 leading-relaxed text-base">
                  Escolha um bit resistente ao impacto na medida exata da fenda, apoie sobre base rígida e evite usar essa técnica em móveis ocos de MDF que podem rachar com a batida.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-2">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#FFD700] text-[#1a1a1a] font-extrabold text-sm flex items-center justify-center shrink-0">
                    7
                  </span>
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Borracha escolar macia ou tira de câmara de ar</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-base">
                  Sem elásticos disponíveis, recorte um pedaço fino de câmara de ar ou apoie uma borracha escolar limpa sobre o parafuso mantendo firme pressão axial com chave manual ou parafusadeira lenta.
                </p>
                <p className="text-gray-700 leading-relaxed text-base">
                  O atrito extra compensa as folgas moderadas da fenda e ajuda a iniciar as primeiras meias voltas até liberar o parafuso com a mão.
                </p>
              </div>
            </div>
          </section>

          {/* Prevenção */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Como Evitar Que o Próximo Parafuso Espane
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-2">
                <h3 className="text-lg font-bold text-[#1a1a1a] flex items-center gap-2">
                  <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0" />
                  <span>Bits de Aço Resistente no Tamanho Exato</span>
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Substitua pontas gastas imediatamente e invista em{' '}
                  <a href="/melhor-bits-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    melhores bits para parafusadeira
                  </a>{' '}
                  que travam sem jogo dentro da fenda do parafuso.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-2">
                <h3 className="text-lg font-bold text-[#1a1a1a] flex items-center gap-2">
                  <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0" />
                  <span>Embreagem Regulada e Furo-Guia</span>
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Ajuste o torque para a embreagem estalar ao assentar a cabeça, faça pré-furo em madeiras duras e use parafusos de aço inoxidável ou latão em locais úmidos sujeitos a oxidação.
                </p>
              </div>
            </div>
          </section>

          {/* Erros Comuns na Bancada */}
          <section className="mb-14 bg-amber-50 border border-amber-200 rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
              <AlertTriangleIcon className="w-6 h-6 text-[#854d0e] shrink-0" />
              <span>Erros Comuns ao Tentar Remover Parafuso Espanado</span>
            </h2>
            <ul className="space-y-3 text-gray-800 text-sm sm:text-base list-disc pl-5">
              <li>Acelerar o gatilho no máximo em rotação alta, polindo de vez o metal da fenda antes de testar elástico ou bit exato.</li>
              <li>Perfurar o centro do parafuso fora do prumo ao preparar o extrator, abrindo um furo torto que pega na rosca da própria peça.</li>
              <li>Bater com chave de impacto ou martelo direto em placas de MDF ou dobradiças frágeis, quebrando o móvel ao redor.</li>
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
                    Antes de partir para serra ou extrator em um parafuso antigo muito preso por tinta ou ferrugem, experimente dar um aperto mínimo de um milímetro no sentido horário — às vezes quebrar o lacre da rosca para frente solta o parafuso na volta seguinte.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    E se precisar soltar muitos parafusos espanados de eletrodomésticos ou ferragens finas, tenha sempre na maleta um extrator duplo curto compatível direto com o mandril da parafusadeira.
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
              Perguntas Frequentes sobre Parafuso Espanado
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
              Conclusão: Comece Pelo Atrito e Suba Só se Precisar
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Parando no primeiro sinal de folga e partindo dos métodos menos invasivos — marcha lenta com torque regulado, elástico ou borracha — até o arco de serra e o extrator cônico, você salva a peça sem arranhar a superfície.
              </p>
              <p className="leading-relaxed">
                Depois da extração, troque o parafuso gasto por uma peça nova de qualidade, confira o tamanho exato do bit e mantenha o controle de embreagem calibrado para que o problema não volte na próxima montagem.
              </p>
            </div>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
