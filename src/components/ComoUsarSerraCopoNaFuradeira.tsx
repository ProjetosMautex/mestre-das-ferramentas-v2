import React, { useState } from 'react';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface HoleSawRow {
  type: string;
  materials: string;
  speedAndCooling: string;
  drillMode: string;
}

const holeSawRows: HoleSawRow[] = [
  {
    type: 'Aço carbono (dentes grossos)',
    materials: 'Madeira macia, MDF, compensado e PVC',
    speedAndCooling: 'Rotação baixa a média, corte a seco com pausas para pó',
    drillMode: 'Sem impacto (apenas rotação)',
  },
  {
    type: 'Bimetálica (HSS-Co)',
    materials: 'Aço, alumínio, ferro fino, madeira e plásticos',
    speedAndCooling: 'Rotação bem baixa + óleo ou fluido de corte no metal',
    drillMode: 'Sem impacto e gatilho constante',
  },
  {
    type: 'Diamantada (borda contínua)',
    materials: 'Mármore, granito, porcelanato e azulejo',
    speedAndCooling: 'Rotação controlada + resfriamento contínuo com água',
    drillMode: 'Sem impacto para não trincar a borda',
  },
  {
    type: 'Vídea / carboneto soldado',
    materials: 'Alvenaria, tijolo, bloco e concreto leve',
    speedAndCooling: 'Baixa velocidade com recuos frequentes para expulsar pó',
    drillMode: 'Conforme manual do copo (haste SDS ou mandril firme)',
  },
];

const steps = [
  {
    number: 1,
    title: 'Imobilize a peça e monte suporte e broca piloto sem folga',
    paragraphs: [
      'Prenda a tábua, chapa ou perfil metálico na bancada usando sargentos firmes para que o torque elevado do copo não gire a peça contra suas mãos.',
      'Rosqueie o copo no suporte (haste guia), confira se a broca piloto central está afiada e aperte a haste firmemente nos três pontos do mandril com a ferramenta desligada da energia.',
    ],
  },
  {
    number: 2,
    title: 'Centralize a broca piloto e entre a 90 graus em baixa rotação',
    paragraphs: [
      'Apoie a ponta da broca piloto exatamente sobre o centro marcado a lápis ou punção e mantenha a furadeira perfeitamente perpendicular antes de ligar o motor.',
      'Comece em velocidade baixa para a broca guia ancorar o centro e permitir que os dentes do copo encostem por igual em toda a circunferência sem pular.',
    ],
  },
  {
    number: 3,
    title: 'Avance sem forçar o motor e respeite múltiplas passagens',
    paragraphs: [
      'Mantenha pressão firme mas suave sobre o eixo, deixando os dentes cortarem o canal em vez de esmagar o material com o peso do corpo.',
      'Em peças grossas ou cortes profundos, recue o copo algumas vezes durante o serviço para limpar serragem, cavacos ou pó acumulado que aumentam o atrito e travam a parede do cilindro.',
    ],
  },
  {
    number: 4,
    title: 'Diminua o ritmo na saída e retire o disco cortado com segurança',
    paragraphs: [
      'Nos últimos milímetros antes de atravessar o verso da peça, alivie a pressão para evitar lascas na saída e trancos repentinos no punho.',
      'Com a máquina parada e desconectada da energia, empurre o núcleo preso pelas fendas laterais do copo usando uma chave de fenda sem danificar os dentes.',
    ],
  },
];

const commonMistakes = [
  'Usar velocidade máxima em serra copo grande ou sobre chapas de aço, queimando os dentes em poucos segundos por excesso de atrito.',
  'Tentar cortar mármore, porcelanato ou vidro a seco ou com o modo impacto ativado, trincando a pedra e arrancando o diamante da borda.',
  'Segurar uma peça solta de madeira com uma mão enquanto fura com a outra, sofrendo risco sério de rebote quando o copo trava.',
  'Comprar o diâmetro exato da tubulação sem prever de 2 mm a 3 mm de folga para encaixe ou passagem de conexões.',
];

