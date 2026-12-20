import React, { useState } from 'react';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface VoltageComparisonRow {
  criterion: string;
  v12: string;
  v20: string;
}

const voltageComparisonRows: VoltageComparisonRow[] = [
  {
    criterion: 'Tensão nominal / pico sem carga',
    v12: '10,8V nominal / 12V máx. (3 células Li-Ion)',
    v20: '18V nominal / 20V máx. (5 células Li-Ion)',
  },
  {
    criterion: 'Peso médio com bateria',
    v12: '1,0 kg a 1,3 kg',
    v20: '1,5 kg a 2,2 kg',
  },
  {
    criterion: 'Faixa típica de torque',
    v12: '15 Nm a 35 Nm',
    v20: '45 Nm a 95 Nm (ou 200+ Nm em impacto)',
  },
  {
    criterion: 'Mandril mais comum',
    v12: '3/8" (10 mm)',
    v20: '1/2" (13 mm)',
  },
  {
    criterion: 'Impacto em alvenaria',
    v12: 'Leve (tijolo baiano / reboco)',
    v20: 'Forte (alvenaria e concreto leve)',
  },
  {
    criterion: 'Custo inicial e bateria extra',
    v12: 'Mais acessível na compra e reposição',
    v20: 'Mais alto, voltado a carga contínua',
  },
];

