import React, { useState } from 'react';
import { products } from '../data/products';
import { AffiliateCard } from './AffiliateCard';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface MakitaShowcaseItem {
  id: string;
  productId: keyof typeof products;
  shortName: string;
  category: string;
  score: string;
  thumbImage: string;
}

const showcaseItems: MakitaShowcaseItem[] = [
  {
    id: 'makita-hp1640',
    productId: 'Furadeira Makita HP1640/1',
    shortName: 'Makita HP1640 (760W)',
    category: 'Impacto Profissional Com Fio',
    score: '9.7',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Furadeira-Com-Impacto-12″-_HP16401-Makita.webp',
  },
  {
    id: 'makita-hp1640kx1',
    productId: 'Furadeira Makita HP1640KX',
    shortName: 'Makita HP1640KX1 (Maleta + Brocas)',
    category: 'Kit Completo Para Obra',
    score: '9.8',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Furadeira Makita HP1640KX.webp',
  },
  {
    id: 'makita-hp333',
    productId: 'Parafusadeira e Furadeira Makita HP333',
    shortName: 'Makita HP333 12V CXT (2 Baterias)',
    category: 'Compacta Sem Fio e Montagens',
    score: '9.5',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Parafusadeira e Furadeira de Impacto HP333 com 2 Baterias – Makita.webp',
  },
  {
    id: 'makita-dhp486',
    productId: 'Furadeira e Parafusadeira Makita DHP486',
    shortName: 'Makita DHP486 18V Brushless (130 Nm)',
    category: 'Uso Severo 18V LXT (2 Bat. 6Ah)',
    score: '9.9',
    thumbImage: '/images/blog/2/Parafusadeira Furadeira 18v Dhp486 Makita 2 Bat 6a Maleta.webp',
  },
  {
    id: 'makita-m6501b',
    productId: 'Furadeira Makita M6501B',
    shortName: 'Makita M6501B (230W Sem Impacto)',
    category: 'Precisão em Madeira e Chapas',
    score: '9.2',
    thumbImage: '/images/blog/2/Furadeira Makita M6501b.webp',
  },
];

const comparativeRows = [
  {
    model: 'Makita HP1640',
    power: '760W (Com fio)',
    spec: '0-2.800 rpm / Impacto',
    chuck: '1/2" (13 mm) c/ chave',
    capacity: '30 mm mad. / 13 mm aço / 16 mm conc.',
    bestFor: 'Alvenaria e uso contínuo',
  },
  {
    model: 'Makita HP1640KX1',
    power: '760W (Com fio + Kit)',
    spec: '0-2.800 rpm / Impacto',
    chuck: '1/2" (13 mm) c/ chave',
    capacity: '30 mm mad. / 13 mm aço / 16 mm conc.',
    bestFor: 'Quem quer maleta e brocas juntos',
  },
  {
    model: 'Makita HP333 CXT',
    power: '12V (2 baterias)',
    spec: '30 Nm / 0-1.700 rpm',
    chuck: '3/8" (10 mm) rápido',
    capacity: '21 mm mad. / 10 mm aço / 8 mm alv.',
    bestFor: 'Marcenaria e locais apertados',
  },
  {
    model: 'Makita DHP486 LXT',
    power: '18V (2 bat. 6,0 Ah)',
    spec: '130 Nm / Brushless',
    chuck: '1/2" (13 mm) rápido',
    capacity: '50 mm mad. / 13 mm aço e conc.',
    bestFor: 'Serviços pesados sem fio',
  },
  {
    model: 'Makita M6501B',
    power: '230W (Com fio)',
    spec: '4.500 rpm (Sem impacto)',
    chuck: '1/4" (6,5 mm)',
    capacity: 'Madeira fina e chapas metálicas',
    bestFor: 'Furos limpos sem rebarba',
  },
];

