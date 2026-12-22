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
    id: 'wesco-ws3231u',
    productId: 'Parafusadeira Wesco WS3231U',
    shortName: 'Wesco WS3231U (300W Com Fio)',
    category: 'Marcenaria Fixa Sem Recarga',
    score: '9.1',
    thumbImage: '/images/blog/melhores-marcas-de-furadeira/Parafusadeira-Eletrica-com-Fio-300W-WS3231U-da-Wesco.webp',
  },
  {
    id: 'wesco-ws2555k',
    productId: 'Parafusadeira Wesco WS2555K',
    shortName: 'Wesco WS2555K (12V + 14 Acessórios)',
    category: 'Móveis e Reparos Leves (1 kg)',
    score: '8.9',
    thumbImage: '/images/blog/melhores-marcas-de-furadeira/Parafusadeira-sem-Fio-12V-WS2555K-da-Wesco.webp',
  },
  {
    id: 'wesco-ws3174',
    productId: 'Furadeira de Impacto Wesco WS3174',
    shortName: 'Wesco WS3174 (750W Impacto)',
    category: 'Alvenaria e Concreto em Obra',
    score: '9.4',
    thumbImage: '/images/blog/melhores-marcas-de-furadeira/Furadeira de Impacto Wesco WS3174 750W.webp',
  },
  {
    id: 'wesco-ws3176',
    productId: 'Furadeira Wesco WS3176',
    shortName: 'Wesco WS3176 (1.000W Alumínio)',
    category: 'Reformas Pesadas (48.000 IPM)',
    score: '9.6',
    thumbImage: '/images/blog/melhores-marcas-de-furadeira/Furadeira de Impacto Wesco 1000W WS3176.webp',
  },
  {
    id: 'wesco-ws3173',
    productId: 'Furadeira Wesco WS3173',
    shortName: 'Wesco WS3173 (550W 220V)',
    category: 'Compacta Com Impacto (3.000 rpm)',
    score: '8.8',
    thumbImage: '/images/blog/melhores-marcas-de-furadeira/Furadeira-de-Impacto-550W-220V-Wesco.webp',
  },
  {
    id: 'wesco-ws2390',
    productId: 'Furadeira e Parafusadeira Wesco WS2390',
    shortName: 'Wesco WS2390 (18V / 50 Nm)',
    category: 'Sem Fio 3 Modos e Impacto',
    score: '9.5',
    thumbImage: '/images/blog/melhores-marcas-de-furadeira/Furadeira e Parafusadeira de Impacto Wesco 18V WS2390.webp',
  },
];

const comparativeRows = [
  {
    model: 'Wesco WS3231U',
    power: '300W (Com fio)',
    torque: '16 Nm (15+1 posições)',
    chuck: '10 mm sem chave',
    impact: 'Não',
    bestFor: 'Bancada e móveis sem recarga',
  },
  {
    model: 'Wesco WS2555K',
    power: '12V Li-Ion (1 kg)',
    torque: '12 Nm (até 750 rpm)',
    chuck: '10 mm rápido',
    impact: 'Não',
    bestFor: 'Montagens domésticas leves',
  },
  {
    model: 'Wesco WS3174',
    power: '750W (Com fio)',
    torque: 'Até 3.000 rpm',
    chuck: '1/2" (13 mm)',
    impact: 'Sim (16 mm alvenaria)',
    bestFor: 'Reformas e furos contínuos',
  },
  {
    model: 'Wesco WS3176',
    power: '1.000W (Carcaça alumínio)',
    torque: '48.000 IPM / 3.000 rpm',
    chuck: '1/2" (13 mm) c/ chave',
    impact: 'Sim (40 mm mad.)',
    bestFor: 'Uso pesado e furos largos',
  },
  {
    model: 'Wesco WS3173',
    power: '550W (220V)',
    torque: 'Até 3.000 rpm',
    chuck: 'Com chave',
    impact: 'Sim (com reversão)',
    bestFor: 'Reparos residenciais econômicos',
  },
  {
    model: 'Wesco WS2390',
    power: '18V (Bateria 2,0 Ah)',
    torque: '50 Nm (1,3 kg)',
    chuck: '13 mm (3 modos)',
    impact: 'Sim',
    bestFor: 'Mobilidade + alvenaria e madeira',
  },
];

