import React, { useState } from 'react';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface TorqueRangeRow {
  application: string;
  nmRange: string;
  clutchSetting: string;
  voltage: string;
  excessRisk: string;
}

const torqueRangeRows: TorqueRangeRow[] = [
  {
    application: 'Eletrônicos, tomadas e reparos finos',
    nmRange: '0,2 a 3 Nm',
    clutchSetting: 'Níveis 1 a 3',
    voltage: '3,6V a 4V (precisão)',
    excessRisk: 'Trincar carcaças plásticas e roscas finas',
  },
  {
    application: 'Móveis em MDF, pinus e compensado',
    nmRange: '4 a 10 Nm',
    clutchSetting: 'Níveis 4 a 8',
    voltage: '8V a 12V leve',
    excessRisk: 'Afundar a cabeça e estourar o laminado',
  },
  {
    application: 'Marcenaria hobby e reformas médias',
    nmRange: '15 a 30 Nm',
    clutchSetting: 'Níveis 9 a 15',
    voltage: '12V versátil',
    excessRisk: 'Espanar a fenda ou girar em falso',
  },
  {
    application: 'Madeira de lei, metal e uso estrutural',
    nmRange: '40 a 100 Nm',
    clutchSetting: 'Níveis 16 a 20+ (ou broca)',
    voltage: '18V / 20V profissional',
    excessRisk: 'Cisalhar o parafuso ou torcer o punho',
  },
];

const steps = [
  {
    number: 1,
    title: 'Comece com um torque baixo no seletor',
    paragraphs: [
      'Inicie sempre usando uma das posições mais baixas do anel graduado para sentir a resistência da peça antes de aplicar carga excessiva.',
      'Fazer o primeiro teste em uma sobra do mesmo material garante que a ponta encaixe alinhada sem marcar acabamentos nobres nem estragar a cabeça do parafuso.',
    ],
  },
  {
    number: 2,
    title: 'Aumente a graduação aos poucos',
    paragraphs: [
      'Se a embreagem disparar quando a cabeça do parafuso ainda estiver saliente, gire o colar apenas um ou dois cliques para cima e acione novamente.',
      'Essa subida progressiva permite encontrar o ponto exato em que o fixador assenta rente à superfície sem afundar na madeira nem forçar o motor.',
    ],
  },
  {
    number: 3,
    title: 'Preste atenção no som da embreagem',
    paragraphs: [
      'Durante a entrada do parafuso, o motor trabalha em giro contínuo até atingir a carga regulada no colar.',
      'Assim que você ouvir o estalo repetido característico (tec-tec-tec), solte o gatilho na hora para não desgastar os dentes internos da catraca nem esquentar a bobina.',
    ],
  },
  {
    number: 4,
    title: 'Considere a densidade do material',
    paragraphs: [
      'Madeiras maciças de alta densidade, como cumaru e maçaranduba, exigem regulagem alta e pré-furo para vencer a resistência das fibras.',
      'Por outro lado, MDF, aglomerado, pinus e plásticos pedem números baixos para manter a fixação firme sem esmigalhar o miolo da chapa.',
    ],
  },
  {
    number: 5,
    title: 'Teste a firmeza da fixação manualmente',
    paragraphs: [
      'Ao terminar o aperto, puxe ou tente girar levemente a peça montada para confirmar se há qualquer folga estrutural.',
      'Caso o componente ainda balance, avance um clique no anel e dê um novo toque curto no gatilho até estabilizar o conjunto.',
    ],
  },
];

const commonMistakes = [
  'Deixar o colar sempre no número máximo ou no ícone de broca achando que mais força acelera qualquer montagem.',
  'Continuar segurando o gatilho depois que a embreagem já estalou várias vezes no fim da rosca.',
  'Usar marcha 2 (rápida) para parafusos longos em madeira dura, perdendo controle da ponta e superaquecendo o motor.',
  'Achar que os números 1 a 20 do anel correspondem diretamente a Newton-metro (Nm) exatos, quando na verdade indicam apenas níveis relativos da mola interna.',
];

