import React, { useState } from 'react';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface WoodDrillingRow {
  woodType: string;
  bitChoice: string;
  machineSetting: string;
  finishTip: string;
}

const woodDrillingRows: WoodDrillingRow[] = [
  {
    woodType: 'MDF e aglomerado revestido',
    bitChoice: '3 pontas afiada (3 a 10 mm)',
    machineSetting: 'Modo broca / marcha 1 ou 2 controlada',
    finishTip: 'Cole fita crepe no verso ou apoie retalho para não estourar a fórmica',
  },
  {
    woodType: 'Pinus e madeira macia',
    bitChoice: '3 pontas ou chata leve',
    machineSetting: 'Modo broca / marcha 2 (ou média)',
    finishTip: 'Pressione leve para a espiral cortar sem afundar de golpe',
  },
  {
    woodType: 'Compensado laminado',
    bitChoice: '3 pontas ou Forstner (para rebaixos)',
    machineSetting: 'Modo broca / rotação baixa em Forstner',
    finishTip: 'Pare assim que a ponta guia vazar e conclua o corte pelo outro lado',
  },
  {
    woodType: 'Madeira de lei / maciça dura',
    bitChoice: '3 pontas de liga tratada ou HSS',
    machineSetting: 'Modo broca / marcha 1 (maior torque)',
    finishTip: 'Faça furo-guia fino primeiro e recue a cada 2 s para esfriar a broca',
  },
];