const crossSellProducts = {
  kitTitanio103: {
    name: 'Kit Maleta Titânio 103 Peças Bosch',
    tag: 'Jogo Completo',
    description: 'Brocas para madeira, ferro e alvenaria com pontas variadas para acompanhar sua Wesco.',
    link: products['bosch-kit-maleta-titanio-103-pecas']?.link || 'https://meli.la/2enDio3',
    image: '/images/blog/1/kit brocas de titanio.webp',
  },
  kitBits25: {
    name: 'Bosch Kit Mini X-Line 25 Pontas',
    tag: 'Bits Magnéticos',
    description: 'Bits de aço tratado com extensor magnético para não espanar fendas em parafusamentos repetidos.',
    link: products['BOSCH Kit de Pontas para Parafusar Mini X-Line com 25 Peças ｜ 2 607 017 400']?.link || '#',
    image: '/images/blog/melhor-furadeira/Kit-de-Pontas-para-Parafusar-Mini-X-Line-com-25-Pecas-｜-2-607-017-400.webp',
  },
  kitEpi: {
    name: 'Óculos de Proteção Antiembaçante',
    tag: 'Proteção na Obra',
    description: 'Imprescindível ao operar furadeiras de 750W e 1.000W em alvenaria ou chapas metálicas.',
    link: products['Óculos de proteção']?.link || 'https://meli.la/1XUZWGd',
    image: '/images/blog/1/Kit de Acessórios.webp',
  },
};

