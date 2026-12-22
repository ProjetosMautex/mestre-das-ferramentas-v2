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
    id: 'deko-dkbl20id02-s3',
    productId: 'parafusadeira-deko-dkbl20id02-s3',
    shortName: 'Deko DKBL20ID02-S3 (20V Brushless)',
    category: 'Mais Forte da Deko (62 Nm + Impacto)',
    score: '8.7',
    thumbImage: '/images/blog/melhores-marcas-de-furadeira/Parafusadeira-DEKO-DKBL20ID02-S3.webp',
  },
  {
    id: 'deko-dkcd20xl01-h5',
    productId: 'parafusadeira-deko-dkcd20xl01-h5',
    shortName: 'Deko DKCD20XL01-H5 (20V / 40 Nm)',
    category: 'Versátil Sem Impacto Para Casa',
    score: '8.3',
    thumbImage: '/images/blog/melhores-marcas-de-furadeira/Parafusadeira-DEKO-DKCD20XL01-H5.webp',
  },
  {
    id: 'deko-dkcd12xl01-h5',
    productId: 'parafusadeira-deko-dkcd12xl01-h5',
    shortName: 'Deko DKCD12XL01-H5 (12V / 1 kg)',
    category: 'Compacta Para Móveis e Bricolagem',
    score: '8.2',
    thumbImage: '/images/blog/melhores-marcas-de-furadeira/Parafusadeira-DEKO-DKCD12XL01-H5.webp',
  },
  {
    id: 'dewalt-dcd7781d2',
    productId: 'parafusadeira-dewalt-dcd7781d2',
    shortName: 'DeWalt DCD7781D2 (20V Brushless)',
    category: 'Referência Profissional 20V (65 Nm)',
    score: '9.8',
    thumbImage: '/images/blog/melhor-parafusadeira/Parafusadeira DeWalt DCD7781D2.webp',
  },
  {
    id: 'bosch-gsb-183-li',
    productId: 'Bosch GSB 183-LI',
    shortName: 'Bosch GSB 183-LI (18V / 60 Nm)',
    category: 'Melhor Custo-Benefício 18V Bosch',
    score: '9.6',
    thumbImage: '/images/blog/melhor-parafusadeira/Bosch GSB 183-LI.webp',
  },
  {
    id: 'wap-bpfi-12k4',
    productId: 'parafusadeira-wap-bpfi-12k4',
    shortName: 'WAP BPFI 12K4 (12V Com Impacto)',
    category: 'Alternativa Nacional Com Impacto',
    score: '9.1',
    thumbImage: '/images/blog/melhor-furadeira/Parafusadeira e Furadeira WAP BPFI 12K4.webp',
  },
  {
    id: 'wap-bpf-12k3',
    productId: 'parafusadeira-wap-bpf-12k3',
    shortName: 'WAP BPF 12K3 (12V / 1,1 kg)',
    category: 'Entrada Leve Com Suporte BR',
    score: '8.9',
    thumbImage: '/images/blog/melhor-parafusadeira/Parafusadeira WAP BPF 12K3.webp',
  },
];

const comparativeRows = [
  {
    model: 'Deko DKBL20ID02-S3',
    voltage: '20V (2 baterias + maleta)',
    torque: '62 Nm',
    motor: 'Brushless',
    chuck: '13 mm metálico (c/ impacto)',
    bestFor: 'Quem quer força 20V gastando menos',
  },
  {
    model: 'Deko DKCD20XL01-H5',
    voltage: '20V (1 bateria)',
    torque: '40 Nm',
    motor: 'Com escovas',
    chuck: '10 mm (sem impacto)',
    bestFor: 'Madeira e metal em casa',
  },
  {
    model: 'Deko DKCD12XL01-H5',
    voltage: '12V (1 kg)',
    torque: '28 Nm',
    motor: 'Com escovas',
    chuck: '10 mm rápido (sem impacto)',
    bestFor: 'Montagem leve de móveis',
  },
  {
    model: 'DeWalt DCD7781D2',
    voltage: '20V MAX (2 baterias)',
    torque: '65 Nm',
    motor: 'Brushless (1,3 kg)',
    chuck: '13 mm (c/ impacto)',
    bestFor: 'Obras pesadas e uso contínuo',
  },
  {
    model: 'Bosch GSB 183-LI',
    voltage: '18V (1 bateria)',
    torque: '60 Nm',
    motor: 'Com escovas',
    chuck: '13 mm metálico (c/ impacto)',
    bestFor: 'Durabilidade e rede Bosch BR',
  },
  {
    model: 'WAP BPFI 12K4',
    voltage: '12V (kit 13 acessórios)',
    torque: '30 Nm',
    motor: 'Com escovas',
    chuck: '10 mm rápido (c/ impacto)',
    bestFor: 'Casa + furos leves com garantia',
  },
  {
    model: 'WAP BPF 12K3',
    voltage: '12V (1,1 kg + maleta)',
    torque: '17 Nm',
    motor: 'Com escovas',
    chuck: '10 mm rápido (sem impacto)',
    bestFor: 'Manutenção residencial simples',
  },
];