const faqItems = [
  {
    question: 'Posso deixar a função impacto (martelete) ligada ao furar madeira?',
    paragraphs: [
      'Não, a função impacto existe exclusivamente para alvenaria e concreto porque aplica batidas axiais na ponta da broca.',
      'Na madeira, o impacto destrói a ponta guia de três pontas, alarga o furo fora da medida e pode rachar tábuas estreitas ou chapas de MDF.',
    ],
  },
  {
    question: 'Devo usar o anel na posição de broca ou em números baixos de torque?',
    paragraphs: [
      'Para abrir furos com broca, gire o anel seletor até alinhar o símbolo de broca (furadeira), desativando o desacoplamento da embreagem.',
      'Se deixar em números baixos de aperto (como 3 ou 5), o mecanismo vai estalar e parar de girar no meio da madeira antes de atravessar a peça.',
    ],
  },
  {
    question: 'Qual marcha usar na parafusadeira ao furar madeira: velocidade 1 ou 2?',
    paragraphs: [
      'Brocas finas de 2 a 8 mm em pinus, compensado e MDF rendem melhor na marcha 2 (rápida) porque entregam corte mais limpo com menor rebarba.',
      'Para brocas chatas largas, serras copo, Forstner de 35 mm ou madeiras maciças duras, mude para a marcha 1 (lenta) para ter mais torque sem forçar o motor nem queimar a madeira.',
    ],
  },
  {
    question: 'Como controlar a profundidade do furo sem furar a mesa ou atravessar o móvel?',
    paragraphs: [
      'Meça o tamanho do parafuso ou cavilha na haste da broca e enrole duas voltas de fita crepe ou isolante no ponto limite.',
      'Durante a perfuração, basta manter atenção visual na marca da fita e recuar a broca devagar assim que a borda da fita encostar na madeira.',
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

export const ComoFurarMadeiraComParafusadeira: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira/Como-furar-madeira-com-parafusadeira.webp"
            alt="Perfuração limpa de madeira na bancada utilizando parafusadeira a bateria"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Guia de Marcenaria na Bancada
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight tracking-tight text-white">
              Como Furar Madeira com Parafusadeira Sem Lascar: Guia Prático
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Veja qual broca escolher, como ajustar marcha e torque, como alinhar o furo a 90° e evitar que a madeira estoure na saída ou aqueça o motor.
            </p>
            <div className="inline-flex items-center justify-center gap-3 bg-white/10 border border-white/15 px-4 py-2 rounded-full">
              <a
                href="/author/mateus-ribeiro/"
                className="inline-flex items-center gap-2.5 text-sm font-semibold text-white hover:text-[#FFD700] transition-colors"
              >
                <img
                  src="/images/autores/mateus-ribeiro.webp"
                  alt=""
                  aria-hidden="true"
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full object-cover border border-[#FFD700]/60"
                />
                <span>Por Mateus Ribeiro</span>
              </a>
            </div>
          </div>
        </section>

        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Introdução direta de bancada */}
          <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-12">
            <p className="leading-relaxed">
              Furar madeira com uma parafusadeira a bateria sem lascar o verso do MDF ou entortar o furo depende menos da força da máquina e muito mais de três cuidados: ponta certa, peça presa na bancada e rotação sob controle.
            </p>
            <p className="leading-relaxed">
              Embora equipamentos compactos de 12V e 20V não substituam furadeiras pesadas em vigas grossas em série, eles resolvem furos guia, cavilhas e dobradiças em casa com acabamento limpo quando configurados do jeito certo.
            </p>
            <p className="leading-relaxed">
              Se você ainda pega a ferramenta pela primeira vez para outras tarefas, confira antes também o roteiro completo de{' '}
              <a href="/como-usar-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                como usar parafusadeira
              </a>{' '}
              e entenda o ajuste correto no guia de{' '}
              <a href="/qual-o-melhor-torque-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                melhor torque para parafusadeira
              </a>
              .
            </p>
          </div>

          {/* Pode furar madeira + Tabela por tipo de madeira */}
          <section className="mb-14 space-y-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
                Pode Furar Madeira com Parafusadeira? Sim — Veja os Limites
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Sim, quase todas as parafusadeiras combinadas com mandril de 3/8" ou 1/2" e gatilho de velocidade variável perfuram pinus, MDF, compensado e tábuas médias sem dificuldade.
                </p>
                <p className="leading-relaxed">
                  O limite aparece em madeiras maciças de alta densidade (como ipê ou maçaranduba) com brocas largas acima de 12 mm ou uso contínuo: nesses casos, prefira um modelo 18V/20V de bom fôlego do ranking de{' '}
                  <a href="/melhor-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    melhor parafusadeira
                  </a>{' '}
                  e faça avanços pausados para o motor não esquentar.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-4">
                Ajuste Rápido por Tipo de Madeira
              </h3>
              <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead className="bg-[#1a1a1a] text-white">
                    <tr>
                      <th className="p-3 font-bold">Tipo de Madeira</th>
                      <th className="p-3 font-bold">Broca Mais Indicada</th>
                      <th className="p-3 font-bold">Configuração da Máquina</th>
                      <th className="p-3 font-bold">Macete para Não Lascar</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 text-gray-700">
                    {woodDrillingRows.map((row) => (
                      <tr key={row.woodType} className="hover:bg-gray-50">
                        <td className="p-3 font-bold text-[#1a1a1a]">{row.woodType}</td>
                        <td className="p-3">{row.bitChoice}</td>
                        <td className="p-3">{row.machineSetting}</td>
                        <td className="p-3">{row.finishTip}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <BunnerDoMeio />

          {/* Passo a Passo em 6 Etapas */}
          <section className="my-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
              Passo a Passo para Furar Madeira com Parafusadeira
            </h2>
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg mb-8">
              Siga esta sequência na bancada para manter o furo no esquadro, evitar que a ponta escorregue no início e garantir saída sem farpas.
            </p>

            <div className="space-y-5">
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-2">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#FFD700] text-[#1a1a1a] font-extrabold text-sm flex items-center justify-center shrink-0">
                    1
                  </span>
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Escolha a broca específica para madeira</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-base">
                  Para furos padrão até 10 mm e cavilhas, escolha uma broca de três pontas; para rebaixos cegos de dobradiças, prefira uma Forstner; e para furos largos rápidos em tábuas, use broca chata se a máquina suportar.
                </p>
                <p className="text-gray-700 leading-relaxed text-base">
                  Veja quais kits entregam melhor corte no guia de{' '}
                  <a href="/melhor-broca-para-madeira/" className="text-[#854d0e] font-semibold hover:underline">
                    melhores brocas para madeira
                  </a>{' '}
                  ou confira equivalências no guia de{' '}
                  <a href="/como-saber-qual-broca-usar-na-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    qual broca usar na furadeira
                  </a>
                  .
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-2">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#FFD700] text-[#1a1a1a] font-extrabold text-sm flex items-center justify-center shrink-0">
                    2
                  </span>
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Configure modo broca, velocidade e aperte o mandril</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-base">
                  Prenda a haste cilíndrica lisa da broca bem centralizada no mandril, gire o seletor para o ícone de broca (e impacto desligado), escolha marcha 2 para brocas finas ou marcha 1 para furos largos e teste antes em um retalho.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-2">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#FFD700] text-[#1a1a1a] font-extrabold text-sm flex items-center justify-center shrink-0">
                    3
                  </span>
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Marque um ponto guia na madeira</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-base">
                  Meça com lápis e faça uma pequena marca afundada com punção, sovela ou ponta de prego no centro exato do X para travar a agulha da broca antes do giro começar.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-2">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#FFD700] text-[#1a1a1a] font-extrabold text-sm flex items-center justify-center shrink-0">
                    4
                  </span>
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Posicione a ferramenta a 90° em dois eixos</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-base">
                  Segure a máquina com firmeza usando as duas mãos, acione o LED integrado em cantos escuros e confira o alinhamento perpendicular olhando primeiro de frente e depois pela lateral antes de apertar o gatilho.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-2">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#FFD700] text-[#1a1a1a] font-extrabold text-sm flex items-center justify-center shrink-0">
                    5
                  </span>
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Controle a pressão e o ritmo do avanço</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-base">
                  Deixe as lâminas cortarem sem empurrar a carcaça com o peso do corpo, iniciando devagar e mantendo avanço constante enquanto saem cavacos contínuos — se o som ficar estridente ou o giro cair, recue e limpe os canais.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-2">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#FFD700] text-[#1a1a1a] font-extrabold text-sm flex items-center justify-center shrink-0">
                    6
                  </span>
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Recue com o motor girando e limpe o pó</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-base">
                  Ao atingir a marca de profundidade, mantenha o gatilho pressionado em baixa rotação enquanto puxa a broca reta para fora, limpando depois a serragem com pincel seco ou soprador manual — sem assoprar umidade na madeira crua antes de colar ou envernizar.
                </p>
              </div>
            </div>
          </section>

          {/* Dicas adicionais e Segurança */}
          <section className="mb-14 space-y-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Cuidados Extras e Segurança na Marcenaria
            </h2>

            <div className="w-full flex justify-center mb-6 bg-gray-50 rounded-xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhor-furadeira/Cuidados-e-seguranca-ao-furar-madeira-com-uma-parafusadeira.webp"
                alt="Equipamentos de segurança e fixação da peça ao furar madeira com parafusadeira"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain rounded-xl mix-blend-multiply"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-2">
                <h3 className="text-lg font-bold text-[#1a1a1a] flex items-center gap-2">
                  <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0" />
                  <span>Truques para Acabamento Limpo</span>
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Prenda sempre a tábua com sargento ou grampo sobre uma madeira de sacrifício atrás da saída, faça pré-furo fino em madeiras nobres para não rachar e pause entre furos seguidos caso a broca esquente demais.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-2">
                <h3 className="text-lg font-bold text-[#1a1a1a] flex items-center gap-2">
                  <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0" />
                  <span>Protocolo Básico de Proteção</span>
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Use óculos de segurança contra farpas, máscara ao furar MDF, mantenha mangas ajustadas sem luvas frouxas perto do mandril e tire sempre a bateria da máquina antes de trocar qualquer broca.
                </p>
              </div>
            </div>
          </section>

          {/* Erros Comuns na Bancada */}
          <section className="mb-14 bg-amber-50 border border-amber-200 rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
              <AlertTriangleIcon className="w-6 h-6 text-[#854d0e] shrink-0" />
              <span>Erros Comuns ao Furar Madeira com Parafusadeira</span>
            </h2>
            <ul className="space-y-3 text-gray-800 text-sm sm:text-base list-disc pl-5">
              <li>Atravessar o verso de compensado ou MDF solto no ar, arrancando lascas largas ao redor da saída.</li>
              <li>Tentar furar madeira maciça com broca cega apertando com todo o peso do braço, queimando o furo e aquecendo o motor.</li>
              <li>Segurar a tábua pequena com a outra mão sem grampo na bancada — se a broca morder um nó, a tábua gira rápido como hélice.</li>
            </ul>
          </section>

          {/* Dica Prática do Especialista */}
          <section className="mb-16">
            <div className="bg-yellow-50 border border-[#FFD700] rounded-2xl p-6 sm:p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <img
                  src="/images/autores/mateus-ribeiro.webp"
                  alt="Mateus Ribeiro, autor do Guia Mestre das Ferramentas"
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
                    Para furos passantes perfeitos em peças visíveis dos dois lados, pare de empurrar assim que a pontinha central de três pontas furar o verso — vire a tábua e termine o corte de lá para cá usando esse furinho como guia.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    E se notar que a madeira começa a sair esfumaçada e com pó fino em vez de lascas inteiras, recupere o fio das brocas seguindo o guia de{' '}
                    <a href="/como-afiar-brocas/" className="text-[#854d0e] font-semibold hover:underline">
                      como afiar brocas
                    </a>{' '}
                    antes do próximo serviço.
                  </p>
                  <p className="text-xs text-[#713f12] font-semibold">
                    Assinado por{' '}
                    <a href="/author/mateus-ribeiro/" className="underline hover:text-[#1a1a1a]">
                      Mateus Ribeiro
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
              Perguntas Frequentes sobre Furar Madeira com Parafusadeira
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
              Conclusão: Precisão Vem da Técnica, Não da Força Bruta
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Com uma broca afiada própria para madeira, peça bem presa à bancada, seletor no modo broca e avanço leve a 90°, qualquer parafusadeira entrega furos limpos sem estourar o verso nem forçar o motor.
              </p>
              <p className="leading-relaxed">
                Respeitando as pausas para resfriar em madeiras duras, usando bloco de sacrifício atrás da saída e mantendo os óculos de proteção em dia, seus projetos ganham acabamento seguro do primeiro ao último furo.
              </p>
            </div>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
