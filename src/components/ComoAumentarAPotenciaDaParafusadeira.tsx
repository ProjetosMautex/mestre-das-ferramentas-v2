import React, { useState } from 'react';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface DiagnosticRow {
  symptom: string;
  likelyCause: string;
  safeFix: string;
}

const diagnosticRows: DiagnosticRow[] = [
  {
    symptom: 'Máquina para antes de afundar o parafuso e esquenta rápido',
    likelyCause: 'Marcha 2 acionada ou anel de torque baixo demais',
    safeFix: 'Mudar para marcha 1 (lenta) e subir o colar gradualmente',
  },
  {
    symptom: 'Bit escorrega, patina ou exige muita pressão do braço',
    likelyCause: 'Ponta gasta ou broca sem corte aumentando o atrito',
    safeFix: 'Trocar por bit imantado novo ou broca afiada + fazer pré-furo',
  },
  {
    symptom: 'Ruído seco, aquecimento na frente e perda gradual de giro',
    likelyCause: 'Falta de graxa na transmissão, pó nas saídas de ar ou escovas gastas',
    safeFix: 'Limpar ventilação, lubrificar com graxa de lítio ou trocar carvão',
  },
  {
    symptom: 'Queda rápida de rotação sob carga em máquina antiga ou com fio',
    likelyCause: 'Bateria com células fatigadas ou extensão elétrica muito fina',
    safeFix: 'Substituir por bateria original nova ou usar extensão de bitola grossa',
  },
];

const batteryPackSteps = [
  {
    number: 1,
    title: 'Abrir o pack com ferramentas isoladas e sem forçar travas',
    description:
      'Remove-se os parafusos sobre bancada limpa e isolada evitando alavancas metálicas capazes de rasgar o envoltório das células e fechar curto.',
  },
  {
    number: 2,
    title: 'Identificar células (18650), layout e saúde química',
    description:
      'Confere-se modelo, mAh nominais e ligações em série ou paralelo, descartando qualquer célula estufada, oxidada ou com marca de calor.',
  },
  {
    number: 3,
    title: 'Adicionar células idênticas em paralelo no mesmo estado de carga',
    description:
      'Misturar marcas, resistências internas ou tensões diferentes desequilibra a placa BMS de gerenciamento e superaquece o conjunto.',
  },
  {
    number: 4,
    title: 'Interligar polos com fita de níquel e solda por ponto',
    description:
      'Positivos e negativos são unidos respeitando o esquema original sem excesso de calor por estanho comum e validados com multímetro.',
  },
  {
    number: 5,
    title: 'Fechar a carcaça e validar tensão e temperatura em teste curto',
    description:
      'Antes de fechar os parafusos, confere-se visualmente toda a isolação e mede-se a saída no multímetro antes de acionar a máquina sem carga.',
  },
];

const commonMistakes = [
  'Forçar parafusos longos em madeira maciça ou MDF na marcha 2 sem abrir furo-guia antes.',
  'Descarregar baterias de íon-lítio até o zero absoluto repetidamente ou guardar o pack descarregado por meses.',
  'Usar extensões elétricas finas e enroladas em modelos com fio, gerando queda de tensão até o motor.',
  'Abrir o pack de bateria para improvisar solda caseira com células usadas de procedência desconhecida.',
];