const crossSellProducts = {
  kitTitanio103: {
    name: 'Kit Maleta Titânio 103 Peças Bosch',
    tag: 'Upgrade de Bancada',
    description: 'Conjunto completo com brocas de aço rápido, vídea e pontas resistentes para madeira e metal.',
    link: products['bosch-kit-maleta-titanio-103-pecas']?.link || 'https://meli.la/2enDio3',
    image: '/images/blog/1/kit brocas de titanio.webp',
  },
  kitBits25: {
    name: 'Bosch Kit Mini X-Line 25 Pontas',
    tag: 'Bits Sem Espanar',
    description: 'Estojo prático com pontas magnéticas duráveis que evitam folgas e cabeças espanadas.',
    link: products['BOSCH Kit de Pontas para Parafusar Mini X-Line com 25 Peças ｜ 2 607 017 400']?.link || '#',
    image: '/images/blog/melhor-furadeira/Kit-de-Pontas-para-Parafusar-Mini-X-Line-com-25-Pecas-｜-2-607-017-400.webp',
  },
  kitEpi: {
    name: 'Óculos de Proteção Antiembaçante',
    tag: 'Proteção Obrigatória',
    description: 'Evita acidentes com limalha de ferro, lascas de madeira e pó de parede em perfurações.',
    link: products['Óculos de proteção']?.link || 'https://meli.la/1XUZWGd',
    image: '/images/blog/1/Kit de Acessórios.webp',
  },
};

