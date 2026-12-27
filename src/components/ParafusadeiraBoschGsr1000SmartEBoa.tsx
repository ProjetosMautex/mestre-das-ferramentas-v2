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
    id: 'gsr-1000-smart',
    productId: 'parafusadeira-bosch-gsr-1000',
    shortName: 'Bosch GSR 1000 Smart 12V',
    category: 'Móveis e Reparos Domésticos (0,9 kg)',
    score: '9.3',
    thumbImage: '/images/blog/melhor-parafusadeira/Parafusadeira Furadeira Bosch GSR 1000-thumb.webp',
  },
];

const comparativeSpecs = [
  { param: 'Alimentação Elétrica', detail: '12V (Bateria embutida de íons de lítio, 1,5 Ah)' },
  { param: 'Força de Aperto', detail: '15 Nm (calibrada para materiais macios e MDF)' },
  { param: 'Velocidade de Giro', detail: '0 – 700 RPM com controle eletrônico no gatilho' },
  { param: 'Sistema de Encaixe', detail: 'Mandril de aperto rápido de 1/4" (6 mm)' },
  { param: 'Massa Total', detail: 'Aproximadamente 0,9 kg' },
  { param: 'Capacidade de Impacto', detail: 'Não possui (foco exclusivo em móveis, não alvenaria)' },
  { param: 'Recarga e Extras', detail: 'Carregador bivolt (~60 min), LED integrado e indicador de carga' },
];

const crossSellProducts = {
  kitBits25: {
    name: 'Bosch Kit Mini X-Line 25 Pontas',
    tag: 'Ideal Para Encaixe 6 mm',
    description:
      'Pontas curtas tratadas e extensor magnético perfeitos para o mandril de 1/4" da GSR 1000 Smart sem espanar fendas.',
    link: products['BOSCH Kit de Pontas para Parafusar Mini X-Line com 25 Peças ｜ 2 607 017 400']?.link || '#',
    image: '/images/blog/melhor-furadeira/Kit-de-Pontas-para-Parafusar-Mini-X-Line-com-25-Pecas-｜-2-607-017-400.webp',
  },
  kitTitanio103: {
    name: 'Kit Maleta Titânio 103 Peças Bosch',
    tag: 'Brocas Finas Até 6 mm',
    description:
      'Traz brocas de aço rápido e madeira nas bitolas compatíveis até 6 mm além de vários bits de reposição.',
    link: products['bosch-kit-maleta-titanio-103-pecas']?.link || 'https://meli.la/2enDio3',
    image: '/images/blog/1/kit brocas de titanio.webp',
  },
  kitEpi: {
    name: 'Óculos de Proteção Antiembaçante',
    tag: 'Segurança na Bancada',
    description:
      'Protege os olhos contra serragem fina de MDF e cavacos durante pré-furos e montagens acima dos ombros.',
    link: products['Óculos de proteção']?.link || 'https://meli.la/1XUZWGd',
    image: '/images/blog/1/Kit de Acessórios.webp',
  },
};

