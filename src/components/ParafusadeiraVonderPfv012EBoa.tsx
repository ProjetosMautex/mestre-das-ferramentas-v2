import React, { useState } from 'react';
import { products } from '../data/products';
import { AffiliateCard } from './AffiliateCard';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface ShowcaseItem {
  id: string;
  productId: keyof typeof products;
  shortName: string;
  category: string;
  score: string;
  thumbImage: string;
}

const showcaseItems: ShowcaseItem[] = [
  {
    id: 'vonder-pfv-012',
    productId: 'Vonder Parafusadeira/Furadeira PFV 012',
    shortName: 'Vonder PFV 012 12V (Com Maleta)',
    category: 'Móveis, MDF e Uso Doméstico (23 Nm)',
    score: '9.0',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/ParafusadeiraFuradeira-Com-Bateria-PFV-012.webp',
  },
];

const comparativeSpecs = [
  { param: 'Tensão da Bateria', detail: '12V (Íon de lítio removível, recarga de 3 a 5 horas)' },
  { param: 'Torque Máximo e Níveis', detail: '23 Nm com 18 posições de ajuste + função furadeira' },
  { param: 'Velocidade', detail: 'Variável no gatilho de 0 a 650 rpm com giro reversível' },
  { param: 'Mandril', detail: 'Aperto rápido de 3/8" (10 mm) sem chave' },
  { param: 'Peso Aproximado', detail: 'Cerca de 1 kg (empunhadura emborrachada)' },
  { param: 'Recursos Extras', detail: 'Luz LED integrada, indicador de carga e carregador bivolt automático' },
  { param: 'Indicação e Limites', detail: 'Madeira, MDF e metais leves; não possui função impacto' },
];

const crossSellProducts = {
  kitBits25: {
    name: 'Bosch Kit Mini X-Line 25 Pontas',
    tag: 'Upgrade de Pontas',
    description:
      'Substitui os bits de emergência do kit original por pontas de maior dureza e extensor magnético sem espanar móveis.',
    link: products['BOSCH Kit de Pontas para Parafusar Mini X-Line com 25 Peças ｜ 2 607 017 400']?.link || '#',
    image: '/images/blog/melhor-furadeira/Kit-de-Pontas-para-Parafusar-Mini-X-Line-com-25-Pecas-｜-2-607-017-400.webp',
  },
  kitTitanio103: {
    name: 'Kit Maleta Titânio 103 Peças Bosch',
    tag: 'Brocas Aço Rápido e Madeira',
    description:
      'Eleva a precisão em madeira e chapas finas de alumínio onde as brocas básicas do estojo gastam mais rápido.',
    link: products['bosch-kit-maleta-titanio-103-pecas']?.link || 'https://meli.la/2enDio3',
    image: '/images/blog/1/kit brocas de titanio.webp',
  },
  kitEpi: {
    name: 'Óculos de Proteção Antiembaçante',
    tag: 'Segurança na Bancada',
    description:
      'Protege os olhos contra limalhas metálicas e serragem ao fazer pré-furos em madeira e perfis leves.',
    link: products['Óculos de proteção']?.link || 'https://meli.la/1XUZWGd',
    image: '/images/blog/1/Kit de Acessórios.webp',
  },
};

const faqItems = [
  {
    question: 'A Vonder PFV 012 fura parede de alvenaria ou concreto?',
    answer:
      'Não: o modelo PFV 012 não possui função impacto (martelete), portanto deve ser usado apenas em madeira, MDF, plástico e metais leves; para alvenaria existe a variante com impacto PFV 012i.',
  },
  {
    question: 'Quanto tempo demora para carregar a bateria da Vonder PFV 012?',
    answer:
      'O carregador bivolt automático leva entre 3 e 5 horas para completar a carga da bateria de 12V, exigindo planejamento antes de iniciar grandes montagens sequenciais.',
  },
  {
    question: 'Os bits e brocas que acompanham a maleta são suficientes?',
    answer:
      'Eles resolvem emergências iniciais assim que você abre a maleta, mas têm durabilidade limitada em uso recorrente; trocar por bits e brocas de aço rápido superiores evita espanamentos.',
  },
  {
    question: 'Qual a diferença da Vonder PFV 012 para a PFV 012i?',
    answer:
      'A PFV 012 é focada apenas em parafusar e furar madeira, MDF e metal leve, enquanto a PFV 012i adiciona o terceiro modo com impacto para pequenos furos residenciais em tijolo e reboco.',
  },
];

