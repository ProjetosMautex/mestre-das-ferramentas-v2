import React, { useState } from 'react';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface ComparisonRow {
  criterion: string;
  drill: string;
  driver: string;
  combo: string;
}

const comparisonRows: ComparisonRow[] = [
  {
    criterion: 'Função principal',
    drill: 'Furar madeira, metal, plástico e alvenaria',
    driver: 'Apertar e soltar parafusos com precisão',
    combo: 'Furar superfícies leves/médias e parafusar',
  },
  {
    criterion: 'Rotação (RPM)',
    drill: 'Alta velocidade contínua (até 2.800–3.000 RPM)',
    driver: 'Rotação controlada e baixa (geralmente até 1.500 RPM)',
    combo: 'Duas marchas mecânicas (lenta e rápida)',
  },
  {
    criterion: 'Controle de torque',
    drill: 'Não possui anel de embreagem na maioria dos modelos',
    driver: 'Anel com vários níveis de parada automática',
    combo: 'Anel de torque + trava no modo broca',
  },
  {
    criterion: 'Função impacto',
    drill: 'Presente nos modelos de impacto para concreto',
    driver: 'Ausente (ou rotativa lateral em chaves de impacto)',
    combo: 'Presente apenas nas versões com ícone de martelo',
  },
  {
    criterion: 'Ergonomia e alimentação',
    drill: 'Mais pesada, geralmente com cabo elétrico contínuo',
    driver: 'Compacta, leve e quase sempre a bateria',
    combo: 'Equilibrada a bateria (12V ou 18V/20V)',
  },
];

const commonMistakes = [
  'Tentar parafusar MDF ou compensado usando uma furadeira comum sem embreagem, o que gira rápido demais e espana a fenda ou racha a madeira.',
  'Forçar uma parafusadeira simples sem função impacto contra parede de concreto maciço, superaquecendo o motor e derretendo a ponta de vídea.',
  'Usar broca de metal em tijolo ou concreto, queimando o fio de aço rápido em poucos segundos por atrito e falta de pastilha de vídea.',
  'Trocar brocas ou bits com a bateria encaixada ou o cabo na tomada, criando risco de acionamento involuntário do gatilho.',
];

