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
    id: 'tramontina-500w',
    productId: 'Furadeira De Impacto Tramontina 500W',
    shortName: 'Furadeira de Impacto Tramontina 500W',
    category: 'Reparos Residenciais e Bricolagem',
    score: '9.0',
    thumbImage: '/images/blog/2/Furadeira De Impacto Tramontina 500w.webp',
  },
  {
    id: 'tramontina-42362',
    productId: 'Furadeira Tramontina 42362',
    shortName: 'Furadeira Impacto 3/8" 500W Tramontina 42362',
    category: 'Estabilidade, Reversão e Trava Contínua',
    score: '9.1',
    thumbImage: '/images/blog/melhores-marcas-de-furadeira/Furadeira-De-Impacto-Tramontina-500-W-220-V-38-Polegada.webp',
  },
];

const comparativeRows = [
  {
    model: 'Furadeira Tramontina 500W',
    power: '500W (Com fio)',
    chuck: '3/8" (10 mm)',
    impact: 'Sim (seletor com/sem)',
    extras: 'Controle de velocidade e reversão',
    bestFor: 'Iniciantes e reparos em casa',
  },
  {
    model: 'Tramontina 42362 (500W)',
    power: '500W (Com fio)',
    chuck: '3/8" (10 mm)',
    impact: 'Sim (até 3.000 rpm)',
    extras: 'Trava de gatilho + dupla isolação',
    bestFor: 'Manutenções frequentes em madeira e parede',
  },
];

const crossSellProducts = {
  kitTramontina110: {
    name: 'Jogo de Brocas e Bits Tramontina 110 Peças',
    tag: 'Maleta Completa',
    description: 'Complementa a furadeira com bits e brocas variados, já que o equipamento avulso não inclui ponteiras.',
    link: products['Jogo de Brocas e Bits Tramontina com Maleta – 110 Peças']?.link || 'https://meli.la/2zZ3wdx',
    image: '/images/blog/melhor-furadeira-e-parafusadeira/Jogo de Brocas e Bits Tramontina com Maleta – 110 Peças.webp',
  },
  kitConcretoTramontina: {
    name: 'Jogo de Brocas para Concreto Tramontina',
    tag: 'Alvenaria e Tijolo',
    description: 'Pontas de vídea ideais para aproveitar o modo impacto em buchas de 6 mm a 10 mm na parede.',
    link: products['Jogo de Brocas para Concreto – Tramontina']?.link || 'https://meli.la/1yNNXME',
    image: '/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Brocas-para-Concreto-Tramontina.webp',
  },
  kitBitsBosch: {
    name: 'Bosch Kit Mini X-Line 25 Pontas',
    tag: 'Uso Como Parafusadeira',
    description: 'Inclui adaptador magnético e bits resistentes para usar sua furadeira em montagens leves.',
    link: products['BOSCH Kit de Pontas para Parafusar Mini X-Line com 25 Peças ｜ 2 607 017 400']?.link || '#',
    image: '/images/blog/melhor-furadeira/Kit-de-Pontas-para-Parafusar-Mini-X-Line-com-25-Pecas-｜-2-607-017-400.webp',
  },
};