const faqItems = [
  {
    question: 'Colocar uma bateria de 4,0 Ah no lugar da de 2,0 Ah aumenta a força ou só a duração?',
    paragraphs: [
      'A capacidade em Ah determina principalmente a autonomia — quanto tempo a parafusadeira trabalha antes de pedir recarga.',
      'Porém, packs originais de maior amperagem (com duas fileiras de células em paralelo) conseguem entregar corrente mais estável sob esforço pesado, reduzindo a queda de tensão quando a ferramenta encontra madeira dura.',
    ],
  },
  {
    question: 'Posso ligar uma bateria de 18V ou 20V em uma parafusadeira 12V para ter mais potência?',
    paragraphs: [
      'Não, os encaixes físicos, pinos de controle térmico e circuitos eletrônicos de gatilho são projetados exclusivamente para a tensão nominal de fábrica.',
      'Adaptar voltagem maior queima a placa controladora e o motor em poucos segundos além de oferecer risco elétrico sério.',
    ],
  },
  {
    question: 'Quais sinais indicam que o motor perdeu força por escovas de carvão gastas?',
    paragraphs: [
      'Em modelos convencionais com escovas, faíscas excessivas visíveis pelas frestas traseiras, falhas intermitentes no gatilho e cheiro forte de aquecimento indicam desgaste no carvão ou sujeira no coletor.',
      'Substituir o par de escovas compatível e soprar o pó acumulado costuma devolver o rendimento original sem precisar trocar a máquina.',
    ],
  },
  {
    question: 'Posso aplicar óleo desengripante comum para lubrificar as engrenagens da parafusadeira?',
    paragraphs: [
      'Não é indicado para o interior da caixa de redução, porque sprays finos dissolvem a graxa consistente de fábrica e podem escorrer para a embreagem e o motor.',
      'Na transmissão interna utilize apenas graxa de lítio na medida especificada pelo fabricante, reservando pano seco para o exterior e cuidado leve nas castanhas externas do mandril.',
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

export const ComoAumentarAPotenciaDaParafusadeira: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira-e-parafusadeira/como-aumentar-a-potencia-da-parafusadeira_.webp"
            alt="Manutenção preventiva e ajustes seguros para recuperar a potência da parafusadeira"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 via-[#1a1a1a]/95 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Manutenção e Desempenho
            </span>
            <h1 className="text-3xl md:text-5xl font-black mb-6 leading-tight tracking-tight text-white">
              Como Aumentar a Potência da Parafusadeira:{' '}
              <span className="text-[#FFD700]">Manutenção, Bateria e Ajustes Seguros</span>
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Entenda por que a ferramenta perde força na bancada, quais regulagens e cuidados recuperam o torque original e por que evitar modificações elétricas caseiras.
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
              Quando uma parafusadeira começa a engasgar no meio de um parafuso que antes entrava fácil, raramente o defeito exige "turbinar" o circuito ou fazer adaptações arriscadas na bateria.
            </p>
            <p className="leading-relaxed">
              Na maioria das vezes, entender como aumentar a potência da parafusadeira significa eliminar perdas mecânicas e elétricas invisíveis: marcha errada, ponteira gasta, graxa ressecada na transmissão, pó bloqueando o motor ou bateria já no fim da vida útil.
            </p>
            <p className="leading-relaxed">
              Antes de mexer em qualquer peça interna, confirme primeiro se a bateria está recebendo carga completa no guia sobre{' '}
              <a href="/como-saber-se-a-parafusadeira-esta-carregada/" className="text-[#854d0e] font-semibold hover:underline">
                como saber se a parafusadeira está carregada
              </a>
              .
            </p>
          </div>

          {/* Tabela Diagnóstico */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
              Por Que a Parafusadeira Fica Fraca: Diagnóstico Rápido
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Identifique o comportamento exato na bancada para atacar a causa real da perda de força sem colocar o equipamento em risco.
            </p>
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-[#1a1a1a] text-white">
                  <tr>
                    <th className="p-3 font-bold">Sintoma Observado</th>
                    <th className="p-3 font-bold">Causa Mais Comum</th>
                    <th className="p-3 font-bold">Solução Segura na Bancada</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  {diagnosticRows.map((row) => (
                    <tr key={row.symptom} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#1a1a1a]">{row.symptom}</td>
                      <td className="p-3">{row.likelyCause}</td>
                      <td className="p-3">{row.safeFix}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 5 formas seguras de recuperar potência */}
          <section className="mb-14 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Ajustes e Cuidados Seguros Para Recuperar Força Real
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
                <h3 className="text-xl font-bold text-[#1a1a1a]">
                  1. Ajuste Correto de Torque e Marcha
                </h3>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                  Deixar a alavanca superior na marcha 2 para parafusos pesados derruba a força útil do motor; mude sempre para a marcha 1 (lenta) e regule o anel em um nível compatível com a madeira — veja a tabela em{' '}
                  <a href="/qual-o-melhor-torque-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    qual o melhor torque para parafusadeira
                  </a>
                  .
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
                <h3 className="text-xl font-bold text-[#1a1a1a]">
                  2. Bits e Brocas Afiados de Qualidade
                </h3>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                  Ponteiras gastas escorregam da fenda e fazem você empurrar a máquina contra o eixo, roubando rotação; use kits resistentes e imantados como os do guia de{' '}
                  <a href="/melhor-bits-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    melhores bits para parafusadeira
                  </a>
                  .
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
                <h3 className="text-xl font-bold text-[#1a1a1a]">
                  3. Motor Limpo e Boa Lubrificação
                </h3>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                  Sopre o pó das aberturas de ventilação, confira se as escovas de carvão não estão no limite (em motores convencionais) e mantenha engrenagens da transmissão lubrificadas com graxa de lítio indicada no manual para eliminar atrito interno.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
                <h3 className="text-xl font-bold text-[#1a1a1a]">
                  4. Alimentação Estável em Modelos com Fio
                </h3>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                  Em máquinas ligadas à tomada, extensões finas, compridas demais ou com benjamins sobrecarregados causam queda de voltagem no motor; ligue direto em tomada firme com cabo de bitola compatível.
                </p>
              </div>
            </div>
          </section>

          <BunnerDoMeio />

          {/* Quando vale trocar + Marcas e Cuidados */}
          <section className="my-14 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Quando Vale a Pena Trocar a Parafusadeira e O Que Priorizar
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Se a máquina já apresenta barulhos metálicos na caixa de redução, cheiro persistente de queimado, baterias cansadas ou queda imediata de rotação mesmo em madeira macia, o custo de peças dificilmente compensa diante de um equipamento novo.
              </p>
              <p className="leading-relaxed">
                Para serviços exigentes em madeira maciça ou alvenaria, migrar para plataformas de 18V ou 20V com motor brushless (sem escovas) de marcas como Bosch, Makita e DeWalt — ou linhas domésticas reforçadas como a Black+Decker — resolve a falta de fôlego na raiz; entenda a vantagem em{' '}
                <a href="/o-que-e-uma-parafusadeira-brushless/" className="text-[#854d0e] font-semibold hover:underline">
                  o que é uma parafusadeira brushless
                </a>{' '}
                e compare modelos no guia de{' '}
                <a href="/melhor-parafusadeira-20v/" className="text-[#854d0e] font-semibold hover:underline">
                  melhores parafusadeiras 20V
                </a>
                .
              </p>
              <p className="leading-relaxed">
                Para preservar o vigor do conjunto novo desde o primeiro dia, mantenha as entradas de ar desobstruídas, guarde longe de umidade, respeite pausas após uso pesado e nunca force a máquina além do limite de diâmetro especificado no manual.
              </p>
            </div>
          </section>

          {/* Bateria V vs Ah e Riscos de modificação */}
          <section className="mb-14 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Entendendo a Bateria (Voltagem vs. Amperagem) e os Riscos de Modificar
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Nas baterias de íon-lítio, a voltagem (V) define o potencial elétrico projetado para o motor trabalhar com velocidade e torque, enquanto a capacidade em Amperes-hora (Ah) representa o tamanho do reservatório de energia para trabalhar por mais tempo sem recarregar.
              </p>
              <p className="leading-relaxed">
                Aumentar os Ah não multiplica a potência nominal da ferramenta além do limite do motor, e tentar "turbinar" circuitos ou trocar células por conta própria traz quatro riscos graves que quase sempre superam qualquer ganho:
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 space-y-2">
                <h3 className="text-lg font-bold text-[#1a1a1a]">
                  Superaquecimento e curto-circuito
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Corrente acima do projeto derrete a isolação dos fios internos, podendo travar o gatilho eletrônico ou provocar princípio de incêndio em células de lítio.
                </p>
              </div>

              <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 space-y-2">
                <h3 className="text-lg font-bold text-[#1a1a1a]">
                  Danos ao carregador e à placa BMS
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Alterar especificações do pack pode impedir a leitura de temperatura pelo carregador original, gerando sobrecarga e destruição precoce das células.
                </p>
              </div>

              <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 space-y-2">
                <h3 className="text-lg font-bold text-[#1a1a1a]">
                  Aumento de peso e desequilíbrio
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Packs improvisados e volumosos cansam o pulso rapidamente, reduzem a precisão em armários e sobrecarregam as travas plásticas do punho.
                </p>
              </div>

              <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 space-y-2">
                <h3 className="text-lg font-bold text-[#1a1a1a]">
                  Perda imediata da garantia de fábrica
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Romper lacres ou modificar componentes anula toda cobertura oficial da assistência autorizada caso o motor ou o carregador apresentem defeito.
                </p>
              </div>
            </div>
          </section>

          {/* Como funciona o aumento de corrente em pack e quando não tentar */}
          <section className="mb-14 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Como Funciona o Aumento de Corrente (Ah) no Pack — e Quando Não Tentar
            </h2>
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
              Tecnicamente, técnicos especializados em eletrônica aumentam a capacidade de um pack associando células de íon-lítio 18650 idênticas em paralelo seguindo cinco etapas rígidas com EPIs (óculos e luvas) e multímetro:
            </p>

            <div className="space-y-4">
              {batteryPackSteps.map((step) => (
                <div key={step.number} className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-start gap-4">
                  <span className="w-8 h-8 rounded-full bg-[#FFD700] text-[#1a1a1a] font-extrabold text-sm flex items-center justify-center shrink-0 mt-0.5">
                    {step.number}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold text-[#1a1a1a]">{step.title}</h3>
                    <p className="text-gray-700 text-sm sm:text-base leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
              <h3 className="text-xl font-bold text-[#1a1a1a]">
                Por que quase nunca vale a pena tentar em casa
              </h3>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Sem experiência prática com eletrônica e máquina de solda por ponto, o risco de fechar curto em células 18650 é alto e o gasto com células novas de qualidade, fitas de níquel e equipamento de teste costuma sair mais caro do que comprar um pack pronto.
              </p>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Além disso, tutoriais rápidos em vídeo cortam falhas e medições críticas de resistência interna, criando uma falsa sensação de segurança na bancada doméstica.
              </p>
            </div>
          </section>

          {/* Melhor alternativa: comprar bateria original com maior Ah */}
          <section className="mb-14 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Melhor Alternativa Segura: Bateria Original de Maior Capacidade (Ah)
            </h2>
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
              Trocar uma bateria de 1,5 Ah ou 2,0 Ah cansada por um pack original certificado de 3,0 Ah, 4,0 Ah ou 5,0 Ah da mesma voltagem entrega energia firme sem riscos — compare modelos em nosso guia de{' '}
              <a href="/melhor-bateria-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                melhor bateria para parafusadeira
              </a>
              .
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-2">
                <h3 className="text-lg font-bold text-[#1a1a1a] flex items-center gap-2">
                  <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0" />
                  <span>Pronta Para Usar</span>
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Fácil de encontrar em lojas especializadas com encaixe original de fábrica, bastando carregar e plugar na máquina imediatamente.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-2">
                <h3 className="text-lg font-bold text-[#1a1a1a] flex items-center gap-2">
                  <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0" />
                  <span>Proteção Eletrônica</span>
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Traz sensores de temperatura e proteção contra sobrecarga que preservam o motor e cortam a corrente antes de qualquer dano térmico.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-2">
                <h3 className="text-lg font-bold text-[#1a1a1a] flex items-center gap-2">
                  <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0" />
                  <span>Melhor Custo-Benefício</span>
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Dura anos, mantém a garantia da ferramenta intacta e evita o prejuízo oculto de comprar células, soldador e carregadores avulsos.
                </p>
              </div>
            </div>
          </section>

          {/* Erros Comuns */}
          <section className="mb-14 bg-amber-50 border border-amber-200 rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
              <AlertTriangleIcon className="w-6 h-6 text-[#854d0e] shrink-0" />
              <span>Erros Comuns que Deixam a Parafusadeira Mais Fraca</span>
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
                    Antes de condenar sua parafusadeira achando que o motor perdeu potência, confira três pontos simples em sequência: coloque a caixa mecânica na marcha 1 (lenta), troque o bit gasto por uma ponteira PH2 nova e abra um furo-guia de 2,5 mm na madeira dura antes de entrar com o parafuso.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Em mais da metade dos casos na bancada, só esse ajuste triplica a eficiência do aperto sem abrir um único parafuso da carcaça nem mexer na bateria.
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
              Perguntas Frequentes Sobre Potência da Parafusadeira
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
              Conclusão: Desempenho Máximo Vem de Manutenção e Bateria Certa
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Saber como aumentar a potência da parafusadeira sem colocar sua segurança em risco depende de manter ventilação limpa, engrenagens lubrificadas com graxa de lítio, bits novos, pré-furo quando necessário e marcha 1 ativada em serviços pesados.
              </p>
              <p className="leading-relaxed">
                Quando a bateria original perder fôlego, evite gambiarras caseiras em células de lítio: investir em um pack certificado de maior Ah — ou evoluir para uma máquina 18V/20V brushless — entrega força estável com garantia preservada.
              </p>
            </div>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
