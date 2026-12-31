import React, { useState } from 'react';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface SelectionRow {
  profile: string;
  surface: string;
  power: string;
  chuck: string;
  essentialFeature: string;
}

const selectionRows: SelectionRow[] = [
  {
    profile: 'Reparos leves e móveis em casa',
    surface: 'Madeira macia, MDF, drywall e plástico',
    power: '450W a 550W (ou 12V a bateria)',
    chuck: '3/8" (10 mm) aperto rápido',
    essentialFeature: 'Velocidade variável e reversão',
  },
  {
    profile: 'Instalações em casa e alvenaria',
    surface: 'Tijolo, reboco, azulejo e madeira média',
    power: '650W a 750W (ou 18V/20V com impacto)',
    chuck: '1/2" (13 mm) ou 3/8" reforçado',
    essentialFeature: 'Função impacto + botão trava',
  },
  {
    profile: 'Obra pesada, aço e vigas',
    surface: 'Concreto denso, metal espesso e madeira de lei',
    power: '750W a 900W+ com fio',
    chuck: '1/2" (13 mm) metálico com chave',
    essentialFeature: 'Empunhadeira auxiliar e limitador',
  },
  {
    profile: 'Marcenaria e furos em série',
    surface: 'Madeira maciça e peças planas de bancada',
    power: 'Furadeira de coluna (350W+)',
    chuck: '1/2" (13 mm) de alta precisão',
    essentialFeature: 'Batente de profundidade e polias',
  },
];

const commonMistakes = [
  'Escolher olhando apenas para Watts ou Volts altos na embalagem e ignorar se a máquina tem controle de velocidade variável no gatilho.',
  'Comprar furadeira simples sem função impacto achando que qualquer modelo fura parede de tijolo ou concreto sem superaquecer.',
  'Ligar modelo 110V em tomada 220V sem conferir a etiqueta de tensão fixa ou escolher bivolt quando trabalha em imóveis diferentes.',
  'Guardar a máquina suja de pó de gesso ou concreto nas entradas de ventilação, acelerando o desgaste das escovas de carvão e do induzido.',
];

