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
    id: 'hammer-pli-10',
    productId: 'Parafusadeira Hammer PLI-10',
    shortName: 'Hammer PLI-10 (12V)',
    category: 'Entrada Para Móveis e Reparos',
    score: '8.4',
    thumbImage: '/images/blog/melhores-marcas-de-furadeira/Parafusadeira-Hammer-12V-PLI-10.webp',
  },
  {
    id: 'hammer-gyfi-1000',
    productId: 'Furadeira Hammer GYFI-1000',
    shortName: 'Hammer GYFI-1000 (500W/550W)',
    category: 'Com Fio Para Alvenaria Leve',
    score: '8.3',
    thumbImage: '/images/blog/melhores-marcas-de-furadeira/Furadeira-de-Impacto-Hammer-550W-GYFI-1000.webp',
  },
  {
    id: 'hammer-gypli120',
    productId: 'Parafusadeira e Furadeira Hammer GYPLI120',
    shortName: 'Hammer GYPLI120 (12V Impacto)',
    category: 'Compacta 0,99 kg Com Impacto',
    score: '8.6',
    thumbImage: '/images/blog/melhores-marcas-de-furadeira/Parafusadeira-e-Furadeira-12V-Hammer-GYPLI120.webp',
  },
  {
    id: 'vonder-pfv-012',
    productId: 'Vonder Parafusadeira/Furadeira PFV 012',
    shortName: 'Vonder PFV 012 (Kit c/ Maleta)',
    category: 'Alternativa Completa Com Acessórios',
    score: '9.0',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/ParafusadeiraFuradeira-Com-Bateria-PFV-012.webp',
  },
  {
    id: 'black-decker-ld12',
    productId: 'parafusadeira-black-decker-ld12',
    shortName: 'Black+Decker LD12S (12V)',
    category: 'Alternativa Leve e Durável',
    score: '9.2',
    thumbImage: '/images/blog/melhor-parafusadeira/Parafusadeira Furadeira Black & Decker LD12.webp',
  },
];

const comparativeRows = [
  {
    model: 'Hammer PLI-10',
    power: '12V removível (bivolt)',
    torqueOrSpeed: '19+1 posições de torque',
    chuck: '3/8" (10 mm)',
    impact: 'Não',
    bestFor: 'Substituir chave manual em casa',
  },
  {
    model: 'Hammer GYFI-1000',
    power: '500W / 220V (Com fio)',
    torqueOrSpeed: 'Até 2.800 rpm',
    chuck: '3/8" (10 mm)',
    impact: 'Sim',
    bestFor: 'Furos ocasionais em parede',
  },
  {
    model: 'Hammer GYPLI120',
    power: '12V 1,3 Ah (0,99 kg)',
    torqueOrSpeed: '18+1 torque / 1.400 rpm',
    chuck: '3/8" (10 mm)',
    impact: 'Sim',
    bestFor: 'Marcenaria hobby sem fio',
  },
  {
    model: 'Vonder PFV 012',
    power: '12V 1,3 Ah (bivolt)',
    torqueOrSpeed: '18+1 torque / 650 rpm',
    chuck: '3/8" (10 mm)',
    impact: 'Não',
    bestFor: 'Kit completo com maleta e bits',
  },
  {
    model: 'Black+Decker LD12S',
    power: '12V Li-Ion',
    torqueOrSpeed: 'Até 900 rpm',
    chuck: '3/8" (10 mm) sem chave',
    impact: 'Não',
    bestFor: 'Ergonomia e durabilidade em casa',
  },
];

const crossSellProducts = {
  kitTitanio103: {
    name: 'Kit Maleta Titânio 103 Peças Bosch',
    tag: 'Brocas e Bits',
    description: 'Resolve a falta de acessórios da PLI-10 e da GYFI-1000 com brocas para madeira, ferro e parede.',
    link: products['bosch-kit-maleta-titanio-103-pecas']?.link || 'https://meli.la/2enDio3',
    image: '/images/blog/1/kit brocas de titanio.webp',
  },
  kitBits25: {
    name: 'Bosch Kit Mini X-Line 25 Pontas',
    tag: 'Bits Sem Espanar',
    description: 'Jogo prático com pontas tratadas e extensor magnético para montagens em móveis sem folga.',
    link: products['BOSCH Kit de Pontas para Parafusar Mini X-Line com 25 Peças ｜ 2 607 017 400']?.link || '#',
    image: '/images/blog/melhor-furadeira/Kit-de-Pontas-para-Parafusar-Mini-X-Line-com-25-Pecas-｜-2-607-017-400.webp',
  },
  kitEpi: {
    name: 'Óculos de Proteção Antiembaçante',
    tag: 'Segurança na Bancada',
    description: 'Protege os olhos contra limalha metálica e poeira de reboco ao furar paredes ou chapas.',
    link: products['Óculos de proteção']?.link || 'https://meli.la/1XUZWGd',
    image: '/images/blog/1/Kit de Acessórios.webp',
  },
};

