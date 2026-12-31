import React, { useState } from 'react';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface BuyingProfileRow {
  profile: string;
  voltageAndAh: string;
  torqueRange: string;
  keyFeatures: string;
}

const buyingProfileRows: BuyingProfileRow[] = [
  {
    profile: 'Reparos casuais e móveis pequenos',
    voltageAndAh: '3,6V a 12V (1,3–1,5 Ah)',
    torqueRange: '12 Nm a 22 Nm',
    keyFeatures: 'Leveza abaixo de 1,1 kg, LED e giro reverso',
  },
  {
    profile: 'Montagem frequente de móveis (MDF)',
    voltageAndAh: '12V (2 baterias de 2,0 Ah)',
    torqueRange: '20 Nm a 35 Nm',
    keyFeatures: 'Embreagem de ajuste fino (15+ posições) e 2 marchas',
  },
  {
    profile: 'Uso misto em casa com parede leve',
    voltageAndAh: '12V ou 18V/20V (2,0 Ah)',
    torqueRange: '30 Nm a 55 Nm',
    keyFeatures: 'Função impacto selecionável e mandril 3/8" ou 1/2"',
  },
  {
    profile: 'Marcenaria pesada, obra e aço',
    voltageAndAh: '18V/20V (2,0 a 5,0 Ah)',
    torqueRange: '60 Nm a 95+ Nm',
    keyFeatures: 'Motor brushless, mandril metálico 13 mm e carregador bivolt',
  },
  {
    profile: 'Bancada fixa sem pausas',
    voltageAndAh: 'Com fio (127V ou 220V)',
    torqueRange: '25 Nm a 45 Nm',
    keyFeatures: 'Potência contínua sem depender de recarga',
  },
];

