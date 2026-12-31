import React, { useState } from 'react';
import { BunnerDoMeio as BannerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface DecisionRow {
  scenario: string;
  tool: string;
  reason: string;
}

const decisionRows: DecisionRow[] = [
  {
    scenario: 'Furos em superfícies rígidas (concreto e parede)',
    tool: 'Furadeira com fio',
    reason: 'Entrega potência ininterrupta e torque contínuo para alvenaria densa',
  },
  {
    scenario: 'Tarefas de montagem e reparos residenciais',
    tool: 'Parafusadeira 12V ou 18V',
    reason: 'Equilíbrio ideal entre peso reduzido e capacidade para fixações rotineiras',
  },
  {
    scenario: 'Uso versátil (madeira e alvenaria leve)',
    tool: 'Furadeira parafusadeira com impacto',
    reason: 'Combina embreagem de aperto com percussão moderada para buchas na parede',
  },
  {
    scenario: 'Restrição orçamentária inicial',
    tool: 'Furadeira simples + parafusadeira básica',
    reason: 'Estratégia econômica para cobrir furos duros e montagens leves',
  },
  {
    scenario: 'Uso intensivo e contínuo na oficina',
    tool: 'Furadeira com fio profissional',
    reason: 'Desempenho constante sem depender de recargas durante turnos longos',
  },
  {
    scenario: 'Fixação de parafusos longos e madeira bruta',
    tool: 'Parafusadeira de impacto',
    reason: 'Aplica alto torque rotacional sem torcer o pulso nem espanar bits',
  },
  {
    scenario: 'Instalações em placas de drywall',
    tool: 'Parafusadeira com controle de torque',
    reason: 'Limita a profundidade exata do aperto sem rasgar o papel do gesso',
  },
  {
    scenario: 'Serviços elétricos ou móveis modulados',
    tool: 'Parafusadeira 12V leve',
    reason: 'Ergonomia compacta para longas montagens dentro de armários',
  },
  {
    scenario: 'Locais remotos ou sem rede elétrica',
    tool: 'Parafusadeira a bateria 18V ou 20V',
    reason: 'Mobilidade total e reserva de energia para obras e quintais',
  },
  {
    scenario: 'Furação rápida em madeira e chapas finas',
    tool: 'Furadeira a bateria',
    reason: 'Praticidade imediata sem desenrolar extensões elétricas pela casa',
  },
];

const analysisBlocks = [
  {
    number: 1,
    title: 'Furadeira Parafusadeira: O Equilíbrio Versátil 2 em 1',
    paragraphs: [
      'A furadeira parafusadeira reúne o controle graduado de embreagem para apertos com a rotação necessária para perfurar madeira, metal e até alvenaria leve nos modelos com impacto.',
      'Ao concentrar as duas funções no mesmo mandril de aperto rápido, você alterna entre brocas e ponteiras em segundos sem ocupar espaço extra na maleta.',
      'Para uso doméstico recorrente e marcenaria hobby, costuma ser o investimento inicial mais inteligente antes de comprar máquinas separadas.',
    ],
    linkNote: {
      href: '/qual-a-diferenca-entre-parafusadeira-e-furadeira/',
      prefix: 'Quer entender em detalhe como cada mecanismo trabalha? Veja ',
      anchor: 'qual a diferença entre parafusadeira e furadeira',
      suffix: '.',
    },
  },
  {
    number: 2,
    title: 'Parafusadeira Dedicada: Controle, Ergonomia e Torque Fino',
    paragraphs: [
      'Enquanto chaves manuais cansam o punho e furadeiras comuns espanam facilmente a cabeça do fixador, a parafusadeira dosifica o esforço pelo anel numerado de embreagem.',
      'Compacta e bem balanceada, alcança cantos internos de gaveteiros e dobradiças sem bater nas paredes do móvel.',
      'Se você trabalha frequentemente com MDF ou reparos rápidos, acertar na regulagem garante acabamento limpo sem afundar parafusos na chapa.',
    ],
    linkNote: {
      href: '/qual-o-melhor-torque-para-parafusadeira/',
      prefix: 'Saiba escolher a força correta para cada material consultando ',
      anchor: 'qual o melhor torque para parafusadeira',
      suffix: '.',
    },
  },
  {
    number: 3,
    title: 'Furadeira de Impacto e Furadeira Com Fio: Força Constante e Menor Custo',
    paragraphs: [
      'Quando a tarefa principal exige abrir furos de bucha em tijolo maciço, vigas ou concreto, a furadeira de impacto aplica batidas frontais contínuas na broca de vídea.',
      'Modelos elétricos com fio custam bem menos que versões profissionais a bateria de alta voltagem e mantêm potência ininterrupta sem depender de recarga.',
      'Mesmo contando com gatilho reversível em algumas linhas, a furadeira comum não substitui a delicadeza da embreagem de uma parafusadeira em móveis sensíveis.',
    ],
    linkNote: {
      href: '/melhor-furadeira/',
      prefix: 'Se o seu foco principal está em perfurações de alvenaria, compare modelos no guia de ',
      anchor: 'melhor furadeira',
      suffix: '.',
    },
  },
  {
    number: 4,
    title: 'O Que É um Kit Furadeira e Parafusadeira e Suas Vantagens Reais',
    paragraphs: [
      'Um kit combinado entrega a máquina principal acompanhada de maleta organizada, baterias extras compatíveis, carregador e jogo inicial de brocas e bits.',
      'Comprar o conjunto fechado costuma sair mais barato do que adquirir cada acessório avulso e garante padronização total entre baterias e carregadores.',
      'Além da economia direta, você ganha agilidade de transporte, proteção contra umidade na maleta e compatibilidade pronta para madeira, plástico e metais leves.',
    ],
    image: {
      src: '/images/blog/melhor-parafusadeira-custo-beneficio/O-Que-E-um-Kit-com-Furadeira-e-Parafusadeira.webp',
      alt: 'Kit completo com furadeira parafusadeira a bateria, maleta, brocas e pontas organizadas',
      title: 'Kit completo de furadeira e parafusadeira na bancada',
    },
  },
  {
    number: 5,
    title: 'Furadeira ou Parafusadeira: Qual Você Aciona Mais na Rotina?',
    paragraphs: [
      'Para responder sem erro, observe o que realmente trava o seu projeto hoje: a dureza das paredes de concreto ou a lentidão e a dor nos punhos ao montar móveis manualmente.',
      'Se a prioridade envolve instalar cortinas, prateleiras e suportes em parede rígida poucas vezes no ano, uma boa furadeira de impacto com fio entrega melhor retorno.',
      'Já para quem monta móveis, ajusta ferragens, faz artesanato ou cuida de manutenções mensais em casa, a parafusadeira a bateria se paga logo nas primeiras semanas.',
    ],
    linkNote: {
      href: '/como-escolher-parafusadeira/',
      prefix: 'Decidiu investir primeiro na parafusadeira? Siga o checklist completo de ',
      anchor: 'como escolher parafusadeira',
      suffix: '.',
    },
  },
];

const faqItems: { question: string; paragraphs: React.ReactNode[] }[] = [
  {
    question: 'Para quem aperta parafusos só uma ou duas vezes por ano, vale a pena comprar parafusadeira?',
    paragraphs: [
      'Nesse caso específico, raramente compensa manter uma máquina parada com bateria de lítio sem ciclos regulares de uso.',
      'Uma chave manual de catraca, empréstimo pontual ou uma furadeira básica em baixa rotação costuma resolver sem custo parado na gaveta.',
    ],
  },
  {
    question: 'Uma furadeira parafusadeira a bateria substitui totalmente a furadeira com fio?',
    paragraphs: [
      'Em madeira, metal fino, MDF e alvenaria leve com bucha 6 mm ou 8 mm, uma máquina 18V ou 20V com função impacto dá conta perfeitamente.',
      'Porém, em concreto estrutural denso e furos contínuos pesados, a furadeira com fio ou o martelete ainda rendem mais rápido e sem pausas de carga.',
    ],
  },
  {
    question: 'Compensa mais comprar uma ferramenta a bateria ou elétrica com fio para começar?',
    paragraphs: [
      'Modelos a bateria vencem pela liberdade dentro de armários, quintais e locais sem tomada perto, enquanto versões com fio oferecem mais potência bruta por menos dinheiro.',
      'Veja o comparativo completo entre as duas tecnologias para a sua oficina antes de fechar o pedido.',
    ],
  },
  {
    question: 'O que verificar antes de escolher um kit furadeira e parafusadeira?',
    paragraphs: [
      'Confira se as baterias são de íon-lítio (sem efeito memória), prefira duas marchas mecânicas no topo e observe se o mandril é de aperto rápido firme.',
      'Evite kits muito baratos recheados de peças frágeis que entortam no primeiro uso; priorize a qualidade do motor e das baterias.',
    ],
  },
];

const Check = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const AlertTriangle = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const Wrench = ({ size = 24, className = '' }: { size?: number; className?: string }) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  </svg>
);