const faqItems = [
  {
    question: 'A parafusadeira Hammer 12V aguenta trabalho profissional diário?',
    answer:
      'Não: os modelos PLI-10 e GYPLI120 têm bateria única de 12V voltada a reparos domésticos e montagens ocasionais. Para uso contínuo todos os dias, vale investir em linhas de 12V ou 18V profissionais com duas baterias.',
  },
  {
    question: 'A bateria da Hammer vicia rápido?',
    answer:
      'Alguns compradores relatam queda de autonomia quando a bateria fica descarregada por meses ou passa por uso acima da capacidade; usar íons de lítio com recargas periódicas antes da descarga total preserva melhor as células.',
  },
  {
    question: 'Entre Hammer e Vonder PFV 012, qual vale mais a pena?',
    answer:
      'Se você já quer abrir a maleta com brocas de aço rápido, bits e soquete magnético inclusos além de rede nacional forte de assistência, a Vonder PFV 012 entrega conjunto mais completo.',
  },
  {
    question: 'Qual cuidado ter com a furadeira de impacto Hammer GYFI-1000?',
    answer:
      'Observe antes da compra que o modelo analisado opera em 220V e aperte bem o mandril de 3/8 polegada com a chave antes de iniciar furos em alvenaria para evitar que a broca perca firmeza.',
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

export const ParafusadeiraHammerEBoa: React.FC = () => {
  const [quizProfile, setQuizProfile] = useState<'casa' | 'alternativa' | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <article className="bg-white">
      {/* Hero Section */}
      <header className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blog/melhores-marcas-de-furadeira/parafusadeira-hammer-e-boa.webp"
            alt="Parafusadeiras e furadeira Hammer avaliadas na bancada"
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
            Parafusadeira Hammer é Boa em 2026?
            <span className="text-[#FFD700] block mt-2">Análise Real de 3 Modelos e Alternativas</span>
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
            Entender se a parafusadeira Hammer é boa depende de enxergar o recorte exato para o qual a marca foi pensada: ferramentas de entrada acessíveis para reparos domésticos ocasionais, nunca uso industrial pesado.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Seu catálogo cobre desde modelos compactos de 12V para montar móveis sem esforço até furadeiras com fio de 500W para furos leves em alvenaria e madeira.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Para facilitar sua decisão, detalhamos os três principais modelos da Hammer e comparamos diretamente com alternativas da Vonder e da Black+Decker, além do nosso guia de{' '}
            <a href="/como-escolher-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
              como escolher parafusadeira
            </a>
            .
          </p>
        </section>

        {/* Simulador Rápido Compacto */}
        <section className="my-10 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
          <h2 className="text-xl sm:text-2xl font-bold text-[#FFD700] mb-2">
            Simulador Rápido: Hammer ou Alternativa de Marca Maior?
          </h2>
          <p className="text-gray-300 text-sm mb-5">
            Selecione a sua rotina na bancada para ir direto à recomendação certa:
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
              <span>Reparos Leves e Menor Preço Inicial</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => setQuizProfile('alternativa')}
              className={`py-3.5 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center cursor-pointer ${
                quizProfile === 'alternativa'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Kit Mais Completo e Uso Frequente</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>
          </div>

          {quizProfile && (
            <div className="mt-5 p-4 bg-gray-800/80 border border-gray-700 rounded-xl text-sm text-gray-200 leading-relaxed">
              {quizProfile === 'casa' ? (
                <p>
                  Recomendação direta: para móveis sem fio com função impacto leve, vá de{' '}
                  <a href="#hammer-gypli120" className="text-[#FFD700] font-bold underline">
                    Hammer GYPLI120 (0,99 kg)
                  </a>
                  ; para o essencial bem barato, confira a{' '}
                  <a href="#hammer-pli-10" className="text-[#FFD700] font-bold underline">
                    Hammer PLI-10 (12V)
                  </a>
                  .
                </p>
              ) : (
                <p>
                  Recomendação direta: se preferir kit organizado com maleta e acessórios prontos, escolha a{' '}
                  <a href="#vonder-pfv-012" className="text-[#FFD700] font-bold underline">
                    Vonder PFV 012
                  </a>
                  ; para foco em leveza e longevidade residencial, veja a{' '}
                  <a href="#black-decker-ld12" className="text-[#FFD700] font-bold underline">
                    Black+Decker LD12S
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
            Ferramentas Hammer e Alternativas Diretas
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
            Veja tensão, controle de torque, mandril e impacto antes de avançar para os testes individuais de cada ferramenta.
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
                    <td className="p-3.5 text-gray-700">{row.torqueOrSpeed}</td>
                    <td className="p-3.5 text-gray-700">{row.chuck}</td>
                    <td className="p-3.5 text-gray-700">{row.impact}</td>
                    <td className="p-3.5 font-medium text-[#854d0e]">{row.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Os 3 Modelos Hammer */}
        <div className="space-y-16">
          {/* 1. Hammer PLI-10 */}
          <section id="hammer-pli-10" className="scroll-mt-24 pt-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              1. Parafusadeira Hammer 12V PLI-10
            </h2>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhores-marcas-de-furadeira/Parafusadeira-Hammer-12V-PLI-10.webp"
                alt="Parafusadeira Hammer 12V PLI-10"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Porta de entrada para quem quer abandonar a chave de fenda manual, a Hammer 12V PLI-10 foca simplicidade em pequenos reparos domésticos e montagens rápidas de móveis.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Compacta e leve, ela conta com mandril de 3/8&quot; (10 mm), gatilho de velocidade variável, rotação reversível e anel de torque com 19+1 posições.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Nos primeiros usos o mandril pode parecer rígido ao travar brocas; conferir como{' '}
                <a href="/como-destravar-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  destravar a parafusadeira
                </a>{' '}
                evita forçar o eixo ou o anel de ajuste.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A bateria removível acompanha carregador bivolt, mas lembre que o pacote básico não inclui kit de acessórios nem função impacto para parede.
              </p>
            </div>

            <AffiliateCard id="Parafusadeira Hammer PLI-10" />

            <div className="bg-gray-50 rounded-xl p-6 md:p-7 border border-gray-200 mt-8">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
                <Info className="text-[#854d0e]" /> Especificações Técnicas
              </h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
                <div className="space-y-2">
                  <p>Bateria: 12V removível com carregador bivolt</p>
                  <p>Torque: 19+1 níveis com reversão</p>
                </div>
                <div className="space-y-2">
                  <p>Mandril: 3/8&quot; (10 mm) com velocidade variável</p>
                  <p>Aplicação: Madeira, MDF e pequenos reparos leves</p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Corpo compacto, leve e fácil de segurar</li>
                  <li>Bateria removível com carregador bivolt</li>
                  <li>19+1 posições de torque evitam estragar MDF</li>
                  <li>Preço inicial acessível para tarefas básicas</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Não acompanha bits nem brocas no kit básico</li>
                  <li>Limitada apenas a tarefas leves sem impacto</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 2. Hammer GYFI-1000 */}
          <section id="hammer-gyfi-1000" className="scroll-mt-24 pt-6 border-t border-gray-200">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              2. Furadeira de Impacto Hammer 500W / 550W GYFI-1000
            </h2>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhores-marcas-de-furadeira/Furadeira-de-Impacto-Hammer-550W-GYFI-1000.webp"
                alt="Furadeira de Impacto Hammer GYFI-1000"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Voltada a pequenos serviços em parede, madeira e metal dentro de casa, a Hammer GYFI-1000 trabalha ligada na tomada com velocidade variável de até 2.800 rpm e mandril de 3/8&quot; (10 mm).
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                O conjunto acompanha punho auxiliar ergonômico para melhorar o alinhamento em furos de alvenaria e opera com corrente de 2,2A em versão específica 220V.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Nos relatos de uso, o ponto que pede mais cuidado é o aperto firme do mandril para evitar que a broca perca tração sob impacto e o respeito ao limite doméstico do motor.
              </p>
            </div>

            <AffiliateCard id="Furadeira Hammer GYFI-1000" />

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Leve e fácil de manusear em instalações domésticas</li>
                  <li>Velocidade variável até 2.800 rpm</li>
                  <li>Punho auxiliar incluso para maior estabilidade</li>
                  <li>Atende madeira, metal fino e parede comum</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Mandril pode afrouxar a broca se não for bem apertado</li>
                  <li>Versão voltada a 220V e sem resistência para obra pesada</li>
                </ul>
              </div>
            </div>
          </section>

          <BunnerDoMeio />

          {/* 3. Hammer GYPLI120 */}
          <section id="hammer-gypli120" className="scroll-mt-24 pt-6 border-t border-gray-200">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              3. Parafusadeira e Furadeira 12V Hammer GYPLI120
            </h2>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhores-marcas-de-furadeira/Parafusadeira-e-Furadeira-12V-Hammer-GYPLI120.webp"
                alt="Parafusadeira e Furadeira 12V Hammer GYPLI120"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Com apenas 0,99 kg na mão, a Hammer GYPLI120 amplia a versatilidade da linha sem fio ao somar função impacto leve ao seletor de torque 18+1 e mandril de 3/8&quot; (10 mm).
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Ela atinge até 1.400 rpm com empunhadura Soft Grip confortável e trabalha com bateria removível de íons de lítio de 12V e 1,3 Ah.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                É uma opção prática para quem faz bricolagem e reparos variados em madeira, plástico e reboco leve, tendo apenas a autonomia limitada por acompanhar bateria única de 1,3 Ah.
              </p>
            </div>

            <AffiliateCard id="Parafusadeira e Furadeira Hammer GYPLI120" />

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Peso ultraleve de 0,99 kg e pegada Soft Grip</li>
                  <li>Função impacto amplia uso em parede leve</li>
                  <li>Boa rotação máxima de até 1.400 rpm</li>
                  <li>Excelente custo-benefício para hobby</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Acompanha bateria única de 1,3 Ah</li>
                  <li>Potência limitada para serviços profissionais contínuos</li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        {/* Como Saber Se a Hammer é Boa */}
        <section className="my-16 text-gray-700">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
            Como Avaliar Se a Parafusadeira Hammer Atende Sua Rotina
          </h2>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            O critério mais seguro começa pela frequência de uso: para montar móveis ou instalar suportes ocasionais em casa, a ergonomia do grip e o preço baixo pesam a favor da Hammer.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            No catálogo da marca há ainda variações como a PLI12 de 15 Nm (até 700 rpm) e a furadeira de impacto 570W Gyfi2000 (até 2.800 rpm), mas todas mantêm o foco em uso residencial.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            No pós-venda ao consumidor, a fabricante registra boa nota de atendimento (9,3/10 no Reclame Aqui), embora alguns compradores apontem necessidade de cuidado com a autonomia da bateria ao longo do tempo.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Para comparar outros modelos da mesma voltagem, confira nossa seleção de{' '}
            <a href="/melhor-parafusadeira-12v/" className="text-[#854d0e] font-semibold hover:underline">
              melhores parafusadeiras 12V
            </a>
            .
          </p>
        </section>

        {/* Alternativas Analisadas */}
        <section className="mb-10 text-gray-700">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4">
            2 Alternativas à Parafusadeira Hammer (Vonder e Black+Decker)
          </h2>
          <p className="leading-relaxed text-base sm:text-lg">
            Se você quiser comparar com modelos focados em kit completo com maleta ou maior tradição de acabamento em 12V, avalie as duas opções abaixo.
          </p>
        </section>

        <div className="space-y-16">
          {/* Alternativa 1: Vonder PFV 012 */}
          <section id="vonder-pfv-012" className="scroll-mt-24">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              1. Parafusadeira e Furadeira Vonder PFV 012 (12V com Maleta)
            </h3>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhor-furadeira-e-parafusadeira/ParafusadeiraFuradeira-Com-Bateria-PFV-012.webp"
                alt="Parafusadeira e Furadeira Vonder PFV 012 com maleta e carregador bivolt"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A Vonder PFV 012 entrega um conjunto organizado logo ao abrir a caixa, somando carregador bivolt automático, bateria de íons de lítio 12V (1,3 Ah), maleta, seis brocas de aço rápido, seis bits e soquete magnético de 1/4&quot;.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Com velocidade de até 650 rpm e 18 posições de torque mais 1 de perfuração, ela suporta parafusos de até 6 mm e furos de 10 mm em aço ou 16 mm em madeira.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Traz ainda luz LED frontal, indicador de bateria e ampla rede nacional — veja mais versões da fabricante em nosso guia{' '}
                <a href="/parafusadeira-vonder-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                  parafusadeira Vonder é boa
                </a>
                .
              </p>
            </div>

            <AffiliateCard id="Vonder Parafusadeira/Furadeira PFV 012" />

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Acompanha maleta completa com brocas, bits e soquete</li>
                  <li>Bateria de íons de lítio 12V e carregador bivolt</li>
                  <li>Indicador de carga e iluminação LED integrada</li>
                  <li>Forte presença de assistência técnica no Brasil</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Ponteiras básicas do kit pedem cuidado em parafusos duros</li>
                  <li>Sem impacto para alvenaria e voltada a trabalhos leves</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Alternativa 2: Black+Decker LD12S */}
          <section id="black-decker-ld12" className="scroll-mt-24 pt-6 border-t border-gray-200">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              2. Parafusadeira e Furadeira 3/8&quot; Black+Decker LD12S (12V)
            </h3>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhor-parafusadeira/Parafusadeira Furadeira Black & Decker LD12.webp"
                alt="Parafusadeira e Furadeira Black+Decker LD12S 12V"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para quem busca maior tradição construtiva sem sair da categoria compacta de 12V, a Black+Decker LD12S une empunhadura emborrachada confortável e mandril de 3/8&quot; (10 mm) sem chave.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Ela trabalha até 900 rpm com controle variável reversível, luz LED integrada e acompanha carregador além de 13 acessórios entre bits, brocas e extensor.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Apesar de não possuir função impacto nem potência para uso pesado em obra, entrega excelente durabilidade doméstica dentro do segmento de{' '}
                <a href="/melhor-parafusadeira-custo-beneficio/" className="text-[#854d0e] font-semibold hover:underline">
                  parafusadeira custo-benefício
                </a>
                .
              </p>
            </div>

            <AffiliateCard id="parafusadeira-black-decker-ld12" />

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Leve, ergonômica e confortável para locais apertados</li>
                  <li>Boa autonomia de bateria 12V em tarefas domésticas</li>
                  <li>Mandril sem chave de 10 mm agiliza trocas</li>
                  <li>Vem com 13 acessórios prontos para começar</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Sem função impacto para parede ou concreto</li>
                  <li>Potência dimensionada para reparos residenciais</li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        {/* Banner de Cross-Sell */}
        <section className="my-16 bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2 text-[#854d0e] font-bold text-xs uppercase tracking-wider mb-2">
            <ShoppingBag size={18} />
            Acessórios Essenciais
          </div>
          <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-2">
            Complete Seu Kit Antes de Começar a Montagem
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mb-6">
            Modelos básicos como a Hammer PLI-10 não vêm com brocas e bits inclusos; investir em pontas resistentes evita espanar parafusos já nos primeiros usos.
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
            <h3 className="font-bold text-[#713f12] text-lg mb-2">Dica do Especialista Para Máquinas de Entrada 12V</h3>
            <p className="leading-relaxed text-sm sm:text-base text-gray-700 mb-3">
              Nos modelos com bateria de 1,3 Ah como PLI-10 e GYPLI120, comece sempre ajustando o anel de torque em posições baixas (entre 4 e 8) ao montar móveis em MDF.
            </p>
            <p className="leading-relaxed text-sm sm:text-base text-gray-700">
              Isso evita forçar o motor no fim do curso e economiza carga suficiente para terminar toda a montagem sem esperar nova recarga.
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
            Dúvidas Comuns Sobre a Parafusadeira Hammer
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
            Conclusão: A Parafusadeira Hammer Vale a Pena?
          </h2>
          <p className="text-gray-200 mb-4 leading-relaxed text-base sm:text-lg">
            Sim para quem busca o básico bem econômico em casa: a PLI-10, a GYPLI120 (0,99 kg com impacto leve) e a GYFI-1000 cumprem montagens e pequenos ajustes sem pesar no orçamento.
          </p>
          <p className="text-gray-200 mb-4 leading-relaxed text-base sm:text-lg">
            Porém, se você pretende usar a máquina com frequência toda semana, prefere abrir a caixa já com maleta completa ou quer mais fôlego de bateria, a Vonder PFV 012 e a Black+Decker LD12S entregam retorno mais seguro.
          </p>
          <p className="text-gray-200 mb-6 leading-relaxed text-base sm:text-lg">
            Compare as cinco opções na vitrine e escolha a ferramenta alinhada à carga real dos seus reparos.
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
