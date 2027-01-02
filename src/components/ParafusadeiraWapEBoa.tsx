import React, { useState } from 'react';
import { products } from '../data/products';
import { AffiliateCard } from './AffiliateCard';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface WapShowcaseItem {
  id: string;
  productId: keyof typeof products;
  shortName: string;
  category: string;
  score: string;
  thumbImage: string;
}

const wapShowcaseItems: WapShowcaseItem[] = [
  {
    id: 'wap-bpf-12k3',
    productId: 'parafusadeira-wap-bpf-12k3',
    shortName: 'WAP BPF 12K3 (12V)',
    category: 'Montagens e Reparos Leves',
    score: '9.1',
    thumbImage: '/images/blog/melhor-parafusadeira/Parafusadeira WAP BPF 12K3-thumb.webp',
  },
];

const codeComparisonRows = [
  {
    code: 'BPF 12K3',
    features: '12V, 17 Nm, 740 rpm, sem impacto, mandril de 10 mm.',
  },
  {
    code: 'BPF 12K3 Black',
    features: '12V, 17 Nm, 740 rpm, sem impacto, mandril de 10 mm.',
  },
  {
    code: 'BPFI 12K4',
    features: '12V, 30 Nm, duas velocidades, com impacto.',
  },
];

const boschComparisonRows = [
  {
    model: 'Bosch GSR 1000 Smart',
    features: '12V, 0,93 kg, bateria embutida, assistência técnica Bosch.',
  },
  {
    model: 'WAP BPF 12K3',
    features: '12V, bateria removível, acompanha brocas, bits e maleta.',
  },
];

const buyerFeedbackRows = [
  {
    source: 'Loja do Mecânico',
    report: '4 compradores recomendam o produto. Destaque: “Ótima para tarefas delicadas”.',
  },
  {
    source: 'Fórum de promoções',
    report: 'Comprador relata que usa a ferramenta para parafusar e prefere outra furadeira para furos na parede.',
  },
  {
    source: 'Resumo de uso',
    report: 'Indicada principalmente para parafusamentos e tarefas domésticas leves.',
  },
];

const faqItems = [
  {
    question: 'A WAP BPF 12K3 tem impacto?',
    paragraphs: [
      'Não, a WAP BPF 12K3 não tem função impacto.',
      'Ela serve para parafusar e furar madeira ou metal leve.',
      'Para paredes, prefira a BPFI 12K4.',
    ],
  },
  {
    question: 'A BPF 12K3 é bivolt?',
    paragraphs: [
      'Sim, o carregador que acompanha a WAP BPF 12K3 é bivolt, funcionando tranquilamente em tomadas 127V e 220V.',
      'Já a parafusadeira opera sem fio usando bateria de 12V.',
    ],
  },
  {
    question: 'Quanto tempo a bateria da BPF 12K3 leva para carregar?',
    paragraphs: [
      'A bateria da WAP BPF 12K3 leva entre 3 e 5 horas para carregar completamente.',
      'Por isso, o ideal é recarregá-la sempre após terminar o serviço.',
    ],
  },
  {
    question: 'Qual é o mandril da BPF 12K3?',
    paragraphs: [
      'A WAP BPF 12K3 possui mandril de aperto rápido de 10 mm (3/8").',
      'Ele dispensa chaves para trocar acessórios.',
    ],
  },
  {
    question: 'A bateria da BPF 12K3 serve na parafusadeira WAP 21V?',
    paragraphs: [
      'Não, a bateria de 12V da BPF 12K3 não serve na parafusadeira WAP 21V.',
      'Além da voltagem diferente, o encaixe é incompatível.',
    ],
  },
  {
    question: 'Qual é a garantia da WAP BPF 12K3?',
    paragraphs: [
      'A WAP oferece 1 ano de garantia de fábrica para a BPF 12K3, sendo 3 meses legais e 9 meses especiais.',
      'Para a bateria, o prazo é de 6 meses mediante apresentação da nota fiscal.',
    ],
  },
];

const CheckIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const XIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const ChevronDownIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const ArrowRightIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const HelpCircleIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const LightbulbIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M9 18h6" />
    <path d="M10 22h4" />
    <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
  </svg>
);