const faqItems = [
  {
    question: 'Qual a diferença entre uma furadeira e uma parafusadeira?',
    paragraphs: [
      'A parafusadeira prioriza torque controlado por embreagem para apertar parafusos sem espanar a rosca nem afundar a ponta no MDF, enquanto a furadeira concentra rotação contínua para abrir furos em madeira, metal ou parede.',
      'Hoje a maioria dos modelos 12V e 20V vendidos no Brasil é combinada (parafusadeira e furadeira), reunindo as duas funções no mesmo gatilho — veja o detalhe mecânico em nosso comparativo entre furadeira e parafusadeira.',
    ],
  },
  {
    question: 'A voltagem influencia diretamente na potência da parafusadeira?',
    paragraphs: [
      'Sim, porque maior tensão elétrica permite entregar mais torque sob carga sem exigir corrente excessiva dos fios internos do motor.',
      'Contudo, o resultado real na bancada também depende do projeto do motor (com escovas ou brushless) e da qualidade da caixa de redução planetária.',
    ],
  },
  {
    question: 'Uma parafusadeira de 12V é suficiente para uso profissional?',
    paragraphs: [
      'Para montadores de móveis planejados, instaladores de armários, eletricistas e técnicos de manutenção interna, uma boa 12V entrega precisão e leveza suficientes para o dia inteiro.',
      'Já em carpintaria pesada, telhados, estruturas metálicas ou fixações em concreto, a 12V perde fôlego depressa e exige migrar para a plataforma 20V.',
    ],
  },
  {
    question: 'A parafusadeira de 20V consome mais bateria do que a de 12V?',
    paragraphs: [
      'Sob esforço pesado em madeira maciça ou alvenaria, o motor de 20V consome mais energia por minuto, mas os pacotes de 2,0 Ah a 5,0 Ah dessa linha armazenam mais carga total em Watt-hora.',
      'Na prática, em tarefas médias e pesadas, uma 20V com bateria de 2,0 Ah costuma render mais furos por carga do que uma 12V de 1,3 Ah forçada no limite.',
    ],
  },
  {
    question: 'Qual é o peso médio de uma parafusadeira de 12V e de uma de 20V?',
    paragraphs: [
      'Uma parafusadeira de 12V pesa tipicamente entre 1,0 kg e 1,3 kg com bateria acoplada, o que reduz bastante o cansaço no pulso ao trabalhar acima da linha dos ombros.',
      'Já os modelos de 20V ficam entre 1,5 kg e 2,2 kg (podendo passar disso com baterias de 4 Ah ou 5 Ah), ganhando estabilidade em furos pesados às custas de mais peso no braço.',
    ],
  },
  {
    question: 'Posso usar uma parafusadeira de 20V para perfurar paredes de concreto?',
    paragraphs: [
      'Sim, desde que o modelo escolhido conte com seletor de função impacto (martelete leve) e você utilize broca de vídea própria para alvenaria.',
      'Para dezenas de furos seguidos em vigas de concreto armado denso, porém, um martelete SDS dedicado continua sendo muito mais rápido e poupa a caixa de redução da máquina a bateria.',
    ],
  },
  {
    question: 'É possível ajustar a velocidade de uma parafusadeira?',
    paragraphs: [
      'Quase todas as máquinas 12V e 20V atuais trazem gatilho eletrônico sensível à pressão do dedo, além de chave seletora mecânica com duas marchas no topo da carcaça.',
      'Use a marcha 1 (lenta) para parafusar com alto controle de torque e a marcha 2 (rápida) para furar madeira ou aço com broca.',
    ],
  },
  {
    question: 'Parafusadeiras de 12V e 20V têm baterias intercambiáveis?',
    paragraphs: [
      'Não, os encaixes físicos e a eletrônica interna impedem usar uma bateria de 20V em uma ferramenta de 12V ou o contrário.',
      'A troca entre máquinas funciona apenas dentro da mesma voltagem e da mesma linha de encaixe do fabricante.',
    ],
  },
  {
    question: 'A parafusadeira de 20V é adequada para uso doméstico?',
    paragraphs: [
      'Sim, especialmente se você pretende instalar prateleiras em parede de alvenaria, montar decks no quintal ou furar perfis metálicos com mais folga de potência.',
      'Se a rotina em casa se resume a montar móveis prontos, apertar dobradiças e instalar quadros leves, uma 12V sai mais barata e é bem mais confortável de manusear.',
    ],
  },
  {
    question: 'Como prolongar a vida útil da bateria da parafusadeira?',
    paragraphs: [
      'Evite descarregar a bateria de íon-lítio até zerar completamente, colocando para carregar assim que notar queda clara na velocidade do motor.',
      'Guarde as baterias fora da máquina em local seco, longe de calor excessivo, e dê uma carga de manutenção a cada dois ou três meses se ficarem paradas na gaveta.',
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

const XIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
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
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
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

export const QualAMelhorParafusadeira12vOu20v: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira/Qual-a-melhor-parafusadeira-12v-ou-20v.webp"
            alt="Comparação prática entre parafusadeiras de 12V e 20V na bancada"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Guia Técnico de Voltagem
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight tracking-tight text-white">
              Parafusadeira 12V ou 20V: Diferença Real e Como Escolher
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Entenda o que muda na prática em torque, peso, autonomia, mandril e custo de reposição entre baterias de 12V e plataformas de 18V ou 20V.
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
              Quem compra uma parafusadeira olhando apenas para o número estampado na bateria corre dois riscos opostos na bancada: pegar uma 12V fraca para vigas e alvenaria ou carregar quase 2 kg no punho só para montar gavetas de MDF.
            </p>
            <p className="leading-relaxed">
              Decidir entre parafusadeira 12V ou 20V exige comparar o equilíbrio entre peso,{' '}
              <a href="/qual-o-melhor-torque-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                torque em Nm
              </a>{' '}
              e tamanho do mandril conforme os materiais que você realmente aperta no dia a dia.
            </p>
            <p className="leading-relaxed">
              Se você também quer saber o que diferencia cada função da máquina, vale consultar antes a explicação técnica sobre a{' '}
              <a href="/qual-a-diferenca-entre-parafusadeira-e-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                diferença entre parafusadeira e furadeira
              </a>{' '}
              para não escolher o modelo errado.
            </p>
          </div>

          {/* Tabela Comparativa 12V vs 20V */}
          <section className="mb-14">
            <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
              Comparativo Técnico: 12V vs. 20V (18V Nominal)
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Veja os parâmetros práticos que mudam entre uma plataforma compacta de três células e uma plataforma de cinco células de íon-lítio.
            </p>
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-[#1a1a1a] text-white">
                  <tr>
                    <th className="p-3 font-bold">Critério na Bancada</th>
                    <th className="p-3 font-bold">Parafusadeira 12V</th>
                    <th className="p-3 font-bold">Parafusadeira 20V (18V Nominal)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  {voltageComparisonRows.map((row) => (
                    <tr key={row.criterion} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#1a1a1a]">{row.criterion}</td>
                      <td className="p-3">{row.v12}</td>
                      <td className="p-3">{row.v20}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* O que significa a voltagem e mito 18V vs 20V */}
          <section className="space-y-10 mb-14">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
                Qual a Importância da Voltagem e O Que Define a Potência Real?
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Ao contrário das furadeiras com fio medidas em Watts, ferramentas a bateria expressam sua capacidade pela combinação entre a tensão elétrica do pacote (V) e o torque máximo entregue no mandril (Nm).
                </p>
                <p className="leading-relaxed">
                  Quanto maior a tensão da bateria, maior é a capacidade do conjunto elétrico para manter rotação e força quando a broca encontra madeira dura ou metal sem esquentar o motor.
                </p>
                <p className="leading-relaxed">
                  Para ver máquinas de entrada e intermediárias que equilibram força e preço justo em cada faixa, confira também o guia de{' '}
                  <a href="/melhor-parafusadeira-custo-beneficio/" className="text-[#854d0e] font-semibold hover:underline">
                    melhor parafusadeira custo-benefício
                  </a>
                  .
                </p>
              </div>
            </div>

            <div className="bg-yellow-50 p-6 sm:p-8 rounded-2xl border border-[#FFD700]/60 space-y-4">
              <h2 className="text-2xl font-bold text-[#1a1a1a]">
                12V, 18V ou 20V: Existe Diferença Real Entre 18V e 20V?
              </h2>
              <p className="text-gray-800 leading-relaxed text-base sm:text-lg">
                Não existe diferença prática de força entre uma ferramenta rotulada como 18V e outra vendida como 20V MAX, porque ambas usam o mesmo bloco interno de cinco células de lítio ligadas em série.
              </p>
              <p className="text-gray-800 leading-relaxed text-base sm:text-lg">
                O número 20V representa apenas o pico medido com a bateria recém-carregada e em repouso (cerca de 4V por célula), enquanto 18V indica a tensão nominal média logo que você aperta o gatilho sob carga.
              </p>
              <p className="text-gray-800 leading-relaxed text-base sm:text-lg">
                Detalhamos exatamente essa medição elétrica no comparativo completo sobre a{' '}
                <a href="/Qual-a-diferenca-entre-parafusadeira-12V-e-18V/" className="text-[#854d0e] font-semibold hover:underline">
                  diferença entre parafusadeira 12V e 18V
                </a>
                .
              </p>
            </div>
          </section>

          <BunnerDoMeio />

          {/* Parafusadeira 12V */}
          <section className="my-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Parafusadeira 12V: Leveza, Precisão e Limitações
            </h2>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhor-furadeira/Parafusadeira-12-V.webp"
                alt="Parafusadeira compacta de 12V para montagem de móveis"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain rounded-xl mix-blend-multiply"
              />
            </div>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-8">
              <p className="leading-relaxed">
                A plataforma 12V reúne máquinas compactas e leves entre 1,0 e 1,3 kg, fáceis de manobrar dentro de nichos de armários, gavetas e pontos altos acima dos ombros.
              </p>
              <p className="leading-relaxed">
                Graças às baterias de íon-lítio sem efeito memória, embreagem de ajuste fino e gatilho progressivo, ela evita espanar parafusos curtos e protege o laminado de chapas de MDF e compensado.
              </p>
              <p className="leading-relaxed">
                Por outro lado, seu mandril costuma parar em 3/8" (10 mm) e a reserva de torque reduzida perde velocidade rapidamente em madeira de lei grossa, chapas de aço ou furos repetidos em parede de concreto.
              </p>
            </div>
            <div className="bg-green-50 p-6 rounded-xl border border-green-200 space-y-2">
              <h3 className="font-bold text-green-900 flex items-center gap-2 text-lg">
                <CheckIcon className="w-5 h-5 text-green-700 shrink-0" />
                <span>Quando a 12V é a escolha certa</span>
              </h3>
              <ul className="space-y-2 text-green-800 text-sm sm:text-base list-disc pl-5">
                <li>Montagem frequente de móveis em MDF, pinus e compensado</li>
                <li>Instalações elétricas leves, dobradiças, prateleiras simples e quadros</li>
                <li>Quem prioriza peso baixo e menor investimento inicial e de bateria</li>
              </ul>
            </div>
          </section>

          {/* Parafusadeira 20V */}
          <section className="mb-14 pt-8 border-t border-gray-200">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Parafusadeira 20V: Torque Alto, Aplicações e Pontos de Atenção
            </h2>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhor-furadeira/Parafusadeira-20-V.webp"
                alt="Parafusadeira robusta de 20V para marcenaria pesada e alvenaria"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain rounded-xl mix-blend-multiply"
              />
            </div>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-8">
              <p className="leading-relaxed">
                Subir para a classe de 20V (ou 18V) entrega força contínua para tocar parafusos estruturais longos em madeira maciça densa como ipê ou maçaranduba, perfis de metalon e furos de alvenaria em modelos com impacto.
              </p>
              <p className="leading-relaxed">
                Além disso, a maioria das versões traz mandril de 1/2" (13 mm) compatível com brocas chatas largas, serras copo maiores e opções brushless que aproveitam melhor cada carga em canteiros de obra ou drywall.
              </p>
              <p className="leading-relaxed">
                Como contrapartida, o corpo mais longo e pesado entre 1,5 e 2,2 kg cansa mais depressa em espaços confinados, tem baterias de reposição mais caras e exige atenção à embreagem para não rasgar materiais frágeis.
              </p>
              <p className="leading-relaxed">
                Para comparar opções testadas nessa categoria de alta força, veja nossa análise completa de{' '}
                <a href="/melhor-parafusadeira-20v/" className="text-[#854d0e] font-semibold hover:underline">
                  melhor parafusadeira 20V
                </a>
                .
              </p>
            </div>
            <div className="bg-amber-50 p-6 rounded-xl border border-amber-200 space-y-2">
              <h3 className="font-bold text-[#1a1a1a] flex items-center gap-2 text-lg">
                <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0" />
                <span>Quando a 20V compensa o peso e o preço extras</span>
              </h3>
              <ul className="space-y-2 text-gray-800 text-sm sm:text-base list-disc pl-5">
                <li>Obras, pergolados, decks em madeira dura e estruturas metálicas</li>
                <li>Uso frequente com brocas acima de 10 mm ou furos ocasionais em parede</li>
                <li>Jornadas profissionais longas com revezamento de baterias de 2 Ah a 5 Ah</li>
              </ul>
            </div>
          </section>

          {/* Resumo de Decisão e Custos */}
          <section className="mb-14 space-y-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Qual Escolher e Como Fica o Custo Real ao Longo do Tempo
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-3">
                <h3 className="text-xl font-bold text-[#1a1a1a]">Perfil 12V: Agilidade e Menor Custo</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Máquinas 12V custam menos na compra inicial e têm baterias extras bem mais baratas para repor depois de alguns anos.
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Para uso doméstico esporádico e montagem de móveis, entregam tudo o que você precisa sem desperdício de dinheiro nem peso extra na caixa.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-3">
                <h3 className="text-xl font-bold text-[#1a1a1a]">Perfil 20V: Fôlego e Ecossistema Único</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Exige investimento inicial maior na ferramenta e nas células de reposição, mas evita que o motor esquente ou perca força em serviços duros.
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Se você pretende expandir o kit com chave de impacto ou esmerilhadeira da mesma marca, padronizar tudo em 20V reduz gastos compartilhando as mesmas baterias — confira as melhores alternativas no ranking de{' '}
                  <a href="/melhor-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    melhor parafusadeira
                  </a>
                  .
                </p>
              </div>
            </div>
          </section>

          {/* Erros Comuns na Bancada */}
          <section className="mb-14 bg-amber-50 border border-amber-200 rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
              <AlertTriangleIcon className="w-6 h-6 text-[#854d0e] shrink-0" />
              <span>Erros Comuns ao Escolher Entre 12V e 20V</span>
            </h2>
            <ul className="space-y-3 text-gray-800 text-sm sm:text-base list-disc pl-5">
              <li>Achar que uma máquina 20V MAX é mais forte do que uma 18V equivalente, pagando caro apenas pelo marketing do rótulo.</li>
              <li>Comprar modelo 12V básico esperando que ele atravesse vigas de madeira maciça ou alvenaria rígida sem travar.</li>
              <li>Usar uma 20V de torque alto em dobradiça de MDF deixando a embreagem travada no modo furadeira, espanando o furo na primeira voltinha.</li>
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
                    Se você só pode manter uma máquina na caixa e já faz pequenos furos em parede além de montar móveis, escolha uma 20V compacta com função impacto e duas baterias, regulando a embreagem abaixo da posição 8 quando tocar em MDF.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Já se você monta armários todos os dias ou já tem uma furadeira elétrica com fio para paredes, a 12V moderna oferece o melhor conforto de pulso no fim do expediente.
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
              Perguntas Frequentes sobre Parafusadeira 12V ou 20V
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
              Conclusão: Afinal, Qual Voltagem Vale Mais a Pena?
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                A diferença real entre 12V e 20V está no equilíbrio entre ergonomia e reserva de torque: a 12V vence em leveza e preço para móveis e reparos internos, enquanto a 20V domina obras, alvenaria e madeira maciça.
              </p>
              <p className="leading-relaxed">
                Lembre também de comparar especificações pelo torque em Nm e tipo de motor sem se prender ao marketing entre 18V e 20V MAX, que entregam a mesma classe elétrica sob carga.
              </p>
              <p className="leading-relaxed">
                Alinhando voltagem, mandril e capacidade da bateria aos materiais da sua bancada, você evita peso desnecessário e protege a vida útil da ferramenta por anos.
              </p>
            </div>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
