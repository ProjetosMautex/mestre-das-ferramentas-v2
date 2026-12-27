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
    id: 'black-decker-560w',
    productId: 'Furadeira Black+Decker 560W',
    shortName: 'Black+Decker 560W de Impacto',
    category: 'Reparos Domésticos e Bricolagem (1,9 kg)',
    score: '9.1',
    thumbImage:
      '/images/blog/melhor-parafusadeira-custo-beneficio/furadeira-bleken-decker-560w-e-boa_.webp',
  },
];

const comparativeSpecs = [
  { param: 'Potência Nominal', detail: '560W com motor de duplo isolamento (110V/127V ou 220V — não é bivolt)' },
  { param: 'Velocidade e Reversão', detail: 'Até 2.800 rpm com controle variável e giro reversível' },
  { param: 'Impactos por Minuto', detail: 'Até 45.000 ipm com botão trava para uso contínuo' },
  { param: 'Mandril', detail: '3/8" (10 mm) compatível com brocas comuns e empunhadura Soft Grip' },
  { param: 'Capacidade de Furação', detail: 'Até 30 mm em madeira e até 13 mm em aço/alvenaria conforme especificação' },
  { param: 'Peso e Cabo', detail: 'Cerca de 1,9 kg com cabo elétrico próximo de 2 metros' },
];

const crossSellProducts = {
  kitTitanio103: {
    name: 'Kit Maleta Titânio 103 Peças Bosch',
    tag: 'Resolve Falta de Maleta e Brocas',
    description:
      'Como versões simples da Black+Decker 560W vêm sem brocas e sem estojo rígido, este kit entrega maleta, madeira, metal e pontas.',
    link: products['bosch-kit-maleta-titanio-103-pecas']?.link || 'https://meli.la/2enDio3',
    image: '/images/blog/1/kit brocas de titanio.webp',
  },
  brocasCyl1: {
    name: 'Jogo de Brocas para Concreto Bosch CYL-1',
    tag: 'Parede e Alvenaria',
    description:
      'Pontas em carbeto com espiral em "U" para tirar pó rapidamente e não sobrecarregar o motor em tijolo ou concreto.',
    link: products['Jogo de Broca para Concreto – Bosch']?.link || 'https://meli.la/19bjqfn',
    image: '/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Broca-para-Concreto-Bosch.webp',
  },
  kitEpi: {
    name: 'Óculos de Proteção Antiembaçante',
    tag: 'Segurança na Bancada',
    description:
      'Protege os olhos contra lascas e poeira geradas em alta rotação até 2.800 rpm e impacto de 45.000 ipm.',
    link: products['Óculos de proteção']?.link || 'https://meli.la/1XUZWGd',
    image: '/images/blog/1/Kit de Acessórios.webp',
  },
};