const crossSellProducts = {
  kitMakita34: {
    name: 'Conjunto de Brocas e Bits Makita – 34 Peças',
    tag: 'Encaixe Universal',
    description: 'Maleta original Makita com pontas e brocas variadas para madeira, metal e alvenaria.',
    link: products['Conjunto de Brocas e Bits Makita – 34 Peças']?.link || '#',
    image: '/images/blog/melhor-furadeira-e-parafusadeira/Conjunto de Brocas e Bits Makita – 34 Peças.webp',
  },
  kitTitanio103: {
    name: 'Kit Maleta Titânio 103 Peças Bosch',
    tag: 'Bancada Completa',
    description: 'Estojo completo de brocas de titânio, aço rápido, vídea e bits para qualquer emergência.',
    link: products['bosch-kit-maleta-titanio-103-pecas']?.link || 'https://meli.la/2enDio3',
    image: '/images/blog/1/kit brocas de titanio.webp',
  },
  kitEpi: {
    name: 'Óculos de Proteção Antiembaçante',
    tag: 'Segurança em Obra',
    description: 'Protege os olhos contra limalha metálica e poeira de concreto durante furos acima da cabeça.',
    link: products['Óculos de proteção']?.link || 'https://meli.la/1XUZWGd',
    image: '/images/blog/1/Kit de Acessórios.webp',
  },
};