export const ParafusadeiraWapEBoa: React.FC = () => {
  const [selectedPurpose, setSelectedPurpose] = useState<'leve' | 'pesada' | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <div className="flex-grow">
        {/* Hero */}
        <section className="relative bg-[#1a1a1a] text-white py-16 md:py-24 overflow-hidden">
          <img
            src="/images/blog/melhor-parafusadeira/Parafusadeira WAP BPF 12K3.webp"
            alt="Parafusadeira WAP BPF-12K3 sobre bancada de testes"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Análise Técnica e Testes Práticos
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight tracking-tight text-white">
              Parafusadeira WAP é Boa? Teste da BPF-12K3: Vale a Pena em 2027?
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Testamos a WAP BPF-12K3 em madeira, parede, bateria e montagens reais para mostrar onde ela manda bem e quais são seus limites.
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
          {/* Introdução direta */}
          <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-10">
            <p className="leading-relaxed">
              A WAP BPF-12K3 virou uma das parafusadeiras sem fio mais procuradas do Brasil por unir preço acessível e kit completo.
            </p>
            <p className="leading-relaxed">
              Mas quem lida com ferramentas no dia a dia sabe que nem sempre o sucesso em vendas garante um bom desempenho na prática.
            </p>
            <p className="leading-relaxed">
              Neste teste completo, coloquei a BPF-12K3 à prova em madeira, parede e montagens reais.
            </p>
            <p className="leading-relaxed">
              Descubra agora onde ela manda bem, quais são seus limites e se realmente vale o seu investimento.
            </p>
          </div>

          {/* Simulador Rápido */}
          <section className="mb-14 p-6 md:p-8 bg-[#1a1a1a] text-white rounded-2xl shadow-lg border border-gray-800">
            <div className="flex items-center gap-3 mb-3">
              <span className="p-2 bg-[#FFD700] text-[#1a1a1a] rounded-lg flex items-center justify-center shrink-0">
                <HelpCircleIcon className="w-5 h-5" />
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Para qual finalidade você precisa da parafusadeira?
              </h2>
            </div>
            <p className="text-gray-300 text-sm sm:text-base mb-6 leading-relaxed">
              Marque o cenário mais próximo da sua rotina para saber se a WAP BPF-12K3 atende o seu projeto.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setSelectedPurpose('leve')}
                className={`py-4 px-5 rounded-xl font-bold border-2 transition-all text-left flex justify-between items-center ${
                  selectedPurpose === 'leve'
                    ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                    : 'bg-gray-800 text-white border-gray-600 hover:border-[#FFD700]'
                }`}
              >
                <span className="flex flex-col">
                  <span className="text-base">Reparos Leves e Móveis</span>
                  <span className={`text-xs font-normal mt-0.5 ${selectedPurpose === 'leve' ? 'text-[#1a1a1a]' : 'text-gray-300'}`}>
                    MDF, pinus, dobradiças e casa
                  </span>
                </span>
                <ArrowRightIcon className={`w-5 h-5 shrink-0 ${selectedPurpose === 'leve' ? 'text-[#1a1a1a]' : 'text-[#FFD700]'}`} />
              </button>

              <button
                type="button"
                onClick={() => setSelectedPurpose('pesada')}
                className={`py-4 px-5 rounded-xl font-bold border-2 transition-all text-left flex justify-between items-center ${
                  selectedPurpose === 'pesada'
                    ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                    : 'bg-gray-800 text-white border-gray-600 hover:border-[#FFD700]'
                }`}
              >
                <span className="flex flex-col">
                  <span className="text-base">Parede Rígida e Concreto</span>
                  <span className={`text-xs font-normal mt-0.5 ${selectedPurpose === 'pesada' ? 'text-[#1a1a1a]' : 'text-gray-300'}`}>
                    Alvenaria dura e uso contínuo
                  </span>
                </span>
                <ArrowRightIcon className={`w-5 h-5 shrink-0 ${selectedPurpose === 'pesada' ? 'text-[#1a1a1a]' : 'text-[#FFD700]'}`} />
              </button>
            </div>

            {selectedPurpose === 'leve' && (
              <div className="mt-5 p-4 rounded-xl bg-gray-800 border border-[#FFD700]/60 text-sm text-gray-200 leading-relaxed">
                A <a href="#wap-bpf-12k3" className="text-[#FFD700] font-bold underline">WAP BPF-12K3</a> entrega 17 Nm e 18 níveis de torque bem calibrados para móveis e manutenção residencial.
              </div>
            )}

            {selectedPurpose === 'pesada' && (
              <div className="mt-5 p-4 rounded-xl bg-gray-800 border border-[#FFD700]/60 text-sm text-gray-200 leading-relaxed">
                A BPF-12K3 não possui impacto; veja abaixo no <a href="#comparativo-codigos" className="text-[#FFD700] font-bold underline">comparativo de códigos</a> por que modelos como a BPFI 12K4 atendem melhor alvenaria.
              </div>
            )}
          </section>

          {/* Vitrine 3 Colunas Mobile */}
          <div className="mb-14 max-w-[850px] mx-auto bg-white p-3 rounded-2xl sm:p-6 border border-gray-200 shadow-sm">
            <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
              Resumo Rápido: Modelo Analisado Neste Guia
            </h2>
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold border-b border-gray-200">
                  <tr>
                    <th className="p-3 text-center w-[70px] sm:w-[90px]">Foto</th>
                    <th className="p-3 text-left">Modelo / Opção</th>
                    <th className="p-3 text-left hidden md:table-cell">Perfil Indicado</th>
                    <th className="p-3 text-center hidden sm:table-cell">Nota</th>
                    <th className="p-3 text-center w-[100px] sm:w-[150px]">Ação</th>
                  </tr>
                </thead>
                <tbody>
                  {wapShowcaseItems.map((item) => {
                    const prod = products[item.productId];
                    const displayName = prod?.name || item.shortName;
                    const affiliateUrl = prod?.link || '#';
                    return (
                      <tr
                        key={item.id}
                        className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50/80 transition-colors"
                      >
                        <td className="p-2 align-middle text-center">
                          <div className="w-[45px] h-[45px] sm:w-[60px] sm:h-[60px] border border-gray-200 rounded flex items-center justify-center p-0.5 bg-white mx-auto">
                            <img
                              src={item.thumbImage}
                              alt={displayName}
                              title={displayName}
                              width={60}
                              height={60}
                              loading="lazy"
                              className="w-full h-full object-contain mix-blend-multiply"
                            />
                          </div>
                        </td>
                        <td className="p-2 align-middle text-left">
                          <a
                            href={`#${item.id}`}
                            className="text-sm sm:text-base font-bold text-[#1a1a1a] hover:text-[#854d0e] hover:underline leading-tight block"
                          >
                            {item.shortName}
                          </a>
                          <div className="text-[11px] text-gray-600 mt-1 md:hidden">{item.category}</div>
                          <div className="text-[11px] font-bold text-[#854d0e] mt-0.5 sm:hidden">
                            Nota: {item.score} / 10
                          </div>
                        </td>
                        <td className="p-2 align-middle text-gray-600 text-xs sm:text-sm hidden md:table-cell">
                          {item.category}
                        </td>
                        <td className="p-2 align-middle text-center hidden sm:table-cell">
                          <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap">
                            {item.score} / 10
                          </span>
                        </td>
                        <td className="p-2 align-middle text-center">
                          <a
                            href={affiliateUrl}
                            target="_blank"
                            rel="noopener noreferrer sponsored nofollow"
                            className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] font-bold no-underline text-xs py-2 px-3 rounded-lg whitespace-nowrap inline-block transition-all sm:py-2.5 sm:px-5 shadow-sm active:scale-95"
                          >
                            Ver Preço
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Destaque Principal: WAP BPF-12K3 */}
          <section id="wap-bpf-12k3" className="mb-14 scroll-mt-24">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              O Que Torna a WAP BPF-12K3 Especial no Mercado Brasileiro?
            </h2>
            <div className="bg-white rounded-xl p-6 mb-6 flex justify-center border border-gray-200 shadow-sm">
              <img
                src="/images/blog/melhor-parafusadeira/Parafusadeira WAP BPF 12K3.webp"
                alt="Parafusadeira WAP BPF-12K3 com maleta e acessórios"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply w-auto"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
              <p className="leading-relaxed">
                A WAP BPF-12K3 conquistou o mercado brasileiro por resolver uma dor antiga de quem faz reparos em casa.
              </p>
              <p className="leading-relaxed">
                Antes dela, era difícil achar uma parafusadeira com bateria de lítio, maleta e acessórios sem gastar uma fortuna.
              </p>
              <p className="leading-relaxed">
                A marca acertou em cheio ao unir preço competitivo com um kit pronto para sair da caixa e trabalhar.
              </p>
              <p className="leading-relaxed">
                No dia a dia, o que mais chama atenção é o equilíbrio entre simplicidade e recursos que realmente fazem diferença.
              </p>
              <p className="leading-relaxed">
                Ela entrega 18 níveis de torque, função furadeira, carregador bivolt, luz LED e indicador de carga na própria carcaça.
              </p>
              <p className="leading-relaxed">
                Além disso, a WAP tem forte presença no Brasil, trazendo mais segurança para acionar a garantia ou buscar assistência técnica.
              </p>
              <p className="leading-relaxed">
                Por entregar tanto por tão pouco, virou a porta de entrada favorita de quem quer aposentar a chave de fenda manual.
              </p>
              <p className="leading-relaxed">
                É essa combinação de praticidade, autonomia e economia que explica seu enorme sucesso.
              </p>
            </div>

            <AffiliateCard id="parafusadeira-wap-bpf-12k3" />
          </section>

          {/* Especificações Técnicas Detalhadas */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6">Especificações Técnicas Detalhadas</h2>
            <img
              src="/images/blog/1/especificacoes-kit-wap-bpf-12k3.webp"
              alt="Especificações técnicas e itens do kit WAP BPF-12K3"
              width={800}
              height={533}
              className="w-full max-w-3xl mx-auto rounded-xl shadow-sm my-6 object-cover aspect-[3/2]"
              loading="lazy"
            />
            <div className="space-y-8 mt-6">
              <div>
                <h3 className="text-2xl font-bold text-[#1a1a1a] mb-3">Potência e Performance</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    No dia a dia, a WAP BPF-12K3 entrega exatamente a força que se espera de uma ferramenta sem fio de 12V voltada para uso doméstico.
                  </p>
                  <p className="leading-relaxed">
                    Com torque máximo de 17 Nm e velocidade de rotação de até 740 rpm, ela dá conta com tranquilidade de tarefas de baixa e média dificuldade.
                  </p>
                  <p className="leading-relaxed">
                    Na prática, essa combinação oferece fôlego suficiente para montar móveis, apertar dobradiças, soltar parafusos travados e fazer perfurações leves em madeira ou plástico.
                  </p>
                  <p className="leading-relaxed">
                    A bateria de íons de lítio de 12V garante entrega constante de energia, evitando aquelas quedas bruscas de rendimento comuns em modelos mais antigos.
                  </p>
                  <p className="leading-relaxed">
                    O{' '}
                    <a href="/qual-o-melhor-mandril-1-2-ou-3-8/" className="text-[#854d0e] font-semibold hover:underline">
                      mandril de aperto rápido de 10 mm
                    </a>{' '}
                    complementa bem o conjunto, segurando brocas e ponteiras com firmeza durante o giro.
                  </p>
                  <p className="leading-relaxed">
                    Claro que não é uma máquina para concreto pesado, mas dentro da sua proposta residencial, o desempenho surpreende pela consistência.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-[#1a1a1a] mb-3">Sistema de Ajuste e Controle</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    O grande destaque no controle da WAP BPF-12K3 é o anel seletor com 18 níveis de torque mais a posição de perfuração.
                  </p>
                  <p className="leading-relaxed">
                    Na prática, esse ajuste evita que você espane a cabeça do parafuso ou afunde demais a peça em móveis de MDF e MDP.
                  </p>
                  <p className="leading-relaxed">
                    A velocidade também responde bem à pressão no gatilho, permitindo começar o furo devagar e ganhar ritmo aos poucos.
                  </p>
                  <p className="leading-relaxed">
                    Por fim, o seletor de reversão fica bem posicionado perto do polegar, facilitando alternar entre apertar e soltar com uma só mão.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Design e Ergonomia */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6">Design e Ergonomia: Conforto no Dia a Dia</h2>
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Construção e Materiais</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    A WAP BPF-12K3 apresenta carcaça em plástico resistente, com bons encaixes e acabamento honesto para a sua faixa de preço.
                  </p>
                  <p className="leading-relaxed">
                    A empunhadura emborrachada melhora bastante a pegada, oferecendo firmeza e conforto mesmo em montagens mais demoradas.
                  </p>
                  <p className="leading-relaxed">
                    Com medidas compactas de 21,5 cm por 19 cm e peso aproximado de 1,1 kg, ela transmite leveza sem parecer frágil na mão.
                  </p>
                  <p className="leading-relaxed">
                    O mandril de aperto rápido de 10 mm tem corpo em plástico reforçado, cumprindo bem o uso residencial.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Praticidade de Uso</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Por ser sem fio e pesar cerca de 1,1 kg, a WAP BPF-12K3 garante total liberdade para trabalhar longe das tomadas sem cansar o braço.
                  </p>
                  <p className="leading-relaxed">
                    Seu formato compacto facilita muito o acesso a cantos apertados, como o interior de armários, nichos e gavetas.
                  </p>
                  <p className="leading-relaxed">
                    O mandril de aperto rápido dispensa chaves extras, agilizando a troca entre brocas e bits no meio do serviço.
                  </p>
                  <p className="leading-relaxed">
                    A maleta inclusa ainda mantém tudo organizado e pronto para o próximo reparo.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Testes Práticos */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6">Desempenho em Testes Práticos</h2>
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Teste em Madeira</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Na madeira, a WAP BPF-12K3 mostra seu melhor desempenho e cumpre muito bem o papel doméstico.
                  </p>
                  <p className="leading-relaxed">
                    Em chapas de MDF, MDP e pinus, ela fura sem esforço e fixa parafusos com precisão usando o controle de torque.
                  </p>
                  <p className="leading-relaxed">
                    Em madeiras maciças mais densas, basta fazer um pré-furo para garantir um resultado limpo e seguro.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Teste em Parede</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Como não possui função impacto, a WAP BPF-12K3 não foi feita para concreto ou alvenaria pesada.
                  </p>
                  <p className="leading-relaxed">
                    Ela até fura drywall, gesso e tijolo macio com broca adequada.
                  </p>
                  <p className="leading-relaxed">
                    Porém, para paredes rígidas, uma{' '}
                    <a href="/furadeira-com-ou-sem-impacto/" className="text-[#854d0e] font-semibold hover:underline">
                      furadeira com impacto
                    </a>{' '}
                    é indispensável.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Autonomia da Bateria</h3>
                <img
                  src="/images/blog/1/autonomia-bateria-parafusadeira-wap-bpf-12k3.webp"
                  alt="Teste de autonomia de bateria da Parafusadeira WAP BPF-12K3"
                  width={800}
                  height={533}
                  className="w-full max-w-3xl mx-auto rounded-xl shadow-sm my-6 object-cover aspect-[3/2]"
                  loading="lazy"
                />
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    A bateria de íons de lítio de 12V entrega uma autonomia bem honesta para a rotina doméstica.
                  </p>
                  <p className="leading-relaxed">
                    Com uma única carga, dá para montar móveis inteiros e fazer vários reparos sem precisar parar.
                  </p>
                  <p className="leading-relaxed">
                    O indicador de carga ajuda muito a planejar o serviço e evitar surpresas no meio do aperto.
                  </p>
                  <p className="leading-relaxed">
                    Como vem apenas uma bateria, vale sempre recarregá-la logo após terminar o trabalho.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Onde a BPF 12K3 chega no limite */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">Onde a BPF 12K3 chega no limite</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Conhecer os limites da WAP BPF 12K3 evita frustrações e impede que você force o motor além do que ele suporta.
              </p>
              <p className="leading-relaxed">
                O primeiro grande limite aparece na alvenaria rígida e no concreto, já que a ferramenta não possui função impacto.
              </p>
              <p className="leading-relaxed">
                Tentar furar vigas ou paredes muito duras com ela só vai desgastar a broca e superaquecer o equipamento rapidamente.
              </p>
              <p className="leading-relaxed">
                Com torque máximo de 17 Nm e rotação de 740 rpm, ela também sente dificuldade em parafusos longos aplicados diretamente em madeiras muito densas sem pré-furo.
              </p>
              <p className="leading-relaxed">
                Na perfuração de metais espessos, o rendimento cai bastante e o trabalho fica lento.
              </p>
              <p className="leading-relaxed">
                Além disso, como acompanha apenas uma bateria e tem recarga mais lenta, não é indicada para uso profissional contínuo em marcenarias ou obras.
              </p>
              <p className="leading-relaxed">
                Respeitando esses limites, ela dura muito tempo em casa.
              </p>
            </div>
          </section>

          {/* Comparativo de códigos WAP */}
          <section id="comparativo-codigos" className="mb-14 scroll-mt-24">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">
              BPF 12K3, BPF 12K3 Black ou BPFI 12K4: não confunda os códigos
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
              <p className="leading-relaxed">
                Na hora de comprar uma parafusadeira WAP de 12V, é muito fácil se confundir com siglas tão parecidas.
              </p>
              <p className="leading-relaxed">
                Afinal, uma única letra muda completamente o que a ferramenta consegue fazer na prática.
              </p>
              <p className="leading-relaxed">
                Entre a BPF 12K3 tradicional e a BPF 12K3 Black, não há diferença de força ou desempenho.
              </p>
              <p className="leading-relaxed">
                Ambas entregam 12V, torque de 17 Nm, rotação de até 740 rpm, mandril de 10 mm e funcionam sem impacto, mudando basicamente o acabamento visual.
              </p>
              <p className="leading-relaxed">
                O grande salto acontece na BPFI 12K4, onde a letra &quot;I&quot; indica a presença da função impacto.
              </p>
              <p className="leading-relaxed">
                Além de encarar melhor a alvenaria, ela sobe o torque para 30 Nm e oferece duas velocidades mecânicas.
              </p>
              <p className="leading-relaxed">
                Veja o resumo rápido para não errar no pedido:
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-[#1a1a1a] text-white text-xs uppercase">
                  <tr>
                    <th className="p-3 font-bold">Código</th>
                    <th className="p-3 font-bold">Características</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  {codeComparisonRows.map((row) => (
                    <tr key={row.code} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#1a1a1a] whitespace-nowrap">{row.code}</td>
                      <td className="p-3">{row.features}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Kit Incluso */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">Kit Incluso: O Que Vem na Caixa?</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Um dos maiores atrativos da WAP BPF-12K3 é chegar pronta para trabalhar assim que sai da caixa.
              </p>
              <p className="leading-relaxed">
                O pacote traz a parafusadeira, uma bateria de lítio de 12V e o carregador bivolt.
              </p>
              <p className="leading-relaxed">
                Ela também acompanha uma maleta rígida, ótima para transportar e manter tudo organizado em casa.
              </p>
              <p className="leading-relaxed">
                Além disso, vem com um kit de acessórios contendo{' '}
                <a href="/melhor-jogo-de-brocas/" className="text-[#854d0e] font-semibold hover:underline">
                  brocas
                </a>
                ,{' '}
                <a href="/melhor-bits-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  bits
                </a>{' '}
                variados e suporte magnético para iniciar seus primeiros reparos sem gastar a mais.
              </p>
            </div>
          </section>

          <BunnerDoMeio />

          {/* Como Usar a Parafusadeira 12K3 */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6">Como Usar a Parafusadeira 12K3</h2>
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Configuração Inicial</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Antes do primeiro uso, dê uma carga completa na bateria de 12V usando o carregador bivolt que acompanha a maleta.
                  </p>
                  <p className="leading-relaxed">
                    Depois, encaixe a bateria na base da parafusadeira até ouvir o clique firme de travamento.
                  </p>
                  <p className="leading-relaxed">
                    Em seguida, aperte o gatilho sem nenhuma broca instalada para confirmar se o sentido de rotação está na posição certa.
                  </p>
                  <p className="leading-relaxed">
                    Use a trava central do seletor de reversão sempre que precisar manusear o mandril com segurança.
                  </p>
                  <p className="leading-relaxed">
                    Por fim, ajuste o anel de torque para um nível baixo ao parafusar ou selecione o ícone de broca para furar.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Troca de Brocas e Ponteiras</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Antes de trocar qualquer acessório, deixe o seletor na posição central para travar o gatilho.
                  </p>
                  <p className="leading-relaxed">
                    Como a WAP BPF-12K3 possui mandril de aperto rápido de 10 mm, gire a ponta no sentido anti-horário para abrir as garras.
                  </p>
                  <p className="leading-relaxed">
                    Encaixe a broca ou o suporte magnético com o bit bem centralizado.
                  </p>
                  <p className="leading-relaxed">
                    Gire no sentido horário com firmeza até travar o acessório.
                  </p>
                  <p className="leading-relaxed">
                    Dê um toque leve no gatilho para confirmar se gira perfeitamente alinhado.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Dicas de Segurança</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Mesmo sendo uma ferramenta leve e de uso doméstico, a WAP BPF-12K3 exige cuidados básicos de segurança.
                  </p>
                  <p className="leading-relaxed">
                    Use sempre óculos de proteção ao furar madeira ou plástico para evitar que lascas e poeira atinjam seus olhos.
                  </p>
                  <p className="leading-relaxed">
                    Nunca troque brocas ou bits sem antes travar o gatilho na posição central ou retirar a bateria.
                  </p>
                  <p className="leading-relaxed">
                    Antes de perfurar qualquer parede, verifique se não passam fios elétricos ou canos de água no local escolhido.
                  </p>
                  <p className="leading-relaxed">
                    Também evite usar roupas largas, pulseiras ou cabelos soltos perto do mandril em rotação.
                  </p>
                  <p className="leading-relaxed">
                    Por fim, guarde a maleta longe do alcance de crianças.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Erros comuns frequentes:</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    O erro mais comum é tentar furar concreto com ela, o que força o motor à toa.
                  </p>
                  <p className="leading-relaxed">
                    Também é frequente parafusar no modo furadeira, espanando o parafuso ou danificando o móvel.
                  </p>
                  <p className="leading-relaxed">
                    Por fim, usar o bit errado desgasta a ponteira rapidamente.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Comparativo com Principais Concorrentes */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">Comparativo com Principais Concorrentes</h2>
            <img
              src="/images/blog/1/comparativo-parafusadeira-wap-concorrentes.webp"
              alt="Comparativo da Parafusadeira WAP BPF-12K3 com concorrentes"
              width={800}
              height={533}
              className="w-full max-w-3xl mx-auto rounded-xl shadow-sm my-6 object-cover aspect-[3/2]"
              loading="lazy"
            />
            <div className="space-y-8 mt-6">
              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">WAP BPF-12K3 vs Black+Decker CD121K</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Na disputa entre as duas 12V, a WAP BPF-12K3 leva vantagem no torque de 17 Nm, na bateria maior de 1.500 mAh e no preço mais acessível.
                  </p>
                  <p className="leading-relaxed">
                    Já a Black+Decker CD121K custa cerca de 20% a mais, mas oferece duas velocidades e mais bits.
                  </p>
                  <p className="leading-relaxed">
                    No custo-benefício doméstico, a WAP costuma valer mais.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">WAP BPF-12K3 vs Philco PPF01</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    A Philco PPF01 custa cerca de 15% menos e traz bateria similar.
                  </p>
                  <p className="leading-relaxed">
                    Porém, a WAP BPF-12K3 entrega mais torque, com 17 Nm contra 14 Nm, melhor ergonomia e construção ligeiramente superior.
                  </p>
                  <p className="leading-relaxed">
                    No conjunto, a WAP compensa mais.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">WAP BPF-12K3 vs Makita DF330DWE</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    A Makita DF330DWE joga em um patamar superior, entregando 24 Nm de torque, duas velocidades de até 1.300 rpm e carregamento rápido com bateria de 10,8V.
                  </p>
                  <p className="leading-relaxed">
                    Já a WAP BPF-12K3 traz 12V, 17 Nm e 740 rpm, mantendo o mesmo mandril de 10 mm por um preço muito menor.
                  </p>
                  <p className="leading-relaxed">
                    Para uso profissional, a Makita vence com folga.
                  </p>
                  <p className="leading-relaxed">
                    Para economizar em casa, a WAP compensa mais.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">BPF 12K3 ou Bosch GSR 1000 Smart?</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
                  <p className="leading-relaxed">
                    Ambas operam em 12V e atendem muito bem o uso doméstico, mas seguem propostas diferentes.
                  </p>
                  <p className="leading-relaxed">
                    A{' '}
                    <a href="/parafusadeira-bosch-gsr-1000-smart-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                      Bosch GSR 1000 Smart
                    </a>{' '}
                    ganha na leveza com seus 0,93 kg e conta com a tradicional assistência técnica da marca, porém traz bateria embutida.
                  </p>
                  <p className="leading-relaxed">
                    Já a WAP BPF 12K3 aposta na praticidade, oferecendo bateria removível, maleta, brocas e bits no kit.
                  </p>
                </div>

                <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead className="bg-[#1a1a1a] text-white text-xs uppercase">
                      <tr>
                        <th className="p-3 font-bold">Modelo</th>
                        <th className="p-3 font-bold">Características</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 text-gray-700">
                      {boschComparisonRows.map((row) => (
                        <tr key={row.model} className="hover:bg-gray-50">
                          <td className="p-3 font-bold text-[#1a1a1a] whitespace-nowrap">{row.model}</td>
                          <td className="p-3">{row.features}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>

          {/* Cross-Sell */}
          <div className="my-16 p-6 md:p-8 bg-gray-100 rounded-2xl border border-gray-200">
            <h2 className="text-2xl font-bold text-center text-[#1a1a1a] mb-3">Acessórios Recomendados para Sua WAP</h2>
            <p className="text-gray-700 text-center max-w-2xl mx-auto mb-8 leading-relaxed">
              Trocar pontas frouxas e brocas básicas por conjuntos duráveis evita espanar parafusos e reduz o esforço do motor 12V.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow text-center flex flex-col items-center">
                <div className="h-24 flex items-center justify-center mb-4">
                  <img
                    src="/images/blog/melhor-furadeira/Kit-de-Pontas-para-Parafusar-Mini-X-Line-com-25-Pecas-｜-2-607-017-400.webp"
                    alt="Kit de Pontas Bosch Mini X-Line 25 Peças"
                    width={200}
                    height={200}
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  Alta Aderência
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Kit de Pontas Bosch 25 Peças</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Bits reforçados com extensor magnético para montagem limpa de móveis.
                </p>
                <a
                  href={products['BOSCH Kit de Pontas para Parafusar Mini X-Line com 25 Peças ｜ 2 607 017 400']?.link || '#'}
                  target="_blank"
                  rel="noopener noreferrer sponsored nofollow"
                  className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-sm font-bold px-5 py-2.5 rounded-lg transition-colors mt-auto w-full"
                >
                  Ver Preço
                </a>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow text-center flex flex-col items-center">
                <div className="h-24 flex items-center justify-center mb-4">
                  <img
                    src="/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Brocas-mistas-15-psecas-Bosch.webp"
                    alt="Jogo de Brocas Mistas Bosch 15 Peças"
                    width={200}
                    height={200}
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  Corte Preciso
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Jogo de Brocas Mistas 15 Peças</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Conjunto para madeira, metal e parede sem forçar a bateria de 12V.
                </p>
                <a
                  href={products['Jogo de Brocas mistas 15 peças – Bosch']?.link || '#'}
                  target="_blank"
                  rel="noopener noreferrer sponsored nofollow"
                  className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-sm font-bold px-5 py-2.5 rounded-lg transition-colors mt-auto w-full"
                >
                  Ver Preço
                </a>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow text-center flex flex-col items-center">
                <div className="h-24 flex items-center justify-center mb-4">
                  <img
                    src="/images/blog/1/Óculos de proteção incolor segurança epi supermedy.webp"
                    alt="Óculos de proteção incolor EPI"
                    width={200}
                    height={200}
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  Segurança
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Óculos de Proteção Incolor</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Protege os olhos de pó de reboco e cavacos durante qualquer furo em casa.
                </p>
                <a
                  href={products['Óculos de proteção']?.link || '#'}
                  target="_blank"
                  rel="noopener noreferrer sponsored nofollow"
                  className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-sm font-bold px-5 py-2.5 rounded-lg transition-colors mt-auto w-full"
                >
                  Ver Preço
                </a>
              </div>
            </div>
          </div>

          {/* Pontos Fortes e Fracos */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6 text-center">Pontos Fortes e Fracos: Análise Honesta</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-green-50/70 p-6 rounded-2xl border border-green-200">
                <h3 className="font-bold text-green-900 text-lg mb-4 flex items-center gap-2">
                  <CheckIcon className="w-5 h-5 text-green-700 shrink-0" /> Principais Vantagens
                </h3>
                <ul className="space-y-2.5 text-green-900 text-sm sm:text-base">
                  <li className="flex items-start gap-2"><span className="font-bold" aria-hidden="true">•</span><span>O maior destaque da WAP BPF-12K3 é entregar um excelente custo-benefício para quem busca praticidade em casa.</span></li>
                  <li className="flex items-start gap-2"><span className="font-bold" aria-hidden="true">•</span><span>Ela já vem pronta para usar, acompanhando maleta rígida, carregador bivolt, bateria removível de lítio de 12V, brocas e bits.</span></li>
                  <li className="flex items-start gap-2"><span className="font-bold" aria-hidden="true">•</span><span>Na prática, o controle com 18 níveis de torque mais a função furadeira evita espanar parafusos durante montagens de móveis.</span></li>
                  <li className="flex items-start gap-2"><span className="font-bold" aria-hidden="true">•</span><span>O mandril de aperto rápido de 10 mm agiliza bastante a troca de acessórios sem precisar de chaves extras.</span></li>
                  <li className="flex items-start gap-2"><span className="font-bold" aria-hidden="true">•</span><span>Além disso, seu peso leve de cerca de 1,1 kg e a empunhadura emborrachada garantem ótimo conforto em serviços prolongados.</span></li>
                </ul>
              </div>

              <div className="bg-red-50/70 p-6 rounded-2xl border border-red-200">
                <h3 className="font-bold text-red-900 text-lg mb-4 flex items-center gap-2">
                  <XIcon className="w-5 h-5 text-red-700 shrink-0" /> Pontos de Melhoria
                </h3>
                <ul className="space-y-2.5 text-red-900 text-sm sm:text-base">
                  <li className="flex items-start gap-2"><span className="font-bold" aria-hidden="true">•</span><span>Apesar do ótimo custo-benefício, a WAP BPF-12K3 tem limitações claras que merecem atenção.</span></li>
                  <li className="flex items-start gap-2"><span className="font-bold" aria-hidden="true">•</span><span>A ausência da função impacto impede perfurações em concreto e paredes rígidas.</span></li>
                  <li className="flex items-start gap-2"><span className="font-bold" aria-hidden="true">•</span><span>Além disso, acompanhar apenas uma bateria com recarga mais lenta atrapalha trabalhos contínuos.</span></li>
                  <li className="flex items-start gap-2"><span className="font-bold" aria-hidden="true">•</span><span>Por fim, a velocidade única e os acessórios básicos pedem reposição rápida com o uso.</span></li>
                </ul>
              </div>
            </div>
          </section>

          {/* O que dizem os compradores */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">O que dizem os compradores</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
              <p className="leading-relaxed">
                Quem já comprou a WAP BPF-12K3 confirma na prática o que vimos nos testes.
              </p>
              <p className="leading-relaxed">
                Os relatos elogiam o desempenho em reparos leves, mas reforçam os limites em paredes.
              </p>
              <p className="leading-relaxed">
                Veja o resumo das opiniões:
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-[#1a1a1a] text-white text-xs uppercase">
                  <tr>
                    <th className="p-3 font-bold">Fonte</th>
                    <th className="p-3 font-bold">Relato</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  {buyerFeedbackRows.map((row) => (
                    <tr key={row.source} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#1a1a1a] whitespace-nowrap">{row.source}</td>
                      <td className="p-3">{row.report}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Para Quem Recomendamos Esta Ferramenta */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6">Para Quem Recomendamos Esta Ferramenta?</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-yellow-50/70 border border-[#FFD700]/60 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-[#713f12] mb-3">Perfil Ideal de Usuário</h3>
                <div className="space-y-4 text-gray-800 leading-relaxed text-sm sm:text-base">
                  <p className="leading-relaxed">
                    A WAP BPF-12K3 é ideal para quem faz reparos domésticos, monta móveis e quer aposentar de vez a chave de fenda manual.
                  </p>
                  <p className="leading-relaxed">
                    Também atende perfeitamente iniciantes em bricolagem que buscam um kit completo sem gastar muito.
                  </p>
                </div>
              </div>

              <div className="bg-gray-100 border border-gray-200 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Quando Buscar Alternativas</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-sm sm:text-base">
                  <p className="leading-relaxed">
                    Busque alternativas se você precisa furar concreto e paredes rígidas com frequência, já que ela não tem impacto.
                  </p>
                  <p className="leading-relaxed">
                    Também vale investir em um modelo mais potente para uso profissional intenso ou contínuo.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Custo-Benefício */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">Custo-Benefício: Vale o Investimento?</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
              <p className="leading-relaxed">
                Quando colocamos preço e entrega na balança, a WAP BPF-12K3 oferece um dos melhores custos-benefícios do mercado doméstico.
              </p>
              <p className="leading-relaxed">
                Por um valor acessível, você leva uma parafusadeira 12V com bateria de lítio removível, carregador bivolt, maleta rígida e kit de acessórios.
              </p>
              <p className="leading-relaxed">
                Comprar tudo isso separado custaria bem mais caro e daria muito mais trabalho para montar.
              </p>
              <p className="leading-relaxed">
                Na prática, ela entrega 17 Nm de torque, 18 níveis de ajuste e ótimo conforto para montar móveis e fazer reparos em casa.
              </p>
              <p className="leading-relaxed">
                Para quem respeita seus limites e não precisa furar concreto, o investimento vale muito a pena.
              </p>
              <p className="leading-relaxed">
                É difícil encontrar um conjunto tão completo nessa faixa de preço.
              </p>
            </div>

            <AffiliateCard id="parafusadeira-wap-bpf-12k3" />
          </section>

          {/* Box Dica Prática do Especialista */}
          <section className="mt-14">
            <div className="bg-yellow-50 border-l-4 border-[#FFD700] rounded-r-2xl p-6 md:p-8 shadow-sm">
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
                  <h3 className="text-xl font-bold text-[#1a1a1a] flex items-center gap-2">
                    <LightbulbIcon className="w-5 h-5 text-[#854d0e] shrink-0" />
                    <span>Dica Prática na Bancada</span>
                  </h3>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Em chapas de MDF e aglomerado, comece com o anel de torque entre as posições 5 e 8 para travar antes de esmagar a superfície do móvel.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Se o serviço incluir buchas em parede de tijolo comum no mesmo dia, suba direto para a BPFI 12K4 ou separe uma furadeira elétrica para o concreto.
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
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-8 text-center">Dúvidas sobre a WAP BPF 12K3</h2>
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
          <section className="mt-14 bg-[#1a1a1a] text-white p-8 md:p-10 rounded-2xl shadow-lg text-center">
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#FFD700] mb-5">
              Conclusão: Ferramenta Certa para o Público Certo
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg max-w-3xl mx-auto mb-8 text-left">
              <p className="leading-relaxed">
                Depois de avaliar cada detalhe na prática, fica claro que a WAP BPF-12K3 é uma ótima parafusadeira para quem entende sua real proposta.
              </p>
              <p className="leading-relaxed">
                Ela não tenta competir com máquinas profissionais nem promete furar concreto, e justamente por isso brilha no uso doméstico.
              </p>
              <p className="leading-relaxed">
                Com bateria de lítio 12V, 17 Nm de torque, 18 níveis de ajuste e kit completo na maleta, ela resolve montagens de móveis e reparos diários sem complicação.
              </p>
              <p className="leading-relaxed">
                Se você precisa furar alvenaria rígida ou trabalha horas seguidas em marcenaria, vale optar pela BPFI 12K4 ou uma linha profissional.
              </p>
              <p className="leading-relaxed">
                Agora, se busca praticidade, preço justo e uma ferramenta confiável para ter sempre à mão em casa, a BPF-12K3 cumpre o papel com folga.
              </p>
              <p className="leading-relaxed">
                Sem dúvida, é o exemplo perfeito de ferramenta certa para o público certo.
              </p>
            </div>

            <a
              href={products['parafusadeira-wap-bpf-12k3']?.link || '#'}
              target="_blank"
              rel="noopener noreferrer sponsored nofollow"
              className="inline-flex items-center justify-center gap-3 bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] font-extrabold px-8 md:px-12 py-4 rounded-xl text-base md:text-lg transition-colors shadow-md no-underline"
            >
              VER PREÇO DA WAP BPF-12K3 <ArrowRightIcon className="w-5 h-5" />
            </a>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
