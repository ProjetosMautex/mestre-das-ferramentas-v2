import React, { useState } from 'react';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface BrandComparisonRow {
  criterion: string;
  bosch: string;
  dewalt: string;
}

const brandComparisonRows: BrandComparisonRow[] = [
  {
    criterion: 'Foco principal de engenharia',
    bosch: 'Ergonomia compacta e controle eletrônico inteligente',
    dewalt: 'Robustez mecânica e alto torque para obra pesada',
  },
  {
    criterion: 'Segmentação de linhas',
    bosch: 'Linha Azul (profissional) e Linha Verde (doméstica)',
    dewalt: '12V MAX, 20V Atomic (compacta) e 20V XR / FlexVolt',
  },
  {
    criterion: 'Peso e manobrabilidade',
    bosch: 'Mais leve em modelos 12V e 18V compactos',
    dewalt: 'Estrutura mais densa e firme para impactos pesados',
  },
  {
    criterion: 'Garantia no Brasil',
    bosch: '1 ano padrão + extensão digital via app Bosch',
    dewalt: '3 anos na linha profissional (90 dias em modelos de entrada)',
  },
  {
    criterion: 'Acessórios e peças em lojas',
    bosch: 'Ampla presença de brocas, bits e reposição física',
    dewalt: 'Rede autorizada ampla, mas linhas Powerstack menos comuns',
  },
  {
    criterion: 'Melhor perfil de usuário',
    bosch: 'Marcenaria fina, montagens internas e precisão',
    dewalt: 'Construção civil, carpintaria pesada e aço',
  },
];