const faqItems = [
  {
    question: 'Os números 1 a 20 do anel significam Newton-metros (Nm) reais?',
    paragraphs: [
      'Não, os números estampados no colar da parafusadeira representam apenas estágios graduais de tensão da embreagem mecânica daquele modelo específico.',
      'O valor máximo em Nm informado pelo fabricante corresponde à força total do motor no travamento máximo, enquanto os números de 1 a 20 dividem essa entrega em faixas progressivas.',
    ],
  },
  {
    question: 'Torque maior na parafusadeira é sempre melhor na hora de comprar?',
    paragraphs: [
      'Depende do tipo de trabalho: para eletrônicos, dobradiças e móveis em MDF, excesso de força bruta sem sensibilidade nos níveis iniciais só aumenta o risco de dano.',
      'Um torque máximo alto entre 45 Nm e 80 Nm faz diferença real quando você encara madeira maciça, parafusos sextavados longos, chapas metálicas ou brocas largas.',
    ],
  },
  {
    question: 'Qual regulagem de torque usar para MDF e móveis planejados?',
    paragraphs: [
      'Comece entre as posições 4 e 6 do anel na marcha 1 (velocidade lenta), mantendo a ferramenta reta a 90 graus.',
      'Em tampos mais densos ou parafusos acima de 40 mm, suba para a faixa de 7 a 9 apenas se a cabeça parar antes de encostar no laminado.',
    ],
  },
  {
    question: 'Qual a diferença prática de torque entre parafusadeiras 12V e 20V?',
    paragraphs: [
      'Modelos de 12V costumam entregar entre 20 Nm e 35 Nm em corpo leve e compacto, atendendo quase todo uso residencial e marcenaria leve.',
      'Máquinas de 18V ou 20V sobem facilmente para 50 Nm a 100 Nm, mantendo o giro firme mesmo com brocas chatas ou parafusos estruturais sem aquecer o motor.',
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

export const QualOMelhorTorqueParaParafusadeira: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira/Qual-o-melhor-torque-para-parafusadeira.webp"
            alt="Ajuste do anel de torque em parafusadeira na bancada"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 via-[#1a1a1a]/95 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Regulagem Técnica em Nm
            </span>
            <h1 className="text-3xl md:text-5xl font-black mb-6 leading-tight tracking-tight text-white">
              Qual o Melhor Torque para Parafusadeira:{' '}
              <span className="text-[#FFD700]">Tabela de Nm e Ajuste Certo</span>
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Entenda como funciona o limitador de embreagem em Newton-metros, acerte a força ideal para cada material e evite parafusos espanados ou girando em falso.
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
              Quase todo parafuso que espana a fenda ou afunda no MDF no último segundo da montagem tem a mesma causa na bancada: força de giro acima do que a peça suporta por falta de ajuste no colar da máquina.
            </p>
            <p className="leading-relaxed">
              Entender qual o melhor torque para parafusadeira em cada situação transforma o trabalho manual em um aperto previsível, preservando roscas, bits, madeira e a vida útil da bateria.
            </p>
            <p className="leading-relaxed">
              Se você também quer revisar toda a postura de operação além do anel de força, vale conferir nosso passo a passo sobre{' '}
              <a href="/como-usar-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                como usar parafusadeira do jeito certo
              </a>
              .
            </p>
          </div>

          {/* Tabela Resumo de Torque em Nm */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
              Tabela de Torque em Nm: Qual Força Usar em Cada Trabalho
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Não existe um único valor ideal para todas as tarefas; veja como a faixa recomendada em Newton-metros acompanha a dureza de cada material.
            </p>
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-[#1a1a1a] text-white">
                  <tr>
                    <th className="p-3 font-bold">Aplicação / Material</th>
                    <th className="p-3 font-bold">Torque Ideal (Nm)</th>
                    <th className="p-3 font-bold">Posição no Anel</th>
                    <th className="p-3 font-bold">Plataforma Comum</th>
                    <th className="p-3 font-bold">Se Passar do Limite</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  {torqueRangeRows.map((row) => (
                    <tr key={row.application} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#1a1a1a]">{row.application}</td>
                      <td className="p-3 font-semibold text-[#854d0e]">{row.nmRange}</td>
                      <td className="p-3">{row.clutchSetting}</td>
                      <td className="p-3">{row.voltage}</td>
                      <td className="p-3">{row.excessRisk}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* O que é e para que serve */}
          <section className="mb-14 grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
              <h2 className="text-2xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
                O Que É o Torque da Parafusadeira?
              </h2>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Tecnicamente, torque é a força de torção aplicada pelo eixo do motor para girar o parafuso contra a resistência do material, medida em Newton-metros (Nm).
              </p>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Na carcaça da máquina, o anel numerado atua como um limitador de embreagem mecânica que desarma o giro do mandril assim que o aperto alcança a resistência configurada.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
              <h2 className="text-2xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
                Para Que Serve Esse Ajuste na Prática?
              </h2>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                O controle de torque funciona como uma barreira de segurança automática que garante fixações firmes e uniformes sem depender apenas do reflexo da mão no gatilho.
              </p>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Ao limitar o esforço exato para madeira macia, MDF, plástico ou metal, você economiza carga da bateria, evita quebrar parafusos e protege o acabamento visual do móvel.
              </p>
            </div>
          </section>

          {/* Como ajustar em 5 passos */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
              Como Ajustar o Torque na Prática em 5 Passos
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Regular o colar por etapas progressivas elimina o chute e entrega o mesmo nível de acabamento do primeiro ao último parafuso da peça.
            </p>

            <div className="space-y-6">
              {steps.map((step) => (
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
          </section>

          <BunnerDoMeio />

          {/* Outros fatores que influenciam o torque */}
          <section className="my-14 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Outros Fatores que Alteram o Torque na Bancada
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                <h3 className="text-lg font-bold text-[#1a1a1a] flex items-center gap-2">
                  <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0" />
                  <span>Marcha e Rotação</span>
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  A marcha 1 (velocidade baixa) multiplica o controle e entrega mais torque em parafusos longos, enquanto a marcha 2 acelera apenas inserções curtas em chapas macias.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                <h3 className="text-lg font-bold text-[#1a1a1a] flex items-center gap-2">
                  <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0" />
                  <span>Atrito e Lubrificação</span>
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Parafusos lubrificados ou com cera na rosca escorregam com menos atrito e exigem um nível menor de torque no anel do que parafusos secos ou oxidados.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                <h3 className="text-lg font-bold text-[#1a1a1a] flex items-center gap-2">
                  <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0" />
                  <span>Pré-Furo e Alinhamento</span>
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Abrir um furo-guia fino antes reduz drasticamente a força exigida do motor; confira a técnica em{' '}
                  <a href="/como-furar-madeira-com-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    como furar madeira com parafusadeira
                  </a>
                  .
                </p>
              </div>
            </div>
          </section>

          {/* O que acontece quando gira em falso */}
          <section className="mb-14 space-y-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              O Que Acontece Quando o Parafuso Gira em Falso?
            </h2>

            <div className="w-full flex justify-center bg-gray-50 rounded-xl p-4 border border-gray-100">
              <img
                src="/images/blog/melhor-furadeira/o-que-e-o-torque-da-parafusadeira.webp"
                alt="Explicação prática sobre torque excessivo e parafuso girando em falso na madeira"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-96 w-auto object-contain rounded-xl"
              />
            </div>

            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                O giro em falso acontece quando o excesso de força continua tracionando o parafuso depois que ele já chegou ao fim do curso, moendo as fibras internas da madeira ou espanando a rosca do furo.
              </p>
              <p className="leading-relaxed">
                Sem ancoragem firme, a peça fica frouxa, perde resistência estrutural com a vibração do uso diário e compromete dobradiças ou prateleiras.
              </p>
              <p className="leading-relaxed">
                Para recuperar um furo espanado na madeira, você pode preencher o espaço com cavilha de madeira e cola branca antes de refazer o guia ou trocar por um parafuso de diâmetro ligeiramente maior; se a cabeça já perdeu a fenda, veja{' '}
                <a href="/como-tirar-parafuso-espanado-com-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  como tirar parafuso espanado com parafusadeira
                </a>
                .
              </p>
            </div>
          </section>

          {/* Afinal qual o melhor torque medido em Nm */}
          <section className="mb-14 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Afinal, Qual o Melhor Torque em Nm Para Escolher na Compra?
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Para pequenos reparos eletrônicos e ajustes domésticos bem leves, modelos compactos de 0,2 a 3 Nm entregam a sensibilidade certa sem quebrar plásticos finos.
              </p>
              <p className="leading-relaxed">
                Para montagens de móveis, prateleiras leves e projetos gerais em madeira macia, parafusadeiras de 12V na faixa de 15 a 30 Nm equilibram controle e peso confortável.
              </p>
              <p className="leading-relaxed">
                Já para obras, madeira maciça, estruturas metálicas e uso profissional contínuo, dê preferência a modelos de 18V ou 20V entre 40 e 100 Nm — entenda essa diferença no comparativo de{' '}
                <a href="/qual-a-melhor-parafusadeira-12v-ou-20v/" className="text-[#854d0e] font-semibold hover:underline">
                  parafusadeira 12V ou 20V
                </a>{' '}
                ou compare diretamente os modelos recomendados no guia da{' '}
                <a href="/melhor-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  melhor parafusadeira
                </a>
                .
              </p>
            </div>
          </section>

          {/* Erros Comuns */}
          <section className="mb-14 bg-amber-50 border border-amber-200 rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
              <AlertTriangleIcon className="w-6 h-6 text-[#854d0e] shrink-0" />
              <span>Erros Comuns ao Regular o Torque da Parafusadeira</span>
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
                    Ao apertar parafusos perto da quina de uma chapa de MDF ou pinus, abaixe o anel em dois números em relação ao centro da chapa e faça um furo-guia de 2 mm antes.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Esse cuidado simples alivia o esforço de cunha da rosca, garante o acionamento limpo da embreagem e impede que a borda da madeira rache durante o aperto final.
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
              Perguntas Frequentes Sobre Torque de Parafusadeira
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
              Conclusão: Controle em Nm Vale Mais que Força Bruta
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Saber qual o melhor torque para parafusadeira significa ajustar o anel de embreagem para cada material, começando baixo, subindo aos poucos e ouvindo o estalo que protege a rosca.
              </p>
              <p className="leading-relaxed">
                Unindo essa regulagem à marcha certa e à faixa de Newton-metros compatível com seus projetos, você evita parafusos espanados, protege seus móveis e prolonga a vida útil da ferramenta por anos.
              </p>
            </div>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