const faqItems = [
  {
    question: 'Quanto tempo dura uma bateria de 2,0 Ah na prática?',
    paragraphs: [
      'A autonomia varia conforme o material e o esforço aplicado, mas uma bateria de 2,0 Ah costuma sustentar até cerca de 2 horas de trabalho intermitente em montagens leves e furos simples.',
      'Kits com duas baterias resolvem quase qualquer turno porque permitem trabalhar com uma célula enquanto a outra recarrega na base em cerca de 1 a 3 horas conforme o carregador.',
    ],
  },
  {
    question: 'Sempre vale a pena pagar mais por um motor brushless?',
    paragraphs: [
      'Para quem trabalha com frequência em madeira densa, metal ou parafusamentos seriados, o motor sem escovas entrega maior eficiência, menos aquecimento e vida útil bem superior sem precisar trocar carvão.',
      'Se o uso em casa for pontual — como montar uma estante ou apertar dobradiças algumas vezes por ano —, um bom modelo com escovas de marca confiável já cumpre o papel gastando menos.',
    ],
  },
  {
    question: 'Preciso escolher uma parafusadeira com função impacto?',
    paragraphs: [
      'A função impacto é necessária apenas se você pretende usar a máquina também para furar tijolo, reboco ou concreto leve com broca de vídea.',
      'Se você já tem uma furadeira elétrica para paredes ou trabalha só com MDF, pinus e metais finos, uma parafusadeira sem impacto costuma ser mais curta, leve e precisa no eixo.',
    ],
  },
  {
    question: 'Qual a diferença real de bateria entre 12V e 18V/20V na hora de escolher?',
    paragraphs: [
      'Modelos de 12V privilegiam conforto ergonômico em armários e locais apertados, enquanto plataformas de 18V e 20V MAX sustentam furos mais largos e parafusos longos em madeira maciça.',
      'Lembre também de olhar o ecossistema da marca para saber se baterias extras e outras ferramentas compartilham o mesmo encaixe no futuro.',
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

export const ComoEscolherParafusadeira: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira/Como-escolher-parafusadeira.webp"
            alt="Critérios técnicos na bancada para escolher a parafusadeira ideal"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Guia de Compra Técnico
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight tracking-tight text-white">
              Como Escolher Parafusadeira: 9 Critérios para Não Errar na Compra
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Saiba avaliar torque em Nm, voltagem da bateria, amperagem (Ah), motor brushless, função impacto e assistência antes de investir na máquina certa.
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
              Comprar uma parafusadeira olhando apenas para o preço mais baixo ou para números altos no anúncio costuma gerar dois problemas comuns na bancada: máquina pesada demais para móveis em MDF ou motor sem força que trava no primeiro parafuso longo em madeira dura.
            </p>
            <p className="leading-relaxed">
              Entender como escolher parafusadeira significa cruzar frequência de uso, tipo de material, controle de torque, voltagem e capacidade da bateria para acertar no equipamento sem pagar por recursos que vão sobrar parados na maleta.
            </p>
            <p className="leading-relaxed">
              Se ainda está avaliando se realmente precisa da máquina na bancada, veja também quando{' '}
              <a href="/vale-a-pena-comprar-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                vale a pena comprar parafusadeira
              </a>{' '}
              ou quando uma furadeira já resolve.
            </p>
            <p className="leading-relaxed">
              Depois de mapear os critérios técnicos abaixo, você também pode comparar os modelos já avaliados no ranking de{' '}
              <a href="/melhor-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                melhor parafusadeira
              </a>{' '}
              ou conferir direto as opções econômicas de{' '}
              <a href="/melhor-parafusadeira-custo-beneficio/" className="text-[#854d0e] font-semibold hover:underline">
                parafusadeira custo-benefício
              </a>
              .
            </p>
          </div>

          {/* Mapeamento e Tabela de Perfil */}
          <section className="mb-14 space-y-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
                1. Analise Suas Necessidades e o Tipo de Alimentação
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Antes de comparar marcas, defina se a ferramenta vai ficar guardada para reparos pontuais no apartamento ou se enfrentará turnos diários em marcenaria, serralheria ou reformas.
                </p>
                <p className="leading-relaxed">
                  Se você ainda tem dúvida entre modelo padrão, de impacto, angular, pneumático ou de precisão, confira também nosso guia sobre os{' '}
                  <a href="/tipos-de-parafusadeira-qual-a-ideal-para-cada-trabalho/" className="text-[#854d0e] font-semibold hover:underline">
                    tipos de parafusadeira para cada trabalho
                  </a>
                  .
                </p>
                <p className="leading-relaxed">
                  Avalie também a alimentação: versões sem fio a bateria dominam em mobilidade e conforto, enquanto modelos com fio entregam força constante perto da tomada — veja detalhes no comparativo entre{' '}
                  <a href="/qual-melhor-compra-parafusadeira-a-bateria-ou-a-eletrica/" className="text-[#854d0e] font-semibold hover:underline">
                    parafusadeira a bateria ou elétrica
                  </a>
                  .
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-4">
                Guia Rápido: O Que Escolher Conforme Seu Uso
              </h3>
              <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead className="bg-[#1a1a1a] text-white">
                    <tr>
                      <th className="p-3 font-bold">Perfil de Uso</th>
                      <th className="p-3 font-bold">Tensão / Bateria</th>
                      <th className="p-3 font-bold">Torque Ideal</th>
                      <th className="p-3 font-bold">O Que Priorizar</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 text-gray-700">
                    {buyingProfileRows.map((row) => (
                      <tr key={row.profile} className="hover:bg-gray-50">
                        <td className="p-3 font-bold text-[#1a1a1a]">{row.profile}</td>
                        <td className="p-3">{row.voltageAndAh}</td>
                        <td className="p-3">{row.torqueRange}</td>
                        <td className="p-3">{row.keyFeatures}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Operação: Torque, Giro Reverso, Voltagem e Ah */}
          <section className="mb-14 space-y-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              2. Características Mecânicas e Energia da Bateria
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-3">
                <h3 className="text-xl font-bold text-[#1a1a1a]">Controle de Torque e Giro Reverso</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  O anel de embreagem com múltiplas posições limita a força máxima para o parafuso não espanar nem afundar no MDF — entenda a faixa exata no guia de{' '}
                  <a href="/qual-o-melhor-torque-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    melhor torque para parafusadeira
                  </a>
                  .
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Já a chave de giro reverso bem posicionada acima do gatilho agiliza soltar parafusos tortos, retirar peças antigas ou travar o acionamento na posição central.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-3">
                <h3 className="text-xl font-bold text-[#1a1a1a]">Voltagem (V) e Amperagem (Ah)</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Enquanto a voltagem define a reserva de força — sendo 12V mais leve e 18V/20V mais robusta, conforme explicamos em{' '}
                  <a href="/qual-a-melhor-parafusadeira-12v-ou-20v/" className="text-[#854d0e] font-semibold hover:underline">
                    parafusadeira 12V ou 20V
                  </a>{' '}
                  —, a amperagem-hora (Ah) determina o tempo longe da tomada.
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Para serviços domésticos, baterias de 1,3 Ah a 2,0 Ah bastam com leveza; em jornadas profissionais, dê preferência a kits com duas baterias de 2,0 Ah ou células de 4,0 a 5,0 Ah.
                </p>
              </div>
            </div>
          </section>

          <BunnerDoMeio />

          {/* Motor Brushless, Impacto e Diferença para Furadeira */}
          <section className="my-14 space-y-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                3. Motor Brushless, Impacto e Diferença para Furadeira
              </h2>
              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/melhor-furadeira/Motor brushless quando vale investir.webp"
                  alt="Comparação de eficiência e durabilidade em motores brushless sem escovas"
                  width={800}
                  height={533}
                  loading="lazy"
                  className="max-h-80 w-auto object-contain rounded-xl mix-blend-multiply"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  O motor brushless elimina as escovas de carvão internas, reduzindo atrito e aquecimento para entregar mais autonomia por carga e menos manutenção em uso contínuo.
                </p>
                <p className="leading-relaxed">
                  Verifique também se você precisa de função impacto selecionável (para furar tijolo e reboco com broca de vídea) ou se basta um modelo combinado simples para madeira e chapa fina.
                </p>
                <p className="leading-relaxed">
                  Caso ainda confunda as funções das máquinas combinadas, confira antes nosso comparativo técnico sobre a{' '}
                  <a href="/qual-a-diferenca-entre-parafusadeira-e-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    diferença entre parafusadeira e furadeira
                  </a>
                  .
                </p>
              </div>
            </div>

            {/* Ergonomia, LED, Trava e Acessórios */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                4. Ergonomia, Iluminação LED, Trava e Acessórios
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-2">
                  <h3 className="text-lg font-bold text-[#1a1a1a]">Conforto, Peso e LED Integrado</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Prefira empunhadura emborrachada bem balanceada no centro e LED posicionado para não gerar sombra do mandril dentro de nichos de armários ou sob pias.
                  </p>
                </div>

                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-2">
                  <h3 className="text-lg font-bold text-[#1a1a1a]">Trava Contínua e Kit de Pontas</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    O botão de trava alivia o dedo em furos repetidos, e maletas com extensores e{' '}
                    <a href="/melhor-bits-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                      bons bits para parafusadeira
                    </a>{' '}
                    em aço resistente evitam gastos extras logo após a entrega.
                  </p>
                </div>
              </div>
            </div>

            {/* Marca, Avaliações Reais e Manutenção */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                5. Marca, Avaliações de Compradores e Manutenção Básica
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Fabricantes consolidadas como Bosch, DeWalt, Makita, Vonder, WAP e Black+Decker garantem acesso a baterias extras compatíveis, mandris de reposição e assistência técnica ativa no Brasil.
                </p>
                <p className="leading-relaxed">
                  Antes de fechar o pedido, filtre os comentários reais de compradores com fotos e relatos após meses de uso para checar se o mandril tem folga excessiva e se a bateria segura carga conforme prometido.
                </p>
                <p className="leading-relaxed">
                  Depois da compra, escove a poeira das entradas de ar ao fim do trabalho, use sempre o carregador original da marca e armazene a máquina seca na maleta com meia carga nas células de lítio.
                </p>
              </div>
            </div>
          </section>

          {/* Erros Comuns na Bancada */}
          <section className="mb-14 bg-amber-50 border border-amber-200 rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
              <AlertTriangleIcon className="w-6 h-6 text-[#854d0e] shrink-0" />
              <span>Erros Comuns ao Escolher Sua Parafusadeira</span>
            </h2>
            <ul className="space-y-3 text-gray-800 text-sm sm:text-base list-disc pl-5">
              <li>Comprar modelo barato sem controle de embreagem numérica nem velocidade variável no gatilho, espanando parafusos logo na primeira montagem.</li>
              <li>Escolher kit com apenas uma bateria pequena de 1,3 Ah para reformas grandes, ficando parado esperando recarga no meio do serviço.</li>
              <li>Esquecer de conferir se o anúncio vende o kit completo ou apenas o corpo da máquina sem bateria nem carregador ("bare tool").</li>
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
                    Ao comparar duas máquinas parecidas dentro do seu orçamento, priorize sempre aquela que traz duas baterias e carregador bivolt no kit, mesmo que tenha 5 Nm a menos no catálogo — trabalhar em revezamento sem pausas vale muito mais na prática.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    E confira se o bit acompanha prolongador magnético: os kits baratos de ponta curta quase sempre prendem direto nas castanhas e atrapalham o alcance em cantos de móveis.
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
              Perguntas Frequentes sobre Escolha da Parafusadeira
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
              Conclusão: Como Fechar a Compra Certa Sem Desperdício
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                A parafusadeira ideal nasce do equilíbrio entre os materiais da sua rotina e os recursos mecânicos essenciais: ajuste de torque fino, giro reverso prático, boa autonomia em Ah e ergonomia confortável no punho.
              </p>
              <p className="leading-relaxed">
                Alinhando 12V para mobilidade em móveis ou 18V/20V (preferencialmente brushless com duas baterias) para obras pesadas dentro de uma marca com pós-venda sólido, você garante produtividade real por anos.
              </p>
            </div>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