const faqItems = [
  {
    question: 'Quem fabrica a Wesco e onde ela é produzida?',
    answer:
      'A Wesco pertence ao grupo Positec, o mesmo conglomerado global responsável por marcas reconhecidas mundialmente. Embora a fabricação aconteça em polos industriais na China, o projeto segue controle de engenharia e padrões internacionais de durabilidade.',
  },
  {
    question: 'A Wesco tem garantia e assistência técnica no Brasil?',
    answer:
      'Sim, a marca oferece 12 meses de garantia contra defeitos de fabricação e mantém rede de assistências autorizadas no país para reparos e reposição de peças.',
  },
  {
    question: 'Entre WS3174 (750W) e WS3176 (1000W), qual escolher?',
    answer:
      'Para reformas residenciais e furos comuns em alvenaria de até 16 mm, a WS3174 (750W, 1,8 kg) é mais leve e equilibrada. Já a WS3176 (1.000W, 2,05 kg) com carcaça de alumínio e 48.000 IPM atende quem precisa de furos mais largos e uso severo contínuo.',
  },
  {
    question: 'Qual parafusadeira Wesco é melhor para montar móveis sem fio?',
    answer:
      'Para montagens leves em casa, a WS2555K (12V, 1 kg) com kit de 14 acessórios e recarga em 1 hora resolve com folga. Se você também quiser furar parede sem depender de tomada, vale subir para a WS2390 de 18V (50 Nm).',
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

export const FuradeiraEParafusadeiraWescoEBoa: React.FC = () => {
  const [quizProfile, setQuizProfile] = useState<'casa' | 'obra' | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <article className="bg-white">
      {/* Hero Section */}
      <header className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blog/melhores-marcas-de-furadeira/furadeira-e-parafusadeira-wesco-e-boa.webp"
            alt="Furadeiras e parafusadeiras Wesco avaliadas na oficina"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-20 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-[#FFD700]/20 text-[#FFD700] border border-[#FFD700]/40 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
            Análise Técnica de Marca
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            Furadeira e Parafusadeira Wesco é Boa em 2026?
            <span className="text-[#FFD700] block mt-2">Análise de 6 Modelos e Garantia</span>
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
            Avaliar se uma furadeira e parafusadeira Wesco é boa exige olhar além do preço competitivo e analisar como o projeto do grupo Positec entrega torque linear, ergonomia e 12 meses de garantia no Brasil.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            O catálogo da marca cobre desde modelos compactos com fio de 300W e kits 12V para móveis até furadeiras de impacto de 1.000W com carcaça de alumínio e opções 18V sem fio.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Nos testes de bancada, separamos seis equipamentos representativos da fabricante e também deixamos nossas seleções principais de{' '}
            <a href="/melhor-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
              melhor parafusadeira
            </a>{' '}
            e{' '}
            <a href="/melhor-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
              melhor furadeira
            </a>{' '}
            para você comparar com concorrentes de mercado.
          </p>
        </section>

        {/* Simulador Rápido Compacto */}
        <section className="my-10 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
          <h2 className="text-xl sm:text-2xl font-bold text-[#FFD700] mb-2">
            Simulador Rápido: Qual Wesco Combina com Você?
          </h2>
          <p className="text-gray-300 text-sm mb-5">
            Escolha a sua prioridade de uso para ir direto ao modelo certo:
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
              <span>Montagens, Móveis e Reparos Leves</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => setQuizProfile('obra')}
              className={`py-3.5 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center cursor-pointer ${
                quizProfile === 'obra'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Concreto, Alvenaria e Força Bruta</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>
          </div>

          {quizProfile && (
            <div className="mt-5 p-4 bg-gray-800/80 border border-gray-700 rounded-xl text-sm text-gray-200 leading-relaxed">
              {quizProfile === 'casa' ? (
                <p>
                  Recomendação direta: para móveis sem fio com 1 kg de peso, escolha a{' '}
                  <a href="#wesco-ws2555k" className="text-[#FFD700] font-bold underline">
                    Wesco WS2555K (12V)
                  </a>
                  ; se preferir trabalhar na bancada sem depender de bateria, veja a{' '}
                  <a href="#wesco-ws3231u" className="text-[#FFD700] font-bold underline">
                    WS3231U (300W)
                  </a>
                  .
                </p>
              ) : (
                <p>
                  Recomendação direta: para reformas pesadas na tomada, escolha a{' '}
                  <a href="#wesco-ws3176" className="text-[#FFD700] font-bold underline">
                    WS3176 (1.000W)
                  </a>{' '}
                  ou a{' '}
                  <a href="#wesco-ws3174" className="text-[#FFD700] font-bold underline">
                    WS3174 (750W)
                  </a>
                  ; precisando de impacto sem fio com 50 Nm, vá de{' '}
                  <a href="#wesco-ws2390" className="text-[#FFD700] font-bold underline">
                    Wesco WS2390 (18V)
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
            Principais Modelos da Marca Wesco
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

        {/* Tabela Comparativa Técnica */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4">
            Comparativo Técnico dos 6 Modelos Testados
          </h2>
          <p className="mb-6 leading-relaxed text-base sm:text-lg text-gray-700">
            Confira fonte de energia, torque, tipo de mandril e função impacto antes de ver a análise individual de cada ferramenta.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full border-collapse text-left bg-white text-sm">
              <thead className="bg-[#1a1a1a] text-white text-xs uppercase">
                <tr>
                  <th className="p-3.5 font-bold">Modelo</th>
                  <th className="p-3.5 font-bold">Alimentação</th>
                  <th className="p-3.5 font-bold">Torque / Rotação</th>
                  <th className="p-3.5 font-bold">Mandril</th>
                  <th className="p-3.5 font-bold">Impacto</th>
                  <th className="p-3.5 font-bold">Indicação</th>
                </tr>
              </thead>
              <tbody>
                {comparativeRows.map((row) => (
                  <tr key={row.model} className="border-b border-gray-100 last:border-b-0 hover:bg-yellow-50/40">
                    <td className="p-3.5 font-bold text-[#1a1a1a] whitespace-nowrap">{row.model}</td>
                    <td className="p-3.5 text-gray-700">{row.power}</td>
                    <td className="p-3.5 text-gray-700">{row.torque}</td>
                    <td className="p-3.5 text-gray-700">{row.chuck}</td>
                    <td className="p-3.5 text-gray-700">{row.impact}</td>
                    <td className="p-3.5 font-medium text-[#854d0e]">{row.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Análises Individuais dos 6 Modelos */}
        <div className="space-y-16">
          {/* 1. Wesco WS3231U */}
          <section id="wesco-ws3231u" className="scroll-mt-24 pt-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              1. Parafusadeira Elétrica com Fio 300W Wesco WS3231U
            </h2>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhores-marcas-de-furadeira/Parafusadeira-Eletrica-com-Fio-300W-WS3231U-da-Wesco.webp"
                alt="Parafusadeira Elétrica com Fio 300W WS3231U da Wesco"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para quem trabalha perto de tomadas e não quer ficar refém de bateria descarregada no meio de uma montagem, a WS3231U entrega potência contínua de 300W e 16 Nm constantes.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Equipada com mandril sem chave de 10 mm e 15+1 posições de torque, ela permite trocar brocas rápido e ajustar o aperto para não espanar móveis de MDF.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Nas perfurações, alcança até 20 mm em madeira e 10 mm em aço, mantendo corpo compacto e leve para rotinas de marcenaria fixa ou reparos domésticos.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                O único limite natural é a dependência do cabo elétrico, que restringe o raio de alcance em áreas externas sem extensão.
              </p>
            </div>

            <AffiliateCard id="Parafusadeira Wesco WS3231U" />

            <div className="bg-gray-50 rounded-xl p-6 md:p-7 border border-gray-200 mt-8">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
                <Info className="text-[#854d0e]" /> Especificações Técnicas
              </h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
                <div className="space-y-2">
                  <p>Potência: 300W com alimentação elétrica</p>
                  <p>Torque: 16 Nm com 15+1 níveis de ajuste</p>
                </div>
                <div className="space-y-2">
                  <p>Mandril: 10 mm (3/8&quot;) de aperto sem chave</p>
                  <p>Perfuração: Até 20 mm madeira / 10 mm aço</p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Força constante sem esperar recarga de bateria</li>
                  <li>Troca ágil de acessórios no mandril sem chave</li>
                  <li>Controle preciso de torque em móveis</li>
                  <li>Design leve e compacto</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Depende de tomada e extensão elétrica</li>
                  <li>Sem função impacto para parede</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 2. Wesco WS2555K */}
          <section id="wesco-ws2555k" className="scroll-mt-24 pt-6 border-t border-gray-200">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              2. Parafusadeira Sem Fio 12V Wesco WS2555K
            </h2>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhores-marcas-de-furadeira/Parafusadeira-sem-Fio-12V-WS2555K-da-Wesco.webp"
                alt="Parafusadeira sem Fio 12V WS2555K da Wesco com acessórios"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Focada em liberdade de movimento e conforto em casa, a WS2555K pesa apenas 1 kg e traz empunhadura Soft Grip que reduz o cansaço em montagens de armários e prateleiras.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                O kit já chega pronto para começar com 14 acessórios entre brocas, pontas e soquetes, evitando compras imediatas à parte.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Sua bateria de 12V completa a recarga em cerca de 1 hora e alimenta o LED integrado, com rotação reversível de até 750 rpm e mandril rápido de 10 mm.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Com 12 Nm de torque e ausência de impacto, ela resolve bem tarefas residenciais e madeira leve, mas não é indicada para alvenaria dura ou concreto.
              </p>
            </div>

            <AffiliateCard id="Parafusadeira Wesco WS2555K" />

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Acompanha kit com 14 acessórios prontos para uso</li>
                  <li>Peso leve de 1 kg e pegada Soft Grip confortável</li>
                  <li>Recarga rápida em aproximadamente 1 hora</li>
                  <li>Iluminação LED para nichos escuros</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Não indicada para concreto e alvenaria</li>
                  <li>Torque de 12 Nm limitado a serviços domésticos leves</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 3. Wesco WS3174 */}
          <section id="wesco-ws3174" className="scroll-mt-24 pt-6 border-t border-gray-200">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              3. Furadeira de Impacto Wesco WS3174 750W
            </h2>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhores-marcas-de-furadeira/Furadeira de Impacto Wesco WS3174 750W.webp"
                alt="Furadeira de Impacto Wesco WS3174 750W com punho auxiliar"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para encarar paredes de alvenaria, vigas e metal sem engasgar, a WS3174 entrega 750W com velocidade variável de até 3.000 rpm, função reversão e sistema de impacto firme.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Seu mandril de 1/2&quot; (13 mm) alcança até 30 mm em madeira, 13 mm em aço e 16 mm em alvenaria, atendendo reformas e instalações estruturais com folga.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A empunhadura auxiliar e o limitador de profundidade ajudam a manter o furo reto e na medida certa quando o serviço pede precisão repetitiva.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Se você vai trabalhar em concreto mais rígido, vale também conferir nosso passo a passo de{' '}
                <a href="/como-furar-parede-de-concreto-com-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  como furar parede de concreto com furadeira
                </a>
                .
              </p>
            </div>

            <AffiliateCard id="Furadeira de Impacto Wesco WS3174" />

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Boa potência de 750W para alvenaria e concreto leve</li>
                  <li>Punho auxiliar e limitador de profundidade</li>
                  <li>Velocidade variável até 3.000 rpm com reversão</li>
                  <li>Ótimo equilíbrio de custo em reformas</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Peso de 1,8 kg exige firmeza com as duas mãos</li>
                  <li>Modelo com tensão única (não bivolt)</li>
                </ul>
              </div>
            </div>
          </section>

          <BunnerDoMeio />

          {/* 4. Wesco WS3176 */}
          <section id="wesco-ws3176" className="scroll-mt-24 pt-6 border-t border-gray-200">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              4. Furadeira de Impacto Wesco 1.000W WS3176
            </h2>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhores-marcas-de-furadeira/Furadeira de Impacto Wesco 1000W WS3176.webp"
                alt="Furadeira de Impacto Wesco 1000W WS3176 com carcaça de alumínio"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Quando a demanda pede máxima potência elétrica da marca, a WS3176 entra com motor de 1.000W e caixa frontal em alumínio para dissipar calor em furos pesados contínuos.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Ela combina 48.000 impactos por minuto com rotação variável de até 3.000 rpm, furando madeira de até 40 mm e aço ou concreto com mandril de 13 mm com chave.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Um detalhe prático está na empunhadura auxiliar com porta-brocas embutido, facilitando manter as medidas mais usadas sempre por perto durante a obra.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Seus 2,05 kg entregam robustez profissional, exigindo postura firme nos dois punhos em brocas de diâmetro largo.
              </p>
            </div>

            <AffiliateCard id="Furadeira Wesco WS3176" />

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Motor forte de 1.000W com 48.000 IPM</li>
                  <li>Carcaça frontal em alumínio ajuda na dissipação térmica</li>
                  <li>Mandril de 13 mm com chave segura brocas largas sem patinar</li>
                  <li>Empunhadura auxiliar com porta-brocas integrado</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Peso de 2,05 kg cansa em furos acima da cabeça</li>
                  <li>Troca de brocas depende da chave do mandril</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 5. Wesco WS3173 */}
          <section id="wesco-ws3173" className="scroll-mt-24 pt-6 border-t border-gray-200">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              5. Furadeira de Impacto 550W 220V Wesco WS3173
            </h2>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhores-marcas-de-furadeira/Furadeira-de-Impacto-550W-220V-Wesco.webp"
                alt="Furadeira de Impacto 550W 220V Wesco WS3173"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para reparos residenciais variados sem investir em uma máquina de 750W ou 1.000W, a WS3173 oferece 550W com seletor de impacto e controle variável reversível de até 3.000 rpm.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Compacta e fácil de manobrar em corredores e áreas estreitas, ela resolve furos em alvenaria leve, madeira e metal mantendo bom custo de entrada.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Antes de fechar a compra, confira a rede elétrica do imóvel porque esta versão específica opera em 220V e utiliza mandril tradicional com chave.
              </p>
            </div>

            <AffiliateCard id="Furadeira Wesco WS3173" />

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Corpo compacto e ágil para reparos em casa</li>
                  <li>Velocidade variável até 3.000 rpm com reversão</li>
                  <li>Alterna fácil entre modo com e sem impacto</li>
                  <li>Excelente custo-benefício na faixa de entrada</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Disponível especificamente em 220V nesta oferta</li>
                  <li>Mandril exige uso manual de chave</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 6. Wesco WS2390 */}
          <section id="wesco-ws2390" className="scroll-mt-24 pt-6 border-t border-gray-200">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              6. Furadeira e Parafusadeira de Impacto Wesco 18V WS2390
            </h2>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhores-marcas-de-furadeira/Furadeira e Parafusadeira de Impacto Wesco 18V WS2390.webp"
                alt="Furadeira e Parafusadeira de Impacto Wesco 18V WS2390"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Se você quer substituir várias ferramentas por uma única máquina sem fio capaz de parafusar firme e furar alvenaria, a WS2390 entrega 50 Nm de torque em 18V com apenas 1,3 kg.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Ela reúne três modos de operação no mandril de 13 mm e trabalha com bateria de 2,0 Ah recarregada em torno de uma hora no carregador bivolt.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Por utilizar motor com escovas de carvão, acompanhar a{' '}
                <a href="/como-trocar-o-carvao-da-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  troca das escovas da furadeira
                </a>{' '}
                ao longo dos anos mantém o desempenho estável sem perda de força.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Faltou apenas uma segunda bateria na caixa padrão para quem emenda jornadas longas longe de tomadas, embora a recarga de 1 hora reduza bem a espera.
              </p>
            </div>

            <AffiliateCard id="Furadeira e Parafusadeira Wesco WS2390" />

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Torque de 50 Nm com três modos incluindo impacto</li>
                  <li>Mandril versátil de 13 mm em corpo de 1,3 kg</li>
                  <li>Bateria de 2,0 Ah com recarga rápida em cerca de 1 hora</li>
                  <li>LED frontal e pegada emborrachada confortável</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Motor com escovas requer manutenção preventiva no longo prazo</li>
                  <li>Vem com apenas uma bateria no kit básico</li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        {/* Banner de Cross-Sell */}
        <section className="my-16 bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2 text-[#854d0e] font-bold text-xs uppercase tracking-wider mb-2">
            <ShoppingBag size={18} />
            Complete Sua Bancada
          </div>
          <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-2">
            Acessórios Recomendados Para Modelos Com Fio e Bateria
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mb-6">
            Como modelos de impacto e parafusadeiras com fio como a WS3231U e WS3174 não vêm cheios de acessórios, vale montar um kit de brocas e bits confiável.
          </p>

          <div className="grid md:grid-cols-3 gap-5">
            {Object.values(crossSellProducts).map((item) => (
              <div key={item.name} className="bg-white rounded-xl border border-gray-200 p-4 flex flex-col justify-between shadow-sm">
                <div>
                  <div className="h-36 flex items-center justify-center mb-3 bg-gray-50 rounded-lg p-2">
                    <img
                      src={item.image}
                      alt={item.name}
                      width={800}
                      height={533}
                      loading="lazy"
                      className="max-h-full w-auto object-contain mix-blend-multiply"
                    />
                  </div>
                  <span className="inline-block bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-[11px] font-bold px-2.5 py-0.5 rounded-full mb-2">
                    {item.tag}
                  </span>
                  <h3 className="text-base font-bold text-[#1a1a1a] mb-2 leading-snug">{item.name}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 mb-4 leading-relaxed">{item.description}</p>
                </div>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer sponsored nofollow"
                  className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] font-bold text-xs uppercase tracking-wide py-2.5 px-4 rounded-lg text-center no-underline transition-colors shadow-sm"
                >
                  VER PREÇO
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Seção Institucional e Técnica Wesco */}
        <section className="my-16 text-gray-700">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
            Qualidade, Origem Positec, Custo-Benefício e Assistência
          </h2>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Pertencente ao grupo Positec, a Wesco fabrica seus equipamentos na China sob protocolos globais de controle técnico bem acima das máquinas genéricas sem marca.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Nos testes práticos, a entrega de torque manteve regularidade sem quedas bruscas de rotação, enquanto o acabamento Soft Grip e os gatilhos progressivos facilitaram alternar entre parafusar MDF e perfurar chapas.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Outro ponto decisivo para o consumidor brasileiro está nos 12 meses de garantia e na rede de assistência técnica autorizada, reduzindo o risco comum de quem compra marcas importadas sem peça de reposição.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Para comparar outros concorrentes da mesma faixa de preço e entender o peso da marca frente a opções populares, confira nosso panorama de{' '}
            <a href="/melhor-parafusadeira-custo-beneficio/" className="text-[#854d0e] font-semibold hover:underline">
              melhor parafusadeira custo-benefício
            </a>
            .
          </p>

          {/* Box Dica do Especialista */}
          <div className="mt-8 bg-yellow-50 border-l-4 border-[#FFD700] rounded-r-xl p-6 text-gray-800 shadow-sm">
            <h3 className="font-bold text-[#713f12] text-lg mb-2">Dica do Especialista Antes de Escolher</h3>
            <p className="leading-relaxed text-sm sm:text-base text-gray-700 mb-3">
              Na hora de escolher entre uma parafusadeira dedicada como a WS3231U e uma furadeira de impacto como a WS3174, confira antes a{' '}
              <a href="/qual-a-diferenca-entre-parafusadeira-e-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                diferença entre parafusadeira e furadeira
              </a>
              .
            </p>
            <p className="leading-relaxed text-sm sm:text-base text-gray-700">
              Para quem alterna entre montar móveis e furar alvenaria no fim de semana, a WS2390 de 18V evita ter que comprar duas ferramentas separadas logo no começo.
            </p>
          </div>
        </section>

        <BunnerDoMeio />

        {/* FAQ Interativo */}
        <section className="my-16">
          <div className="flex items-center gap-2 text-[#854d0e] font-bold text-xs uppercase tracking-wider mb-2">
            <HelpCircle size={18} />
            Dúvidas Comuns
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6">
            Perguntas Frequentes Sobre a Marca Wesco
          </h2>

          <div className="space-y-3">
            {faqItems.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.question} className="border border-gray-200 rounded-xl overflow-hidden bg-white">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-full bg-[#FFD700] text-[#1a1a1a] font-bold text-xs flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span className="font-bold text-[#1a1a1a] text-sm sm:text-base">{item.question}</span>
                    </div>
                    {isOpen ? (
                      <ChevronUp size={18} className="text-gray-600 shrink-0" />
                    ) : (
                      <ChevronDown size={18} className="text-gray-600 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-gray-700 text-sm sm:text-base leading-relaxed border-t border-gray-100">
                      <p className="mt-3">{item.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Conclusão */}
        <section className="mt-16 bg-[#1a1a1a] text-white rounded-2xl p-6 sm:p-10 shadow-lg">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#FFD700] mb-4">
            Conclusão: A Furadeira e Parafusadeira Wesco Vale a Pena?
          </h2>
          <p className="text-gray-200 mb-4 leading-relaxed text-base sm:text-lg">
            Sim: a Wesco entrega um meio-termo inteligente entre marcas hobby descartáveis e equipamentos industriais caros, somando motores consistentes, boa ergonomia e garantia de 12 meses no Brasil.
          </p>
          <p className="text-gray-200 mb-4 leading-relaxed text-base sm:text-lg">
            Para marcenaria leve e reparos em casa, a WS2555K (12V sem fio) e a WS3231U (300W com fio) resolvem sem exigir alto investimento; já em obras e reformas, a WS3174 (750W), a WS3176 (1.000W) e a WS2390 (18V sem fio) seguram o ritmo sem engasgar.
          </p>
          <p className="text-gray-200 mb-6 leading-relaxed text-base sm:text-lg">
            Escolha pela superfície que você enfrenta com mais frequência e aproveite o suporte nacional para equipar a caixa de ferramentas com segurança.
          </p>

          <a
            href="#vitrine"
            className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] font-bold px-6 py-3 rounded-xl inline-flex items-center gap-2 no-underline transition-colors shadow-sm"
          >
            Comparar Modelos na Vitrine
            <ArrowRight size={18} />
          </a>
        </section>
      </div>

      <ExitIntentPopup />
    </article>
  );
};