const faqItems = [
  {
    question: 'Como tirar o disco de madeira que ficou entalado dentro da serra copo?',
    paragraphs: [
      'Nunca bata o copo diretamente contra a bancada para não entortar a haste nem cegar os dentes.',
      'Com a máquina desligada da energia, encaixe a ponta de uma chave de fenda pelas janelas laterais existentes no corpo do copo e alavanque suavemente alternando os dois lados até o núcleo sair.',
    ],
  },
  {
    question: 'Quanto menor o diâmetro da serra copo, maior pode ser a rotação?',
    paragraphs: [
      'Sim, quanto maior o diâmetro do cilindro, maior é a velocidade linear na borda dos dentes e maior o esforço exigido do motor.',
      'Copos pequenos de 19 mm a 25 mm aceitam giro moderado, enquanto copos acima de 60 mm ou 80 mm pedem rotação bem baixa para não superaquecer nem dar trancos.',
    ],
  },
  {
    question: 'Devo ativar a função impacto ao usar serra copo diamantada em parede ou piso?',
    paragraphs: [
      'Não, serras copo diamantadas trabalham por abrasão contínua e devem operar sempre sem impacto e com resfriamento constante por água.',
      'Ligar o martelete em porcelanato, mármore ou cerâmica racha o revestimento na hora e destrói o anel diamantado.',
    ],
  },
  {
    question: 'Vale mais a pena comprar uma serra copo avulsa ou um kit completo?',
    paragraphs: [
      'Se você precisa abrir apenas um furo específico — por exemplo, para passa-cabos de mesa ou uma saída pontual de tubulação —, comprar uma peça avulsa de qualidade (bimetálica ou vídea) sai mais barato e dura mais.',
      'Já instaladores hidráulicos, eletricistas e quem executa obras frequentes economizam muito com kits completos organizados por diâmetros variados.',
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

export const ComoUsarSerraCopoNaFuradeira: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira/como-usar-serra-copo-na-furadeira.webp"
            alt="Perfuração circular precisa utilizando serra copo acoplada à furadeira"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 via-[#1a1a1a]/95 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Guia de Corte Circular
            </span>
            <h1 className="text-3xl md:text-5xl font-black mb-6 leading-tight tracking-tight text-white">
              Como Usar Serra Copo na Furadeira:{' '}
              <span className="text-[#FFD700]">Haste Guia, Rotação e Corte Limpo</span>
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Veja como escolher o copo certo para madeira, metal, mármore ou concreto, ajustar suporte e broca piloto e furar diâmetros grandes sem travar o motor.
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
              Abrir passagens de tubulação, conduítes ou luminárias com serra copo costuma dar tranco no punho e queimar dentes apenas quando se entra em rotação alta demais ou com a peça solta na bancada.
            </p>
            <p className="leading-relaxed">
              Dominar como usar serra copo na furadeira resume-se a escolher a composição de corte certa para cada material, travar suporte e broca piloto sem folga e deixar os dentes cortarem em giro baixo com resfriamento adequado.
            </p>
            <p className="leading-relaxed">
              Como copos de diâmetro largo exigem alto torque do eixo, vale conferir opções de máquinas preparadas no nosso ranking de{' '}
              <a href="/melhor-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                melhores furadeiras
              </a>
              .
            </p>
          </div>

          {/* Tabela Resumo de Tipos de Serra Copo */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
              Principais Tipos de Serra Copo e Rotação Indicada
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Cada superfície exige um dente e um ritmo de rotação específicos para não destemperar a borda nem lascar o acabamento.
            </p>
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-[#1a1a1a] text-white">
                  <tr>
                    <th className="p-3 font-bold">Tipo de Serra Copo</th>
                    <th className="p-3 font-bold">Materiais Indicados</th>
                    <th className="p-3 font-bold">Rotação e Resfriamento</th>
                    <th className="p-3 font-bold">Modo da Furadeira</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  {holeSawRows.map((row) => (
                    <tr key={row.type} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#1a1a1a]">{row.type}</td>
                      <td className="p-3">{row.materials}</td>
                      <td className="p-3">{row.speedAndCooling}</td>
                      <td className="p-3">{row.drillMode}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* O que é uma serra copo */}
          <section className="mb-14 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              O Que É uma Serra Copo e Para Que Serve?
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Diferente das brocas helicoidais comuns, que trituram toda a área do furo em cavacos, a serra copo corta apenas a circunferência externa e extrai um núcleo inteiro do meio da peça.
              </p>
              <p className="leading-relaxed">
                Esse formato economiza esforço do motor e entrega aberturas grandes — geralmente de 19 mm até mais de 100 mm — perfeitas para passar canos hidráulicos, tomadas, caixas elétricas, passa-cabos de móveis e dutos de ventilação.
              </p>
            </div>
          </section>

          {/* Passo a Passo com imagem */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Como Usar Serra Copo Corretamente na Furadeira
            </h2>

            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-4 border border-gray-100">
              <img
                src="/images/blog/melhor-furadeira/como-usar-serra-copo-na-furadeira-1.webp"
                alt="Execução controlada de corte com serra copo alinhada a 90 graus na furadeira"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-96 w-auto object-contain rounded-xl"
              />
            </div>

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

          {/* Aplicações: Madeira, Metal, Mármore e Concreto */}
          <section className="my-14 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Aplicações: Madeira, Metal, Mármore e Concreto
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
                <h3 className="text-xl font-bold text-[#1a1a1a]">
                  Madeira, MDF e Chapas Metálicas
                </h3>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                  Em madeira e MDF, o corte é rápido e exige apenas pausas curtas para não queimar a borda com serragem comprimida — veja mais dicas de avanço limpo em{' '}
                  <a href="/como-furar-madeira-com-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    como furar madeira
                  </a>
                  .
                </p>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                  Já em aço e alumínio, utilize sempre serra copo bimetálica (HSS-Co) em giro bem lento e aplique fluido de corte sobre o sulco; confira técnicas complementares em{' '}
                  <a href="/como-furar-ferro-com-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    como furar ferro com furadeira
                  </a>
                  .
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
                <h3 className="text-xl font-bold text-[#1a1a1a]">
                  Mármore, Porcelanato e Concreto
                </h3>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                  Em mármore, granito e porcelanato, use serra copo diamantada sem impacto e mantenha água contínua sobre o corte, iniciando levemente inclinado em cerca de 45 graus para fazer uma meia-lua guia antes de alinhar a 90 graus.
                </p>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                  No concreto ou alvenaria espessa, trabalhe com copo de vídea ou diamantado adequado, avançando em etapas e retirando resíduos do canal; para outras aberturas em parede rígida, veja{' '}
                  <a href="/como-furar-parede-de-concreto-com-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    como furar parede de concreto com furadeira
                  </a>
                  .
                </p>
              </div>
            </div>
          </section>

          {/* Diâmetro, Suporte Guia, Marcas e Kit vs Simples */}
          <section className="mb-14 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Diâmetro, Suporte Guia, Marcas e Kit vs. Peça Avulsa
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Antes de comprar o copo, meça o tubo ou componente com trena e some de 2 mm a 3 mm de folga para a passagem entrar justa sem forçar, conferindo também se o mandril e a potência da sua furadeira suportam o diâmetro escolhido — entenda as capacidades em{' '}
                <a href="/qual-melhor-mandril-para-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  qual melhor mandril para furadeira
                </a>
                .
              </p>
              <p className="leading-relaxed">
                Invista em uma haste suporte firme e em brocas piloto afiadas e sem folga no encaixe, pois qualquer jogo nesse conjunto faz os dentes baterem tortos e perderem o fio rapidamente.
              </p>
              <p className="leading-relaxed">
                Entre fabricantes consolidados, linhas da Bosch entregam ótima regularidade de corte em vários materiais, opções da DeWalt suportam rotinas exigentes em metal e alvenaria, e modelos da Makita equilibram resistência e custo para projetos frequentes.
              </p>
              <p className="leading-relaxed">
                Quanto ao formato de compra, escolha peça avulsa quando precisar de apenas uma medida específica com máxima vida útil, ou prefira um kit completo se você instala hidráulica e elétrica com diâmetros variados.
              </p>
            </div>
          </section>

          {/* Segurança e Conservação */}
          <section className="mb-14 grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
              <h2 className="text-2xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
                Segurança Obrigatória na Operação
              </h2>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Use óculos de proteção contra cavacos lançados, protetor auricular e empunhadura lateral na furadeira sempre que houver, segurando firme caso o copo trave e gere efeito rebote.
              </p>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Nunca use luvas largas ou mangas soltas perto do mandril giratório e desconecte a máquina da tomada ou retire a bateria antes de trocar qualquer acessório.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
              <h2 className="text-2xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
                Como Prolongar a Vida Útil do Copo
              </h2>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Limpe serragem, limalhas e pó de concreto das janelas e dentes logo após terminar o corte, evitando ferrugem e travamentos na próxima montagem.
              </p>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Respeite a aplicação de cada lâmina, confira o fio da broca piloto antes de cada uso e guarde todo o conjunto seco dentro do estojo.
              </p>
            </div>
          </section>

          {/* Erros Comuns */}
          <section className="mb-14 bg-amber-50 border border-amber-200 rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
              <AlertTriangleIcon className="w-6 h-6 text-[#854d0e] shrink-0" />
              <span>Erros Comuns ao Furar com Serra Copo</span>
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
                    Para evitar lascas e arrepiados feios ao atravessar uma porta ou tampo de madeira laminada com serra copo, comece furando até a ponta da broca piloto apontar do outro lado e então pare o corte antes de varar toda a chapa.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Em seguida, dê a volta na peça, encaixe a broca piloto exatamente nesse furo guia e termine a última metade pelo verso — os dois cortes se encontram no meio deixando as duas faces perfeitamente limpas.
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
              Perguntas Frequentes Sobre Serra Copo na Furadeira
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
              Conclusão: Rotação Baixa e Peça Firme Garantem Corte Perfeito
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Saber como usar serra copo na furadeira elimina trancos, dentes queimados e furos tortos: escolha o copo compatível com madeira, metal, mármore ou concreto, prenda a peça com sargentos e entre a 90 graus em velocidade controlada.
              </p>
              <p className="leading-relaxed">
                Respeitando o resfriamento com fluido ou água quando necessário, limpando as fendas após cada corte e conferindo o aperto da haste, você executa aberturas largas com acabamento limpo e segurança total.
              </p>
            </div>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
