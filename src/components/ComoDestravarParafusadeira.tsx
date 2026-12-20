import React, { useState } from 'react';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface DiagnosticRow {
  symptom: string;
  cause: string;
  safeAction: string;
}

const diagnosticRows: DiagnosticRow[] = [
  {
    symptom: 'Capa gira pesado ou trava em degrau',
    cause: 'Pó de gesso, serragem ou limalha dentro das roscas',
    safeAction: 'Escovar a seco, soprar ar e aplicar desengripante leve',
  },
  {
    symptom: 'Castanhas presas sem abrir nem fechar',
    cause: 'Oxidação por umidade ou aperto excessivo no uso anterior',
    safeAction: 'Deixar óleo desengripante agir 10 min e usar borracha para aderência',
  },
  {
    symptom: 'Estalos metálicos ao tentar girar o mandril',
    cause: 'Desalinhamento ou dente interno da catraca danificado',
    safeAction: 'Parar imediatamente e levar à assistência ou trocar o mandril',
  },
  {
    symptom: 'Broca gira torta (excêntrica) após apertar',
    cause: 'Uma das três castanhas presa ou gasta por acessório errado',
    safeAction: 'Limpar os trilhos das castanhas ou substituir o conjunto do mandril',
  },
];

const faqItems = [
  {
    question: 'Para que lado gira o mandril da parafusadeira para destravar e abrir?',
    paragraphs: [
      'Olhando de frente para a ponta da parafusadeira, girar a capa externa no sentido anti-horário abre as três castanhas para soltar a broca.',
      'Se a máquina tiver trava automática de eixo (Auto-Lock), basta segurar o corpo e girar só a capa frontal; em modelos simples sem trava, segure o anel traseiro do mandril com uma mão e gire a capa frontal com a outra.',
    ],
  },
  {
    question: 'Posso usar WD-40 ou óleo desengripante comum para destravar o mandril?',
    paragraphs: [
      'Sim, o óleo desengripante ajuda a soltar oxidação e poeira compactada nas roscas quando aplicado com o mandril apontado para cima.',
      'Use apenas jatos curtos para não escorrer fluido até o motor nem engordurar a embreagem de torque, e limpe o excesso com pano seco após destravar.',
    ],
  },
  {
    question: 'O que fazer quando o bit curto fica preso e gira em falso?',
    paragraphs: [
      'Bits curtos de 25 mm presos direto nas castanhas podem ficar encavalados atrás da borda de aperto.',
      'Aplique uma gota de desengripante, dê batidas leves com cabo de madeira na lateral do mandril e puxe o bit com alicate de bico fino enquanto gira a capa no sentido anti-horário.',
    ],
  },
  {
    question: 'Quando vale mais a pena trocar o mandril do que insistir no destravamento?',
    paragraphs: [
      'Se o mandril continuar soltando a broca durante a perfuração ou fizer estalos secos mesmo limpo e lubrificado, a rosca interna das castanhas provavelmente já espanou.',
      'Nesses casos, substituir por um mandril novo compatível devolve a concentricidade original e evita quebrar brocas ou entortar o eixo da máquina.',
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

export const ComoDestravarParafusadeira: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira/como-destravar-parafusadeira.webp"
            alt="Manutenção e destravamento seguro do mandril de parafusadeira"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Manutenção e Oficina
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight tracking-tight text-white">
              Como Destravar Parafusadeira com Segurança: Guia Passo a Passo
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Veja como soltar o mandril emperrado sem amassar a capa, sem empenar o eixo e sem comprometer as engrenagens internas da ferramenta.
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
              Quando chega a hora de trocar o bit ou sacar uma broca gasta e o mandril trava sem ceder um milímetro, forçar com ferramenta errada costuma transformar um aperto travado em eixo empenado.
            </p>
            <p className="leading-relaxed">
              Antes de recorrer à força bruta, vale identificar se o bloqueio veio de poeira compactada, oxidação nas castanhas ou aperto excessivo, e seguir uma sequência segura de limpeza e alavanca controlada.
            </p>
            <p className="leading-relaxed">
              Se a broca ainda estiver presa dentro das castanhas, confira também nosso roteiro específico para{' '}
              <a href="/como-tirar-a-broca-da-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                tirar a broca da parafusadeira
              </a>{' '}
              antes de forçar o giro da máquina.
            </p>
          </div>

          {/* Diagnóstico Rápido */}
          <section className="mb-14">
            <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
              Diagnóstico Rápido: Sintoma no Mandril e Ação Segura
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Observe como o conjunto reage ao movimento manual antes de aplicar qualquer ferramenta sobre o corpo da peça.
            </p>
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-[#1a1a1a] text-white">
                  <tr>
                    <th className="p-3 font-bold">Sintoma Observado</th>
                    <th className="p-3 font-bold">Causa Provável</th>
                    <th className="p-3 font-bold">O Que Fazer Primeiro</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  {diagnosticRows.map((row) => (
                    <tr key={row.symptom} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#1a1a1a]">{row.symptom}</td>
                      <td className="p-3">{row.cause}</td>
                      <td className="p-3">{row.safeAction}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* O que é e Por Que Trava */}
          <section className="space-y-10 mb-14">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
                O que é um Mandril de Parafusadeira e Como Ele Funciona?
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  O mandril funciona como uma pinça mecânica de precisão na ponta da ferramenta, responsável por centralizar e segurar brocas ou bits enquanto transmite o torque do motor.
                </p>
                <p className="leading-relaxed">
                  Ao girar a capa externa, três castanhas internas deslizam sobre uma rosca helicoidal para fechar ou abrir o encaixe de forma uniforme em torno da haste do acessório.
                </p>
                <p className="leading-relaxed">
                  No mercado predominam modelos de aperto rápido — que dispensam chave e agilizam a troca com a mão — e modelos tradicionais com chave, cuja escolha envolve entender a diferença entre{' '}
                  <a href="/qual-o-melhor-mandril-1-2-ou-3-8/" className="text-[#854d0e] font-semibold hover:underline">
                    mandril 1/2 ou 3/8
                  </a>{' '}
                  conforme o diâmetro máximo das brocas usadas.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
                Por Que o Mandril Pode Travar e Como Identificar o Bloqueio
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Na maioria das vezes, o travamento resulta de poeira fina de gesso, serragem ou limalha metálica que entra pelas fendas das castanhas e se compacta como uma pasta abrasiva na rosca interna.
                </p>
                <p className="leading-relaxed">
                  Guardar a máquina em local úmido também favorece pontos de oxidação entre as peças metálicas, enquanto apertar a broca no tranco do motor ou usar hastes tortas deforma os dentes de acionamento.
                </p>
                <p className="leading-relaxed">
                  Você reconhece o bloqueio quando sente um degrau seco ao tentar girar a capa com a mão, ouve estalos metálicos ásperos ou nota que a broca não centraliza e passa a rodar descentrada.
                </p>
              </div>

              <div className="mt-6 bg-amber-50 border-l-4 border-amber-500 p-5 rounded-r-xl flex items-start gap-3">
                <AlertTriangleIcon className="w-6 h-6 text-[#854d0e] shrink-0 mt-0.5" />
                <div className="space-y-2 text-sm sm:text-base text-gray-800">
                  <p className="leading-relaxed">
                    Antes de tentar soltar o mandril, remova sempre a bateria da parafusadeira ou tire o plugue da tomada para evitar qualquer acionamento acidental nas mãos.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* O que NÃO fazer */}
          <section className="mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
              O Que Não Fazer ao Tentar Destravar o Mandril
            </h2>
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
              A pressa na bancada leva a atalhos que amassam a carcaça ou inutilizam a caixa de redução antes mesmo de limpar a peça.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-red-50 p-6 rounded-xl border border-red-200 space-y-3">
                <h3 className="text-xl font-bold text-red-900 flex items-center gap-2">
                  <XIcon className="w-5 h-5 text-red-700 shrink-0" />
                  <span>Usar alicate de pressão direto no metal</span>
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  As garras dentadas do alicate esmagam a capa de aço fino ou plástico do mandril e criam sulcos que comprometem a abertura futura das castanhas.
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Além disso, trancos secos com alicate transferem impacto direto para as engrenagens planetárias do motor e podem quebrar a trava do eixo.
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Use ferramenta auxiliar apenas como último recurso, sempre com pano grosso ou tira de borracha protegendo toda a volta do mandril, e pare se ouvir estalos.
                </p>
              </div>

              <div className="bg-red-50 p-6 rounded-xl border border-red-200 space-y-3">
                <h3 className="text-xl font-bold text-red-900 flex items-center gap-2">
                  <XIcon className="w-5 h-5 text-red-700 shrink-0" />
                  <span>Desmontar a carcaça sem conhecimento técnico</span>
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Abrir os parafusos da carcaça sem preparo libera molas tensionadas, esferas da embreagem de torque e anéis planetários difíceis de remontar na posição certa.
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Romper o lacre externo também anula imediatamente a garantia de fábrica caso a ferramenta ainda esteja no prazo de cobertura.
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Priorize sempre a limpeza e lubrificação externas antes de abrir qualquer compartimento interno da máquina.
                </p>
              </div>
            </div>
          </section>

          <BunnerDoMeio />

          {/* Passo a Passo Seguro */}
          <section className="my-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
              Passo a Passo para Destravar a Parafusadeira com Segurança
            </h2>
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg mb-8">
              Siga esta ordem da etapa menos invasiva para a mais firme, mantendo a bateria desconectada durante todo o processo.
            </p>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-3">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#FFD700] text-[#1a1a1a] font-extrabold text-sm flex items-center justify-center shrink-0">
                    1
                  </span>
                  <h3 className="text-xl font-bold text-[#1a1a1a]">
                    Verifique e remova a sujeira acumulada a seco
                  </h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-base">
                  Escove toda a abertura frontal das castanhas e o vão entre a capa giratória e o corpo da máquina usando um pincel seco ou escova de cerdas firmes para tirar pó de gesso, serragem e limalhas.
                </p>
                <p className="text-gray-700 leading-relaxed text-base">
                  Se tiver compressor ou soprador na bancada, aplique jatos curtos de ar nas frestas internas para expulsar os grãos presos antes de aplicar qualquer lubrificante líquido.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-3">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#FFD700] text-[#1a1a1a] font-extrabold text-sm flex items-center justify-center shrink-0">
                    2
                  </span>
                  <h3 className="text-xl font-bold text-[#1a1a1a]">
                    Aplique óleo desengripante e aguarde dez minutos
                  </h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-base">
                  Posicione a parafusadeira na vertical com o mandril voltado para cima para que o produto escorra por gravidade apenas nas roscas das castanhas, sem invadir a caixa de engrenagens ou o motor.
                </p>
                <p className="text-gray-700 leading-relaxed text-base">
                  Borrife com moderação, dê leves batidas laterais com um cabo de madeira para ajudar a penetração e espere cerca de dez minutos para o fluido amolecer a ferrugem ou crosta seca.
                </p>
                <p className="text-gray-700 leading-relaxed text-base">
                  Após a pausa, tente girar a capa manualmente no sentido anti-horário sem solavancos e repita a aplicação mais uma vez se notar que a resistência começou a diminuir.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-3">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#FFD700] text-[#1a1a1a] font-extrabold text-sm flex items-center justify-center shrink-0">
                    3
                  </span>
                  <h3 className="text-xl font-bold text-[#1a1a1a]">
                    Ganhe aderência com borracha ou empunhadura auxiliar
                  </h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-base">
                  Se o giro manual escorregar pela mão, envolva toda a capa do mandril com uma tira grossa de câmara de borracha, luva nitrílica ou pano resistente para multiplicar o atrito sem ferir o acabamento.
                </p>
                <p className="text-gray-700 leading-relaxed text-base">
                  Estabilize o corpo da parafusadeira contra a bancada com uma das mãos e aplique com a outra movimentos curtos e controlados de vai e vem para romper a inércia da sujeira até o mandril liberar por completo.
                </p>
              </div>
            </div>
          </section>

          {/* Quando Buscar Ajuda Profissional */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
              Quando Procurar Assistência ou Substituir o Mandril
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Se o mandril permanecer imóvel após duas rodadas de limpeza, óleo desengripante e tração com borracha, insistir em torque pesado pode torcer o fuso de transmissão da máquina.
              </p>
              <p className="leading-relaxed">
                Leve a ferramenta a uma oficina autorizada se perceber folga excessiva nas castanhas, som interno de engrenagem quebrada ou se o acesso depender de extrator mecânico.
              </p>
              <p className="leading-relaxed">
                Quando o diagnóstico confirma desgaste definitivo só na pinça externa, aprender{' '}
                <a href="/como-trocar-o-mandril-da-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  como trocar o mandril da furadeira
                </a>{' '}
                e escolher o modelo certo em nosso guia de{' '}
                <a href="/qual-melhor-mandril-para-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  qual o melhor mandril para furadeira
                </a>{' '}
                resolve o problema gastando pouco.
              </p>
            </div>
          </section>

          {/* Prevenção */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
              4 Hábitos para Evitar Que o Mandril Trave Novamente
            </h2>
            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-2">
                <h3 className="text-lg font-bold text-[#1a1a1a] flex items-center gap-2">
                  <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0" />
                  <span>Limpeza pós-uso em 1 minuto</span>
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Escove gesso, madeira e limalha das castanhas ao fim do serviço antes que a umidade do ar transforme esse pó fino em crosta dentro da rosca.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-2">
                <h3 className="text-lg font-bold text-[#1a1a1a] flex items-center gap-2">
                  <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0" />
                  <span>Lubrificação leve sem graxa pesada</span>
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Prefira lubrificante seco ou fina película de óleo específico no curso das castanhas, evitando graxa espessa que gruda poeira e trava o movimento.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-2">
                <h3 className="text-lg font-bold text-[#1a1a1a] flex items-center gap-2">
                  <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0" />
                  <span>Uso correto com prolongador para bits</span>
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Evite prender bits curtos direto no fundo do mandril e use extensor magnético compatível com os{' '}
                  <a href="/melhor-bits-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    melhores bits para parafusadeira
                  </a>{' '}
                  sem aplicar alavanca lateral durante o aperto.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-2">
                <h3 className="text-lg font-bold text-[#1a1a1a] flex items-center gap-2">
                  <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0" />
                  <span>Qualidade do conjunto mecânico</span>
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Se o modelo atual trava toda semana por folga estrutural, compare modelos robustos em nosso ranking de{' '}
                  <a href="/melhor-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    melhor parafusadeira
                  </a>{' '}
                  com mandril metálico e controle de torque preciso.
                </p>
              </div>
            </div>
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
                    Ao guardar a parafusadeira no fim do dia, nunca deixe o mandril totalmente aberto no limite nem apertado com força máxima no vácuo — mantenha as três castanhas recuadas a meio curso após escovar a poeira.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Sempre que apertar uma broca manualmente no mandril de aperto rápido, dê o clique final e recue um quarto de volta apenas no anel se o modelo tiver trava de catraca, evitando que o giro do motor trave a rosca depois.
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
              Perguntas Frequentes sobre Mandril Travado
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
              Conclusão: Destrave Primeiro Sem Forçar o Eixo
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Desconectar a bateria, limpar os resíduos a seco, deixar o óleo desengripante agir por dez minutos e ganhar aderência com borracha resolve a grande maioria dos travamentos sem marcar a ferramenta.
              </p>
              <p className="leading-relaxed">
                Se a peça continuar imóvel ou apresentar estalos internos, procure assistência autorizada ou substitua apenas o mandril para preservar a caixa de engrenagens da parafusadeira.
              </p>
              <p className="leading-relaxed">
                Com limpeza rápida após obras empoeiradas e uso de extensor magnético em bits curtos, o conjunto permanece leve e preciso por anos de bancada.
              </p>
            </div>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
