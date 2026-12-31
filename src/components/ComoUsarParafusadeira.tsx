import React, { useState } from 'react';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface TorqueGuideRow {
  material: string;
  clutchSetting: string;
  gearAndSpeed: string;
  tip: string;
}

const torqueGuideRows: TorqueGuideRow[] = [
  {
    material: 'MDF, aglomerado e dobradiças',
    clutchSetting: 'Baixo (posições 3 a 6 / ~8–15 Nm)',
    gearAndSpeed: 'Marcha 1 (lenta), aceleração gradual',
    tip: 'Pare no primeiro clique da embreagem para não estufar o laminado',
  },
  {
    material: 'Pinus e madeira macia',
    clutchSetting: 'Médio (posições 7 a 12 / ~15–25 Nm)',
    gearAndSpeed: 'Marcha 1 com avanço firme e reto',
    tip: 'Use bit do tamanho exato da fenda para não pular fora',
  },
  {
    material: 'Madeira maciça dura',
    clutchSetting: 'Alto (posições 14+ / 30+ Nm)',
    gearAndSpeed: 'Marcha 1 após furo piloto fino',
    tip: 'Faça pré-furo de 2 ou 3 mm para evitar rachar a tábua ou torcer o parafuso',
  },
  {
    material: 'Perfis metálicos finos (autobrocante)',
    clutchSetting: 'Alto ou modo fixação controlada',
    gearAndSpeed: 'Marcha 1 / baixa a média RPM',
    tip: 'Mantenha pressão axial firme a 90° até a ponta perfurar a chapa',
  },
  {
    material: 'Perfuração com brocas',
    clutchSetting: 'Símbolo de Broca (sem embreagem)',
    gearAndSpeed: 'Marcha 2 (rápida) em madeira; lenta no aço',
    tip: 'Nunca deixe números baixos selecionados ao furar com broca',
  },
];