const faqItems = [
  {
    question: 'Qual é a melhor furadeira Black+Decker para ter em casa?',
    answer:
      'Para uso misto em alvenaria leve, madeira e metal na tomada, o modelo de impacto 560W (linha TM500) entrega o melhor custo-benefício; já para montagens rápidas sem fio, opções de 12V garantem mais mobilidade.',
  },
  {
    question: 'Quanto custa em média uma furadeira Black+Decker 560W?',
    answer:
      'Em condições normais de varejo, a versão básica de 560W costuma oscilar perto de R$ 170 a R$ 210, subindo para a faixa de R$ 300 a R$ 500 em kits com maleta recheada ou modelos sem fio.',
  },
  {
    question: 'Qual a diferença da Black+Decker 560W para uma furadeira Bosch de entrada?',
    answer:
      'A Black+Decker 560W prioriza preço baixo e uso residencial eventual, enquanto furadeiras Bosch (como GSB 450 ou GSB 550 RE) cobram um pouco mais focando maior tolerância térmica e acabamento de linha profissional leve.',
  },
  {
    question: 'A furadeira Black+Decker 560W já vem com brocas e maleta?',
    answer:
      'Na versão padrão mais econômica ela acompanha apenas a máquina, chave de mandril e empunhadura auxiliar (sem brocas nem estojo), exigindo conferir o conteúdo do kit antes de fechar o pedido.',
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

export const FuradeiraBlekenDecker560wEBoa: React.FC = () => {
  const [quizProfile, setQuizProfile] = useState<'casa' | 'pesado' | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <article className="bg-white">
      {/* Hero Section */}
      <header className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blog/melhor-parafusadeira-custo-beneficio/furadeira-bleken-decker-560w-e-boa_.webp"
            alt="Furadeira de impacto Black+Decker 560W avaliada na bancada"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-20 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-[#FFD700]/20 text-[#FFD700] border border-[#FFD700]/40 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
            Review Furadeira Residencial
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            Furadeira Black+Decker 560W é Boa em 2026?
            <span className="text-[#FFD700] block mt-2">Análise de Desempenho, Duplo Isolamento e Limites</span>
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
            Avaliar se a furadeira Black+Decker 560W (TM500) é boa exige olhar o pacote prático que ela entrega para casa: 560W com impacto até 45.000 ipm, mandril de 3/8&quot;, cabo perto de 2 metros e botão trava por preço de entrada.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Com velocidade variável reversível até 2.800 rpm e motor com duplo isolamento, ela resolve furos em alvenaria leve, madeira e metais finos, lembrando apenas que a versão básica não acompanha brocas nem estojo.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Se quiser comparar esse modelo diretamente com alternativas de potência semelhante para uso doméstico, confira também o teste da{' '}
            <a href="/furadeira-bosch-550w-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
              furadeira Bosch GSB 550 RE
            </a>
            .
          </p>
        </section>

        {/* Simulador Rápido Compacto */}
        <section className="my-10 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
          <h2 className="text-xl sm:text-2xl font-bold text-[#FFD700] mb-2">
            Simulador Rápido: A Black+Decker 560W Atende Você?
          </h2>
          <p className="text-gray-300 text-sm mb-5">
            Selecione sua demanda principal para ver se o modelo faz sentido para a sua bancada:
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setQuizProfile('casa')}
              className={`py-3.5 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center cursor-pointer ${
                quizProfile === 'casa'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Reparos em Casa, Quadros e Prateleiras</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => setQuizProfile('pesado')}
              className={`py-3.5 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center cursor-pointer ${
                quizProfile === 'pesado'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Vigas de Aço ou Concreto Muito Denso</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>
          </div>

          {quizProfile && (
            <div className="mt-5 p-4 bg-gray-800/80 border border-gray-700 rounded-xl text-sm text-gray-200 leading-relaxed">
              {quizProfile === 'casa' ? (
                <p>
                  Recomendação direta: a{' '}
                  <a href="#black-and-decker-560w" className="text-[#FFD700] font-bold underline">
                    Black+Decker 560W
                  </a>{' '}
                  entrega excelente relação custo-benefício para instalações residenciais, pedindo apenas acrescentar um kit básico de brocas se pegar a versão avulsa.
                </p>
              ) : (
                <p>
                  Recomendação direta: sob esforço extremo em vigas de aço ou concreto estrutural ela perde rotação; avalie máquinas mais fortes no ranking de{' '}
                  <a href="/melhor-furadeira/" className="text-[#FFD700] font-bold underline">
                    melhores furadeiras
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

        {/* Review Completo Black+Decker 560W */}
        <section id="black-and-decker-560w" className="scroll-mt-24 mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
            Desempenho em Várias Situações, Mandril 3/8&quot; e Ergonomia Soft Grip
          </h2>
          <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
            <img
              src="/images/blog/melhor-parafusadeira-custo-beneficio/furadeira-bleken-decker-560w-e-boa_.webp"
              alt="Furadeira Black+Decker 560W com empunhadura Soft Grip"
              width={800}
              height={533}
              loading="lazy"
              className="max-h-80 w-auto object-contain mix-blend-multiply"
            />
          </div>

          <div className="text-gray-700">
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Os 560W da Black+Decker entregam rotação variável até 2.800 rpm e sistema de impacto de até 45.000 ipm para furar madeira, metal e paredes residenciais com estabilidade sem depender de baterias.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Seu mandril de 3/8&quot; (10 mm), a empunhadura lateral e o acabamento Soft Grip garantem controle firme no punho, somando cabo elétrico próximo de 2 metros para alcançar pontos altos com menos extensões.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Fique atento aos dois pontos que o peso de 1,9 kg e o formato de entrada cobram: em posições longas acima da cabeça o braço cansa mais cedo, o ruído é perceptível e a embalagem básica não inclui brocas nem maleta.
            </p>
          </div>

          <AffiliateCard id="Furadeira Black+Decker 560W" />

          {/* Ficha Técnica + Imagem da Maleta */}
          <div className="mt-10">
            <h3 className="text-xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
              <Info className="text-[#854d0e]" /> Especificações Técnicas da Black+Decker 560W
            </h3>
            <div className="w-full flex justify-center mb-6 bg-gray-50 rounded-2xl p-4 border border-gray-100">
              <img
                src="/images/blog/melhor-parafusadeira-custo-beneficio/maleta-da-furadeira-bleken-decker-560w.webp"
                alt="Conjunto e maleta da furadeira Black+Decker 560W"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-72 w-auto object-contain rounded-xl"
              />
            </div>
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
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
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-green-50 p-6 rounded-xl border border-green-100">
              <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                <Check size={18} /> Prós
              </h4>
              <ul className="space-y-2 text-green-800 text-sm">
                <li>Boa relação potência-preço com 560W e 45.000 IPM</li>
                <li>Gatilho com velocidade variável reversível e botão trava</li>
                <li>Empunhadura Soft Grip e motor com duplo isolamento</li>
                <li>Versátil para madeira, alvenaria leve e metal doméstico</li>
              </ul>
            </div>
            <div className="bg-red-50 p-6 rounded-xl border border-red-100">
              <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                <X size={18} /> Contras
              </h4>
              <ul className="space-y-2 text-red-800 text-sm">
                <li>Versão básica sai sem brocas e sem estojo rígido</li>
                <li>Peso de 1,9 kg, ruído perceptível e não é bivolt</li>
              </ul>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-yellow-50 p-5 rounded-xl border border-[#FFD700]/40">
              <h4 className="font-bold text-[#713f12] mb-2 text-sm uppercase">Quando vale a pena</h4>
              <p className="text-sm text-gray-800 leading-relaxed">
                Para quem busca gastar pouco em uma furadeira elétrica de marca consolidada para manter a casa em ordem, instalar suportes e fazer reparos casuais.
              </p>
            </div>
            <div className="bg-gray-100 p-5 rounded-xl border border-gray-200">
              <h4 className="font-bold text-gray-800 mb-2 text-sm uppercase">Quando evitar</h4>
              <p className="text-sm text-gray-700 leading-relaxed">
                Se o trabalho envolve vigas de aço espesso ou concreto estrutural denso todos os dias, onde o motor tende a perder rotação sob carga severa.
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
              Itens Indispensáveis Para Completar a Black+Decker 560W
            </h2>
          </div>
          <p className="text-gray-700 mb-6 text-sm sm:text-base">
            Como a versão de entrada não inclui estojo nem jogo de brocas, adicionar um conjunto completo e{' '}
            <a href="/melhor-broca-para-concreto/" className="text-[#854d0e] font-semibold hover:underline">
              brocas adequadas para concreto
            </a>{' '}
            já coloca a máquina pronta para qualquer parede ou madeira.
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

        {/* Segurança, Voltagem e Cuidados */}
        <section className="space-y-10 text-gray-700 mb-16">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
              Trava de Uso Contínuo, Duplo Isolamento e Atenção à Voltagem
            </h2>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              O botão de trava permite manter o giro acionado em séries consecutivas sem cansar os dedos, enquanto o motor com duplo isolamento adiciona proteção elétrica ao operador.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Como a Black+Decker 560W não é bivolt, confira atentamente se comprou a versão 110V/127V ou 220V da sua tomada seguindo{' '}
              <a href="/como-saber-se-a-furadeira-e-110-ou-220/" className="text-[#854d0e] font-semibold hover:underline">
                como identificar a voltagem da furadeira
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
              Recomendações de Segurança e Manutenção Pós-Uso
            </h2>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Sempre desligue da tomada antes de ajustar ou trocar a broca no mandril de 3/8&quot;, trabalhe com óculos de proteção e mantenha o espaço iluminado e organizado para evitar acidentes.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Após encerrar os furos, limpe a poeira das saídas de ar e guarde em local seco — ou compare alternativas nacionais e importadas na mesma faixa de preço no review da{' '}
              <a href="/furadeira-skil-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                furadeira Skil 6600
              </a>
              .
            </p>
          </div>

          {/* Dica do Especialista */}
          <div className="bg-amber-50 border-l-4 border-[#FFD700] p-6 rounded-r-xl">
            <h3 className="font-bold text-[#1a1a1a] text-lg mb-2 flex items-center gap-2">
              <Info className="text-[#854d0e]" /> Dica do Especialista na Bancada
            </h3>
            <p className="text-gray-800 text-sm sm:text-base leading-relaxed">
              Use sempre a empunhadura lateral fornecida com a Black+Decker 560W ao furar paredes ou madeiras grossas: além de compensar o peso de 1,9 kg, ela dá firmeza extra caso a ponta encontre uma resistência súbita.
            </p>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 flex items-center gap-2">
            <HelpCircle className="text-[#854d0e]" /> Perguntas Frequentes Sobre a Black+Decker 560W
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
            Conclusão: A Furadeira Black+Decker 560W Vale a Pena?
          </h2>
          <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
            <p className="leading-relaxed">
              Sim: para reparos domésticos, montagens e pequenas melhorias em casa, a Black+Decker 560W entrega exatamente o que promete com preço competitivo, controle variável e duplo isolamento.
            </p>
            <p className="leading-relaxed">
              Ela supera furadeiras descartáveis desconhecidas em confiabilidade mecânica e rede de peças, bastando incluir um bom jogo de brocas se comprar o pacote básico sem acessórios.
            </p>
            <p className="leading-relaxed">
              Só evite escolhê-la se o foco for uso pesado contínuo em aço espesso ou concreto estrutural — cenários em que uma furadeira de categoria profissional acima de 700W fará diferença real.
            </p>
          </div>
        </section>
      </div>
      <ExitIntentPopup />
    </article>
  );
};
