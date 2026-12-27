import React, { useState } from 'react';
import { BunnerDoMeio as BannerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface ToolCompareRow {
  criterion: string;
  impactWrench: string;
  screwdriver: string;
  benchResult: string;
}

const toolCompareRows: ToolCompareRow[] = [
  {
    criterion: 'Mecanismo de transmissão',
    impactWrench: 'Martelo rotacional e bigorna aplicados em pulsos de impacto',
    screwdriver: 'Engrenagem direta contínua controlada por anel de embreagem',
    benchResult: 'Força bruta sem torcer o punho vs. aperto dosado para acabamento fino',
  },
  {
    criterion: 'Encaixe frontal',
    impactWrench: 'Ponta quadrada maciça (1/2", 3/8" ou 3/4") para soquetes',
    screwdriver: 'Mandril de aperto rápido ou sextavado 1/4" para bits e brocas',
    benchResult: 'Porcas e parafusos sextavados grandes vs. fendas PH, PZ e furos leves',
  },
  {
    criterion: 'Pressão do operador',
    impactWrench: 'Mínima: o mecanismo interno absorve o tranco contra a porca',
    screwdriver: 'Firme no eixo para manter o bit assentado na cabeça do parafuso',
    benchResult: 'Menor esforço em parafusos travados vs. controle preciso do avanço',
  },
  {
    criterion: 'Controle de parada',
    impactWrench: 'Sem embreagem mecânica fina; força máxima pelo gatilho',
    screwdriver: 'Limita o torque automaticamente ao atingir a resistência ajustada',
    benchResult: 'Ideal para aço e suspensão vs. indispensável em MDF e dobradiças',
  },
];

const comparisonBlocks = [
  {
    number: 1,
    title: 'O que é chave de impacto e onde ela se destaca',
    paragraphs: [
      'A chave de impacto é uma ferramenta projetada para soltar e apertar porcas, prisioneiros e parafusos estruturais onde a força manual ou uma parafusadeira comum já teriam travado.',
      'Em vez de girar apenas por torque contínuo do motor, ela acumula energia cinética e aplica golpes rotacionais rápidos sobre o fixador.',
      'Essa característica torna o equipamento dominante em oficinas mecânicas, troca de rodas automotivas, estruturas metálicas, andaimes e fixação de dormentes pesados.',
    ],
  },
  {
    number: 2,
    title: 'O que é parafusadeira e por que ela entrega precisão',
    paragraphs: [
      'A parafusadeira foi desenvolvida para conduzir parafusos e fazer furos leves com rotação linear e limite de força ajustável no anel frontal.',
      'Quando o parafuso encosta totalmente na madeira ou no MDF, a embreagem mecânica desacopla com estalos rápidos para impedir que a cabeça afunde ou espanar a fenda.',
      'Para entender os diferentes níveis dessa regulagem, vale revisar nosso guia prático sobre qual o melhor torque para parafusadeira.',
    ],
    linkNote: {
      href: '/qual-o-melhor-torque-para-parafusadeira/',
      prefix: 'Quer acertar o nível da embreagem em cada material? Confira o guia de ',
      anchor: 'torque para parafusadeira',
      suffix: '.',
    },
  },
  {
    number: 3,
    title: 'Pressão, usabilidade e diferença no esforço físico',
    paragraphs: [
      'Na chave de impacto, os pulsos internos empurram o parafuso em rajadas curtas, evitando que o corpo da máquina gire contra o seu pulso quando encontra resistência alta.',
      'Já na parafusadeira tradicional, o operador precisa aplicar pressão constante no eixo traseiro para impedir que o bit salte da fenda ao vencer a madeira.',
      'Em compensação, a parafusadeira é mais leve e equilibrada para repetições rápidas de montagem em móveis, onde segurar uma chave de impacto pesada causaria fadiga precoce.',
    ],
  },
  {
    number: 4,
    title: 'Como funciona o mecanismo interno de cada máquina',
    paragraphs: [
      'Na transmissão da parafusadeira, o motor gira diretamente as engrenagens planetárias acopladas ao mandril de forma contínua e progressiva.',
      'Na chave de impacto, quando o fixador oferece resistência, uma mola comprime e arremessa o martelo giratório contra a bigorna dezenas de vezes por segundo.',
      'Cada impacto gera um pico momentâneo de torque muito alto sem exigir motor gigantesco e sem transferir o contragolpe para as mãos de quem opera.',
    ],
    image: {
      src: '/images/blog/1/Melhor chave de impacto.webp',
      alt: 'Chave de impacto a bateria comparada em detalhes para apertos estruturais pesados',
      title: 'Mecanismo e aplicação da chave de impacto',
    },
  },
  {
    number: 5,
    title: 'Quando usar cada ferramenta e por que ter as duas na oficina',
    paragraphs: [
      'Use a parafusadeira em móveis planejados, chapas finas de MDF, instalações elétricas residenciais, dobradiças e perfurações precisas com brocas cilíndricas.',
      'Recorra à chave de impacto para parafusos franceses grossos, pergolados de madeira maciça, estruturas metálicas, pneus automotivos e porcas oxidadas.',
      'Também existe uma terceira categoria intermediária que vale conhecer no texto sobre o que é parafusadeira de impacto, equipada com encaixe sextavado rápido de 1/4 de polegada para carpintaria.',
    ],
    linkNote: {
      href: '/o-que-e-parafusadeira-de-impacto/',
      prefix: 'Ainda confunde chave de impacto quadrada com parafusadeira de impacto sextavada? Veja ',
      anchor: 'o que é parafusadeira de impacto',
      suffix: ' e compare o encaixe.',
    },
  },
];

const faqItems: { question: string; paragraphs: React.ReactNode[] }[] = [
  {
    question: 'Posso usar uma chave de impacto para montar móveis em MDF ou guarda-roupas?',
    paragraphs: [
      'Não é indicado, porque a falta de embreagem graduada e o impacto brusco do martelo podem rachar o painel, arrancar a fita de borda ou torcer parafusos finos.',
      'Em marcenaria leve e montagem residencial, use sempre uma parafusadeira tradicional com limitador de torque baixo.',
    ],
  },
  {
    question: 'Chave de impacto serve para furar parede de alvenaria com broca comum?',
    paragraphs: [
      'Não, o impacto da chave é tangencial (no sentido de rotação para girar porcas), totalmente diferente do impacto axial de vai-e-vem usado para quebrar tijolo ou concreto.',
      'Para furar parede com firmeza, escolha uma furadeira ou parafusadeira com função martelete e mandril de três castanhas.',
    ],
  },
  {
    question: 'Qual a diferença entre chave de impacto de 1/2" e parafusadeira de impacto de 1/4"?',
    paragraphs: [
      'A chave de impacto de 1/2 polegada usa pino quadrado para acoplar soquetes de mecânica e trabalha com torques bem mais altos para porcas e parafusos estruturais.',
      'Já a parafusadeira de impacto (impact driver) usa encaixe sextavado rápido de 1/4" focado em bits para cravar parafusos longos em madeira.',
    ],
  },
  {
    question: 'Qual das duas ferramentas vale mais a pena comprar primeiro?',
    paragraphs: [
      'Para a grande maioria dos reparos domésticos, reformas e montagens, a parafusadeira (ou furadeira/parafusadeira) é muito mais versátil como primeira compra.',
      'Você pode comparar os principais modelos de alta força disponíveis hoje na nossa seleção das melhores parafusadeiras de impacto.',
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

export const QualADiferencaEntreChaveDeImpactoEParafusadeira: React.FC = () => {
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
            src="/images/blog/1/a-chave-de-impacto-e-sempre-a-melhor-opcao.webp"
            alt="Comparativo visual entre chave de impacto e parafusadeira elétrica sobre bancada"
            title="Chave de Impacto ou Parafusadeira: Diferenças Reais"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-25 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black mb-6 leading-tight uppercase tracking-tighter">
            Chave de Impacto ou Parafusadeira:
            <span className="block text-[#FFD700] mt-1">Qual Usar em Cada Serviço</span>
          </h1>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-gray-300 text-sm">
            <div className="flex items-center gap-2">
              <span>Por</span>
              <a
                href="/author/andre-carvalho/"
                className="flex items-center gap-3 hover:text-[#FFD700] transition-colors font-bold group bg-white/5 pr-4 rounded-full border border-white/10"
              >
                <img
                  src="/images/autores/andre-carvalho-small.webp"
                  alt=""
                  aria-hidden="true"
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full border-2 border-[#FFD700] group-hover:scale-105 transition-transform"
                />
                <span>André Carvalho</span>
              </a>
            </div>
            <span className="hidden sm:inline text-gray-500">•</span>
            <span className="text-gray-400">Especialista em Ferramentas</span>
          </div>
        </div>
      </div>

      {/* Conteúdo Centralizado */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 2. INTRODUÇÃO DIDÁTICA */}
        <section className="space-y-4 prose prose-lg max-w-none text-gray-700 mb-12">
          <p className="lead text-xl md:text-2xl font-medium text-gray-800 border-l-4 border-[#FFD700] pl-6 py-2 mb-5 leading-relaxed">
            Embora pareçam irmãs na maleta, a chave de impacto e a parafusadeira aplicam força de jeitos opostos e atendem serviços completamente diferentes.
          </p>
          <p className="mb-5 leading-relaxed">
            Saber exatamente qual a diferença entre chave de impacto e parafusadeira evita que você quebre parafusos finos, rache chapas de MDF ou force o motor em porcas travadas.
          </p>
          <p className="mb-5 leading-relaxed">
            Enquanto uma entrega pulsos rotacionais de alta potência para vencer ferrugem e estruturas pesadas, a outra dosa o giro com precisão para garantir acabamento limpo.
          </p>

          <div className="w-full flex justify-center my-8">
            <img
              src="/images/blog/1/a-chave-de-impacto-e-sempre-a-melhor-opcao.webp"
              alt="Chave de impacto e parafusadeira posicionadas lado a lado para análise técnica de torque e encaixe"
              title="Diferença prática entre chave de impacto e parafusadeira"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-100 max-w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
        </section>

        {/* 3. TABELA COMPARATIVA TÉCNICA */}
        <section className="mb-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Comparativo Direto: Chave de Impacto vs. Parafusadeira
          </h2>
          <p className="mb-6 leading-relaxed text-gray-700 text-base sm:text-lg">
            Veja no quadro abaixo como o mecanismo interno, o bico de encaixe e o controle de parada mudam o comportamento de cada máquina na bancada.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="bg-[#1a1a1a] text-white">
                <tr>
                  <th className="p-3.5 font-bold">Critério Mecânico</th>
                  <th className="p-3.5 font-bold">Chave de Impacto</th>
                  <th className="p-3.5 font-bold">Parafusadeira</th>
                  <th className="p-3.5 font-bold">Resultado no Material</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-gray-700">
                {toolCompareRows.map((row) => (
                  <tr key={row.criterion} className="hover:bg-gray-50 transition-colors">
                    <td className="p-3.5 font-semibold text-[#1a1a1a]">{row.criterion}</td>
                    <td className="p-3.5">{row.impactWrench}</td>
                    <td className="p-3.5">{row.screwdriver}</td>
                    <td className="p-3.5 text-[#713f12] font-medium">{row.benchResult}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. CHECKLIST DE IDENTIFICAÇÃO */}
        <section className="mb-12 bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-[#FFD700] text-[#1a1a1a] p-2.5 rounded-xl shrink-0">
              <Wrench size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-[#1a1a1a] uppercase tracking-tight">
                Como Diferenciar em Segundos Antes de Trabalhar
              </h2>
              <p className="text-sm text-gray-600 mt-1 mb-1">
                Observe quatro detalhes externos rápidos para não confundir as funções na oficina:
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Pino Quadrado vs. Mandril</span>
                <span className="text-xs text-gray-600">Chaves de impacto usam encaixe quadrado fixo de 1/2&quot;; parafusadeiras trazem mandril de garras.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Presença do Anel Numerado</span>
                <span className="text-xs text-gray-600">Apenas a parafusadeira possui colar seletor numerado para limitar a força da embreagem.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Som de Martelo Tangencial</span>
                <span className="text-xs text-gray-600">Quando encontra resistência alta, a chave de impacto emite batidas rápidas de bigorna.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Acessórios Exigidos</span>
                <span className="text-xs text-gray-600">Chaves de impacto pedem soquetes pretos de aço reforçado; parafusadeiras aceitam bits e brocas.</span>
              </div>
            </div>
          </div>
        </section>

        {/* 5. BANNER DO MEIO */}
        <div className="my-12 flex justify-center">
          <BannerDoMeio />
        </div>

        {/* 6. ANÁLISE TÉCNICA EM 5 BLOCOS */}
        <div className="space-y-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Mecânica, Pressão e Cenários Práticos de Uso
          </h2>

          {comparisonBlocks.map((block) => (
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

        {/* 7. BOX DE ALERTA DE SEGURANÇA */}
        <section className="mt-14 bg-amber-50 border-l-4 border-amber-500 p-6 sm:p-8 rounded-r-2xl shadow-sm">
          <div className="flex items-start gap-4">
            <div className="text-amber-600 shrink-0 mt-1">
              <ShieldAlert size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-amber-900 mb-3 uppercase tracking-wide">
                Alerta Sobre Soquetes e Bits Sob Impacto
              </h3>
              <div className="space-y-3 text-sm text-amber-950 font-medium">
                <p className="mb-3 leading-relaxed">
                  Nunca encaixe soquetes cromados de catraca manual nem pontas de aço comum em ferramentas de impacto rotacional, pois o metal duro pode rachar e lançar estilhaços.
                </p>
                <p className="mb-3 leading-relaxed">
                  Para qualquer ferramenta com mecanismo de martelo, utilize sempre soquetes pretos de Cromo-Molibdênio e confira nossa lista de{' '}
                  <a
                    href="/melhor-bits-para-parafusadeira/"
                    className="text-[#854d0e] font-semibold hover:underline"
                  >
                    melhores bits para parafusadeira
                  </a>
                  {' '}próprios para absorver trancos.
                </p>
                <p className="leading-relaxed">
                  Use óculos de proteção em qualquer operação com impacto ou ao soltar porcas antigas com sinais de oxidação pesada.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. ERROS COMUNS VS ESCOLHA CERTA */}
        <section className="mt-14">
          <h2 className="text-2xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Erros Comuns ao Trocar Uma Ferramenta Pela Outra
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-red-50 p-6 rounded-2xl border border-red-200">
              <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
                <AlertTriangle size={20} className="text-red-600" /> O que NÃO Fazer
              </h4>
              <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                <li>Apertar dobradiças de móveis ou puxadores em MDF com chave de impacto.</li>
                <li>Tentar soltar porca de roda travada forçando o mandril de uma parafusadeira 12V.</li>
                <li>Adaptar brocas cilíndricas em chave de impacto esperando perfurar concreto.</li>
                <li>Segurar o parafuso com a mão livre enquanto o martelo interno começa a bater.</li>
              </ul>
            </div>

            <div className="bg-yellow-50 p-6 rounded-2xl border border-[#FFD700]/50">
              <h4 className="font-bold text-[#713f12] mb-3 flex items-center gap-2 text-base">
                <Check size={20} className="text-[#854d0e]" /> Prática Recomendada
              </h4>
              <ul className="space-y-2 text-gray-800 text-sm list-disc list-inside">
                <li>Usar a parafusadeira com controle de torque para móveis, drywall e madeira leve.</li>
                <li>Reservar a chave de impacto para porcas automotivas, flanges e estruturas de aço.</li>
                <li>Encostar primeiro as roscas manualmente para evitar que entrem tortas no aperto forte.</li>
                <li>Combinar as duas máquinas quando o projeto envolve estrutura grossa e acabamento fino.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 9. PERGUNTAS FREQUENTES */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">
            Perguntas Frequentes Sobre Chave de Impacto e Parafusadeira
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
                        if (index === 3 && pIndex === 1) {
                          return (
                            <p key={pIndex} className="mb-3 leading-relaxed">
                              Você pode comparar modelos profissionais de alta força disponíveis hoje na nossa seleção das{' '}
                              <a
                                href="/melhor-parafusadeira-de-impacto/"
                                className="text-[#854d0e] font-semibold hover:underline"
                              >
                                melhores parafusadeiras de impacto
                              </a>
                              .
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

        {/* 10. CONSIDERAÇÕES FINAIS */}
        <section className="mt-16 pt-12 border-t-4 border-[#FFD700]">
          <div className="bg-[#1a1a1a] p-8 sm:p-12 rounded-3xl text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-yellow-300 via-[#FFD700] to-amber-500" />

            <h2 className="text-2xl sm:text-3xl font-black text-white mb-6 uppercase tracking-tight">
              A Ferramenta Certa Para Cada Etapa do Trabalho
            </h2>

            <div className="prose prose-lg text-gray-300 max-w-none mx-auto font-medium space-y-4 text-sm sm:text-base">
              <p className="mb-4 leading-relaxed">
                Separar o controle cirúrgico da parafusadeira da força tangencial da chave de impacto protege seus materiais contra espanamentos e preserva os motores internos.
              </p>
              <p className="mb-4 leading-relaxed">
                Para montagens residenciais, madeira e chapas delicadas, o limitador de embreagem garante precisão milimétrica sem marcar a superfície.
              </p>
              <p className="leading-relaxed">
                Sempre que precisar vencer parafusos estruturais longos ou porcas automotivas travadas, ter uma chave de impacto dedicada resolve o serviço em segundos sem esforço no punho.
              </p>
            </div>
          </div>
        </section>

        {/* 11. DICA DO ESPECIALISTA */}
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
                Mesmo ao usar uma chave de impacto potente para apertar parafusos automotivos ou flanges críticos, finalize sempre o aperto final com torquímetro manual.
              </p>
              <p className="leading-relaxed">
                O impacto agiliza a entrada e a retirada das porcas, mas apenas o torquímetro garante o aperto exato dentro da especificação da peça sem estirar a rosca.
              </p>
            </div>
          </div>
        </div>
      </div>

      <ExitIntentPopup />
    </div>
  );
};

export default QualADiferencaEntreChaveDeImpactoEParafusadeira;