const faqItems = [
  {
    question: 'Para que lado devo colocar a chave seletora para apertar ou soltar parafusos?',
    paragraphs: [
      'Para apertar e cravar o parafuso na peça, empurre o seletor para a posição que faz o mandril girar no sentido horário (olhando por trás da máquina).',
      'Para soltar ou remover parafusos antigos, inverta a chave para o sentido anti-horário; na posição intermediária, o gatilho trava por segurança.',
    ],
  },
  {
    question: 'Qual posição do anel de torque usar ao montar móveis de MDF?',
    paragraphs: [
      'Comece em números baixos entre 3 e 6 na marcha lenta e teste primeiro em um retalho ou canto escondido da chapa.',
      'Assim que a cabeça do parafuso encostar rente à superfície, a embreagem mecânica vai estalar e interromper a rotação sem afundar no MDF.',
    ],
  },
  {
    question: 'Como alternar da função parafusadeira para furadeira sem estragar a máquina?',
    paragraphs: [
      'Gire o anel atrás do mandril até alinhar o desenho de broca com a seta indicadora, desativando o limite da embreagem para entregar toda a força do motor.',
      'Em seguida, selecione a marcha 2 para madeira e plásticos ou mantenha a marcha 1 controlada para metais rígidos.',
    ],
  },
  {
    question: 'Devo esperar a bateria descarregar até o fim antes de recarregar?',
    paragraphs: [
      'Não, as baterias atuais de íon-lítio não sofrem com efeito memória e duram mais quando recarregadas logo que a máquina perde força, antes de zerar.',
      'Evite também deixar a bateria descarregada no estojo por meses, fazendo uma recarga de manutenção periódica em local seco e arejado.',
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

export const ComoUsarParafusadeira: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira/como-usar-parafusadeira.webp"
            alt="Operador ajustando o bit e o anel de torque da parafusadeira na bancada"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Guia Prático de Bancada
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight tracking-tight text-white">
              Como Usar Parafusadeira do Jeito Certo: Guia Passo a Passo
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Aprenda a escolher o bit correto, regular o anel de torque, controlar a velocidade no gatilho e alternar para furação sem espanar parafusos nem danificar o MDF.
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
              Espanar a cabeça do primeiro parafuso na montagem de um guarda-roupa ou rachar a borda do MDF quase sempre acontece pelo mesmo motivo: acionar a parafusadeira no máximo sem alinhar o bit nem ajustar a embreagem de torque.
            </p>
            <p className="leading-relaxed">
              Saber exatamente como usar parafusadeira garante aperto firme em segundos, evita que a ponteira escape riscando o móvel e preserva as engrenagens e a bateria da máquina.
            </p>
            <p className="leading-relaxed">
              Antes de começar a trabalhar, vale também revisar a{' '}
              <a href="/qual-a-diferenca-entre-parafusadeira-e-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                diferença entre parafusadeira e furadeira
              </a>{' '}
              para usar cada seletor do equipamento na função certa.
            </p>
          </div>

          {/* O que é, Tipos e Critérios */}
          <section className="space-y-10 mb-14">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
                O Que é uma Parafusadeira e Tipos Mais Comuns
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  A parafusadeira é uma máquina rotativa equipada com seletor de sentido e controle de torque para apertar e soltar parafusos com precisão, além de perfurar madeira e metais leves nos modelos combinados.
                </p>
                <p className="leading-relaxed">
                  Com adaptadores de velocidade variável e boinas macias, ela também quebra um galho em tarefas pontuais como{' '}
                  <a href="/como-polir-carro-com-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    polir carro com parafusadeira
                  </a>{' '}
                  na garagem.
                </p>
                <p className="leading-relaxed">
                  Diferente das chaves manuais, o anel de embreagem mecânica desacopla o giro assim que o parafuso atinge a resistência regulada, protegendo superfícies delicadas e evitando aperto em excesso.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-6">
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Parafusadeiras Sem Fio (Bateria)</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Alimentadas por baterias de íon-lítio sem efeito memória, oferecem liberdade total para montar móveis em cômodos sem tomada ou trabalhar em escadas.
                  </p>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Modelos de 12V atendem bem a casa por serem leves, enquanto plataformas de 18V ou 20V entregam mais fôlego e autonomia em obras maiores.
                  </p>
                </div>

                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Parafusadeiras com Fio (Elétricas)</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Ligadas direto na tomada em 127V ou 220V, mantêm potência constante sem pausas para recarga e não sofrem perda de força ao longo de jornadas contínuas.
                  </p>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Embora fiquem limitadas ao alcance do cabo ou extensão, são ótimas aliadas em bancadas fixas e reformas perto de pontos de energia.
                  </p>
                </div>
              </div>
            </div>

            {/* Tabela de Referência de Torque e Velocidade */}
            <div>
              <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
                Tabela Rápida: Ajuste de Torque e Velocidade por Material
              </h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Consulte a faixa segura para regular o anel e a chave de marcha antes de apertar o gatilho em cada tipo de peça.
              </p>
              <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead className="bg-[#1a1a1a] text-white">
                    <tr>
                      <th className="p-3 font-bold">Material / Tarefa</th>
                      <th className="p-3 font-bold">Posição do Anel</th>
                      <th className="p-3 font-bold">Marcha / Rotação</th>
                      <th className="p-3 font-bold">Cuidado na Bancada</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 text-gray-700">
                    {torqueGuideRows.map((row) => (
                      <tr key={row.material} className="hover:bg-gray-50">
                        <td className="p-3 font-bold text-[#1a1a1a]">{row.material}</td>
                        <td className="p-3">{row.clutchSetting}</td>
                        <td className="p-3">{row.gearAndSpeed}</td>
                        <td className="p-3">{row.tip}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Critérios Técnicos (Potência, Torque, Bateria, Ergonomia, Recursos) */}
          <section className="mb-14 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              O Que Observar na Máquina Antes de Trabalhar
            </h2>
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
              Entender cada especificação técnica da máquina que você tem na mão — ou pretende adquirir em nosso guia de{' '}
              <a href="/melhor-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                melhor parafusadeira
              </a>{' '}
              — evita sobrecargas e melhora a precisão desde o primeiro parafuso.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-2">
                <h3 className="text-lg font-bold text-[#1a1a1a]">Potência e Tensão (V ou W)</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Máquinas de 12V resolvem móveis e reparos residenciais sem pesar no braço, enquanto modelos de 18V ou 20V dão conta de madeira maciça, metal e alvenaria leve.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-2">
                <h3 className="text-lg font-bold text-[#1a1a1a]">Torque Regulável (Nm)</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Para entender os números em Newton-metro conforme o tamanho do parafuso, veja como escolher o{' '}
                  <a href="/qual-o-melhor-torque-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    melhor torque para parafusadeira
                  </a>{' '}
                  sem rachar a peça.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-2">
                <h3 className="text-lg font-bold text-[#1a1a1a]">Bateria (Íon-Lítio vs. NiCd e Ah)</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Dê preferência a baterias de íon-lítio (sem efeito memória) a partir de 1,5 Ah ou 2,0 Ah, que mantêm força estável do início ao fim da carga.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-2">
                <h3 className="text-lg font-bold text-[#1a1a1a]">Ergonomia e Recursos Úteis</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Empunhadura emborrachada bem equilibrada, luz LED frontal, indicador de carga e mandril de aperto rápido reduzem erros e cansaço em armários escuros.
                </p>
              </div>
            </div>
          </section>

          <BunnerDoMeio />

          {/* Usando a Parafusadeira pela Primeira Vez (6 Passos Numerados) */}
          <section className="my-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Passo a Passo: Usando a Parafusadeira pela Primeira Vez
            </h2>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhor-furadeira/Usando-a-Parafusadeira-pela-Primeira-Vez.webp"
                alt="Preparação inicial da parafusadeira antes do primeiro uso"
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
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Cheque a fonte de energia</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-base">
                  Confirme que a bateria está totalmente carregada e travada com um clique na base, ou cheque a integridade do cabo e a voltagem da tomada (127V ou 220V) em modelos com fio.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-2">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#FFD700] text-[#1a1a1a] font-extrabold text-sm flex items-center justify-center shrink-0">
                    2
                  </span>
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Prepare o ambiente e fixe a peça</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-base">
                  Limpe a bancada, garanta iluminação direta sobre a marcação, coloque óculos de proteção e prenda chapas soltas com sargento ou tapete antiderrapante antes de acionar o motor.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-2">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#FFD700] text-[#1a1a1a] font-extrabold text-sm flex items-center justify-center shrink-0">
                    3
                  </span>
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Libere a trava central de segurança</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-base">
                  O seletor de sentido acima do gatilho bloqueia o acionamento quando fica centralizado; deslize a chave para a direita ou esquerda apenas na hora de trabalhar.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-2">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#FFD700] text-[#1a1a1a] font-extrabold text-sm flex items-center justify-center shrink-0">
                    4
                  </span>
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Escolha a ponteira (bit) exata</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-base">
                  Encaixe o bit na fenda do parafuso antes de ligá-lo na máquina para testar se não há folga, consultando nosso guia de{' '}
                  <a href="/como-saber-qual-bit-usar-para-cada-parafuso/" className="text-[#854d0e] font-semibold hover:underline">
                    qual bit usar para cada parafuso
                  </a>{' '}
                  (Phillips PH1/PH2, Pozidriv, Fenda ou Torx) e descartando pontas gastas.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-2">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#FFD700] text-[#1a1a1a] font-extrabold text-sm flex items-center justify-center shrink-0">
                    5
                  </span>
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Prenda o bit ou broca no mandril</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-base">
                  Com o gatilho travado ou fora da tomada, gire o mandril no sentido anti-horário para abrir as castanhas, centralize a haste (ou use prolongador magnético para bits curtos de 25 mm) e aperte firme no sentido horário.
                </p>
                <p className="text-gray-700 leading-relaxed text-base">
                  Caso precise trocar uma peça presa ou destravar a pinça, siga as instruções de{' '}
                  <a href="/como-tirar-a-broca-da-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    como tirar a broca da parafusadeira
                  </a>{' '}
                  ou veja{' '}
                  <a href="/como-destravar-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    como destravar o mandril
                  </a>{' '}
                  com segurança.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-2">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#FFD700] text-[#1a1a1a] font-extrabold text-sm flex items-center justify-center shrink-0">
                    6
                  </span>
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Regule o anel de torque e teste</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-base">
                  Ajuste o anel numérico começando baixo e faça um aperto de teste em uma sobra do mesmo material antes de ir para a peça principal, subindo os números aos poucos até o parafuso ficar rente sem afundar.
                </p>
              </div>
            </div>
          </section>

          {/* Técnicas e Modo Furadeira */}
          <section className="mb-14 space-y-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Técnicas para Parafusar, Soltar e Usar Como Furadeira
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Posicione o punho alinhado atrás da máquina e apoie a ponta a 90° perfeitos sobre a cabeça do parafuso aplicando leve pressão constante para impedir que o bit salte da fenda.
              </p>
              <p className="leading-relaxed">
                Inicie pressionando o gatilho bem devagar até a ponta morder o material e só então aumente a rotação, parando imediatamente quando a cabeça assentar ou a embreagem clicar.
              </p>
              <p className="leading-relaxed">
                Ao desparafusar peças presas ou oxidadas, inverta a chave para o sentido anti-horário, reduza a velocidade inicial e aumente o anel de torque para vencer a resistência sem espanar a fenda.
              </p>
              <p className="leading-relaxed">
                Quando precisar abrir furos, mude o seletor para o ícone de broca e siga a velocidade certa por material — confira os detalhes práticos para{' '}
                <a href="/como-furar-madeira-com-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  furar madeira com parafusadeira
                </a>{' '}
                sem lascar o verso ou queimar a ponta.
              </p>
            </div>
          </section>

          {/* Cuidados e Manutenção */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Cuidados, Limpeza e Conservação da Bateria
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-2">
                <h3 className="text-lg font-bold text-[#1a1a1a] flex items-center gap-2">
                  <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0" />
                  <span>Limpeza e Armazenamento</span>
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Escove pó de gesso e serragem das entradas de ventilação e do mandril após o uso com pincel macio, guardando a máquina seca na maleta para evitar ferrugem nas castanhas.
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-2">
                <h3 className="text-lg font-bold text-[#1a1a1a] flex items-center gap-2">
                  <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0" />
                  <span>Troca e Recarga de Baterias</span>
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Trave o gatilho antes de remover a bateria, carregue em ambiente seco com o carregador original da marca e nunca guarde a célula zerada por longos períodos.
                </p>
              </div>
            </div>
          </section>

          {/* Erros Comuns na Bancada */}
          <section className="mb-14 bg-amber-50 border border-amber-200 rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
              <AlertTriangleIcon className="w-6 h-6 text-[#854d0e] shrink-0" />
              <span>Erros Comuns de Quem Está Começando</span>
            </h2>
            <ul className="space-y-3 text-gray-800 text-sm sm:text-base list-disc pl-5">
              <li>Usar bit PH1 pequeno em parafuso PH2, destruindo a cruz da fenda nos primeiros dois segundos de giro.</li>
              <li>Deixar a máquina no modo furadeira (ícone de broca) ao montar móveis de MDF, afundando o parafuso além da conta.</li>
              <li>Trabalhar com a parafusadeira inclinada fora dos 90°, entortando o parafuso e riscando o revestimento ao redor.</li>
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
                    Ao apertar parafusos longos em madeira dura, passe rapidamente a rosca do parafuso em sabão seco ou vela antes de cravar — o atrito cai pela metade e evita que a cabeça quebre no meio do aperto.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    E sempre mantenha um extensor magnético preso no mandril para usar bits curtos de 25 mm: você ganha alcance, firmeza e evita que a ponteira fique presa lá no fundo das castanhas.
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
              Perguntas Frequentes sobre Uso da Parafusadeira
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
              Conclusão: Controle de Torque e Bit Certo Resolvem Quase Tudo
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Usar a parafusadeira com segurança depende menos de força no braço e muito mais de alinhar três ajustes básicos: bit compatível, marcha lenta no aperto e torque calibrado em um retalho de teste.
              </p>
              <p className="leading-relaxed">
                Mantendo o corpo perpendicular à peça, acelerando progressivamente no gatilho e limpando a poeira fina após o serviço, você evita parafusos espanados e preserva o mandril e as baterias por muito mais tempo.
              </p>
            </div>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