const ShieldAlert = ({ size = 32, className = '' }: { size?: number; className?: string }) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

const Lightbulb = ({ size = 32, className = '' }: { size?: number; className?: string }) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
    <path d="M9 18h6" />
    <path d="M10 22h4" />
  </svg>
);

const ChevronDown = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const ChevronUp = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="18 15 12 9 6 15" />
  </svg>
);

export const ValeAPenaComprarParafusadeira: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="font-sans bg-white text-[#1a1a1a]">
      {/* 1. HERO ESCURO */}
      <div className="relative bg-[#1a1a1a] text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blog/melhor-parafusadeira-custo-beneficio/Vale-a-pena-comprar-parafusadeira.webp"
            alt="Parafusadeira e furadeira lado a lado sobre bancada de trabalho residencial"
            title="Vale a Pena Comprar Parafusadeira"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-25 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black mb-6 leading-tight uppercase tracking-tighter">
            Vale a Pena Comprar Parafusadeira:
            <span className="block text-[#FFD700] mt-1">Quando Escolher Furadeira ou Kit</span>
          </h1>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-gray-300 text-sm">
            <div className="flex items-center gap-2">
              <span>Por</span>
              <a
                href="/author/severino-torquato/"
                className="flex items-center gap-3 hover:text-[#FFD700] transition-colors font-bold group bg-white/5 pr-4 rounded-full border border-white/10"
              >
                <img
                  src="/images/autores/severino-torquato-small.webp"
                  alt=""
                  aria-hidden="true"
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full border-2 border-[#FFD700] group-hover:scale-105 transition-transform"
                />
                <span>Severino Torquato</span>
              </a>
            </div>
            <span className="hidden sm:inline text-gray-500">•</span>
            <span className="text-gray-400">Técnico em Manutenção</span>
          </div>
        </div>
      </div>

      {/* Conteúdo Centralizado */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 2. INTRODUÇÃO DIDÁTICA */}
        <section className="space-y-4 prose prose-lg max-w-none text-gray-700 mb-12">
          <p className="lead text-xl md:text-2xl font-medium text-gray-800 border-l-4 border-[#FFD700] pl-6 py-2 mb-5 leading-relaxed">
            Decidir entre parafusadeira, furadeira tradicional ou um kit combinado depende menos de moda e mais do tipo de serviço que você executa no mês.
          </p>
          <p className="mb-5 leading-relaxed">
            Entender quando vale a pena comprar parafusadeira evita deixar uma bateria cara parada na gaveta ou, pelo contrário, forçar uma furadeira comum em móveis delicados.
          </p>
          <p className="mb-5 leading-relaxed">
            Analisar o peso, o controle de embreagem e a dureza das superfícies da sua casa garante investimento certeiro já na primeira compra.
          </p>

          <div className="w-full flex justify-center my-8">
            <img
              src="/images/blog/melhor-parafusadeira-custo-beneficio/Vale-a-pena-comprar-parafusadeira.webp"
              alt="Comparativo prático entre parafusadeira sem fio e furadeira para serviços domésticos"
              title="Quando vale investir em uma parafusadeira ou furadeira"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-100 max-w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
        </section>

        {/* 3. QUANDO VALE VS QUANDO NÃO VALE + TABELA RÁPIDA */}
        <section className="mb-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Quando Vale a Pena Comprar Parafusadeira — e Quando NÃO Vale
          </h2>

          <div className="grid md:grid-cols-2 gap-6 mb-10">
            <div className="bg-yellow-50 p-6 rounded-2xl border border-[#FFD700]/50">
              <h3 className="font-bold text-[#713f12] mb-3 flex items-center gap-2 text-base">
                <Check size={20} className="text-[#854d0e]" /> Quando Vale Muito a Pena
              </h3>
              <ul className="space-y-2 text-gray-800 text-sm list-disc list-inside">
                <li>Montagem de móveis novos, prateleiras, nichos e painéis em casa.</li>
                <li>Manutenção recorrente de dobradiças, puxadores, tomadas e decks.</li>
                <li>Projetos frequentes em madeira, MDF ou drywall que pedem torque dosado.</li>
                <li>Economia rápida ao evitar contratar montadores para tarefas simples.</li>
              </ul>
            </div>

            <div className="bg-red-50 p-6 rounded-2xl border border-red-200">
              <h3 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
                <AlertTriangle size={20} className="text-red-600" /> Quando NÃO Compensa
              </h3>
              <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                <li>Uso raríssimo de um ou dois parafusos por ano (melhor chave manual).</li>
                <li>Demanda exclusiva de furos largos em lajes e concreto maciço pesado.</li>
                <li>Bateria parada por meses sem recarga periódica degradando as células.</li>
                <li>Orçamento apertado quando uma furadeira com fio resolve furos urgentes.</li>
              </ul>
            </div>
          </div>

          <h3 className="text-2xl font-bold text-[#1a1a1a] mb-4">
            Tabela Rápida Para Decidir Pela Sua Rotina
          </h3>
          <p className="mb-6 leading-relaxed text-gray-700 text-base">
            Identifique abaixo qual situação descreve melhor o serviço que você enfrenta com maior frequência em casa ou na oficina.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="bg-[#1a1a1a] text-white">
                <tr>
                  <th className="p-3.5 font-bold">Cenário de Uso</th>
                  <th className="p-3.5 font-bold">Equipamento Indicado</th>
                  <th className="p-3.5 font-bold">Razão Técnica</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-gray-700">
                {decisionRows.map((row) => (
                  <tr key={row.scenario} className="hover:bg-gray-50 transition-colors">
                    <td className="p-3.5 font-semibold text-[#1a1a1a]">{row.scenario}</td>
                    <td className="p-3.5 text-[#713f12] font-medium">{row.tool}</td>
                    <td className="p-3.5">{row.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. CHECKLIST: COMO ESCOLHER O KIT IDEAL */}
        <section className="mb-12 bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-[#FFD700] text-[#1a1a1a] p-2.5 rounded-xl shrink-0">
              <Wrench size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-[#1a1a1a] uppercase tracking-tight">
                Como Escolher o Equipamento ou Kit Ideal: O Que Analisar
              </h2>
              <p className="text-sm text-gray-600 mt-1 mb-1">
                Observe estes quatro pilares técnicos antes de fechar a compra para não gastar duas vezes:
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">1. Finalidade Real de Uso</span>
                <span className="text-xs text-gray-600">Móveis e MDF pedem embreagem precisa; parede rígida exige modo impacto dedicado.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">2. Fonte de Alimentação</span>
                <span className="text-xs text-gray-600">Bateria Li-ion oferece mobilidade sem cabos; modelo com fio entrega torque contínuo barato.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">3. Torque e Duas Marchas</span>
                <span className="text-xs text-gray-600">Marcha lenta (1) controla o aperto sem espanar; marcha rápida (2) agiliza brocas finas.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">4. Economia e Organização do Kit</span>
                <span className="text-xs text-gray-600">Conjuntos com maleta rígida e duas baterias evitam gastos avulsos futuros.</span>
              </div>
            </div>
          </div>
        </section>

        {/* 5. BANNER DO MEIO */}
        <div className="my-12 flex justify-center">
          <BannerDoMeio />
        </div>

        {/* 6. ANÁLISE DOS CONCORRENTES E KITS */}
        <div className="space-y-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Parafusadeira, Furadeira de Impacto ou Kit: Qual Vence Para Você?
          </h2>

          {analysisBlocks.map((block) => (
            <section key={block.number} className="space-y-4">
              <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                  {block.number}
                </span>
                {block.title}
              </h3>
              <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
                {block.paragraphs.map((paragraph, index) => (
                  <p key={index} className="mb-4 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
                {block.linkNote && (
                  <p className="mb-4 leading-relaxed">
                    {block.linkNote.prefix}
                    <a
                      href={block.linkNote.href}
                      className="text-[#854d0e] font-semibold hover:underline"
                    >
                      {block.linkNote.anchor}
                    </a>
                    {block.linkNote.suffix}
                  </p>
                )}
              </div>

              {block.image && (
                <div className="w-full flex justify-center my-6">
                  <img
                    src={block.image.src}
                    alt={block.image.alt}
                    title={block.image.title}
                    width={800}
                    height={533}
                    className="rounded-2xl shadow-sm border border-gray-100 max-w-full h-auto object-cover"
                    loading="lazy"
                  />
                </div>
              )}
            </section>
          ))}
        </div>

        {/* 7. BOX DE ALERTA DE USO */}
        <section className="mt-14 bg-amber-50 border-l-4 border-amber-500 p-6 sm:p-8 rounded-r-2xl shadow-sm">
          <div className="flex items-start gap-4">
            <div className="text-amber-600 shrink-0 mt-1">
              <ShieldAlert size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-amber-900 mb-3 uppercase tracking-wide">
                Cuidado Para Não Queimar o Motor Com a Máquina Errada
              </h3>
              <div className="space-y-3 text-sm text-amber-950 font-medium">
                <p className="mb-3 leading-relaxed">
                  Nunca force uma parafusadeira leve sem função impacto tentando abrir furos de bucha em vigas ou paredes de concreto maciço.
                </p>
                <p className="mb-3 leading-relaxed">
                  Da mesma forma, evitar usar uma furadeira com fio sem embreagem em móveis planejados protege os painéis de MDF contra parafusos atravessados.
                </p>
                <p className="leading-relaxed">
                  Respeitar o limite mecânico de cada categoria mantém a temperatura interna segura e prolonga a vida das engrenagens por muitos anos.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. PERGUNTAS FREQUENTES */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">
            Perguntas Frequentes Antes de Comprar
          </h2>

          <div className="space-y-4">
            {faqItems.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm transition-all"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-5 text-left font-bold text-gray-900 flex justify-between items-center gap-4 hover:bg-gray-50 transition-colors"
                  >
                    <span className="text-base sm:text-lg">{faq.question}</span>
                    <span className="text-[#854d0e] shrink-0">
                      {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </span>
                  </button>

                  {openFaq === index && (
                    <div className="px-6 pb-6 pt-2 text-gray-700 text-sm leading-relaxed border-t border-gray-100 bg-gray-50/50 space-y-3">
                      {faq.paragraphs.map((p, pIndex) => {
                        if (index === 2 && pIndex === 1) {
                          return (
                            <p key={pIndex} className="mb-3 leading-relaxed">
                              Veja o comparativo completo de{' '}
                              <a
                                href="/qual-melhor-compra-parafusadeira-a-bateria-ou-a-eletrica/"
                                className="text-[#854d0e] font-semibold hover:underline"
                              >
                                parafusadeira a bateria ou elétrica
                              </a>
                              {' '}antes de fechar o pedido.
                            </p>
                          );
                        }
                        return (
                          <p key={pIndex} className="mb-3 leading-relaxed">
                            {p}
                          </p>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* 9. CONCLUSÃO EM BOX ESCURO */}
        <section className="mt-16 pt-12 border-t-4 border-[#FFD700]">
          <div className="bg-[#1a1a1a] p-8 sm:p-12 rounded-3xl text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-yellow-300 via-[#FFD700] to-amber-500" />

            <h2 className="text-2xl sm:text-3xl font-black text-white mb-6 uppercase tracking-tight">
              Veredito Final: Qual Ferramenta Levar Para Casa?
            </h2>

            <div className="prose prose-lg text-gray-300 max-w-none mx-auto font-medium space-y-4 text-sm sm:text-base">
              <p className="mb-4 leading-relaxed">
                Vale muito a pena comprar parafusadeira quando a sua rotina envolve montar móveis, instalar suportes leves e resolver pequenos consertos com agilidade e controle.
              </p>
              <p className="mb-4 leading-relaxed">
                Se você quer apenas uma máquina versátil para tudo dentro de casa, a furadeira parafusadeira a bateria com modo impacto resolve 90% das tarefas sem ocupar espaço.
              </p>
              <p className="leading-relaxed">
                Já se o seu foco frequente for furos pesados em paredes de concreto com orçamento enxuto, comece pela furadeira de impacto com fio e deixe a parafusadeira para a segunda compra.
              </p>
            </div>
          </div>
        </section>

        {/* 10. DICA DE OURO DA OFICINA */}
        <div className="mt-12 bg-yellow-50 border-l-4 border-[#FFD700] p-6 sm:p-8 rounded-r-2xl shadow-sm flex flex-col sm:flex-row gap-5 items-start">
          <div className="bg-yellow-100 p-3 rounded-full text-[#854d0e] shrink-0 hidden sm:block">
            <Lightbulb size={32} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#713f12] mb-2">
              Dica de Ouro da Oficina
            </h3>
            <div className="space-y-3 text-gray-800 text-sm leading-relaxed">
              <p className="mb-3 leading-relaxed">
                Se optar por uma furadeira parafusadeira a bateria para usar eventualmente ao longo do ano, dê preferência a modelos com bateria de íon-lítio e evite deixá-la zerada por meses.
              </p>
              <p className="leading-relaxed">
                Manter cerca de meia carga no pack e testar um giro rápido a cada dois meses conserva o investimento pronto por muitos anos mesmo em uso doméstico espaçado.
              </p>
            </div>
          </div>
        </div>
      </div>

      <ExitIntentPopup />
    </div>
  );
};

export default ValeAPenaComprarParafusadeira;