const faqItems = [
  {
    question: 'Quem fabrica a parafusadeira Deko e onde ela é produzida?',
    answer:
      'A marca pertence à Deko Tools, fabricante chinesa focada em venda direta via marketplaces com custo competitivo. Mesmo usando motores brushless em modelos de destaque, a estrutura e o suporte priorizam o mercado doméstico e de entrada.',
  },
  {
    question: 'Qual é a melhor opção de 20V entre Deko e alternativas profissionais?',
    answer:
      'Dentro da própria marca, a DKBL20ID02-S3 (62 Nm e motor brushless) é a mais completa para reformas ocasionais. Para uso diário em obra sem margem para falhas ou falta de peças, a DeWalt DCD7781D2 (65 Nm) entrega resistência superior.',
  },
  {
    question: 'Como avaliar se uma parafusadeira realmente atende minha rotina?',
    answer:
      'Observe quatro critérios práticos: ajuste de embreagem para não espanar móveis, ergonomia e peso no punho, bateria de íons de lítio sem efeito memória e existência de assistência técnica próxima para reposição.',
  },
  {
    question: 'Quais modelos Deko NÃO possuem função impacto?',
    answer:
      'A DKCD20XL01-H5 (20V) e a DKCD12XL01-H5 (12V) não têm sistema de impacto. Elas atendem madeira, MDF, plástico e metal leve, enquanto furos em alvenaria pedem a DKBL20ID02-S3 ou alternativas com percussão.',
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

export const ParafusadeiraDekoEBoa: React.FC = () => {
  const [quizProfile, setQuizProfile] = useState<'casa' | 'obra' | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <article className="bg-white">
      {/* Hero Section */}
      <header className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blog/melhores-marcas-de-furadeira/parafusadeira deko é boa.webp"
            alt="Parafusadeiras Deko analisadas na bancada de testes"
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
            Parafusadeira Deko é Boa em 2026?
            <span className="text-[#FFD700] block mt-2">Modelos 12V, 20V e Alternativas Reais</span>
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
            Entender se a parafusadeira Deko é boa passa por separar o preço agressivo de compra dos limites mecânicos de carcaça, autonomia de bateria e pós-venda no Brasil.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Enquanto modelos simples de 12V atendem bem montagens rápidas em apartamento, a linha de 20V brushless já promete força suficiente para encarar alvenaria leve gastando bem menos que marcas tradicionais.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Para evitar compras frustradas, avaliamos os três principais modelos da Deko lado a lado com alternativas da DeWalt, Bosch e WAP, além de reunir os pontos chave em nosso guia de{' '}
            <a href="/como-escolher-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
              como escolher parafusadeira
            </a>
            .
          </p>
        </section>

        {/* Simulador Rápido Compacto */}
        <section className="my-10 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
          <h2 className="text-xl sm:text-2xl font-bold text-[#FFD700] mb-2">
            Simulador Rápido: Deko ou Linha Consolidada?
          </h2>
          <p className="text-gray-300 text-sm mb-5">
            Escolha a sua prioridade de uso para ir direto aos modelos mais indicados:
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
              <span>Uso Doméstico e Preço Baixo</span>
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
              <span>Obra Intensa e Suporte no Brasil</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>
          </div>

          {quizProfile && (
            <div className="mt-5 p-4 bg-gray-800/80 border border-gray-700 rounded-xl text-sm text-gray-200 leading-relaxed">
              {quizProfile === 'casa' ? (
                <p>
                  Recomendação direta: se quer leveza de 1 kg para móveis, veja a{' '}
                  <a href="#deko-dkcd12xl01-h5" className="text-[#FFD700] font-bold underline">
                    Deko DKCD12XL01-H5 (12V)
                  </a>
                  ; para 20V com força em parede ocasional, confira a{' '}
                  <a href="#deko-dkbl20id02-s3" className="text-[#FFD700] font-bold underline">
                    Deko DKBL20ID02-S3 (62 Nm)
                  </a>{' '}
                  ou a nacional{' '}
                  <a href="#wap-bpfi-12k4" className="text-[#FFD700] font-bold underline">
                    WAP BPFI 12K4
                  </a>
                  .
                </p>
              ) : (
                <p>
                  Recomendação direta: para aguentar rotina profissional com peças de reposição e assistência fácil, escolha a{' '}
                  <a href="#dewalt-dcd7781d2" className="text-[#FFD700] font-bold underline">
                    DeWalt DCD7781D2 (20V Brushless)
                  </a>{' '}
                  ou a{' '}
                  <a href="#bosch-gsb-183-li" className="text-[#FFD700] font-bold underline">
                    Bosch GSB 183-LI (60 Nm)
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
            Principais Modelos Deko e Alternativas Analisadas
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
            Comparativo Técnico Entre Deko e Concorrentes
          </h2>
          <p className="mb-6 leading-relaxed text-base sm:text-lg text-gray-700">
            Confira torque em Nm, mandril, tecnologia do motor e presença de função impacto antes de passar às análises individuais.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full border-collapse text-left bg-white text-sm">
              <thead className="bg-[#1a1a1a] text-white text-xs uppercase">
                <tr>
                  <th className="p-3.5 font-bold">Modelo</th>
                  <th className="p-3.5 font-bold">Bateria</th>
                  <th className="p-3.5 font-bold">Torque</th>
                  <th className="p-3.5 font-bold">Motor</th>
                  <th className="p-3.5 font-bold">Mandril / Impacto</th>
                  <th className="p-3.5 font-bold">Indicação</th>
                </tr>
              </thead>
              <tbody>
                {comparativeRows.map((row) => (
                  <tr key={row.model} className="border-b border-gray-100 last:border-b-0 hover:bg-yellow-50/40">
                    <td className="p-3.5 font-bold text-[#1a1a1a] whitespace-nowrap">{row.model}</td>
                    <td className="p-3.5 text-gray-700">{row.voltage}</td>
                    <td className="p-3.5 text-gray-700">{row.torque}</td>
                    <td className="p-3.5 text-gray-700">{row.motor}</td>
                    <td className="p-3.5 text-gray-700">{row.chuck}</td>
                    <td className="p-3.5 font-medium text-[#854d0e]">{row.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Os 3 Modelos Deko */}
        <div className="space-y-16">
          {/* Modelo 1: DEKO-DKBL20ID02-S3 */}
          <section id="deko-dkbl20id02-s3" className="scroll-mt-24 pt-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              1. Parafusadeira DEKO-DKBL20ID02-S3 (20V Brushless / 62 Nm)
            </h2>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhores-marcas-de-furadeira/Parafusadeira-DEKO-DKBL20ID02-S3.webp"
                alt="Parafusadeira DEKO-DKBL20ID02-S3 20V brushless com duas baterias e maleta"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                No topo do catálogo da fabricante, a DEKO-DKBL20ID02-S3 entrega 62 Nm de torque e sistema de impacto para encarar desde montagens pesadas até furos eventuais em alvenaria.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Seu grande diferencial está no{' '}
                <a href="/o-que-e-uma-parafusadeira-brushless/" className="text-[#854d0e] font-semibold hover:underline">
                  motor brushless
                </a>{' '}
                sem escovas de carvão, que reduz o aquecimento interno e aproveita melhor a carga das baterias frente às linhas de entrada comuns.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                O mandril metálico de 13 mm (1/2&quot;) aceita brocas mais largas com firmeza, enquanto o kit já chega pronto na maleta com duas baterias de 20V e carregador.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Vale considerar que seus 1,56 kg de peso e a empunhadura larga cansam o punho mais rápido em trabalhos acima da cabeça do que máquinas compactas de 12V.
              </p>
            </div>

            <AffiliateCard id="parafusadeira-deko-dkbl20id02-s3" />

            <div className="bg-gray-50 rounded-xl p-6 md:p-7 border border-gray-200 mt-8">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
                <Info className="text-[#854d0e]" /> Especificações Técnicas
              </h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
                <div className="space-y-2">
                  <p>Tensão e Motor: 20V Brushless (sem escovas)</p>
                  <p>Torque e Mandril: 62 Nm / Metálico 13 mm (1/2&quot;) com impacto</p>
                </div>
                <div className="space-y-2">
                  <p>Peso Aproximado: 1,56 kg</p>
                  <p>Kit: Duas baterias, carregador e maleta com acessórios</p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Motor brushless de boa eficiência energética</li>
                  <li>Torque de 62 Nm com função impacto para alvenaria</li>
                  <li>Mandril metálico de 13 mm mais resistente</li>
                  <li>Kit completo com duas baterias e maleta</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Peso de 1,56 kg cansa em sessões prolongadas</li>
                  <li>Empunhadura robusta pode exigir adaptação em mãos menores</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Modelo 2: DEKO-DKCD20XL01-H5 */}
          <section id="deko-dkcd20xl01-h5" className="scroll-mt-24 pt-6 border-t border-gray-200">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              2. Parafusadeira DEKO-DKCD20XL01-H5 (20V / 40 Nm)
            </h2>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhores-marcas-de-furadeira/Parafusadeira-DEKO-DKCD20XL01-H5.webp"
                alt="Parafusadeira DEKO-DKCD20XL01-H5 20V com empunhadura emborrachada"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Voltada a quem busca mais vigor que uma 12V em madeira e perfis metálicos leves, a DEKO-DKCD20XL01-H5 entrega 40 Nm de torque com anel de 18 posições de embreagem.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A pegada traz revestimento Soft Grip confortável, luz LED para locais escuros e gatilho com velocidade variável até 1.350 rpm.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                É fundamental saber que ela não possui função impacto, portanto não deve ser usada para furar paredes de concreto ou tijolo maciço.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Funciona como uma opção intermediária honesta para marcenaria caseira e reparos em madeira sem pagar o valor de linhas industriais.
              </p>
            </div>

            <AffiliateCard id="parafusadeira-deko-dkcd20xl01-h5" />

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Empunhadura Soft Grip firme e confortável</li>
                  <li>18 ajustes de torque para proteger MDF e madeira</li>
                  <li>Luz LED útil dentro de gabinetes e móveis</li>
                  <li>Gatilho com boa resposta de velocidade variável</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Não possui função impacto para alvenaria</li>
                  <li>Um pouco pesada para o porte de mandril 10 mm</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Modelo 3: DEKO-DKCD12XL01-H5 */}
          <section id="deko-dkcd12xl01-h5" className="scroll-mt-24 pt-6 border-t border-gray-200">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              3. Parafusadeira DEKO-DKCD12XL01-H5 (12V / 28 Nm)
            </h2>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhores-marcas-de-furadeira/Parafusadeira-DEKO-DKCD12XL01-H5.webp"
                alt="Parafusadeira compacta DEKO-DKCD12XL01-H5 de 12V"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Com cerca de 1 kg na mão, a DEKO-DKCD12XL01-H5 aposta em agilidade para quem monta móveis, fixa prateleiras em madeira ou faz pequenos consertos sem fadiga no braço.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Seu conjunto de 12V alcança 28 Nm de torque com mandril de aperto rápido de 10 mm (3/8&quot;) e iluminação LED frontal.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Por ser uma máquina de entrada voltada à portabilidade, a autonomia da bateria pede recargas mais frequentes caso o serviço se estenda por várias horas.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para uso doméstico leve e ocasional, entrega equilíbrio adequado entre tamanho reduzido e controle de aperto.
              </p>
            </div>

            <AffiliateCard id="parafusadeira-deko-dkcd12xl01-h5" />

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Muito leve (1 kg) e fácil de manusear em locais apertados</li>
                  <li>Mandril de aperto rápido de 10 mm prático</li>
                  <li>Boa ergonomia com pegada Soft Grip</li>
                  <li>LED auxiliar ajuda na visualização do parafuso</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Autonomia limitada em jornadas contínuas</li>
                  <li>Sem força para perfurações rígidas em alvenaria</li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        <BunnerDoMeio />

        {/* Opiniões Reais dos Usuários */}
        <section className="my-16 text-gray-700">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
            Principais Opiniões dos Usuários Sobre a Marca Deko
          </h2>
          <p className="mb-6 leading-relaxed text-base sm:text-lg">
            O feedback real de compradores em marketplaces mostra claramente onde a Deko agrada e onde começam as reclamações quando a carga de trabalho sobe.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-yellow-50 p-6 rounded-2xl border border-[#FFD700]/40">
              <h3 className="text-lg font-bold text-[#713f12] mb-3">Pontos Mais Elogiados</h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-3">
                Quem compra para uso residencial destaca o custo-benefício alto, a versatilidade dos ajustes de velocidade e torque e o conforto da empunhadura em montagens pontuais.
              </p>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                Os kits completos e a presença de motor brushless no modelo DKBL20ID02-S3 também recebem boas notas frente ao valor cobrado.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
              <h3 className="text-lg font-bold text-[#1a1a1a] mb-3">Críticas Mais Frequentes</h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-3">
                Em uso pesado contínuo surgem relatos de carcaça plástica mais frágil, autonomia abaixo do esperado em algumas baterias e peso cansativo nas versões maiores.
              </p>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                Outro alerta recorrente envolve prazo curto de garantia e dificuldade para localizar peças originais de reposição e suporte pós-venda ágil no Brasil.
              </p>
            </div>
          </div>
        </section>

        {/* Alternativas Analisadas */}
        <section className="mb-10 text-gray-700">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4">
            4 Alternativas à Parafusadeira Deko Com Mais Suporte
          </h2>
          <p className="leading-relaxed text-base sm:text-lg">
            Se você quer investir em marcas com rede de assistência estabelecida no país e peças fáceis de encontrar, compare abaixo quatro opções da DeWalt, Bosch e WAP.
          </p>
        </section>

        <div className="space-y-16">
          {/* Alternativa 1: DeWalt DCD7781D2 */}
          <section id="dewalt-dcd7781d2" className="scroll-mt-24">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              1. Parafusadeira DeWalt DCD7781D2 (20V Brushless / 65 Nm)
            </h3>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhor-parafusadeira/Parafusadeira DeWalt DCD7781D2.webp"
                alt="Parafusadeira DeWalt DCD7781D2 20V MAX Brushless"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para quem precisa de resistência real em obra pesada, a DeWalt DCD7781D2 eleva muito o padrão estrutural com motor brushless de 20V e 65 Nm de torque constante.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Apesar da força para perfurar concreto e metais sem engasgar, o corpo mantém cerca de 1,3 kg com excelente distribuição de peso no punho.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                O preço é bem superior ao da Deko, mas a durabilidade dos componentes internos compensa em rotinas diárias — veja outras opções da linha em{' '}
                <a href="/melhor-parafusadeira-20v/" className="text-[#854d0e] font-semibold hover:underline">
                  melhores parafusadeiras de 20V
                </a>{' '}
                e no ranking de{' '}
                <a href="/melhor-parafusadeira-dewalt/" className="text-[#854d0e] font-semibold hover:underline">
                  melhores parafusadeiras DeWalt
                </a>
                .
              </p>
            </div>

            <AffiliateCard id="parafusadeira-dewalt-dcd7781d2" />

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Motor brushless de 65 Nm altamente durável</li>
                  <li>Excelente rendimento em alvenaria, madeira e aço</li>
                  <li>Corpo equilibrado de 1,3 kg e boa ergonomia</li>
                  <li>Kit completo com duas baterias 20V MAX</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Investimento bem mais alto que linhas de entrada</li>
                  <li>Foco profissional excede o necessário para uso eventual</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Alternativa 2: Bosch GSB 183-LI */}
          <section id="bosch-gsb-183-li" className="scroll-mt-24 pt-6 border-t border-gray-200">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              2. Bosch GSB 183-LI (18V / 60 Nm / Mandril Metálico)
            </h3>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhor-parafusadeira/Bosch GSB 183-LI.webp"
                alt="Parafusadeira e Furadeira Bosch GSB 183-LI 18V"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A Bosch GSB 183-LI é a aposta mais racional para quem quer fugir da troca precoce de ferramentas e garantir 60 Nm reais com assistência autorizada em todo o país.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Seu mandril metálico de 13 mm segura brocas pesadas sem criar folgas em alvenaria ou aço, somando 12 meses de garantia oficial Bosch.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Embora seja mais pesada que modelos compactos de entrada, entrega robustez mecânica confiável e compara bem frente ao restante da família na seleção de{' '}
                <a href="/melhor-parafusadeira-bosch/" className="text-[#854d0e] font-semibold hover:underline">
                  melhor parafusadeira Bosch
                </a>
                .
              </p>
            </div>

            <AffiliateCard id="Bosch GSB 183-LI" />

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Torque de 60 Nm para parede, aço e madeira</li>
                  <li>Mandril metálico de 13 mm muito resistente</li>
                  <li>12 meses de garantia e suporte nacional Bosch</li>
                  <li>Ótima relação entre robustez e investimento</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Mais pesada que máquinas 12V para uso acima da cabeça</li>
                  <li>Versão padrão acompanha apenas uma bateria</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Alternativa 3: WAP BPFI 12K4 */}
          <section id="wap-bpfi-12k4" className="scroll-mt-24 pt-6 border-t border-gray-200">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              3. Parafusadeira e Furadeira 12V com Impacto WAP BPFI 12K4
            </h3>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhor-furadeira/Parafusadeira e Furadeira WAP BPFI 12K4.webp"
                alt="Parafusadeira e Furadeira WAP BPFI 12K4 12V com impacto"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para quem busca preço próximo ao da Deko sem abrir mão de garantia nacional de 12 meses, a WAP BPFI 12K4 combina 30 Nm de torque, 18 níveis de ajuste e função impacto.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A presença de percussão em um corpo compacto de 12V permite furar tijolo e reboco leve para instalar buchas, além de já chegar com maleta e 13 acessórios.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Ela não substitui marteletes nem máquinas 18V em concreto estrutural duro, mas se destaca na nossa análise de{' '}
                <a href="/parafusadeira-wap-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                  parafusadeira WAP é boa
                </a>{' '}
                para uso doméstico versátil.
              </p>
            </div>

            <AffiliateCard id="parafusadeira-wap-bpfi-12k4" />

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Função impacto versátil no formato compacto 12V</li>
                  <li>Kit completo com maleta e 13 acessórios</li>
                  <li>18 níveis de torque evitam espanar parafusos</li>
                  <li>Garantia de 12 meses com rede nacional</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Potência limitada para concreto denso contínuo</li>
                  <li>Não indicada para uso industrial pesado</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Alternativa 4: WAP BPF 12K3 */}
          <section id="wap-bpf-12k3" className="scroll-mt-24 pt-6 border-t border-gray-200">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              4. Parafusadeira e Furadeira WAP BPF 12K3 12V
            </h3>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhor-parafusadeira/Parafusadeira WAP BPF 12K3.webp"
                alt="Parafusadeira e Furadeira WAP BPF 12K3 12V com maleta"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Se você quer apenas montar móveis e fazer manutenção doméstica com o mínimo de peso possível, a WAP BPF 12K3 pesa 1,1 kg e compete diretamente com a Deko 12V.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Ela traz mandril de aperto rápido de 10 mm, LED auxiliar, indicador de bateria e maleta com acessórios prontos para o dia a dia.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Como não tem impacto e foca em tarefas leves, funciona melhor em madeira, MDF e perfis finos sem exigir força em alvenaria.
              </p>
            </div>

            <AffiliateCard id="parafusadeira-wap-bpf-12k3" />

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Leve (1,1 kg) e confortável para sessões prolongadas</li>
                  <li>Maleta prática com acessórios inclusos</li>
                  <li>Troca rápida de bits sem chave de mandril</li>
                  <li>Suporte nacional consolidado frente a importadas</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Sem impacto para furar paredes de concreto</li>
                  <li>Autonomia dimensionada apenas para uso doméstico</li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        {/* Banner de Cross-Sell */}
        <section className="my-16 bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2 text-[#854d0e] font-bold text-xs uppercase tracking-wider mb-2">
            <ShoppingBag size={18} />
            Complete Sua Oficina
          </div>
          <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-2">
            Acessórios Recomendados Para Durar Mais Que os Kits Básicos
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mb-6">
            Investir em pontas endurecidas e brocas certas evita espanar parafusos e reduz o esforço sobre o motor da sua parafusadeira.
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

        {/* Box Dica do Especialista */}
        <section className="my-12">
          <div className="bg-yellow-50 border-l-4 border-[#FFD700] rounded-r-xl p-6 text-gray-800 shadow-sm">
            <h3 className="font-bold text-[#713f12] text-lg mb-2">Dica do Especialista na Escolha de Kits de Entrada</h3>
            <p className="leading-relaxed text-sm sm:text-base text-gray-700 mb-3">
              Antes de olhar apenas os volts estampados na etiqueta de modelos de entrada como 20V ou 12V, verifique o tipo de mandril e se o ajuste de torque responde logo nos primeiros níveis.
            </p>
            <p className="leading-relaxed text-sm sm:text-base text-gray-700">
              Para preservar qualquer bateria de íons de lítio, evite guardá-la totalmente descarregada por meses e faça a recarga assim que notar queda clara na rotação sob carga.
            </p>
          </div>
        </section>

        <BunnerDoMeio />

        {/* FAQ Interativo */}
        <section className="my-16">
          <div className="flex items-center gap-2 text-[#854d0e] font-bold text-xs uppercase tracking-wider mb-2">
            <HelpCircle size={18} />
            Perguntas Frequentes
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6">
            Dúvidas Comuns Sobre a Marca Deko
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
            Conclusão: A Parafusadeira Deko Vale a Pena?
          </h2>
          <p className="text-gray-200 mb-4 leading-relaxed text-base sm:text-lg">
            A Deko entrega bom custo-benefício para reparos domésticos ocasionais e montagens de móveis, destacando-se na DKBL20ID02-S3 (62 Nm brushless) para quem quer potência gastando pouco e na DKCD12XL01-H5 pela leveza de 1 kg.
          </p>
          <p className="text-gray-200 mb-4 leading-relaxed text-base sm:text-lg">
            Porém, quem precisa de assistência técnica acessível no país, garantia extensa e durabilidade estrutural para trabalhar todos os dias encontra retorno muito mais seguro na DeWalt DCD7781D2, Bosch GSB 183-LI ou nas linhas nacionais da WAP.
          </p>
          <p className="text-gray-200 mb-6 leading-relaxed text-base sm:text-lg">
            Alinhe o modelo à frequência real da sua oficina para evitar tanto gastar além do necessário quanto ficar parado sem peça de reposição.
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