const faqItems = [
  {
    question: 'Qual a diferença entre a Makita HP1640 e a HP1640KX1?',
    answer:
      'A máquina base é a mesma furadeira de impacto de 760W com mandril de 13 mm e rotação variável de até 2.800 rpm. A diferença está na embalagem: a HP1640KX1 acompanha maleta plástica e um jogo de brocas pronto para uso, enquanto a HP1640 foca na ferramenta avulsa.',
  },
  {
    question: 'As brocas e bits de outras marcas servem nas furadeiras Makita?',
    answer:
      'Sim, os cinco modelos listados adotam mandril de aperto padrão com castanhas ajustáveis, compatível com brocas cilíndricas e bits sextavados comuns encontrados no mercado.',
  },
  {
    question: 'Vale escolher furadeira Makita com fio ou a bateria?',
    answer:
      'Depende da sua rotina: modelos com fio como a HP1640 entregam potência ininterrupta de 760W em bancadas e obras próximas à tomada, enquanto linhas sem fio como HP333 (12V CXT) e DHP486 (18V LXT) garantem liberdade em andaimes e montagens externas.',
  },
  {
    question: 'Quando a Makita M6501B de 230W vale mais a pena que um modelo de impacto?',
    answer:
      'Ela é indicada exclusivamente para madeira leve, plásticos e chapas metálicas finas que exigem acabamento limpo a até 4.500 rpm. Por não ter função impacto, nunca deve ser usada em paredes de alvenaria ou concreto.',
  },
  {
    question: 'Quais cuidados mantêm a durabilidade das furadeiras Makita em obra?',
    answer:
      'Limpe periodicamente as entradas de ventilação para evitar acúmulo de pó de cimento e verifique o desgaste das escovas de carvão nos modelos escovados, substituindo-as antes que o comutador perca contato.',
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

export const MelhorFuradeiraMakita: React.FC = () => {
  const [quizProfile, setQuizProfile] = useState<'casa' | 'obra' | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <article className="bg-white">
      {/* Hero Section */}
      <header className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blog/melhor-furadeira-e-parafusadeira/melhor-furadeira-makita_.webp"
            alt="Seleção das melhores furadeiras Makita na bancada"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-20 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-[#FFD700]/20 text-[#FFD700] border border-[#FFD700]/40 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
            Guia Técnico de Bancada
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            As 5 Melhores Furadeiras Makita em 2026:
            <span className="text-[#FFD700] block mt-2">Linha HP, 12V, 18V e Precisão</span>
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-4 text-gray-300 text-sm md:text-base">
            <a
              href="/author/andre-carvalho/"
              className="flex items-center gap-2 hover:text-[#FFD700] transition-colors font-semibold"
            >
              <img
                src="/images/autores/andre-carvalho-thumb.webp"
                alt=""
                aria-hidden="true"
                width={32}
                height={32}
                className="w-8 h-8 rounded-full border-2 border-[#FFD700] object-cover"
              />
              Por André Carvalho
            </a>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Introdução Direta */}
        <section className="max-w-none text-gray-700 mb-12">
          <p className="mb-5 leading-relaxed text-lg sm:text-xl font-medium text-gray-800">
            Escolher uma furadeira na bancada ou no canteiro de obras exige olhar primeiro para potência útil, tamanho de mandril e presença de impacto antes de comparar preço.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Entre modelos com fio de 760W para alvenaria, linhas sem fio de 12V e 18V e máquinas leves de alta rotação para marcenaria, cada série da Makita atende a um esforço mecânico distinto.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Errar essa compatibilidade costuma cobrar a conta rápido em brocas cegas, lascas na madeira ou motor trabalhando em sobrecarga.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Para evitar escolhas erradas, reunimos os cinco modelos mais consistentes da marca hoje e cruzamos capacidade de perfuração, controle de giro e autonomia real de uso, além de deixar nosso guia geral de{' '}
            <a href="/como-escolher-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
              como escolher uma furadeira
            </a>{' '}
            disponível para consulta rápida.
          </p>
        </section>

        {/* Simulador Rápido */}
        <section className="my-10 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
          <h2 className="text-xl sm:text-2xl font-bold text-[#FFD700] mb-2">
            Simulador Rápido: Qual Makita Combina com Você?
          </h2>
          <p className="text-gray-300 text-sm mb-5">
            Escolha o tipo de uso predominante para ir direto à recomendação certa:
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
              <span>Móveis, Montagens e Furos Precisos</span>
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
              <span>Concreto, Alvenaria e Uso Pesado</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>
          </div>

          {quizProfile && (
            <div className="mt-5 p-4 bg-gray-800/80 border border-gray-700 rounded-xl text-sm text-gray-200 leading-relaxed">
              {quizProfile === 'casa' ? (
                <p>
                  Recomendação direta: para móveis e reparos sem fio em cantos apertados, escolha a{' '}
                  <a href="#makita-hp333" className="text-[#FFD700] font-bold underline">
                    Makita HP333 (12V CXT)
                  </a>
                  ; se trabalhar focado em madeira fina e chapas na bancada sem impacto, vá de{' '}
                  <a href="#makita-m6501b" className="text-[#FFD700] font-bold underline">
                    Makita M6501B (230W)
                  </a>
                  .
                </p>
              ) : (
                <p>
                  Recomendação direta: para obra contínua na tomada, a{' '}
                  <a href="#makita-hp1640" className="text-[#FFD700] font-bold underline">
                    Makita HP1640 (760W)
                  </a>{' '}
                  e o kit{' '}
                  <a href="#makita-hp1640kx1" className="text-[#FFD700] font-bold underline">
                    HP1640KX1 (Maleta + Brocas)
                  </a>{' '}
                  dominam o concreto; precisando de força máxima sem fio, escolha a{' '}
                  <a href="#makita-dhp486" className="text-[#FFD700] font-bold underline">
                    Makita DHP486 (130 Nm)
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
            Melhores Furadeiras Makita Para Comprar Online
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
            Comparativo Técnico Lado a Lado
          </h2>
          <p className="mb-6 leading-relaxed text-base sm:text-lg text-gray-700">
            Confira as especificações mecânicas de cada furadeira Makita antes de avançar para a análise individual dos cinco modelos.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full border-collapse text-left bg-white text-sm">
              <thead className="bg-[#1a1a1a] text-white text-xs uppercase">
                <tr>
                  <th className="p-3.5 font-bold">Modelo</th>
                  <th className="p-3.5 font-bold">Alimentação</th>
                  <th className="p-3.5 font-bold">Torque / Rotação</th>
                  <th className="p-3.5 font-bold">Mandril</th>
                  <th className="p-3.5 font-bold">Capacidade Máxima</th>
                  <th className="p-3.5 font-bold">Uso Ideal</th>
                </tr>
              </thead>
              <tbody>
                {comparativeRows.map((row) => (
                  <tr key={row.model} className="border-b border-gray-100 last:border-b-0 hover:bg-yellow-50/40">
                    <td className="p-3.5 font-bold text-[#1a1a1a] whitespace-nowrap">{row.model}</td>
                    <td className="p-3.5 text-gray-700">{row.power}</td>
                    <td className="p-3.5 text-gray-700">{row.spec}</td>
                    <td className="p-3.5 text-gray-700">{row.chuck}</td>
                    <td className="p-3.5 text-gray-700">{row.capacity}</td>
                    <td className="p-3.5 font-medium text-[#854d0e]">{row.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Análises Individuais dos 5 Produtos */}
        <div className="space-y-16">
          {/* Produto 1: Makita HP1640 */}
          <section id="makita-hp1640" className="scroll-mt-24 pt-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              1. Furadeira de Impacto Makita HP1640 760W (Mandril 1/2&quot;)
            </h2>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhor-furadeira-e-parafusadeira/Furadeira-Com-Impacto-12″-_HP16401-Makita.webp"
                alt="Furadeira de Impacto Makita HP1640 760W com mandril de 1/2 polegada"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A Makita HP1640 é referência direta nos canteiros de obras para quem precisa enfrentar alvenaria e concreto sem oscilações de força ao longo do expediente.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Equipada com motor elétrico de 760W e mandril de 1/2&quot; (13 mm), ela combina corpo reforçado e punho emborrachado que firma a pegada durante perfurações contínuas.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A rotação variável no gatilho alcança até 2.800 rpm com função reversível, permitindo iniciar o furo devagar em superfícies lisas e soltar a broca sem esforço.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Em capacidade nominal, atinge 30 mm em madeira, 13 mm em aço e 16 mm em concreto, mantendo folga térmica quando operada com a broca correta para cada material.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Se você quiser conferir mais detalhes de desempenho em obra dessa linha, veja também nosso{' '}
                <a href="/furadeira-makita-hp1640-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                  teste dedicado da Makita HP1640
                </a>
                .
              </p>
            </div>

            <AffiliateCard id="Furadeira Makita HP1640/1" />

            <div className="bg-gray-50 rounded-xl p-6 md:p-7 border border-gray-200 mt-8">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
                <Info className="text-[#854d0e]" /> Especificações Técnicas
              </h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
                <div className="space-y-2">
                  <p>Potência: 760W (alimentação com fio)</p>
                  <p>Mandril: 1/2&quot; (13 mm) com chave</p>
                </div>
                <div className="space-y-2">
                  <p>Rotação: 0 a 2.800 rpm variável e reversível</p>
                  <p>Perfuração máxima: 30 mm madeira / 13 mm aço / 16 mm concreto</p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Motor forte de 760W para trabalho contínuo</li>
                  <li>Mandril robusto de 13 mm para brocas maiores</li>
                  <li>Gatilho com velocidade variável e reversão</li>
                  <li>Empunhadura firme e ergonômica</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Depende de tomada e extensão em locais altos</li>
                  <li>Não acompanha maleta nem kit de brocas na versão simples</li>
                </ul>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-yellow-50 p-5 rounded-xl border border-[#FFD700]/40">
                <h4 className="font-bold text-[#713f12] mb-2 text-sm uppercase">Quando vale a pena</h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Quando você já possui suas brocas e quer uma máquina durável com fio para instalar suportes, prateleiras e estruturas em alvenaria.
                </p>
              </div>
              <div className="bg-gray-50 p-5 rounded-xl border border-gray-200">
                <h4 className="font-bold text-gray-800 mb-2 text-sm uppercase">Quando evitar</h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Se o trabalho acontece longe de tomadas ou se você busca parafusadeira leve para montagem rápida de móveis em série.
                </p>
              </div>
            </div>
          </section>

          {/* Produto 2: Makita HP1640KX1 */}
          <section id="makita-hp1640kx1" className="scroll-mt-24 pt-6 border-t border-gray-200">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              2. Furadeira de Impacto Makita HP1640KX1 Com Maleta e Kit de Brocas
            </h2>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhor-furadeira-e-parafusadeira/Furadeira Makita HP1640KX.webp"
                alt="Furadeira de Impacto Makita HP1640KX1 com maleta e kit de brocas"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A Makita HP1640KX1 entrega a mesma base mecânica consagrada de 760W em um conjunto pensado para quem precisa sair da loja pronto para furar e guardar tudo organizado.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Além da furadeira e do punho lateral, o pacote inclui maleta plástica resistente e kit com nove brocas voltadas às superfícies mais comuns da oficina.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Seu mandril de 1/2&quot; (13 mm) trabalha junto com o controle variável de até 2.800 rpm e seletor de reversão, assegurando precisão no ataque ao furo e estabilidade em uso prolongado.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                As capacidades permanecem em 30 mm para madeira, 13 mm para aço e 16 mm para concreto, atendendo com folga manutenções residenciais pesadas e instalações elétricas.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A dupla isolação e a boa distribuição de peso no cabo reduzem o cansaço do operador em sequências repetidas de perfuração.
              </p>
            </div>

            <AffiliateCard id="Furadeira Makita HP1640KX" />

            <div className="bg-gray-50 rounded-xl p-6 md:p-7 border border-gray-200 mt-8">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
                <Info className="text-[#854d0e]" /> Especificações Técnicas
              </h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
                <div className="space-y-2">
                  <p>Potência: 760W com dupla isolação</p>
                  <p>Mandril: 1/2&quot; (13 mm) com chave</p>
                </div>
                <div className="space-y-2">
                  <p>Rotação: Até 2.800 rpm variável e reversível</p>
                  <p>Itens inclusos: Maleta rígida e jogo com 9 brocas</p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Já vem completa com maleta e kit de brocas</li>
                  <li>Motor robusto de 760W pronto para alvenaria e ferro</li>
                  <li>Controle progressivo de velocidade no gatilho</li>
                  <li>Excelente custo-benefício no formato combo</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Operação limitada ao alcance do cabo elétrico</li>
                  <li>Mandril tradicional exige aperto com chave</li>
                </ul>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-yellow-50 p-5 rounded-xl border border-[#FFD700]/40">
                <h4 className="font-bold text-[#713f12] mb-2 text-sm uppercase">Quando vale a pena</h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Se você está montando sua caixa de ferramentas do zero ou quer transportar furadeira e brocas protegidas no porta-malas.
                </p>
              </div>
              <div className="bg-gray-50 p-5 rounded-xl border border-gray-200">
                <h4 className="font-bold text-gray-800 mb-2 text-sm uppercase">Quando evitar</h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Caso precise de mobilidade sem cabo ou trabalhe apenas com parafusamento delicado em MDF fino.
                </p>
              </div>
            </div>
          </section>

          {/* Produto 3: Makita HP333 */}
          <section id="makita-hp333" className="scroll-mt-24 pt-6 border-t border-gray-200">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              3. Parafusadeira e Furadeira de Impacto Makita HP333 com 2 Baterias
            </h2>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhor-furadeira-e-parafusadeira/Parafusadeira e Furadeira de Impacto HP333 com 2 Baterias – Makita.webp"
                alt="Parafusadeira e Furadeira de Impacto Makita HP333 12V com duas baterias"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Da plataforma CXT de 12V, a Makita HP333 resolve o desafio de quem monta móveis, instala armários ou trabalha dentro de nichos apertados onde ferramentas grandes não cabem.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                O grande trunfo desse conjunto está em vir com duas baterias de íons de lítio de 12V e carregador bivolt, permitindo trabalhar com uma enquanto a outra recarrega.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Ela entrega torque máximo de 30 Nm e duas marchas mecânicas (0-450 rpm para aperto controlado e 0-1.700 rpm para furos rápidos), além de mandril de aperto rápido de 10 mm.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Nas perfurações, atende até 21 mm em madeira e 10 mm em metal, contando também com função impacto para pequenos reparos em parede de tijolo ou reboco.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Iluminação LED frontal e freio instantâneo completam um pacote leve para quem passa o dia em escadas e montagens residenciais.
              </p>
            </div>

            <AffiliateCard id="Parafusadeira e Furadeira Makita HP333" />

            <div className="bg-gray-50 rounded-xl p-6 md:p-7 border border-gray-200 mt-8">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
                <Info className="text-[#854d0e]" /> Especificações Técnicas
              </h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
                <div className="space-y-2">
                  <p>Bateria: 12V CXT (acompanha 2 baterias 1,5 Ah + carregador)</p>
                  <p>Torque Máximo: 30 Nm com seletor de embreagem</p>
                </div>
                <div className="space-y-2">
                  <p>Velocidade: 2 marchas mecânicas (0-450 / 0-1.700 rpm)</p>
                  <p>Mandril e Recursos: Aperto rápido 10 mm, LED e freio instantâneo</p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Corpo curto e leve que entra dentro de gaveteiros e nichos</li>
                  <li>Kit com 2 baterias e carregador bivolt sem pausas forçadas</li>
                  <li>Função impacto ajuda em furos leves de bucha 6 e 8</li>
                  <li>Troca ágil de pontas no mandril de aperto rápido</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Torque de 30 Nm não substitui máquinas 18V em vigas pesadas</li>
                  <li>Baterias de 1,5 Ah pedem revezamento em uso contínuo</li>
                </ul>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-yellow-50 p-5 rounded-xl border border-[#FFD700]/40">
                <h4 className="font-bold text-[#713f12] mb-2 text-sm uppercase">Quando vale a pena</h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Para marceneiros, montadores de móveis planejados, eletricistas e uso doméstico frequente que valoriza ergonomia acima do peso.
                </p>
              </div>
              <div className="bg-gray-50 p-5 rounded-xl border border-gray-200">
                <h4 className="font-bold text-gray-800 mb-2 text-sm uppercase">Quando evitar</h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Se sua rotina envolve brocas grandes em concreto estrutural ou serra copo pesada em madeira maciça.
                </p>
              </div>
            </div>
          </section>

          <BunnerDoMeio />

          {/* Produto 4: Makita DHP486 */}
          <section id="makita-dhp486" className="scroll-mt-24 pt-6 border-t border-gray-200">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              4. Furadeira e Parafusadeira 18V Makita DHP486 (2 Baterias 6.0Ah + Maleta)
            </h2>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/2/Parafusadeira Furadeira 18v Dhp486 Makita 2 Bat 6a Maleta.webp"
                alt="Furadeira e Parafusadeira 18V Makita DHP486 Brushless com 2 baterias 6.0Ah e maleta"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Desenvolvida para demandas severas de obra, a Makita DHP486 ocupa o topo de linha da família 18V LXT quando força bruta e autonomia sem fio são obrigatórias.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Seu torque máximo chega a impressionantes 130 Nm, exigindo postura firme no punho auxiliar e atenção ao ajuste de embreagem para não torcer parafusos menores.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                O conjunto conta com{' '}
                <a href="/o-que-e-uma-parafusadeira-brushless/" className="text-[#854d0e] font-semibold hover:underline">
                  motor brushless
                </a>{' '}
                sem escovas de carvão, gerenciando melhor a energia das duas baterias de 6,0 Ah para aguentar turnos inteiros longe da tomada.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Em perfuração pesada, suporta até 50 mm em madeira e 13 mm tanto em aço quanto em concreto, com mandril de aperto rápido de 1/2&quot; (13 mm) pronto para brocas grossas e serras copo.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A maleta inclusa acomoda máquina, carregador e baterias de alta capacidade com segurança no transporte diário para obras externas.
              </p>
            </div>

            <AffiliateCard id="Furadeira e Parafusadeira Makita DHP486" />

            <div className="bg-gray-50 rounded-xl p-6 md:p-7 border border-gray-200 mt-8">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
                <Info className="text-[#854d0e]" /> Especificações Técnicas
              </h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
                <div className="space-y-2">
                  <p>Plataforma: 18V LXT com motor Brushless</p>
                  <p>Torque Máximo: 130 Nm (uso pesado)</p>
                </div>
                <div className="space-y-2">
                  <p>Kit: 2 baterias de 6,0 Ah e maleta de transporte</p>
                  <p>Capacidade e Mandril: Aperto rápido 13 mm / 50 mm madeira / 13 mm aço e concreto</p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Torque brutal de 130 Nm para carpintaria e estruturas</li>
                  <li>Motor Brushless eficiente e de baixa manutenção</li>
                  <li>Acompanha duas baterias de longa duração (6,0 Ah) e maleta</li>
                  <li>Mandril metálico de aperto rápido 1/2&quot; (13 mm)</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Investimento alto para quem faz apenas reparos ocasionais</li>
                  <li>Conjunto mais pesado com baterias de 6,0 Ah acopladas</li>
                </ul>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-yellow-50 p-5 rounded-xl border border-[#FFD700]/40">
                <h4 className="font-bold text-[#713f12] mb-2 text-sm uppercase">Quando vale a pena</h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Para carpinteiros, serralheiros, instaladores de energia solar e construtores que exigem força máxima sem depender de extensão elétrica.
                </p>
              </div>
              <div className="bg-gray-50 p-5 rounded-xl border border-gray-200">
                <h4 className="font-bold text-gray-800 mb-2 text-sm uppercase">Quando evitar</h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Em montagens leves de móveis ou furos esporádicos em casa, onde uma 12V é muito mais ágil e econômica.
                </p>
              </div>
            </div>
          </section>

          {/* Produto 5: Makita M6501B */}
          <section id="makita-m6501b" className="scroll-mt-24 pt-6 border-t border-gray-200">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              5. Furadeira Sem Impacto Makita M6501B 230W (Alta Rotação)
            </h2>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/2/Furadeira Makita M6501b.webp"
                alt="Furadeira Sem Impacto Makita M6501B de 230W e alta rotação"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Quando o objetivo é precisão milimétrica e furos sem rebarbas em marcenaria leve, serralheria fina ou plásticos, a Makita M6501B assume um papel estratégico na bancada.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Seu motor de 230W prioriza giro veloz sobre força bruta, atingindo 4.500 rpm com mandril compacto de 6,5 mm (1/4&quot;).
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Por não possuir mecanismo de percussão, a operação permanece estável e suave, protegendo chapas finas e laminados contra rachaduras ao redor do furo.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Entender a{' '}
                <a href="/furadeira-com-ou-sem-impacto/" className="text-[#854d0e] font-semibold hover:underline">
                  diferença entre furadeira com e sem impacto
                </a>{' '}
                evita submeter um equipamento de nicho como este a alvenaria dura ou concreto.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Trabalhando dentro de sua faixa recomendada, o corpo enxuto entrega manuseio ágil e controle fino impossível de replicar em máquinas pesadas de obra.
              </p>
            </div>

            <AffiliateCard id="Furadeira Makita M6501B" />

            <div className="bg-gray-50 rounded-xl p-6 md:p-7 border border-gray-200 mt-8">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
                <Info className="text-[#854d0e]" /> Especificações Técnicas
              </h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
                <div className="space-y-2">
                  <p>Potência: 230W (alimentação com fio)</p>
                  <p>Mandril: 1/4&quot; (6,5 mm)</p>
                </div>
                <div className="space-y-2">
                  <p>Rotação: Até 4.500 rpm</p>
                  <p>Sistema: Somente rotação (sem função impacto)</p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Alta velocidade de 4.500 rpm para furos limpos</li>
                  <li>Corpo muito compacto e leve para segurar com uma mão</li>
                  <li>Zero vibração de impacto em peças delicadas</li>
                  <li>Preço acessível com assinatura técnica Makita</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Não fura parede de alvenaria ou concreto</li>
                  <li>Mandril limitado a hastes de até 6,5 mm</li>
                </ul>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-yellow-50 p-5 rounded-xl border border-[#FFD700]/40">
                <h4 className="font-bold text-[#713f12] mb-2 text-sm uppercase">Quando vale a pena</h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Em oficinas de móveis finos, alumínio leve, esquadrias e furações repetitivas com brocas finas em bancada fixa.
                </p>
              </div>
              <div className="bg-gray-50 p-5 rounded-xl border border-gray-200">
                <h4 className="font-bold text-gray-800 mb-2 text-sm uppercase">Quando evitar</h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Se você precisa de uma única furadeira versátil em casa para também colocar buchas na parede.
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Banner de Cross-Sell: Acessórios Recomendados */}
        <section className="my-16 bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2 text-[#854d0e] font-bold text-xs uppercase tracking-wider mb-2">
            <ShoppingBag size={18} />
            Complete Seu Kit de Bancada
          </div>
          <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-2">
            Acessórios Essenciais Para Tirar Máximo Proveito da Sua Makita
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mb-6">
            Escolher a broca e a proteção corretas evita queimar pontas ou comprometer o acabamento já nos primeiros furos.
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

        {/* Guia de Compra Técnico */}
        <section className="my-16 text-gray-700">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6">
            Critérios Práticos Para Escolher Sua Furadeira Makita
          </h2>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Antes de fechar a compra, cruzar tipo de alimentação, controle de rotação, capacidade de corte e pós-venda garante que a máquina trabalhe com folga por anos.
          </p>

          <h3 className="text-xl sm:text-2xl font-bold text-[#1a1a1a] mt-8 mb-3">
            Com Fio ou Bateria (CXT vs. LXT) e Função Impacto
          </h3>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Modelos com fio como HP1640 e HP1640KX1 entregam potência contínua de 760W em obras com tomada acessível e custam menos por watt entregue.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Já as plataformas de íons de lítio CXT (12V, foco em compacidade) e LXT (18V, foco em força bruta) eliminam extensões elétricas e evitam pausas quando acompanham duas baterias.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Para perfurar concreto ou alvenaria, o modo impacto é indispensável, enquanto versões exclusivamente rotativas como a M6501B entregam furos mais limpos em madeira e chapas finas.
          </p>

          <h3 className="text-xl sm:text-2xl font-bold text-[#1a1a1a] mt-8 mb-3">
            Rotação por Minuto (RPM) e Profundidade Máxima
          </h3>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Gatilhos com velocidade variável permitem dosar o giro conforme a dureza da superfície: velocidades altas favorecem madeira macia, enquanto aço e alvenaria pedem avanço gradual para não queimar a ponta.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Respeitar o diâmetro limite indicado para madeira, aço e concreto protege o eixo do mandril contra folgas prematuras e impede que o motor aqueça além do projeto.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Combinar o limite correto com{' '}
            <a href="/melhor-jogo-de-brocas/" className="text-[#854d0e] font-semibold hover:underline">
              jogos de brocas
            </a>{' '}
            de aço rápido ou vídea de boa qualidade reduz pela metade o esforço manual na empunhadura.
          </p>

          <h3 className="text-xl sm:text-2xl font-bold text-[#1a1a1a] mt-8 mb-3">
            Durabilidade, Ergonomia e Assistência Técnica
          </h3>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            O padrão construtivo da marca une carcaças resistentes, pegada emborrachada Soft Grip para reduzir fadiga e ampla disponibilidade de peças originais em assistências autorizadas no Brasil.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Nos modelos tradicionais com escovas, manter as saídas de ar desobstruídas e acompanhar o momento certo da{' '}
            <a href="/como-trocar-o-carvao-da-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
              troca das escovas de carvão
            </a>{' '}
            preserva o torque original da ferramenta por muitos anos.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Recursos práticos como rotação reversível, dupla isolação e luz LED em versões sem fio completam a versatilidade para parafusar, escarear e furar no mesmo equipamento.
          </p>

          {/* Box Dica do Especialista */}
          <div className="mt-8 bg-yellow-50 border-l-4 border-[#FFD700] rounded-r-xl p-6 text-gray-800 shadow-sm">
            <h4 className="font-bold text-[#713f12] text-lg mb-2">Dica do Especialista na Bancada</h4>
            <p className="leading-relaxed text-sm sm:text-base text-gray-700 mb-3">
              Na hora de furar parede de alvenaria ou aço com a HP1640, não empurre a ferramenta com o peso do corpo tentando acelerar o corte.
            </p>
            <p className="leading-relaxed text-sm sm:text-base text-gray-700">
              Deixe a percussão ou a rotação da broca remover o pó em avanço constante e puxe a ponta para fora a cada poucos centímetros para refrigerar o fio.
            </p>
          </div>
        </section>

        <BunnerDoMeio />

        {/* FAQ Interativo */}
        <section className="my-16">
          <div className="flex items-center gap-2 text-[#854d0e] font-bold text-xs uppercase tracking-wider mb-2">
            <HelpCircle size={18} />
            Tire Suas Dúvidas
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6">
            Perguntas Frequentes Sobre Furadeiras Makita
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
            Conclusão: Qual Furadeira Makita Escolher?
          </h2>
          <p className="text-gray-200 mb-4 leading-relaxed text-base sm:text-lg">
            A melhor furadeira Makita para sua rotina nasce do equilíbrio entre o material mais duro que você vai perfurar e a liberdade de movimento exigida no local.
          </p>
          <p className="text-gray-200 mb-4 leading-relaxed text-base sm:text-lg">
            Se você quer robustez elétrica em alvenaria, a HP1640 resolve a obra com folga, enquanto a HP1640KX1 entrega a mesma máquina já acompanhada de maleta e brocas.
          </p>
          <p className="text-gray-200 mb-4 leading-relaxed text-base sm:text-lg">
            Para marcenaria e montagens em locais apertados sem cabo, a HP333 de 12V com duas baterias equilibra peso leve e produtividade, e a DHP486 de 18V (130 Nm) domina o uso severo profissional.
          </p>
          <p className="text-gray-200 mb-6 leading-relaxed text-base sm:text-lg">
            Por fim, quem trabalha focado em furos limpos e rápidos em madeira fina ou chapas metálicas encontra na M6501B de 230W o controle mais preciso da seleção.
          </p>

          <a
            href="#vitrine"
            className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] font-bold px-6 py-3 rounded-xl inline-flex items-center gap-2 no-underline transition-colors shadow-sm"
          >
            Comparar Ofertas na Vitrine
            <ArrowRight size={18} />
          </a>
        </section>
      </div>

      <ExitIntentPopup />
    </article>
  );
};