const faqItems = [
  {
    question: 'Posso usar uma furadeira comum para apertar parafusos?',
    paragraphs: [
      'Apenas em emergências e usando controle eletrônico bem suave no gatilho, porque furadeiras comuns não têm anel limitador de torque nem freio instantâneo.',
      'Sem o desarme automático da embreagem, a rotação continua empurrando o bit após o parafuso encostar, aumentando muito a chance de espanar a cabeça ou afundar o parafuso no MDF.',
    ],
  },
  {
    question: 'Uma parafusadeira consegue furar parede de alvenaria ou madeira?',
    paragraphs: [
      'Madeiras macias, MDF, compensado e plásticos podem ser furados normalmente com parafusadeiras desde que você utilize brocas compatíveis e um mandril firme.',
      'Já para paredes de tijolo ou concreto, é indispensável que a máquina possua função impacto (ícone de martelo no colar seletor); caso contrário, apenas uma furadeira de impacto vence a resistência sem estragar o motor.',
    ],
  },
  {
    question: 'Qual a vantagem da furadeira e parafusadeira 2 em 1?',
    paragraphs: [
      'O modelo combinado reúne caixa de duas velocidades, anel de torque ajustável para montagem de móveis e trava no modo broca para perfurações domésticas no mesmo equipamento.',
      'Se a versão escolhida ainda incluir função impacto em 18V ou 20V, ela resolve quase todas as manutenções residenciais com apenas uma ferramenta na maleta.',
    ],
  },
  {
    question: 'Vale mais a pena escolher ferramenta a bateria ou com fio?',
    paragraphs: [
      'Equipamentos a bateria de íon-lítio oferecem liberdade total em montagens rápidas, locais altos ou áreas sem tomada próxima, sendo o padrão para parafusadeiras.',
      'Modelos com fio permanecem vantajosos quando o serviço exige perfuração contínua em concreto rígido ou metal espesso por longos períodos sem esperar recarga.',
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

export const QualADiferencaEntreParafusadeiraEFuradeira: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira/qual-a-diferenca-entre-parafusadeira-e-furadeira.webp"
            alt="Comparação visual entre furadeira e parafusadeira na bancada"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 via-[#1a1a1a]/95 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Comparativo Técnico
            </span>
            <h1 className="text-3xl md:text-5xl font-black mb-6 leading-tight tracking-tight text-white">
              Qual a Diferença Entre Parafusadeira e Furadeira?{' '}
              <span className="text-[#FFD700]">Compare Torque, RPM e Uso</span>
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Veja como a engenharia interna de rotação, embreagem de torque e impacto muda o comportamento de cada máquina na obra e na montagem de móveis.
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
              Por fora elas dividem o mesmo formato de pistola com mandril frontal, mas na bancada basta acionar o gatilho para perceber que uma furadeira e uma parafusadeira entregam força de maneiras opostas.
            </p>
            <p className="leading-relaxed">
              Entender a diferença entre parafusadeira e furadeira evita dois prejuízos clássicos em casa: espanar parafusos em móveis de MDF usando rotação alta demais ou queimar uma ferramenta leve tentando abrir furos em concreto maciço.
            </p>
            <p className="leading-relaxed">
              Se você já trabalha com um modelo combinado 2 em 1 e quer dominar o ajuste prático, confira também nosso guia sobre{' '}
              <a href="/como-usar-furadeira-com-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                como usar furadeira com parafusadeira
              </a>
              .
            </p>
          </div>

          {/* Tabela Comparativa */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
              Comparativo Direto: Furadeira, Parafusadeira e Modelo 2 em 1
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Compare o comportamento mecânico de cada categoria antes de definir qual máquina entra na sua caixa de ferramentas.
            </p>
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-[#1a1a1a] text-white">
                  <tr>
                    <th className="p-3 font-bold">Critério</th>
                    <th className="p-3 font-bold">Furadeira Comum / Impacto</th>
                    <th className="p-3 font-bold">Parafusadeira Dedicada</th>
                    <th className="p-3 font-bold">Furadeira e Parafusadeira (2 em 1)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  {comparisonRows.map((row) => (
                    <tr key={row.criterion} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#1a1a1a]">{row.criterion}</td>
                      <td className="p-3">{row.drill}</td>
                      <td className="p-3">{row.driver}</td>
                      <td className="p-3">{row.combo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* O que é cada uma */}
          <section className="mb-14 grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-4">
              <h2 className="text-2xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
                Furadeira: O Que É e Para Que Serve
              </h2>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                A furadeira é projetada para abrir furos limpos em madeira, metal, plástico e alvenaria convertendo a potência do motor em rotação contínua de alta velocidade na broca.
              </p>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Versões com função impacto somam golpes rápidos ao giro contínuo, tornando possível romper tijolo, reboco e concreto estrutural sem travar o eixo.
              </p>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Por priorizar velocidade de corte e estabilidade sob esforço, costuma contar com motor mais forte, mandril metálico e corpo pensado para uso firme com as duas mãos.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-4">
              <h2 className="text-2xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
                Parafusadeira Elétrica: O Que É e Como Atua
              </h2>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                A parafusadeira elétrica foi desenvolvida para apertar e soltar parafusos com rapidez, aplicando torque dosado em rotações mais baixas para não danificar a peça.
              </p>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Seu diferencial está na embreagem regulável, um anel graduado que interrompe a tração do bit assim que o parafuso encosta no material, evitando fendas espanadas ou MDF rachado.
              </p>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Compacta e geralmente alimentada por bateria de íon-lítio, facilita montagens dentro de armários, gavetas e cantos onde uma máquina grande não entra.
              </p>
            </div>
          </section>

          <BunnerDoMeio />

          {/* Principais Diferenças e Quando Usar Cada Uma para Furar */}
          <section className="my-14 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Principais Diferenças Mecânicas e Quando Usar Cada Uma
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                A diferença central não está no visual externo, mas no equilíbrio entre rotação (RPM) e controle de torção: a furadeira vence a dureza do material pelo corte rápido e percussão, enquanto a parafusadeira dosa a força de giro e trava na parada exata.
              </p>
              <p className="leading-relaxed">
                Em alvenaria, concreto duro ou chapas metálicas espessas, a furadeira de impacto entrega potência contínua sem superaquecer o enrolamento do motor.
              </p>
              <p className="leading-relaxed">
                Já ao usar uma parafusadeira para abrir furos, restrinja a tarefa a madeiras macias, MDF, compensado e perfis plásticos leves, sempre respeitando a capacidade do mandril.
              </p>
              <p className="leading-relaxed">
                Se você quer entender como regular a força certa antes de trabalhar com madeira ou móveis, vale consultar nossa tabela de{' '}
                <a href="/qual-o-melhor-torque-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  melhor torque para parafusadeira
                </a>
                .
              </p>
            </div>
          </section>

          {/* Como Escolher + Modelos Multifuncionais */}
          <section className="mb-14 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Como Escolher Entre Furadeira, Parafusadeira ou Modelo Multifuncional
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Se o seu trabalho exige perfurar paredes e vigas com frequência, invista primeiro em uma máquina robusta da nossa seleção de{' '}
                <a href="/melhor-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  melhor furadeira
                </a>
                .
              </p>
              <p className="leading-relaxed">
                Se a prioridade na oficina ou em casa é montar móveis, ajustar dobradiças e fixar ferragens sem cansar o braço, a escolha natural está no guia da{' '}
                <a href="/melhor-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  melhor parafusadeira
                </a>
                .
              </p>
              <p className="leading-relaxed">
                Para quem busca resolver quase tudo com uma única maleta, as versões híbridas multifuncionais oferecem mandril de aperto rápido, duas velocidades mecânicas e controle de torque, reunindo os destaques avaliados no ranking de{' '}
                <a href="/melhor-furadeira-e-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  melhor furadeira e parafusadeira
                </a>
                .
              </p>
              <p className="leading-relaxed">
                Apenas lembre que modelos multifuncionais comuns sem função impacto não substituem furadeiras de percussão ou marteletes em concreto estrutural denso.
              </p>
            </div>
          </section>

          {/* Bateria vs Fio, Acessórios e Segurança */}
          <section className="mb-14 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Alimentação, Acessórios Indispensáveis e Segurança na Operação
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                <h3 className="text-lg font-bold text-[#1a1a1a] flex items-center gap-2">
                  <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0" />
                  <span>Bateria vs. Fio</span>
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Ferramentas a bateria de íon-lítio garantem mobilidade em locais altos e sem tomada, enquanto máquinas com fio mantêm força máxima sem pausa para recarga em obras pesadas.
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Compare os dois formatos em detalhe no guia sobre{' '}
                  <a href="/qual-melhor-compra-parafusadeira-a-bateria-ou-a-eletrica/" className="text-[#854d0e] font-semibold hover:underline">
                    parafusadeira a bateria ou elétrica
                  </a>
                  .
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                <h3 className="text-lg font-bold text-[#1a1a1a] flex items-center gap-2">
                  <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0" />
                  <span>Acessórios Certos</span>
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Combine cada superfície à broca correta (três pontas para madeira, aço rápido para metal e vídea para alvenaria) para evitar desgaste prematuro do motor.
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Em parafusadeiras, bits endurecidos, prolongadores magnéticos e adaptadores angulares garantem encaixe firme em espaços apertados.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                <h3 className="text-lg font-bold text-[#1a1a1a] flex items-center gap-2">
                  <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0" />
                  <span>Segurança Básica</span>
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Use óculos de proteção, prenda peças soltas com sargento em uma bancada estável e mantenha a área limpa e seca.
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Desconecte sempre a bateria ou o plugue da tomada antes de abrir o mandril para trocar brocas e pontas.
                </p>
              </div>
            </div>
          </section>

          {/* Erros Comuns na Bancada */}
          <section className="mb-14 bg-amber-50 border border-amber-200 rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
              <AlertTriangleIcon className="w-6 h-6 text-[#854d0e] shrink-0" />
              <span>Erros Comuns ao Confundir as Duas Ferramentas</span>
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
                    Se você vai montar vários móveis e também precisa instalar prateleiras ou suportes de cortina na parede de tijolo, escolha uma furadeira/parafusadeira 18V ou 20V que traga os três ícones no seletor (parafuso, broca e martelo).
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Na hora de passar da madeira para a parede, lembre-se apenas de trocar da marcha 1 para a marcha 2, encaixar a broca de vídea e girar o colar para o modo martelo para preservar as engrenagens.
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
              Perguntas Frequentes Sobre Furadeira e Parafusadeira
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
              Conclusão: Cada Função no Seu Lugar
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Saber a diferença entre parafusadeira e furadeira resume-se a respeitar o foco mecânico de cada máquina: alta rotação e impacto para abrir furos em superfícies rígidas com a furadeira, e torque ajustável em baixa velocidade para fixar parafusos sem danos com a parafusadeira.
              </p>
              <p className="leading-relaxed">
                Combinando a ferramenta certa — ou um modelo 2 em 1 bem regulado — às brocas e bits corretos e aos cuidados básicos de segurança, você evita retrabalho, prolonga a vida do motor e alcança acabamento firme em qualquer projeto.
              </p>
            </div>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