const faqItems = [
  {
    question: 'Qual é mais forte na bancada: Bosch ou DeWalt?',
    paragraphs: [
      'Em testes de esforço mecânico extremo com parafusos longos e perfurações pesadas em madeira maciça ou alvenaria, a DeWalt costuma entregar mais força bruta nas linhas 20V XR.',
      'A Bosch equilibra potência alta nas séries Brushless e BITURBO com gestão eletrônica mais sensível, evitando travamentos bruscos e protegendo o motor contra sobrecarga térmica.',
    ],
  },
  {
    question: 'Qual bateria dura mais por carga, Bosch ou DeWalt?',
    paragraphs: [
      'A duração depende diretamente da amperagem (Ah) escolhida, sendo que a DeWalt se destaca na descarga contínua para serviços pesados e a Bosch brilha no gerenciamento térmico que prolonga os ciclos das células ProCORE.',
      'Na prática, comparar duas baterias da mesma capacidade em Ah mostra rendimento muito próximo quando ambas trabalham com motores brushless.',
    ],
  },
  {
    question: 'As ferramentas DeWalt também têm controle eletrônico de segurança?',
    paragraphs: [
      'Sim, os modelos intermediários e avançados da linha 20V MAX XR contam com sensores eletrônicos como o sistema E-Clutch, que detecta travamentos repentinos da broca e interrompe o giro para proteger o punho do operador.',
      'A Bosch oferece recurso equivalente conhecido como KickBack Control, além de conectividade por aplicativo em modelos selecionados da Linha Azul.',
    ],
  },
  {
    question: 'Qual das duas tem melhor assistência técnica e garantia no Brasil?',
    paragraphs: [
      'A DeWalt oferece três anos de garantia nas linhas profissionais e conta com ampla rede de assistência autorizada espalhada pelo país.',
      'A Bosch também mantém rede sólida de postos autorizados e compensa o prazo inicial menor permitindo estender a garantia gratuitamente por meio do cadastro online da nota fiscal.',
    ],
  },
  {
    question: 'Onde é mais fácil encontrar bits, brocas e peças de reposição?',
    paragraphs: [
      'A Bosch lidera com folga a presença em lojas físicas de material de construção e ferragens pelo Brasil, facilitando achar brocas, jogos de pontas e baterias com rapidez.',
      'Por isso, quem prioriza reposição imediata na esquina da obra encontra mais oferta pronta do catálogo azul, enquanto itens de ponta da linha amarela às vezes dependem de pedido online.',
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

export const QualAMelhorParafusadeiraBoschOuDewalt: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira/Qual-a-melhor-parafusadeira-bosch-ou-dewalt.webp"
            alt="Comparativo técnico entre parafusadeiras Bosch e DeWalt na bancada"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Duelo Técnico de Marcas
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight tracking-tight text-white">
              Parafusadeira Bosch ou DeWalt: Qual Vale Mais a Pena?
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Colocamos Bosch e DeWalt lado a lado em ergonomia, entrega de torque, autonomia de baterias, garantia no Brasil e oferta de peças de reposição.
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
          {/* Introdução direta */}
          <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-12">
            <p className="leading-relaxed">
              Quando o assunto sai das ferramentas de entrada e entra na disputa entre Bosch e DeWalt, a dúvida deixa de ser durabilidade básica e passa a ser filosofia de uso na bancada ou no canteiro de obras.
            </p>
            <p className="leading-relaxed">
              Enquanto a linha amarela aposta em carcaças densas e força contínua para enfrentar quedas e cargas pesadas, a fabricante alemã prioriza compacidade, centro de gravidade equilibrado e controle eletrônico mais fino.
            </p>
            <p className="leading-relaxed">
              Antes de decidir por uma das duas, vale também conferir nosso guia completo de{' '}
              <a href="/como-escolher-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                como escolher parafusadeira
              </a>{' '}
              e checar como os modelos se comparam no ranking geral de{' '}
              <a href="/melhor-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                melhor parafusadeira
              </a>
              .
            </p>
          </div>

          {/* Tabela Comparativa Direta */}
          <section className="mb-14">
            <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
              Bosch vs. DeWalt: Comparativo Direto Critério a Critério
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Veja onde cada fabricante se sobressai antes de escolher entre baterias azuis e amarelas para a sua oficina.
            </p>
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-[#1a1a1a] text-white">
                  <tr>
                    <th className="p-3 font-bold">Critério Avaliado</th>
                    <th className="p-3 font-bold">Bosch (Linha Azul / Verde)</th>
                    <th className="p-3 font-bold">DeWalt (12V / Atomic / XR)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  {brandComparisonRows.map((row) => (
                    <tr key={row.criterion} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#1a1a1a]">{row.criterion}</td>
                      <td className="p-3">{row.bosch}</td>
                      <td className="p-3">{row.dewalt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* História, DNA e Variedade de Modelos */}
          <section className="space-y-10 mb-14">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                DNA das Marcas e Variedade de Linhas no Brasil
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                  <h3 className="text-xl font-bold text-[#1a1a1a]">DeWalt: Tradição de Obra desde 1924</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Construída em cima de equipamentos robustos para construção civil, a linha amarela prioriza engrenagens resistentes, alto torque sustentado e carcaças preparadas para ambientes empoeirados.
                  </p>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    No catálogo 20V, oferece desde modelos versáteis como a DCD7781 até opções compactas Atomic e máquinas pesadas XR — veja todos os modelos em{' '}
                    <a href="/melhor-parafusadeira-dewalt/" className="text-[#854d0e] font-semibold hover:underline">
                      melhor parafusadeira DeWalt
                    </a>
                    .
                  </p>
                </div>

                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Bosch: Precisão Alemã desde 1886</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    A Bosch separa claramente o mercado entre a Linha Verde (uso doméstico eventual) e a Linha Azul Heavy Duty (profissional), com foco forte em controle de giro e ergonomia leve.
                  </p>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Modelos como a GSR 12V-15 e a GSB 185-LI conquistaram montadores de móveis pela distribuição de peso equilibrada e pela facilidade de achar acessórios e peças em lojas físicas no país.
                  </p>
                </div>
              </div>
            </div>

            {/* Ergonomia, Potência, Garantia e Custo-Benefício */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                Ergonomia, Desempenho Real, Garantia e Custo-Benefício
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-2">
                  <h3 className="text-lg font-bold text-[#1a1a1a]">Ergonomia e Design</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    A Bosch concentra o centro de gravidade perto do punho em corpos menores para evitar fadiga dentro de armários, enquanto a DeWalt entrega empunhadura mais larga voltada à estabilidade sob alto torque.
                  </p>
                </div>

                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-2">
                  <h3 className="text-lg font-bold text-[#1a1a1a]">Potência e Motores Brushless</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Ambas usam motores sem escovas eficientes nas séries intermediárias e avançadas: a DeWalt puxa mais força bruta nas linhas 20V XR, e a Bosch otimiza o consumo com proteção eletrônica refinada.
                  </p>
                </div>

                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-2">
                  <h3 className="text-lg font-bold text-[#1a1a1a]">Garantia e Rede de Suporte</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    A DeWalt destaca três anos de garantia na linha profissional (e 90 dias em kits simples de entrada), enquanto a Bosch parte de um ano com extensão online via aplicativo oficial.
                  </p>
                </div>

                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-2">
                  <h3 className="text-lg font-bold text-[#1a1a1a]">Preço e Retorno no Uso</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    A Bosch oferece mais degraus de preço entre 12V e 18V para pagar apenas pelo que você usa; a DeWalt custa um pouco mais na entrada, compensando quando a obra exige ritmo pesado diário.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <BunnerDoMeio />

          {/* Opinião Real e Profissionais vs Domésticos */}
          <section className="my-14 space-y-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              O Que Dizem Profissionais e Usuários Domésticos
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Em canteiros de obra, serralherias e carpintarias estruturais, quem usa ferramentas diariamente aponta a DeWalt XR e FlexVolt como sinônimos de resistência contra poeira, impacto e queda de escada, apesar do peso extra no braço.
              </p>
              <p className="leading-relaxed">
                Já marceneiros de móveis planejados, instaladores de elétrica e técnicos de acabamento costumam preferir a Bosch Linha Azul pelo gatilho mais progressivo, corpo enxuto em espaços apertados e facilidade de reposição local.
              </p>
              <p className="leading-relaxed">
                Para uso doméstico eventual, ambas atendem bem em versões de 12V ou kits de entrada — vale conferir nosso comparativo entre{' '}
                <a href="/qual-a-melhor-parafusadeira-12v-ou-20v/" className="text-[#854d0e] font-semibold hover:underline">
                  parafusadeira 12V ou 20V
                </a>{' '}
                e as opções de{' '}
                <a href="/melhor-parafusadeira-20v/" className="text-[#854d0e] font-semibold hover:underline">
                  melhor parafusadeira 20V
                </a>{' '}
                antes de escolher a faixa de força.
              </p>
            </div>
          </section>

          {/* Prós e Contras Bosch vs DeWalt */}
          <section className="mb-14 space-y-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Prós e Contras de Cada Marca na Prática
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200 space-y-3">
                <h3 className="font-bold text-green-900 flex items-center gap-2 text-lg">
                  <CheckIcon className="w-5 h-5 text-green-700 shrink-0" />
                  <span>Pontos Fortes da DeWalt</span>
                </h3>
                <ul className="space-y-2 text-green-800 text-sm list-disc pl-5">
                  <li>Torque elevado e estável em madeiras duras, ferro e concreto leve</li>
                  <li>Carcaça muito resistente para rotina severa em canteiros de obra</li>
                  <li>Garantia de até 3 anos nas linhas profissionais e ampla rede técnica</li>
                  <li>Ecossistema consolidado nas plataformas 20V MAX XR e FlexVolt</li>
                </ul>
              </div>

              <div className="bg-red-50 p-6 rounded-xl border border-red-200 space-y-3">
                <h3 className="font-bold text-red-900 flex items-center gap-2 text-lg">
                  <XIcon className="w-5 h-5 text-red-700 shrink-0" />
                  <span>Limitações da DeWalt</span>
                </h3>
                <ul className="space-y-2 text-red-800 text-sm list-disc pl-5">
                  <li>Modelos 20V tradicionais pesam mais em montagens longas acima dos ombros</li>
                  <li>Vários códigos terminados em B chegam sem bateria nem carregador</li>
                  <li>Linhas premium como baterias Powerstack têm oferta mais restrita no país</li>
                </ul>
              </div>

              <div className="bg-green-50 p-6 rounded-xl border border-green-200 space-y-3">
                <h3 className="font-bold text-green-900 flex items-center gap-2 text-lg">
                  <CheckIcon className="w-5 h-5 text-green-700 shrink-0" />
                  <span>Pontos Fortes da Bosch</span>
                </h3>
                <ul className="space-y-2 text-green-800 text-sm list-disc pl-5">
                  <li>Ergonomia leve e comprimento enxuto ideal para nichos e armários</li>
                  <li>Controles eletrônicos inteligentes como KickBack Control e embreagem precisa</li>
                  <li>Baterias ProCORE com ótimo gerenciamento térmico entre recargas</li>
                  <li>Maior facilidade para achar brocas, bits e peças em lojas físicas no Brasil</li>
                </ul>
              </div>

              <div className="bg-red-50 p-6 rounded-xl border border-red-200 space-y-3">
                <h3 className="font-bold text-red-900 flex items-center gap-2 text-lg">
                  <XIcon className="w-5 h-5 text-red-700 shrink-0" />
                  <span>Limitações da Bosch</span>
                </h3>
                <ul className="space-y-2 text-red-800 text-sm list-disc pl-5">
                  <li>Segmentação entre Linha Verde e Linha Azul confunde iniciantes na compra</li>
                  <li>Extensão da garantia exige cadastro online dentro do prazo da marca</li>
                  <li>Série avançada BITURBO exige investimento elevado próximo ao topo da DeWalt</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Quando escolher cada uma */}
          <section className="mb-14 grid md:grid-cols-2 gap-6">
            <div className="bg-yellow-50 p-6 rounded-2xl border border-[#FFD700] space-y-3">
              <h2 className="text-xl font-bold text-[#1a1a1a]">Quando Escolher DeWalt</h2>
              <p className="text-gray-800 text-sm leading-relaxed">
                Vá de DeWalt quando sua rotina envolve obra pesada, telhados, carpintaria estrutural, parafusos sextavados longos e quedas eventuais onde carcaça robusta e torque sustentado valem mais do que leveza extrema.
              </p>
              <p className="text-gray-800 text-sm leading-relaxed">
                Se optar pela marca amarela em marketplace, confira sempre o guia para{' '}
                <a href="/como-saber-se-a-parafusadeira-dewalt-e-original/" className="text-[#854d0e] font-semibold hover:underline">
                  identificar se a DeWalt é original
                </a>{' '}
                antes de concluir o pedido.
              </p>
            </div>

            <div className="bg-gray-100 p-6 rounded-2xl border border-gray-300 space-y-3">
              <h2 className="text-xl font-bold text-[#1a1a1a]">Quando Escolher Bosch</h2>
              <p className="text-gray-800 text-sm leading-relaxed">
                Escolha Bosch se você monta móveis planejados, trabalha em espaços estreitos, valoriza ergonomia leve no fim do dia ou quer encontrar brocas, bits e assistência rapidamente em qualquer cidade.
              </p>
              <p className="text-gray-800 text-sm leading-relaxed">
                Para uso profissional constante, dê preferência aos modelos da Linha Azul Heavy Duty em vez das opções verdes de entrada.
              </p>
            </div>
          </section>

          {/* Erros Comuns na Comparação */}
          <section className="mb-14 bg-amber-50 border border-amber-200 rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
              <AlertTriangleIcon className="w-6 h-6 text-[#854d0e] shrink-0" />
              <span>Erros Comuns ao Comparar Bosch e DeWalt</span>
            </h2>
            <ul className="space-y-3 text-gray-800 text-sm sm:text-base list-disc pl-5">
              <li>Comparar uma Bosch 12V de montagem contra uma DeWalt 20V XR pesada — cada marca precisa ser medida dentro da mesma classe de voltagem e torque.</li>
              <li>Comprar uma Bosch da Linha Verde pensando ter a mesma resistência de canteiro da Linha Azul profissional.</li>
              <li>Esquecer de verificar a tensão do carregador (bivolt vs. 220V dedicado) e se o kit acompanha baterias ou vem como ferramenta avulsa.</li>
            </ul>
          </section>

          {/* Dica Prática do Especialista */}
          <section className="mb-16">
            <div className="bg-yellow-50 border border-[#FFD700] rounded-2xl p-6 sm:p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <img
                  src="/images/autores/andre-carvalho.webp"
                  alt="André Carvalho, especialista em ferramentas do Guia Mestre"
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
                    Não compre a primeira máquina pelo nome da marca isolado: olhe qual ecossistema de ferramentas sem fio você pretende expandir nos próximos dois anos, porque compartilhar as mesmas baterias de 18V ou 20V é onde mora a maior economia real.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Se você faz mais móveis em casa ou oficina limpa, a Bosch GSB 185-LI ou 12V Azul costuma ser mais gostosa de segurar; se o foco é obra bruta e alvenaria pesada, a DeWalt DCD7781 ou DCD996 entrega mais margem de resistência.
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
              Perguntas Frequentes: Bosch ou DeWalt?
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
              Conclusão: Afinal, Bosch ou DeWalt?
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Não existe vencedora absoluta fora do contexto da sua bancada: a Bosch vence em ergonomia compacta, controle eletrônico em montagens precisas e facilidade de encontrar acessórios em lojas físicas pelo Brasil.
              </p>
              <p className="leading-relaxed">
                A DeWalt leva vantagem na resistência estrutural para obras intensas, torque sustentado em madeira maciça ou alvenaria e garantia de fábrica estendida nas linhas profissionais.
              </p>
              <p className="leading-relaxed">
                Compare modelos equivalentes na mesma faixa de voltagem, verifique o kit de baterias incluído e escolha a marca que melhor acompanha o ritmo real do seu trabalho.
              </p>
            </div>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