const faqItems = [
  {
    question: 'O que significa a característica dupla isolação nas furadeiras?',
    paragraphs: [
      'A dupla isolação significa que os componentes elétricos internos contam com duas barreiras independentes de isolamento separando a energia das partes que você segura.',
      'Mesmo se o isolamento primário sofrer uma falha, a carcaça não conduz choque para a mão do operador e dispensa pino terra complexo na tomada.',
    ],
  },
  {
    question: 'O que é sistema de reversão e por que ele faz falta na prática?',
    paragraphs: [
      'O seletor de reversão inverte o sentido de giro do mandril para o lado anti-horário com apenas um toque perto do gatilho.',
      'Ele é indispensável para soltar uma broca que travou dentro da madeira ou da parede e também permite usar a máquina para retirar parafusos com facilidade.',
    ],
  },
  {
    question: 'Para que serve a função de impacto nas furadeiras?',
    paragraphs: [
      'Ao ativar o modo impacto, a máquina soma pequenos golpes frontais de martelamento à rotação contínua da broca.',
      'Esse movimento percussivo pulveriza a resistência de concreto, tijolo e reboco, evitando que a broca de vídea apenas patine e queime por atrito.',
    ],
  },
  {
    question: 'Mandril de 3/8" ou 1/2": qual tamanho escolher na hora da compra?',
    paragraphs: [
      'O mandril de 3/8" (10 mm) atende perfeitamente reparos domésticos, buchas comuns de parede de 6 mm a 8 mm e brocas finas para madeira ou metal.',
      'Já o mandril de 1/2" (13 mm) aceita brocas mais grossas, serras-copo maiores e costuma equipar modelos acima de 700W preparados para esforço intenso.',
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

export const ComoEscolherFuradeira: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira/como-escolher-furadeira.webp"
            alt="Critérios técnicos de bancada para escolher a furadeira certa"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 via-[#1a1a1a]/95 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Guia de Compra na Bancada
            </span>
            <h1 className="text-3xl md:text-5xl font-black mb-6 leading-tight tracking-tight text-white">
              Como Escolher uma Furadeira Sem Errar:{' '}
              <span className="text-[#FFD700]">Potência, Mandril e Impacto</span>
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Entenda como cruzar tipo de superfície, Watts ou Volts, tamanho do mandril, fio ou bateria e ergonomia antes de comprar sua próxima furadeira.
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
              Quem olha só para a potência estampada na caixa acaba comprando uma máquina pesada demais para prateleiras leves ou fraca demais para atravessar uma parede de concreto sem esquentar o motor.
            </p>
            <p className="leading-relaxed">
              Saber como escolher uma furadeira exige cruzar quatro dados práticos da sua rotina: a dureza das superfícies que você vai furar, o diâmetro das brocas no mandril, a presença de impacto e a facilidade de controle no gatilho.
            </p>
            <p className="leading-relaxed">
              Depois de filtrar suas necessidades abaixo, você pode comparar modelos já testados no nosso ranking de{' '}
              <a href="/melhor-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                melhores furadeiras do mercado
              </a>
              .
            </p>
          </div>

          {/* Tabela Resumo de Escolha */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
              Guia Rápido: Qual Furadeira Combina com Cada Objetivo
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Use este quadro inicial para alinhar o porte do equipamento ao material que você mais perfura no dia a dia.
            </p>
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-[#1a1a1a] text-white">
                  <tr>
                    <th className="p-3 font-bold">Objetivo de Uso</th>
                    <th className="p-3 font-bold">Superfície Principal</th>
                    <th className="p-3 font-bold">Potência Indicada</th>
                    <th className="p-3 font-bold">Mandril</th>
                    <th className="p-3 font-bold">Recurso Chave</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  {selectionRows.map((row) => (
                    <tr key={row.profile} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#1a1a1a]">{row.profile}</td>
                      <td className="p-3">{row.surface}</td>
                      <td className="p-3">{row.power}</td>
                      <td className="p-3">{row.chuck}</td>
                      <td className="p-3">{row.essentialFeature}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Tipos de furadeira e Superfície */}
          <section className="mb-14 space-y-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
                Tipos de Furadeiras e o Impacto da Superfície na Escolha
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Cada categoria nasceu para um nível diferente de esforço: furadeiras manuais e modelos elétricos simples sem percussão funcionam bem em madeira, drywall e plásticos, enquanto a{' '}
                  <a href="/como-funciona-furadeira-de-impacto/" className="text-[#854d0e] font-semibold hover:underline">
                    furadeira de impacto
                  </a>{' '}
                  soma golpes rápidos ao giro para vencer alvenaria e tijolo.
                </p>
                <p className="leading-relaxed">
                  Em oficinas de marcenaria ou serralheria que exigem furos perfeitamente perpendiculares em série, a furadeira de coluna mantém o eixo rígido sem depender do pulso do operador.
                </p>
                <p className="leading-relaxed">
                  Já se sua rotina mistura montagem de móveis e furos ocasionais em parede, vale entender também a{' '}
                  <a href="/qual-a-diferenca-entre-parafusadeira-e-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    diferença entre parafusadeira e furadeira
                  </a>{' '}
                  antes de optar por um modelo reversível ou combinado.
                </p>
              </div>
            </div>
          </section>

          {/* Potência, Objetivo e Mandril */}
          <section className="mb-14 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Potência, Capacidade de Perfuração e Escolha do Mandril
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                <h3 className="text-lg font-bold text-[#1a1a1a]">
                  Potência Real e Objetivo
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Para pendurar quadros, instalar cortinas e furar madeira leve, máquinas de 450W a 550W entregam agilidade sem pesar no punho.
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Para alvenaria densa, concreto ou chapas metálicas espessas, invista em motores de 700W ou mais para sustentar o giro sem superaquecer.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                <h3 className="text-lg font-bold text-[#1a1a1a]">
                  Controle de Velocidade
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  O gatilho progressivo com velocidade variável permite começar devagar sobre azulejo ou metal liso sem a broca escorregar e riscar a peça.
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Em madeiras leves, rotações altas aceleram o corte limpo, ao passo que rotações reduzidas preservam o fio das brocas em aço.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                <h3 className="text-lg font-bold text-[#1a1a1a]">
                  Mandril de 3/8&quot; ou 1/2&quot;
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Modelos de 3/8&quot; (10 mm) atendem furos domésticos comuns, enquanto o padrão de 1/2&quot; (13 mm) comporta brocas largas e exige menos do eixo em uso pesado.
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Confira detalhes sobre aperto rápido vs. chave no guia do{' '}
                  <a href="/qual-melhor-mandril-para-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    melhor mandril para furadeira
                  </a>
                  .
                </p>
              </div>
            </div>
          </section>

          <BunnerDoMeio />

          {/* Recursos, Local, Ergonomia e Tensão */}
          <section className="my-14 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Recursos Úteis, Ergonomia e Tensão Elétrica (110V, 220V ou Bivolt)
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Recursos como chave reversora, botão-trava para furos contínuos, empunhadeira auxiliar e limitador de profundidade aumentam muito a precisão e evitam que a broca atravesse a parede além do necessário.
              </p>
              <p className="leading-relaxed">
                Em ambientes internos ou nichos escuros, prefira ferramentas equilibradas, com empunhadura emborrachada que amorteça vibrações e luz de LED apontada diretamente para a ponta da broca.
              </p>
              <p className="leading-relaxed">
                Antes de finalizar a compra de um modelo com cabo, confira se a rede do imóvel é 110V ou 220V ou priorize sistemas bivolts se você leva a máquina para obras diferentes — em caso de dúvida na etiqueta, veja{' '}
                <a href="/como-saber-se-a-furadeira-e-110-ou-220/" className="text-[#854d0e] font-semibold hover:underline">
                  como saber se a furadeira é 110V ou 220V
                </a>
                .
              </p>
            </div>
          </section>

          {/* Furadeira com fio vs a bateria */}
          <section className="mb-14 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Furadeira de Impacto com Fio ou a Bateria: Qual Escolher?
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
                <h3 className="text-xl font-bold text-[#1a1a1a]">
                  Quando optar por modelos a bateria
                </h3>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                  Furadeiras sem fio são imbatíveis quando você trabalha no alto de escadas, em áreas externas, quintais ou dentro de móveis sem tomada perto.
                </p>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                  Modelos modernos de 18V ou 20V com bateria de íon-lítio entregam torque forte e autonomia para reparos rápidos sem o risco de enroscar extensões.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
                <h3 className="text-xl font-bold text-[#1a1a1a]">
                  Quando escolher modelos com fio
                </h3>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                  Furadeiras com cabo elétrico mantêm entrega constante de Watts do primeiro ao último furo sem depender do nível de carga nem de tempo de recarga.
                </p>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                  Costumam entregar mais força por real investido, sendo o padrão recomendado para vigas de concreto armado, reformas longas e perfuração em metal espesso.
                </p>
              </div>
            </div>
          </section>

          {/* Kits, Manutenção e Segurança */}
          <section className="mb-14 space-y-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Kits de Brocas, Manutenção Preventiva e Segurança no Uso
            </h2>

            <div className="w-full flex justify-center bg-gray-50 rounded-xl p-4 border border-gray-100">
              <img
                src="/images/blog/melhor-furadeira/Manutencao-preventiva-e-limpeza.webp"
                alt="Limpeza e manutenção preventiva de furadeira elétrica após perfurações"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-96 w-auto object-contain rounded-xl"
              />
            </div>

            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Adquirir um conjunto bem organizado de brocas para madeira, aço rápido e vídea evita improvisos e protege o fio de corte — você pode conferir opções completas em nosso guia de{' '}
                <a href="/melhor-jogo-de-brocas/" className="text-[#854d0e] font-semibold hover:underline">
                  melhor jogo de brocas
                </a>
                .
              </p>
              <p className="leading-relaxed">
                Após cada serviço em concreto ou gesso, passe um pano seco na carcaça, sopre a poeira das entradas de ar do motor, inspecione o cabo e guarde o equipamento longe de umidade dentro da maleta.
              </p>
              <p className="leading-relaxed">
                Na operação, nunca abra mão de óculos de proteção, abafador em modo impacto e máscara contra poeira, conferindo sempre se não há canos ou eletrodutos no ponto marcado e tirando o plugue da tomada ao trocar brocas — veja o passo a passo completo em{' '}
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
              <span>Erros Comuns ao Comprar e Usar Sua Furadeira</span>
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
                    Para quem quer comprar uma furadeira que dure anos em casa sem pagar caro por recursos que não vai usar, o ponto ideal está em um modelo de impacto com fio entre 650W e 750W, velocidade variável no gatilho, botão de reversão e mandril metálico firme.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Se o foco principal for montar móveis dentro de apartamentos e só eventualmente furar uma parede para quadros, inverter a prioridade para uma furadeira/parafusadeira a bateria de 18V ou 20V com função impacto traz muito mais praticidade no dia a dia.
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
              Perguntas Frequentes Sobre Como Escolher Furadeira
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
              Conclusão: Compre Pela Superfície e Pelo Controle
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Saber como escolher uma furadeira passa muito mais por alinhar o material das suas tarefas à potência real, ao tipo de mandril e à presença de função impacto do que perseguir o maior número da etiqueta.
              </p>
              <p className="leading-relaxed">
                Avaliando ainda se faz mais sentido mobilidade a bateria ou força contínua na tomada, conferindo a voltagem e mantendo limpeza e EPIs em dia, você garante furos precisos e uma máquina confiável por muitos anos.
              </p>
            </div>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