const Check = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const X = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const Info = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
);

const ChevronDown = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const ChevronUp = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <polyline points="18 15 12 9 6 15" />
  </svg>
);

const ArrowRight = ({ size = 18, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const HelpCircle = ({ size = 22, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const ShoppingBag = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);

export const ParafusadeiraVonderPfv012EBoa: React.FC = () => {
  const [quizProfile, setQuizProfile] = useState<'moveis' | 'parede' | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <article className="bg-white">
      {/* Hero Section */}
      <header className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blog/melhor-furadeira-e-parafusadeira/ParafusadeiraFuradeira-Com-Bateria-PFV-012.webp"
            alt="Parafusadeira Vonder PFV 012 12V com maleta na bancada"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-20 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-[#FFD700]/20 text-[#FFD700] border border-[#FFD700]/40 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
            Review Individual 12V
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            Parafusadeira Vonder PFV 012 é Boa em 2026?
            <span className="text-[#FFD700] block mt-2">Análise de Torque, Bateria 12V e Limites</span>
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-4 text-gray-300 text-sm md:text-base">
            <a
              href="/author/severino-torquato/"
              className="flex items-center gap-2 hover:text-[#FFD700] transition-colors font-semibold"
            >
              <img
                src="/images/autores/severino-torquato-small.webp"
                alt=""
                aria-hidden="true"
                width={32}
                height={32}
                className="w-8 h-8 rounded-full border-2 border-[#FFD700] object-cover"
              />
              Por Severino Torquato
            </a>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Introdução Direta */}
        <section className="max-w-none text-gray-700 mb-12">
          <p className="mb-5 leading-relaxed text-lg sm:text-xl font-medium text-gray-800">
            Avaliar se a parafusadeira Vonder PFV 012 é boa começa por entender a sua proposta prática: ser uma máquina leve de 1 kg, com 23 Nm de torque e 18 ajustes de embreagem para substituir chaves manuais em casa.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Com mandril de aperto rápido de 3/8&quot; (10 mm), luz LED, indicador de carga e maleta organizada, ela resolve montagens de móveis em MDF, madeira macia e furos em chapas metálicas leves sem depender de tomadas.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Abaixo detalhamos seus pontos fortes, o tempo de recarga entre 3 e 5 horas e como ela se compara a outras linhas da marca em{' '}
            <a href="/parafusadeira-vonder-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
              parafusadeira Vonder é boa
            </a>
            .
          </p>
        </section>

        {/* Simulador Rápido Compacto */}
        <section className="my-10 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
          <h2 className="text-xl sm:text-2xl font-bold text-[#FFD700] mb-2">
            Simulador Rápido: A Vonder PFV 012 Atende Sua Demanda?
          </h2>
          <p className="text-gray-300 text-sm mb-5">
            Selecione o uso predominante para ver se o modelo encaixa no seu perfil:
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setQuizProfile('moveis')}
              className={`py-3.5 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center cursor-pointer ${
                quizProfile === 'moveis'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Montar Móveis, MDF e Reparos em Casa</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => setQuizProfile('parede')}
              className={`py-3.5 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center cursor-pointer ${
                quizProfile === 'parede'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Furar Alvenaria ou Ritmo Sem Pausas</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>
          </div>

          {quizProfile && (
            <div className="mt-5 p-4 bg-gray-800/80 border border-gray-700 rounded-xl text-sm text-gray-200 leading-relaxed">
              {quizProfile === 'moveis' ? (
                <p>
                  Recomendação direta: a{' '}
                  <a href="#vonder-pfv-012" className="text-[#FFD700] font-bold underline">
                    Vonder PFV 012 12V
                  </a>{' '}
                  entrega 23 Nm com 18 regulagens para assentar parafusos em MDF sem rachar a peça, pesando cerca de 1 kg.
                </p>
              ) : (
                <p>
                  Recomendação direta: ela não tem impacto e recarrega em 3 a 5 horas; compare versões com percussão ou duas baterias em{' '}
                  <a href="/melhor-parafusadeira-12v/" className="text-[#FFD700] font-bold underline">
                    melhores parafusadeiras 12V
                  </a>
                  .
                </p>
              )}
            </div>
          )}
        </section>

        {/* Vitrine / Tabela Resumo Mobile-First */}
        <section id="vitrine" className="mb-16 max-w-[850px] mx-auto bg-white p-3 rounded-2xl sm:p-6 border border-gray-200 shadow-sm">
          <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
            A Escolha em Destaque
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
                {showcaseItems.map((item) => {
                  const prod = products[item.productId];
                  const displayName = prod?.name || item.shortName;
                  const affiliateUrl = prod?.link || '#';
                  return (
                    <tr key={item.id} className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50/80 transition-colors">
                      <td className="p-2 align-middle text-center">
                        <div className="w-[45px] h-[45px] sm:w-[60px] sm:h-[60px] border border-gray-200 rounded flex items-center justify-center p-0.5 bg-white mx-auto">
                          <img
                            src={item.thumbImage}
                            alt={displayName}
                            title={displayName}
                            width={60}
                            height={60}
                            className="max-w-full max-h-full block object-contain mix-blend-multiply"
                            loading="lazy"
                          />
                        </div>
                      </td>
                      <td className="p-2 align-middle">
                        <a
                          href={`#${item.id}`}
                          className="text-sm sm:text-base font-bold text-[#1a1a1a] hover:text-[#854d0e] hover:underline leading-tight block"
                        >
                          {item.shortName}
                        </a>
                        <div className="text-[11px] text-gray-600 mt-1 md:hidden">{item.category}</div>
                        <div className="text-[11px] font-bold text-[#854d0e] mt-0.5 sm:hidden">Nota: {item.score} / 10</div>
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
        </section>

        {/* Review Completo Vonder PFV 012 */}
        <section id="vonder-pfv-012" className="scroll-mt-24 mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
            Vonder PFV 012 12V: Controle Fino Para Reparos Sem Esforço
          </h2>
          <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
            <img
              src="/images/blog/melhor-furadeira-e-parafusadeira/ParafusadeiraFuradeira-Com-Bateria-PFV-012.webp"
              alt="Parafusadeira e Furadeira Vonder PFV 012 12V com maleta e acessórios"
              width={800}
              height={533}
              loading="lazy"
              className="max-h-80 w-auto object-contain mix-blend-multiply"
            />
          </div>

          <div className="text-gray-700">
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Com 23 Nm de torque máximo divididos em 18 posições de embreagem mais modo furadeira, a Vonder PFV 012 entrega controle suficiente para montar móveis planejados ou ajustar dobradiças sem espanar cabeças de parafusos.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              O mandril de aperto rápido de 3/8&quot; (10 mm) agiliza a troca entre broca e ponta sem usar chaves extras, enquanto o peso aproximado de 1 kg com empunhadura emborrachada e luz LED facilita trabalhar dentro de armários escuros.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Por outro lado, a bateria única de 12V leva entre 3 e 5 horas no carregador bivolt para recarregar por completo, exigindo organização prévia antes de iniciar montagens extensas.
            </p>
          </div>

          <AffiliateCard id="Vonder Parafusadeira/Furadeira PFV 012" />

          {/* Tabela Ficha Técnica */}
          <div className="bg-gray-50 rounded-xl p-6 md:p-7 border border-gray-200 mt-8">
            <h3 className="text-xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
              <Info className="text-[#854d0e]" /> Especificações Técnicas da Vonder PFV 012
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm text-left">
                <tbody>
                  {comparativeSpecs.map((row) => (
                    <tr key={row.param} className="border-b border-gray-200 last:border-b-0">
                      <th className="py-2.5 pr-4 font-bold text-[#1a1a1a] w-48">{row.param}</th>
                      <td className="py-2.5 text-gray-700">{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-green-50 p-6 rounded-xl border border-green-100">
              <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                <Check size={18} /> Prós
              </h4>
              <ul className="space-y-2 text-green-800 text-sm">
                <li>Torque de 23 Nm com 18 posições evita espanar MDF</li>
                <li>Mandril de aperto rápido (10 mm) e peso leve de 1 kg</li>
                <li>Empunhadura emborrachada confortável, LED e indicador de carga</li>
                <li>Maleta organizada e ampla rede de suporte nacional</li>
              </ul>
            </div>
            <div className="bg-red-50 p-6 rounded-xl border border-red-100">
              <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                <X size={18} /> Contras
              </h4>
              <ul className="space-y-2 text-red-800 text-sm">
                <li>Recarga lenta entre 3 e 5 horas na tomada</li>
                <li>Não possui função impacto e acessórios iniciais são simples</li>
              </ul>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-yellow-50 p-5 rounded-xl border border-[#FFD700]/40">
              <h4 className="font-bold text-[#713f12] mb-2 text-sm uppercase">Quando vale a pena</h4>
              <p className="text-sm text-gray-800 leading-relaxed">
                Para quem busca abandonar chaves manuais em casa, montar móveis com precisão e fazer ajustes leves em madeira e chapas finas gastando pouco.
              </p>
            </div>
            <div className="bg-gray-100 p-5 rounded-xl border border-gray-200">
              <h4 className="font-bold text-gray-800 mb-2 text-sm uppercase">Quando evitar</h4>
              <p className="text-sm text-gray-700 leading-relaxed">
                Caso precise furar paredes de tijolo e concreto ou trabalhar profissionalmente o dia todo sem pausas longas de carregamento.
              </p>
            </div>
          </div>
        </section>

        {/* Banner do Meio */}
        <BunnerDoMeio />

        {/* Cross-Sell Estratégico */}
        <section className="my-16 p-6 md:p-8 bg-gradient-to-br from-yellow-50 to-orange-50/70 rounded-2xl border-2 border-[#FFD700]/50 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <ShoppingBag className="text-[#854d0e]" />
            <h2 className="text-2xl font-bold text-[#1a1a1a]">
              Acessórios Para Elevar o Desempenho da Vonder PFV 012
            </h2>
          </div>
          <p className="text-gray-700 mb-6 text-sm sm:text-base">
            Como os bits e brocas inclusos no estojo servem apenas como kit inicial de emergência, somar{' '}
            <a href="/melhor-bits-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
              melhores bits para parafusadeira
            </a>{' '}
            e brocas de aço rápido evita desgastes prematuros.
          </p>

          <div className="grid sm:grid-cols-3 gap-4">
            {Object.values(crossSellProducts).map((item) => (
              <div key={item.name} className="bg-white p-4 rounded-xl border border-gray-200 flex flex-col justify-between shadow-sm">
                <div>
                  <span className="inline-block bg-yellow-100 text-[#713f12] text-[11px] font-bold px-2.5 py-0.5 rounded-full mb-3">
                    {item.tag}
                  </span>
                  <div className="h-28 flex items-center justify-center bg-gray-50 rounded-lg mb-3 p-2">
                    <img
                      src={item.image}
                      alt={item.name}
                      width={120}
                      height={120}
                      loading="lazy"
                      className="max-h-full object-contain mix-blend-multiply"
                    />
                  </div>
                  <h3 className="font-bold text-[#1a1a1a] text-sm mb-1.5">{item.name}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed mb-4">{item.description}</p>
                </div>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer sponsored nofollow"
                  className="block text-center bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] font-bold text-xs py-2.5 px-3 rounded-lg transition-colors"
                >
                  Ver Oferta
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Guia de Uso e Limitações */}
        <section className="space-y-10 text-gray-700 mb-16">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
              Quando Usar Modo Parafusadeira vs Furadeira em Madeira, MDF e Metal
            </h2>
            <div className="my-6 flex justify-center bg-gray-50 rounded-2xl p-4 border border-gray-100">
              <img
                src="/images/blog/melhor-furadeira-e-parafusadeira/Parafusadeira-Vonder-PFV-012 quando usar cada função.webp"
                alt="Parafusadeira e furadeira Vonder PFV 012 alternando entre parafusar e furar"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-72 w-auto object-contain rounded-xl"
              />
            </div>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Ao montar móveis em MDF ou madeiras médias, use o seletor nas 18 posições numéricas para limitar o aperto e impedir que a cabeça afunde na chapa — consulte a faixa ideal em{' '}
              <a href="/qual-o-melhor-torque-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                torque para parafusadeira
              </a>
              .
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Já no ícone de broca (0 a 650 rpm), ela realiza furos limpos em madeiras macias e chapas finas de alumínio com o auxílio da reversão para recuar facilmente, tema que detalhamos em{' '}
              <a href="/como-furar-madeira-com-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                como furar madeira com parafusadeira
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
              Cuidados de Segurança e Confiabilidade da Marca Vonder
            </h2>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Por não possuir função impacto nem motor dimensionado para alvenaria dura, nunca tente forçar a PFV 012 contra concreto ou madeiras maciças espessas, preservando engrenagens e baterias por vários anos.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Coloque sempre o seletor em posição neutra antes de trocar pontas no mandril, use óculos de proteção e conte com a rede consolidada de assistência técnica e selo Inmetro da Vonder em território nacional.
            </p>
          </div>

          {/* Dica do Especialista */}
          <div className="bg-amber-50 border-l-4 border-[#FFD700] p-6 rounded-r-xl">
            <h3 className="font-bold text-[#1a1a1a] text-lg mb-2 flex items-center gap-2">
              <Info className="text-[#854d0e]" /> Dica do Especialista na Bancada
            </h3>
            <p className="text-gray-800 text-sm sm:text-base leading-relaxed">
              Como a recarga da Vonder PFV 012 demora de 3 a 5 horas, deixe a bateria completar a carga na véspera de montar um guarda-roupa ou estante grande para não interromper o serviço na metade.
            </p>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 flex items-center gap-2">
            <HelpCircle className="text-[#854d0e]" /> Perguntas Frequentes Sobre a Vonder PFV 012
          </h2>
          <div className="space-y-3">
            {faqItems.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.question} className="border border-gray-200 rounded-xl overflow-hidden bg-white">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-5 text-left font-bold text-[#1a1a1a] flex justify-between items-center gap-4 hover:bg-gray-50 transition-colors cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span>{item.question}</span>
                    {isOpen ? <ChevronUp className="shrink-0 text-[#854d0e]" /> : <ChevronDown className="shrink-0 text-gray-500" />}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-gray-700 text-sm sm:text-base leading-relaxed border-t border-gray-100 pt-3">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Conclusão */}
        <section className="bg-[#1a1a1a] text-white p-8 md:p-10 rounded-2xl shadow-xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#FFD700] mb-5">
            Conclusão: A Vonder PFV 012 Vale a Pena?
          </h2>
          <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
            <p className="leading-relaxed">
              Sim: para uso doméstico, montagem de móveis e pequenos reparos sem parede de alvenaria, a Vonder PFV 012 entrega ótimo custo-benefício com 23 Nm, 18 níveis de ajuste e peso leve de 1 kg.
            </p>
            <p className="leading-relaxed">
              Ela cumpre com folga a transição das chaves manuais para uma máquina prática com LED e maleta, bastando planejar a recarga de 3 a 5 horas e substituir futuramente bits simples por pontas mais resistentes.
            </p>
            <p className="leading-relaxed">
              Só evite escolhê-la se precisar furar tijolo e concreto ou trabalhar profissionalmente sem pausas — nesses casos, prefira modelos com impacto e bateria de carga rápida.
            </p>
          </div>
        </section>
      </div>
      <ExitIntentPopup />
    </article>
  );
};