const faqItems = [
  {
    question: 'A furadeira Tramontina de 500W serve como parafusadeira?',
    answer:
      'Sim, desde que o modelo conte com controle variável de velocidade e reversão para soltar parafusos. Como não vem com pontas nem adaptador magnético, você precisará comprar bits à parte e começar em baixa rotação para não espanar a cabeça do parafuso.',
  },
  {
    question: 'Qual a diferença entre os modelos Tramontina 500W e 42362?',
    answer:
      'Ambos entregam 500W com mandril de 3/8 polegada (10 mm) e função impacto voltada ao uso residencial. A versão 42362 traz foco reforçado na estabilidade mecânica interna, dupla isolação e trava de gatilho para furações contínuas.',
  },
  {
    question: 'Onde as furadeiras Tramontina são fabricadas e como funciona a garantia?',
    answer:
      'Parte das linhas é fabricada no Brasil e parte produzida na China sob controle de engenharia da própria Tramontina. A marca oferece garantia de 1 ano contra defeitos de fabricação mediante apresentação da nota fiscal em ampla rede autorizada nacional.',
  },
  {
    question: 'Ela aguenta furar concreto estrutural pesado todos os dias?',
    answer:
      'Não: por ter motor de 500W e mandril limitado a 10 mm, foi projetada para reparos residenciais, madeira, metal leve e alvenaria comum. Em concreto armado diário, vale investir em furadeiras de 750W a 850W ou marteletes SDS.',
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

export const FuradeiraTramontinaEBoa: React.FC = () => {
  const [quizProfile, setQuizProfile] = useState<'casa' | 'obra' | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <article className="bg-white">
      {/* Hero Section */}
      <header className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blog/melhores-marcas-de-furadeira/furadeira-tramontina-e-boa.webp"
            alt="Furadeira de impacto Tramontina em bancada de testes"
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
            Furadeira Tramontina é Boa em 2026?
            <span className="text-[#FFD700] block mt-2">Análise da Linha 500W, 42362 e Garantia</span>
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
            Saber se a furadeira Tramontina é boa passa por alinhar o motor de 500W e o mandril de 3/8&quot; com a realidade dos seus furos antes de esperar potência de máquina industrial.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Com tradição centenária e rede ampla no Brasil, a linha residencial da fabricante aposta em dupla isolação, construção rolamentada e garantia de um ano para quem faz manutenções em casa.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Analisamos de perto a versão de impacto 500W e o modelo 42362, explicando quando ela substitui uma parafusadeira leve e quando compensa comparar com outras opções do nosso guia de{' '}
            <a href="/melhores-marcas-de-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
              melhores marcas de furadeira
            </a>
            .
          </p>
        </section>

        {/* Simulador Rápido Compacto */}
        <section className="my-10 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
          <h2 className="text-xl sm:text-2xl font-bold text-[#FFD700] mb-2">
            Simulador Rápido: A Furadeira Tramontina Atende Seu Uso?
          </h2>
          <p className="text-gray-300 text-sm mb-5">
            Selecione a sua demanda principal para ver a indicação direta:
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
              <span>Reparos em Casa, Móveis e Paredes Leves</span>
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
              <span>Concreto Pesado e Obra Diária</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>
          </div>

          {quizProfile && (
            <div className="mt-5 p-4 bg-gray-800/80 border border-gray-700 rounded-xl text-sm text-gray-200 leading-relaxed">
              {quizProfile === 'casa' ? (
                <p>
                  Recomendação direta: para instalações domésticas e madeira, tanto a{' '}
                  <a href="#tramontina-500w" className="text-[#FFD700] font-bold underline">
                    Tramontina de Impacto 500W
                  </a>{' '}
                  quanto a{' '}
                  <a href="#tramontina-42362" className="text-[#FFD700] font-bold underline">
                    Tramontina 42362 (3/8&quot;)
                  </a>{' '}
                  entregam controle ágil e ótimo suporte nacional.
                </p>
              ) : (
                <p>
                  Recomendação direta: motores de 500W com mandril de 10 mm sofrem em concreto armado contínuo; para obra pesada, confira máquinas de 750W+ no nosso guia de{' '}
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
            Modelos Tramontina Analisados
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
            Comparativo Técnico Rápido
          </h2>
          <p className="mb-6 leading-relaxed text-base sm:text-lg text-gray-700">
            Compare potência, capacidade do mandril e recursos de controle entre as duas versões analisadas da Tramontina.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full border-collapse text-left bg-white text-sm">
              <thead className="bg-[#1a1a1a] text-white text-xs uppercase">
                <tr>
                  <th className="p-3.5 font-bold">Modelo</th>
                  <th className="p-3.5 font-bold">Potência</th>
                  <th className="p-3.5 font-bold">Mandril</th>
                  <th className="p-3.5 font-bold">Impacto</th>
                  <th className="p-3.5 font-bold">Recursos</th>
                  <th className="p-3.5 font-bold">Indicação</th>
                </tr>
              </thead>
              <tbody>
                {comparativeRows.map((row) => (
                  <tr key={row.model} className="border-b border-gray-100 last:border-b-0 hover:bg-yellow-50/40">
                    <td className="p-3.5 font-bold text-[#1a1a1a] whitespace-nowrap">{row.model}</td>
                    <td className="p-3.5 text-gray-700">{row.power}</td>
                    <td className="p-3.5 text-gray-700">{row.chuck}</td>
                    <td className="p-3.5 text-gray-700">{row.impact}</td>
                    <td className="p-3.5 text-gray-700">{row.extras}</td>
                    <td className="p-3.5 font-medium text-[#854d0e]">{row.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Reviews dos Modelos */}
        <div className="space-y-16">
          {/* 1. Furadeira De Impacto Tramontina 500W */}
          <section id="tramontina-500w" className="scroll-mt-24 pt-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              1. Furadeira De Impacto Tramontina 500W
            </h2>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/2/Furadeira De Impacto Tramontina 500w.webp"
                alt="Furadeira de Impacto Tramontina 500W"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Um dos modelos mais buscados por quem inicia no faça você mesmo, a furadeira de impacto Tramontina 500W aposta em agilidade e manuseio leve para instalações cotidianas dentro de casa.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                O seletor superior permite desligar o impacto ao furar madeira, plástico ou metal fino e ativar a percussão ao instalar buchas em paredes de alvenaria.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Sua construção 100% rolamentada ajuda a manter o eixo firme e o aquecimento sob controle durante reparos domésticos recorrentes.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Vale considerar antes da compra que o mandril de 3/8&quot; limita brocas até 10 mm e que a tensão não é bivolt, exigindo escolher entre 127V ou 220V conforme sua tomada.
              </p>
            </div>

            <AffiliateCard id="Furadeira De Impacto Tramontina 500W" />

            <div className="bg-gray-50 rounded-xl p-6 md:p-7 border border-gray-200 mt-8">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
                <Info className="text-[#854d0e]" /> Especificações Técnicas
              </h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
                <div className="space-y-2">
                  <p>Potência: 500W com motor rolamentado</p>
                  <p>Mandril: 3/8&quot; (10 mm) com chave</p>
                </div>
                <div className="space-y-2">
                  <p>Modos: Rotação simples e com impacto</p>
                  <p>Segurança: Cabo com dupla isolação elétrica</p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Leve e fácil de segurar em alturas acima dos ombros</li>
                  <li>Alternância simples entre modo liso e modo impacto</li>
                  <li>Motor rolamentado com boa estabilidade para casa</li>
                  <li>Ampla rede de assistência e garantia de 1 ano</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Mandril limitado a brocas de até 10 mm</li>
                  <li>Não acompanha bits nem é bivolt</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 2. Furadeira Impacto 3/8 500W Tramontina – 42362 */}
          <section id="tramontina-42362" className="scroll-mt-24 pt-6 border-t border-gray-200">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              2. Furadeira Impacto 3/8&quot; 500W Tramontina – 42362
            </h2>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhores-marcas-de-furadeira/Furadeira-De-Impacto-Tramontina-500-W-220-V-38-Polegada.webp"
                alt="Furadeira de Impacto 3/8 500W Tramontina modelo 42362"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A versão 42362 da Tramontina traz engenharia interna voltada à estabilidade contínua, alcançando cerca de 3.000 rotações por minuto com seletor de reversão para apertar e soltar parafusos.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Com mandril de 3/8&quot; (10 mm), função impacto e trava de gatilho lateral, ela mantém ritmo uniforme em furações sequenciais sem cansar o dedo indicador no acionamento.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Sua carcaça ergonômica recebe dupla isolação e polímero resistente a poeira, protegendo os rolamentos em instalações residenciais de cortinas, prateleiras e suportes.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Assim como a irmã de linha, pede atenção à voltagem correta na tomada e ao limite de 10 mm caso você trabalhe com brocas mais largas em obra pesada.
              </p>
            </div>

            <AffiliateCard id="Furadeira Tramontina 42362" />

            <div className="bg-gray-50 rounded-xl p-6 md:p-7 border border-gray-200 mt-8">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
                <Info className="text-[#854d0e]" /> Especificações Técnicas
              </h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
                <div className="space-y-2">
                  <p>Potência e Rotação: 500W / até 3.000 rpm</p>
                  <p>Mandril e Controle: 3/8&quot; (10 mm) com velocidade variável e reversão</p>
                </div>
                <div className="space-y-2">
                  <p>Recursos Extras: Trava de gatilho para uso contínuo</p>
                  <p>Isolação: Dupla isolação de segurança</p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Velocidade até 3.000 rpm com rotação reversível</li>
                  <li>Trava de gatilho ajuda em perfurações demoradas</li>
                  <li>Corpo ergonômico com boa pegada</li>
                  <li>Dupla isolação elétrica e motor confiável</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Mandril limitado a 10 mm</li>
                  <li>Voltagem fixa (127V ou 220V, não bivolt)</li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        <BunnerDoMeio />

        {/* Banner de Cross-Sell */}
        <section className="my-16 bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2 text-[#854d0e] font-bold text-xs uppercase tracking-wider mb-2">
            <ShoppingBag size={18} />
            Complete Sua Caixa de Ferramentas
          </div>
          <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-2">
            Brocas e Bits Recomendados Para Sua Furadeira Tramontina
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mb-6">
            Como os modelos avulsos não acompanham ponteiras de parafusamento nem adaptadores magnéticos, montar um conjunto dedicado amplia o uso em madeira, ferro e alvenaria.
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

        {/* Conteúdo Técnico e Funcional */}
        <section className="my-16 text-gray-700">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
            Como Funciona o Impacto e Se Ela Serve Como Parafusadeira
          </h2>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Uma furadeira de impacto combina rotação contínua com batidas axiais rápidas na ponta da broca, permitindo vencer tijolo e reboco sem forçar o operador contra a parede.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Quando precisar furar madeira, plástico ou chapas metálicas, basta desligar o impacto no seletor superior e aplicar as técnicas corretas de{' '}
            <a href="/como-furar-parede-com-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
              como furar parede com furadeira
            </a>{' '}
            para não trincar o reboco.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            A linha Tramontina também pode atuar como parafusadeira improvisada em montagens leves porque conta com reversão de sentido (horário e anti-horário) e regulagem de velocidade no gatilho.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Como ela não possui anel de controle de torque nem acompanha adaptador magnético, compre os bits separadamente e inicie sempre em rotação bem baixa para não espanar o parafuso — confira o passo a passo completo em{' '}
            <a href="/como-usar-furadeira-com-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
              como usar furadeira com parafusadeira
            </a>
            .
          </p>

          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mt-12 mb-5 border-l-4 border-[#FFD700] pl-4">
            Qualidade da Marca, Onde é Fabricada e Garantia Nacional
          </h2>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Parte do catálogo de ferramentas Tramontina sai de linhas produtivas no Brasil, enquanto séries específicas são fabricadas na China sob supervisão direta de engenharia e controle de qualidade da empresa.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Nos modelos de 500W, o isolamento térmico interno e a carcaça em polímero resistente protegem rolamentos e engrenagens contra poeira fina de obra doméstica.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Para quem cuida da casa sem querer pagar por equipamentos pesados de canteiro, o custo-benefício supera opções genéricas justamente por unir preço acessível, garantia de 1 ano e assistência técnica espalhada pelo país.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Para preservar o direito à cobertura oficial e reposição de peças, guarde a nota fiscal da compra e respeite os intervalos recomendados pelo fabricante em materiais rígidos.
          </p>

          {/* Box Dica do Especialista */}
          <div className="mt-8 bg-yellow-50 border-l-4 border-[#FFD700] rounded-r-xl p-6 text-gray-800 shadow-sm">
            <h3 className="font-bold text-[#713f12] text-lg mb-2">Dica do Especialista Antes de Ligar na Tomada</h3>
            <p className="leading-relaxed text-sm sm:text-base text-gray-700 mb-3">
              Como as furadeiras Tramontina 500W são vendidas em versões distintas de 127V ou 220V, confira sempre a etiqueta do cabo antes de encaixar na rede elétrica e entenda mais em{' '}
              <a href="/como-saber-se-a-furadeira-e-110-ou-220/" className="text-[#854d0e] font-semibold hover:underline">
                como saber se a furadeira é 110 ou 220
              </a>
              .
            </p>
            <p className="leading-relaxed text-sm sm:text-base text-gray-700">
              Ao usar a função trava de gatilho em suportes longos, segure a empunhadura com as duas mãos para evitar torções no punho caso a broca encontre ferro ou pedra no caminho.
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
            Perguntas Frequentes Sobre a Furadeira Tramontina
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
            Conclusão: Vale a Pena Comprar a Furadeira Tramontina?
          </h2>
          <p className="text-gray-200 mb-4 leading-relaxed text-base sm:text-lg">
            Sim: para quem quer resolver manutenções em casa, instalar prateleiras, furar madeira ou colocar buchas em paredes residenciais, a furadeira Tramontina de 500W entrega desempenho confiável sem gastos exagerados.
          </p>
          <p className="text-gray-200 mb-4 leading-relaxed text-base sm:text-lg">
            Seu motor 100% rolamentado, a garantia nacional de 1 ano e a reversão de rotação garantem tranquilidade acima de modelos genéricos de entrada, mesmo com o limite natural do mandril de 10 mm.
          </p>
          <p className="text-gray-200 mb-6 leading-relaxed text-base sm:text-lg">
            Escolha entre a versão Tramontina 500W ou a 42362 na voltagem certa da sua residência e adicione um bom jogo de brocas e bits para deixar sua caixa de ferramentas completa.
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
