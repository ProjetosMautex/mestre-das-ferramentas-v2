import React, { useState } from 'react';
import { BunnerDoMeio as BannerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface BitSpecRow {
  criterion: string;
  shortBit: string;
  longTip: string;
  bestScenario: string;
}

const bitSpecRows: BitSpecRow[] = [
  {
    criterion: 'Comprimento comum',
    shortBit: '25 mm (curto e compacto)',
    longTip: '50 mm a 300 mm (alcance estendido)',
    bestScenario: 'Bit em suporte curto; ponteira em furos profundos',
  },
  {
    criterion: 'Padrão de encaixe',
    shortBit: 'Tipo C (sextavado 1/4" simples)',
    longTip: 'Tipo E (sextavado 1/4" com ranhura de trava)',
    bestScenario: 'Troca rápida com adaptador vs. travamento direto sem folga',
  },
  {
    criterion: 'Estabilidade sob carga',
    shortBit: 'Depende do porta-bits magnético usado',
    longTip: 'Engate firme diretamente no mandril ou engate rápido',
    bestScenario: 'Móveis e reparos diários vs. carpintaria e parafusos longos',
  },
  {
    criterion: 'Opções imantadas',
    shortBit: 'Depende de adaptador ou imantador externo',
    longTip: 'Frequentemente já traz ponta magnetizada de fábrica',
    bestScenario: 'Fixação em cantos altos com apenas uma mão livre',
  },
];

const detailBlocks = [
  {
    number: 1,
    title: 'Ponteiras e Bits: Entenda suas 3 Diferenças Básicas',
    paragraphs: [
      'Em formato e tamanho, os bits convencionais têm 25 mm de comprimento para encaixe curto em adaptadores magnéticos, enquanto as ponteiras chegam a 50 mm, 150 mm ou 300 mm para alcançar cavidades fundas sem a carcaça bater no móvel.',
      'Na aplicação prática, os bits oferecem versatilidade compacta em montagens rápidas e as ponteiras garantem alinhamento estável quando você precisa vencer ressaltos, perfis metálicos ou vigas.',
      'Em variedade e compatibilidade, ambos abrangem fendas como Phillips, Fenda, Pozidriv, Torx e Allen, mudando principalmente o padrão traseiro de retenção (tipo C ou tipo E).',
    ],
  },
  {
    number: 2,
    title: 'Encaixe Tipo "C": Agilidade Para Trocas Rápidas',
    paragraphs: [
      'O padrão C traz uma haste hexagonal curta de 1/4 de polegada sem rebaixo traseiro, criada para encaixar em adaptadores magnéticos e chaves manuais intercambiáveis.',
      'Sua maior vantagem é a troca imediata de formatos em segundos durante manutenções residenciais ou montagens que alternam vários tipos de parafuso.',
      'Por depender da pressão da mola ou do ímã do porta-bits, peças de aço mole criam folga lateral rápido e espanam o encaixe; priorize ligas endurecidas com bom tratamento térmico.',
    ],
  },
  {
    number: 3,
    title: 'Encaixe Tipo "E": Retenção Mecânica Sem Folga',
    paragraphs: [
      'Diferente do encaixe liso tipo C, o padrão E possui uma haste mais longa com ranhura fresada na base para travar diretamente dentro de colares de engate rápido ou mandris.',
      'Essa trava mecânica impede que a ponteira caia ou escape ao puxar a ferramenta de volta em madeiras densas ou parafusadeiras de alto torque.',
      'É o padrão indispensável para máquinas equipadas com engate rápido sextavado de 1/4 de polegada.',
    ],
    linkNote: {
      href: '/o-que-e-parafusadeira-de-impacto/',
      prefix: 'Quer entender por que máquinas de engate rápido exigem retenção por ranhura? Leia ',
      anchor: 'o que é parafusadeira de impacto',
      suffix: '.',
    },
  },
  {
    number: 4,
    title: 'Bits e Ponteiras Com Ímã na Prática',
    paragraphs: [
      'Bits e ponteiras imantados seguram o parafuso na ponta sem precisar equilibrar o fixador com a outra mão enquanto você aciona o gatilho.',
      'Em instalações no alto de escadas, dentro de armários fundos ou em chapas verticais, a retenção magnética impede quedas repetidas e evita arranhar acabamentos delicados.',
      'Versões equipadas com colar ou núcleo magnético de neodímio entregam força de fixação bem superior a ponteiras levemente magnetizadas por contato simples.',
    ],
    image: {
      src: '/images/blog/melhor-parafusadeira-custo-beneficio/Como-funcionam-os-Bits.webp',
      alt: 'Comparativo de bits curtos e ponteiras imantadas com encaixe hexagonal para parafusadeira',
      title: 'Como funcionam os bits e ponteiras imantadas',
    },
  },
  {
    number: 5,
    title: 'Como Selecionar Jogos Duráveis Para Sua Caixa de Ferramentas',
    paragraphs: [
      'Evite estojos genéricos de aço frágil que torcem as asas logo na primeira dezena de parafusos em MDF ou madeira maciça.',
      'Verifique se a liga é S2 ou Cromo-Molibdênio e se o estojo reúne os calibres mais usados no Brasil, como PH1, PH2, PZ2, Torx T20 e T25.',
      'Confira modelos já testados de alta resistência na lista atualizada de opções para equipar sua bancada.',
    ],
    linkNote: {
      href: '/melhor-bits-para-parafusadeira/',
      prefix: 'Compare os kits mais resistentes do mercado na seleção dos ',
      anchor: 'melhores bits para parafusadeira',
      suffix: '.',
    },
  },
];

const faqItems: { question: string; paragraphs: React.ReactNode[] }[] = [
  {
    question: 'Um bit curto tipo C encaixa direto em parafusadeira com engate rápido tipo E?',
    paragraphs: [
      'Não direto sem adaptador, porque o bit de 25 mm é curto demais para ultrapassar o colar frontal e não tem a ranhura traseira de travamento.',
      'Nesse caso, basta prender um extensor magnético tipo E no engate rápido e encaixar os bits tipo C na ponta do extensor.',
    ],
  },
  {
    question: 'Qual a diferença entre um bit Phillips (PH2) e um Pozidriv (PZ2)?',
    paragraphs: [
      'Embora ambos tenham formato em cruz, o Pozidriv traz quatro nervuras extras em ângulo diagonal de 45 graus para encaixar em parafusos europeus e ferragens modernas de móveis.',
      'Usar PH2 em parafuso PZ2 (ou o contrário) gera folga lateral imediata e espana a cabeça logo que encontra resistência.',
    ],
  },
  {
    question: 'Como saber a hora de descartar um bit gasto?',
    paragraphs: [
      'Observe as aletas na ponta sob luz direta: se estiverem arredondadas, torcidas ou lascadas e o parafuso patinar mesmo com pressão reta no eixo, substitua imediatamente.',
      'Continuar usando ponteira gasta destrói dezenas de parafusos novos e obriga a gastar tempo tentando extrair peças presas.',
    ],
  },
  {
    question: 'O que fazer se o bit gasto já espanou a cabeça do parafuso na madeira?',
    paragraphs: [
      'Pare de girar na hora para não alisar ainda mais o metal da fenda e troque por uma ponteira nova firme ou utilize elástico largo de borracha para ganhar atrito.',
      'Veja todas as técnicas seguras para resolver o problema sem estragar a peça no nosso tutorial.',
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

export const OQueEBitsDeParafusadeira: React.FC = () => {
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
            src="/images/blog/melhor-parafusadeira-custo-beneficio/o-que-e-bits-de-parafusadeira.webp"
            alt="Seleção de bits e ponteiras hexagonais de aço para parafusadeira"
            title="Bits de Parafusadeira: Tipos e Encaixes"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-25 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black mb-6 leading-tight uppercase tracking-tighter">
            Bits de Parafusadeira na Prática:
            <span className="block text-[#FFD700] mt-1">Tipos, Encaixes e Como Escolher</span>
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
            Mesmo a melhor parafusadeira espana parafusos e marca móveis de MDF quando você encaixa uma ponteira com medida errada ou aço mole no mandril.
          </p>
          <p className="mb-5 leading-relaxed">
            Entender o que são bits de parafusadeira, como eles transferem o torque do motor e qual encaixe usar evita quebras rápidas e retrabalhos na oficina.
          </p>
          <p className="mb-5 leading-relaxed">
            Diferenciar corretamente bits curtos tipo C, ponteiras longas tipo E e versões imantadas transforma uma única máquina em um conjunto completo de fixação.
          </p>

          <div className="w-full flex justify-center my-8">
            <img
              src="/images/blog/melhor-parafusadeira-custo-beneficio/o-que-e-bits-de-parafusadeira.webp"
              alt="Bits e ponteiras organizados para diferentes cabeças de parafusos na bancada"
              title="Bits para parafusadeira em diferentes formatos"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-100 max-w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
        </section>

        {/* 3. O QUE SÃO, PARA QUE SERVEM, COMO FUNCIONAM + TABELA */}
        <section className="mb-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            O Que São Bits, Para Que Servem e Como Funcionam
          </h2>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none mb-8">
            <p className="mb-4 leading-relaxed">
              Bits são pontas metálicas intercambiáveis de aço temperado que fazem o contato direto entre o mandril ou suporte magnético da parafusadeira e a cabeça do parafuso.
            </p>
            <p className="mb-4 leading-relaxed">
              Eles servem para conduzir e remover fixadores variados — como fenda simples, Phillips, Pozidriv, Torx e sextavado Allen — convertendo o giro da máquina em aperto firme sem esforço manual.
            </p>
            <p className="mb-4 leading-relaxed">
              Ao acionar o gatilho com o acoplamento alinhado, o suporte transmite integralmente a rotação controlada pela embreagem até o parafuso assentar sem escorregões.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="bg-[#1a1a1a] text-white">
                <tr>
                  <th className="p-3.5 font-bold">Característica</th>
                  <th className="p-3.5 font-bold">Bits Curtos (Padrão C)</th>
                  <th className="p-3.5 font-bold">Ponteiras Longas (Padrão E)</th>
                  <th className="p-3.5 font-bold">Melhor Cenário</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-gray-700">
                {bitSpecRows.map((row) => (
                  <tr key={row.criterion} className="hover:bg-gray-50 transition-colors">
                    <td className="p-3.5 font-semibold text-[#1a1a1a]">{row.criterion}</td>
                    <td className="p-3.5">{row.shortBit}</td>
                    <td className="p-3.5">{row.longTip}</td>
                    <td className="p-3.5 text-[#713f12] font-medium">{row.bestScenario}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. CHECKLIST DE SELEÇÃO NA BANCADA */}
        <section className="mb-12 bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-[#FFD700] text-[#1a1a1a] p-2.5 rounded-xl shrink-0">
              <Wrench size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-[#1a1a1a] uppercase tracking-tight">
                O Que Conferir Antes de Escolher Cada Bit na Caixa
              </h2>
              <p className="text-sm text-gray-600 mt-1 mb-1">
                Observe estes quatro critérios para evitar fendas destruídas e troca prematura de acessórios:{' '}
                <a
                  href="/como-saber-qual-bit-usar-para-cada-parafuso/"
                  className="text-[#854d0e] font-semibold hover:underline"
                >
                  saiba qual bit usar para cada parafuso
                </a>
                .
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Perfil e Calibre Exatos</span>
                <span className="text-xs text-gray-600">PH2, PZ2 ou T20 devem encaixar justo na cabeça sem jogo antes mesmo de ligar.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Tamanho Curto ou Longo</span>
                <span className="text-xs text-gray-600">25 mm para uso ágil com porta-bits; 50–150 mm para locais fundos de armários.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Tipo de Haste (C ou E)</span>
                <span className="text-xs text-gray-600">Tipo C vai no adaptador magnético; tipo E trava direto em engate rápido.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Liga de Aço e Ímã</span>
                <span className="text-xs text-gray-600">Aço S2 ou Cr-Mo dura muito mais; ímãs de neodímio evitam quedas no alto.</span>
              </div>
            </div>
          </div>
        </section>

        {/* 5. BANNER DO MEIO */}
        <div className="my-12 flex justify-center">
          <BannerDoMeio />
        </div>

        {/* 6. BLOCOS TÉCNICOS NUMERADOS */}
        <div className="space-y-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Encaixes, Diferenças Práticas e Ímãs em Detalhe
          </h2>

          {detailBlocks.map((block) => (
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

        {/* 7. BOX DE ALERTA TÉCNICO */}
        <section className="mt-14 bg-amber-50 border-l-4 border-amber-500 p-6 sm:p-8 rounded-r-2xl shadow-sm">
          <div className="flex items-start gap-4">
            <div className="text-amber-600 shrink-0 mt-1">
              <ShieldAlert size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-amber-900 mb-3 uppercase tracking-wide">
                Atenção ao Prender Bits Curtos no Mandril de Castanhas
              </h3>
              <div className="space-y-3 text-sm text-amber-950 font-medium">
                <p className="mb-3 leading-relaxed">
                  Nunca tente prender um bit curto de 25 mm diretamente nas castanhas sem adaptador, pois ele afunda demais e perde alinhamento ao girar.
                </p>
                <p className="mb-3 leading-relaxed">
                  Use sempre um extensor magnético firme ou troque por uma ponteira longa tipo E de 50 mm ou mais, garantindo que todas as três garras abracem a haste sextavada por igual.
                </p>
                <p className="leading-relaxed">
                  Em parafusadeiras de impacto, evite bits comuns sem indicação Cr-Mo para impedir que a ponta estilhace sob alta torção.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. ERROS COMUNS VS PRÁTICA RECOMENDADA */}
        <section className="mt-14">
          <h2 className="text-2xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            O Que Evitar vs. Prática Recomendada Com Bits
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-red-50 p-6 rounded-2xl border border-red-200">
              <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
                <AlertTriangle size={20} className="text-red-600" /> O que NÃO Fazer
              </h4>
              <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                <li>Forçar bit PH1 pequeno dentro de parafuso PH2 maior.</li>
                <li>Usar ponteira com ponta já arredondada ou torcida em parafusos novos.</li>
                <li>Deixar bits molhados na maleta causando ferrugem nas arestas de encaixe.</li>
                <li>Acelerar no máximo antes de a ponta encaixar direito na fenda.</li>
              </ul>
            </div>

            <div className="bg-yellow-50 p-6 rounded-2xl border border-[#FFD700]/50">
              <h4 className="font-bold text-[#713f12] mb-3 flex items-center gap-2 text-base">
                <Check size={20} className="text-[#854d0e]" /> Prática Recomendada
              </h4>
              <ul className="space-y-2 text-gray-800 text-sm list-disc list-inside">
                <li>Testar o encaixe justo do bit no parafuso ainda com a máquina desligada.</li>
                <li>Combinar bits tipo C com suporte magnético de qualidade para trocas rápidas.</li>
                <li>Preferir ponteiras tipo E longas para locais estreitos e engate rápido.</li>
                <li>Manter os bits limpos de cola, tinta e serragem após concluir o serviço.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 9. PERGUNTAS FREQUENTES */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">
            Perguntas Frequentes Sobre Bits e Ponteiras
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
                              Veja todas as técnicas seguras para extrair a peça no guia sobre{' '}
                              <a
                                href="/como-tirar-parafuso-espanado-com-parafusadeira/"
                                className="text-[#854d0e] font-semibold hover:underline"
                              >
                                como tirar parafuso espanado com parafusadeira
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
              Torque Preciso Começa Na Escolha do Bit
            </h2>

            <div className="prose prose-lg text-gray-300 max-w-none mx-auto font-medium space-y-4 text-sm sm:text-base">
              <p className="mb-4 leading-relaxed">
                O desempenho de qualquer parafusadeira depende diretamente da qualidade da ponteira que faz contato com a cabeça do parafuso.
              </p>
              <p className="mb-4 leading-relaxed">
                Distinguir bits curtos tipo C, ponteiras longas tipo E e versões imantadas de aço resistente elimina espanamentos e acelera cada montagem.
              </p>
              <p className="leading-relaxed">
                Substituindo pontas gastas na hora certa e mantendo o jogo organizado, sua bancada ganha segurança, precisão e ótimo acabamento em qualquer material.
              </p>
            </div>
          </div>
        </section>

        {/* 11. DICA DE OURO DA OFICINA */}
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
                Tenha sempre um pequeno bloco magnetizador/desmagnetizador na sua maleta de montagem para recuperar a força de retenção de bits comuns sempre que precisar.
              </p>
              <p className="leading-relaxed">
                Se estiver trabalhando perto de limalha metálica que gruda na ponta e atrapalha o encaixe, passe o bit pelo lado desmagnetizador antes de montar e volte a imantar para madeira.
              </p>
            </div>
          </div>
        </div>
      </div>

      <ExitIntentPopup />
    </div>
  );
};

export default OQueEBitsDeParafusadeira;