const faqItems = [
  {
    question: 'A Bosch GSR 1000 Smart consegue furar parede de alvenaria ou concreto?',
    answer:
      'Não: ela não possui função impacto (martelete), portanto seu uso deve se restringir a madeira, MDF, drywall, plástico e metais finos de até 6 mm para não sobrecarregar o motor nem quebrar as engrenagens.',
  },
  {
    question: 'A bateria de 12V da GSR 1000 Smart é removível?',
    answer:
      'Não, a bateria de íons de lítio de 1,5 Ah fica integrada na empunhadura para reduzir peso (0,9 kg) e tamanho; quando descarrega, basta plugar o carregador bivolt por cerca de 60 minutos.',
  },
  {
    question: 'Qual é o tamanho máximo de broca aceito no mandril?',
    answer:
      'O mandril de aperto rápido tem capacidade de 1/4" (6 mm), aceitando bits hexagonais padrão e brocas com haste de até 6 mm (ou pontas para furo guia em madeira macia).',
  },
  {
    question: 'Qual a diferença da GSR 1000 Smart para a Bosch GSR 12V-15?',
    answer:
      'A GSR 1000 Smart prioriza preço enxuto, kit doméstico completo e 0,9 kg com bateria fixa, enquanto a GSR 12V-15 dobra o torque (30 Nm), tem duas velocidades e baterias removíveis para marcenaria contínua.',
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

export const ParafusadeiraBoschGsr1000SmartEBoa: React.FC = () => {
  const [quizProfile, setQuizProfile] = useState<'moveis' | 'parede' | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <article className="bg-white">
      {/* Hero Section */}
      <header className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blog/1/parafusadeira-bosch-gsr-1000-smart-e-boa.webp"
            alt="Parafusadeira Bosch GSR 1000 Smart 12V na bancada"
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
            Bosch GSR 1000 Smart é Boa em 2026?
            <span className="text-[#FFD700] block mt-2">Análise de Torque, Bateria Fixa e Uso Real</span>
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
            Avaliar se a parafusadeira Bosch GSR 1000 Smart é boa exige partir de um ponto objetivo: ela pesa apenas 0,9 kg e entrega 15 Nm com bateria integrada para resolver montagens de móveis e pequenos reparos sem cansar o pulso.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Ao mesmo tempo, o mandril de 6 mm, a ausência de impacto e a bateria fixa de 1,5 Ah com carga de uma hora deixam claro que ela não foi feita para perfurar alvenaria nem trabalhar em escala pesada.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Abaixo detalhamos ficha técnica, testes em MDF e madeira, limites reais e quando compensa migrar para outras opções no guia de{' '}
            <a href="/melhor-parafusadeira-12v/" className="text-[#854d0e] font-semibold hover:underline">
              melhores parafusadeiras 12V
            </a>
            .
          </p>
        </section>

        {/* Simulador Rápido Compacto */}
        <section className="my-10 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
          <h2 className="text-xl sm:text-2xl font-bold text-[#FFD700] mb-2">
            Simulador Rápido: O Que Você Mais Valoriza na Compra?
          </h2>
          <p className="text-gray-300 text-sm mb-5">
            Selecione o seu objetivo principal para conferir se a GSR 1000 Smart atende você:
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
              <span>Leveza Para Móveis, Gavetas e Casa</span>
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
              <span>Furar Parede ou Uso Contínuo em Obra</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>
          </div>

          {quizProfile && (
            <div className="mt-5 p-4 bg-gray-800/80 border border-gray-700 rounded-xl text-sm text-gray-200 leading-relaxed">
              {quizProfile === 'moveis' ? (
                <p>
                  Recomendação direta: a{' '}
                  <a href="#gsr-1000-smart" className="text-[#FFD700] font-bold underline">
                    Bosch GSR 1000 Smart
                  </a>{' '}
                  encaixa exatamente nesse perfil com 0,9 kg, recarga rápida de 60 minutos, LED frontal e controle suave de gatilho até 700 RPM.
                </p>
              ) : (
                <p>
                  Recomendação direta: ela não tem função impacto nem bateria removível; para parede e alvenaria pesada, avalie opções em{' '}
                  <a href="/melhor-parafusadeira-de-impacto/" className="text-[#FFD700] font-bold underline">
                    melhores parafusadeiras de impacto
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
            Modelo em Destaque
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

        {/* Review Principal GSR 1000 Smart */}
        <section id="gsr-1000-smart" className="scroll-mt-24 mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
            Bosch GSR 1000 Smart 12V: Compacta Para Cantos Estreitos
          </h2>
          <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
            <img
              src="/images/blog/melhor-parafusadeira/Parafusadeira Furadeira Bosch GSR 1000.webp"
              alt="Parafusadeira Furadeira Bosch GSR 1000 Smart com maleta e acessórios"
              width={800}
              height={533}
              loading="lazy"
              className="max-h-80 w-auto object-contain mix-blend-multiply"
            />
          </div>

          <div className="text-gray-700">
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Uma das menores da categoria de 12V, a GSR 1000 Smart entra facilmente dentro de nichos de guarda-roupa e gavetas para instalar dobradiças ou corrediças sem bater a carcaça nas laterais.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Seu peso próximo de 0,9 kg combinado à empunhadura emborrachada evita fadiga muscular precoce em montagens longas, enquanto o gatilho eletrônico variável ajuda a assentar o parafuso sem danificar o MDF.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Nas versões de kit completo, a maleta rígida acompanha amplo conjunto de acessórios (chegando a combos com centenas de itens conforme a oferta escolhida), resolvendo furos guia e apertos residenciais logo após abrir a caixa.
            </p>
          </div>

          <AffiliateCard id="parafusadeira-bosch-gsr-1000" />

          {/* Ficha Técnica + Imagem */}
          <div className="my-10">
            <h3 className="text-xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
              <Info className="text-[#854d0e]" /> Ficha Técnica e Especificações da Bosch GSR 1000 Smart
            </h3>
            <div className="w-full flex justify-center mb-6 bg-gray-50 rounded-2xl p-4 border border-gray-100">
              <img
                src="/images/blog/1/Ficha técnica e especificações da Bosch GSR 1000 Smart - Nova.webp"
                alt="Ficha técnica e especificações da Bosch GSR 1000 Smart"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-72 w-auto object-contain rounded-xl"
              />
            </div>
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full border-collapse text-sm text-left">
                <thead className="bg-[#1a1a1a] text-white text-xs uppercase font-bold">
                  <tr>
                    <th className="p-3.5 w-56">Parâmetro Técnico</th>
                    <th className="p-3.5">Especificação Oficial</th>
                  </tr>
                </thead>
                <tbody>
                  {comparativeSpecs.map((row) => (
                    <tr key={row.param} className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50">
                      <th className="p-3.5 font-bold text-[#1a1a1a]">{row.param}</th>
                      <td className="p-3.5 text-gray-700">{row.detail}</td>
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
                <li>Corpo compacto e leve (0,9 kg) com ótima ergonomia</li>
                <li>Carregamento rápido completo em cerca de 60 minutos</li>
                <li>Luz LED no gatilho e indicador de nível de bateria</li>
                <li>Opções de kit completas com maleta rígida Bosch</li>
              </ul>
            </div>
            <div className="bg-red-50 p-6 rounded-xl border border-red-100">
              <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                <X size={18} /> Contras
              </h4>
              <ul className="space-y-2 text-red-800 text-sm">
                <li>Bateria integrada impede troca instantânea por reserva</li>
                <li>Mandril limitado a 6 mm e sem impacto para alvenaria</li>
              </ul>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-yellow-50 p-5 rounded-xl border border-[#FFD700]/40">
              <h4 className="font-bold text-[#713f12] mb-2 text-sm uppercase">Quando vale a pena</h4>
              <p className="text-sm text-gray-800 leading-relaxed">
                Para moradores, adeptos do faça você mesmo e técnicos em manutenção rápida que montam móveis em MDF ou ajustam instalações sem peso excessivo.
              </p>
            </div>
            <div className="bg-gray-100 p-5 rounded-xl border border-gray-200">
              <h4 className="font-bold text-gray-800 mb-2 text-sm uppercase">Quando evitar</h4>
              <p className="text-sm text-gray-700 leading-relaxed">
                Se precisar furar parede de tijolo ou concreto, usar brocas de 8 mm a 10 mm ou trabalhar o dia inteiro sem pausa de 1 hora na tomada.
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
              Acessórios Compatíveis Com o Mandril 6 mm da GSR 1000 Smart
            </h2>
          </div>
          <p className="text-gray-700 mb-6 text-sm sm:text-base">
            Como o encaixe aceita hastes de até 6 mm, usar{' '}
            <a href="/melhor-bits-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
              bits tratados de qualidade
            </a>{' '}
            preserva a cabeça dos parafusos em móveis e evita trocas frequentes.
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

        {/* Seções Técnicas de Uso Real */}
        <section className="space-y-12 text-gray-700 mb-16">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
              Capacidade de Perfuração e Limites da Bateria Integrada
            </h2>
            <div className="my-6 flex justify-center bg-gray-50 rounded-2xl p-4 border border-gray-100">
              <img
                src="/images/blog/1/Capacidade de perfuração e desempenho da Bosch GSR 1000 Smart em madeira.webp"
                alt="Desempenho da Bosch GSR 1000 Smart perfurando madeira"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-72 w-auto object-contain rounded-xl"
              />
            </div>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Em madeira macia, MDF e drywall ela abre furos limpos até cerca de 10 mm usando velocidade de 0 a 700 RPM, enquanto em alumínio e chapas finas metálicas o limite seguro fica perto de 6 mm aplicando pressão gradual.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              A bateria interna de 1,5 Ah garante autonomia suficiente para montar móveis de um cômodo inteiro, exigindo apenas cerca de 60 minutos conectada ao carregador bivolt quando a carga termina.
            </p>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
              Luz LED, Testes na Bancada e Ergonomia
            </h2>
            <div className="grid sm:grid-cols-2 gap-4 my-6">
              <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 flex items-center justify-center">
                <img
                  src="/images/blog/1/Parafusadeira com luz LED integrada iluminando ambiente escuro de trabalho - Novo.webp"
                  alt="Luz LED da Bosch GSR 1000 Smart iluminando área escura"
                  width={800}
                  height={533}
                  loading="lazy"
                  className="max-h-56 w-auto object-contain rounded-xl"
                />
              </div>
              <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 flex items-center justify-center">
                <img
                  src="/images/blog/melhor-parafusadeira-custo-beneficio/Capacidade-de-Perfuracao-da-Bosch-GSR-1000-Smart.webp"
                  alt="Teste prático de perfuração e fixação com a Bosch GSR 1000 Smart"
                  width={800}
                  height={533}
                  loading="lazy"
                  className="max-h-56 w-auto object-contain rounded-xl"
                />
              </div>
            </div>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              O LED ativado pelo gatilho elimina sombras dentro de gabinetes e o indicador de carga na carcaça evita surpresas no meio do aperto, mantendo firmeza no mandril em furos-guia e assentamento preciso de parafusos.
            </p>
            <div className="my-6 flex justify-center bg-gray-50 rounded-2xl p-4 border border-gray-100">
              <img
                src="/images/blog/1/Destaques positivos e benefícios da ergonomia da Bosch GSR 1000 Smart.webp"
                alt="Benefícios de ergonomia e maleta completa da Bosch GSR 1000 Smart"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-72 w-auto object-contain rounded-xl"
              />
            </div>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Na hora da compra, exija nota fiscal para garantir os 12 meses de cobertura oficial Bosch, confira o lacre original da caixa e priorize versões com maleta rígida para proteger as células da bateria interna.
            </p>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
              GSR 1000 Smart, GSR 12V-15 ou Black+Decker LD12S: Qual Escolher?
            </h2>
            <div className="my-6 flex justify-center bg-gray-50 rounded-2xl p-4 border border-gray-100">
              <img
                src="/images/blog/1/Comparativo entre modelos de entrada - Bosch GSR 1000 Smart, GSR 12V-15 e Black+Decker LD12S - Novo.webp"
                alt="Comparativo entre Bosch GSR 1000 Smart, Bosch GSR 12V-15 e Black+Decker LD12S"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-72 w-auto object-contain rounded-xl"
              />
            </div>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              A GSR 1000 Smart vence na conveniência doméstica com kit completo e 0,9 kg, enquanto a Bosch GSR 12V-15 dobra o torque (30 Nm) com baterias removíveis para marceneiros profissionais — veja também opções em{' '}
              <a href="/melhor-parafusadeira-bosch/" className="text-[#854d0e] font-semibold hover:underline">
                melhores parafusadeiras Bosch
              </a>
              .
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Já a Black+Decker LD12S entra como alternativa pelo menor preço inicial, entregando apertos básicos porém com menor precisão mecânica no mandril; caso queira comparar outros critérios antes de decidir, confira{' '}
              <a href="/como-escolher-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                como escolher parafusadeira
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
              Como a GSR 1000 Smart não possui anel numerado de embreagem mecânica, controle o aperto final soltando o gatilho progressivamente assim que a cabeça do parafuso encostar no MDF para nunca afundar o acabamento.
            </p>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 flex items-center gap-2">
            <HelpCircle className="text-[#854d0e]" /> Perguntas Frequentes Sobre a Bosch GSR 1000 Smart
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
            Conclusão: Vale a Pena Comprar a Bosch GSR 1000 Smart?
          </h2>
          <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
            <p className="leading-relaxed">
              Sim: para montagem de móveis, ajuste de dobradiças e reparos residenciais sem parede de alvenaria, a Bosch GSR 1000 Smart entrega ótimo controle eletrônico, LED útil e ergonomia de 0,9 kg com carga rápida em 1 hora.
            </p>
            <p className="leading-relaxed">
              Seu custo se justifica pela durabilidade do mandril e pela praticidade da maleta completa para uso doméstico regular sem precisar investir em máquinas maiores de 18V.
            </p>
            <p className="leading-relaxed">
              Apenas evite comprá-la esperando furar concreto ou trabalhar em marcenaria pesada contínua — nesses casos, máquinas com bateria removível de 30 Nm ou função impacto são a escolha certa.
            </p>
          </div>
        </section>
      </div>
      <ExitIntentPopup />
    </article>
  );
};
