import React, { useState } from 'react';
import { products } from '../data/products';
import { AffiliateCard } from './AffiliateCard';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface ShowcaseItem {
  id: string;
  rank: number;
  productId: keyof typeof products;
  shortName: string;
  category: string;
  score: string;
  thumbImage: string;
}

const showcaseItems: ShowcaseItem[] = [
  {
    id: 'makita-hp1640',
    rank: 1,
    productId: 'Furadeira Makita HP1640/1',
    shortName: 'Makita HP1640 (760W Padrão)',
    category: 'Melhor Para Quem Já Tem Brocas (16 mm Concreto)',
    score: '9.6',
    thumbImage:
      '/images/blog/melhor-furadeira-e-parafusadeira/Furadeira-Com-Impacto-12″-_HP16401-Makita.webp',
  },
  {
    id: 'makita-hp1640kx1',
    rank: 2,
    productId: 'Furadeira Makita HP1640KX',
    shortName: 'Makita HP1640KX1 (Maleta + 9 Brocas)',
    category: 'Kit Completo Pronto Para Uso',
    score: '9.7',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Furadeira Makita HP1640KX.webp',
  },
];

const comparativeRows = [
  {
    model: 'Makita HP1640',
    power: '760W (2 kg)',
    chuck: '1/2" (13 mm) com chave',
    capacity: 'Até 16 mm em concreto',
    kit: 'Empunhadura lateral + limitador',
  },
  {
    model: 'Makita HP1640KX1',
    power: '760W (2 kg)',
    chuck: '1/2" (13 mm) com chave',
    capacity: 'Até 16 mm em concreto',
    kit: 'Maleta rígida + 9 brocas (madeira, aço e alvenaria)',
  },
];

const crossSellProducts = {
  brocasCyl1: {
    name: 'Jogo de Brocas para Concreto Bosch CYL-1',
    tag: 'Upgrade Para Concreto',
    description:
      'Como brocas de kit básico desgastam mais rápido sob 760W, este jogo de 8 peças entrega maior durabilidade na alvenaria.',
    link: products['Jogo de Broca para Concreto – Bosch']?.link || 'https://meli.la/19bjqfn',
    image: '/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Broca-para-Concreto-Bosch.webp',
  },
  kitTitanio103: {
    name: 'Kit Maleta Titânio 103 Peças Bosch',
    tag: 'Ideal Para a HP1640 Padrão',
    description:
      'Completa a versão sem maleta com brocas para aço, madeira e pontas variadas para aproveitar o giro reversível.',
    link: products['bosch-kit-maleta-titanio-103-pecas']?.link || 'https://meli.la/2enDio3',
    image: '/images/blog/1/kit brocas de titanio.webp',
  },
  kitEpi: {
    name: 'Óculos de Proteção Antiembaçante',
    tag: 'Segurança na Obra',
    description:
      'Indispensável contra lascas de concreto e poeira mineral ao operar furadeiras de 760W com impacto.',
    link: products['Óculos de proteção']?.link || 'https://meli.la/1XUZWGd',
    image: '/images/blog/1/Kit de Acessórios.webp',
  },
};

const faqItems = [
  {
    question: 'Qual a diferença entre a Makita HP1640 e a HP1640KX1?',
    answer:
      'A base mecânica de 760W, mandril de 1/2" e capacidade de até 16 mm em concreto é a mesma; a diferença está na embalagem, pois a HP1640KX1 já vem com maleta organizadora e nove brocas para madeira, metal e parede.',
  },
  {
    question: 'A Makita HP1640 tem força para furar concreto e alvenaria sem travar?',
    answer:
      'Sim: seus 760W mantêm rotação firme onde furadeiras de entrada de 450W a 550W esquentam e perdem giro, abrindo até 16 mm em concreto usando brocas de vídea bem travadas no mandril.',
  },
  {
    question: 'Por que o mandril da HP1640 usa chave em vez de aperto rápido?',
    answer:
      'Em máquinas de impacto de 760W com brocas de até 13 mm, o mandril com chave entrega força de travamento superior contra vibrações fortes em concreto, desde que o usuário aperte firme todos os pontos.',
  },
  {
    question: 'Quais cuidados mantêm a Makita HP1640 funcionando por anos?',
    answer:
      'Limpar regularmente a poeira das entradas de ventilação, trocar as escovas de carvão quando notar faíscas excessivas ou queda de força e aplicar periodicamente uma gota de óleo lubrificante no mandril.',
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

export const FuradeiraMakitaHp1640EBoa: React.FC = () => {
  const [quizProfile, setQuizProfile] = useState<'avulsa' | 'kit' | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <article className="bg-white">
      {/* Hero Section */}
      <header className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blog/melhor-furadeira-e-parafusadeira/Furadeira-Com-Impacto-12″-_HP16401-Makita.webp"
            alt="Furadeira de impacto Makita HP1640 de 760W avaliada na oficina"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-20 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-[#FFD700]/20 text-[#FFD700] border border-[#FFD700]/40 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
            Review Profissional Com Fio
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            Furadeira Makita HP1640 é Boa em 2026?
            <span className="text-[#FFD700] block mt-2">Análise dos Modelos HP1640 e Kit HP1640KX1 (760W)</span>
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
            Saber se a furadeira Makita HP1640 é boa começa pelo motor de 760W e capacidade de até 16 mm em concreto, números feitos para quem cansou de ver máquinas de entrada travarem ou superaquecerem em paredes rígidas.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Com mandril de 1/2&quot; com chave, gatilho eletrônico variável, reversão, empunhadura lateral e limitador de profundidade em 2 kg bem estáveis, ela aparece tanto na edição avulsa quanto no kit HP1640KX1 com maleta e nove brocas.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Se também está avaliando opções a bateria ou outros modelos da linha japonesa, confira nosso comparativo completo de{' '}
            <a href="/melhor-furadeira-makita/" className="text-[#854d0e] font-semibold hover:underline">
              melhores furadeiras Makita
            </a>
            .
          </p>
        </section>

        {/* Simulador Rápido Compacto */}
        <section className="my-10 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
          <h2 className="text-xl sm:text-2xl font-bold text-[#FFD700] mb-2">
            Simulador Rápido: HP1640 Padrão ou Kit HP1640KX1?
          </h2>
          <p className="text-gray-300 text-sm mb-5">
            Selecione o que você já tem na oficina para acertar na versão:
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setQuizProfile('avulsa')}
              className={`py-3.5 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center cursor-pointer ${
                quizProfile === 'avulsa'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Já Tenho Jogo de Brocas Profissionais</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => setQuizProfile('kit')}
              className={`py-3.5 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center cursor-pointer ${
                quizProfile === 'kit'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Quero Maleta Rígida + 9 Brocas Prontas</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>
          </div>

          {quizProfile && (
            <div className="mt-5 p-4 bg-gray-800/80 border border-gray-700 rounded-xl text-sm text-gray-200 leading-relaxed">
              {quizProfile === 'avulsa' ? (
                <p>
                  Recomendação direta: vá na{' '}
                  <a href="#makita-hp1640" className="text-[#FFD700] font-bold underline">
                    Makita HP1640 padrão
                  </a>
                  , entregando exatamente os mesmos 760W, empunhadura lateral e limitador pagando menos pelo corpo sem acessórios duplicados.
                </p>
              ) : (
                <p>
                  Recomendação direta: escolha a{' '}
                  <a href="#makita-hp1640kx1" className="text-[#FFD700] font-bold underline">
                    Makita HP1640KX1
                  </a>
                  , que já organiza a furadeira dentro de maleta rígida com nove brocas para madeira, aço e alvenaria.
                </p>
              )}
            </div>
          )}
        </section>

        {/* Vitrine / Tabela Resumo Mobile-First */}
        <section id="vitrine" className="mb-16 max-w-[850px] mx-auto bg-white p-3 rounded-2xl sm:p-6 border border-gray-200 shadow-sm">
          <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
            Versões da Makita HP1640 Analisadas
          </h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
            <table className="w-full border-collapse">
              <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold border-b border-gray-200">
                <tr>
                  <th className="p-3 text-center w-[70px] sm:w-[90px]">Foto</th>
                  <th className="p-3 text-left">Modelo / Versão</th>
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
                          {item.rank}. {item.shortName}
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

        {/* Tabela Comparativa */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
            HP1640 vs HP1640KX1: O Que Muda Entre as Duas Ofertas
          </h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full border-collapse text-sm text-left">
              <thead className="bg-[#1a1a1a] text-white text-xs uppercase font-bold">
                <tr>
                  <th className="p-3.5">Versão</th>
                  <th className="p-3.5">Motor / Peso</th>
                  <th className="p-3.5">Mandril</th>
                  <th className="p-3.5">Concreto</th>
                  <th className="p-3.5">Acompanha</th>
                </tr>
              </thead>
              <tbody>
                {comparativeRows.map((row) => (
                  <tr key={row.model} className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50">
                    <th className="p-3.5 font-bold text-[#1a1a1a] whitespace-nowrap">{row.model}</th>
                    <td className="p-3.5 text-gray-700">{row.power}</td>
                    <td className="p-3.5 text-gray-700">{row.chuck}</td>
                    <td className="p-3.5 text-gray-700">{row.capacity}</td>
                    <td className="p-3.5 text-gray-700">{row.kit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Reviews Detalhados */}
        <div className="space-y-16 mb-12">
          {/* Modelo 1: HP1640 Padrão */}
          <section id="makita-hp1640" className="scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              1. Furadeira Com Impacto 1/2&quot; HP1640 – Makita
            </h2>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhor-furadeira-e-parafusadeira/Furadeira-Com-Impacto-12″-_HP16401-Makita.webp"
                alt="Furadeira com impacto Makita HP1640 de 760W e mandril 1/2 polegada"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Com motor de 760W e capacidade de perfuração de até 16 mm em concreto, a Makita HP1640 entrega estabilidade real para reformas, fixações pesadas e instalações contínuas sem cair de giro diante da alvenaria densa.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                O gatilho eletrônico de velocidade variável ajuda a iniciar o furo com precisão em azulejo ou aço antes de acelerar, enquanto a carcaça robusta absorve bem as batidas do modo impacto.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Por pesar cerca de 2 kg e trazer cabo elétrico de 2 metros, ela cansa mais o braço em furos prolongados no teto e pede extensão em ambientes amplos, além de exigir confirmação da voltagem (127V ou 220V).
              </p>
            </div>

            <AffiliateCard id="Furadeira Makita HP1640/1" />

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h3 className="font-bold text-green-800 mb-3 flex items-center gap-2 text-base">
                  <Check size={18} /> Prós
                </h3>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Motor forte de 760W aguenta alvenaria e concreto até 16 mm</li>
                  <li>Construção sólida com dupla isolação elétrica</li>
                  <li>Velocidade variável no gatilho e giro reversível</li>
                  <li>Empunhadura lateral e limitador de profundidade inclusos</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h3 className="font-bold text-red-800 mb-3 flex items-center gap-2 text-base">
                  <X size={18} /> Contras
                </h3>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Peso de 2 kg exige mais firmeza em trabalhos no teto</li>
                  <li>Cabo de 2 metros e versão sem maleta nem brocas extras</li>
                </ul>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-yellow-50 p-5 rounded-xl border border-[#FFD700]/40">
                <h3 className="font-bold text-[#713f12] mb-2 text-sm uppercase">Quando vale a pena</h3>
                <p className="text-sm text-gray-800 leading-relaxed">
                  Para instaladores, marceneiros e moradores exigentes que já possuem brocas boas e querem uma furadeira durável de 760W.
                </p>
              </div>
              <div className="bg-gray-100 p-5 rounded-xl border border-gray-200">
                <h3 className="font-bold text-gray-800 mb-2 text-sm uppercase">Quando evitar</h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Se busca ferramenta ultraleve para montar móveis no dia a dia ou precisa trabalhar longe de tomadas.
                </p>
              </div>
            </div>
          </section>

          {/* Modelo 2: HP1640KX1 */}
          <section id="makita-hp1640kx1" className="scroll-mt-24 pt-10 border-t border-gray-100">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              2. Furadeira Com Impacto HP1640KX1 Makita (Maleta + 9 Brocas)
            </h2>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhor-furadeira-e-parafusadeira/Furadeira Makita HP1640KX.webp"
                alt="Kit Furadeira de Impacto Makita HP1640KX1 com maleta rígida e 9 brocas"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A edição HP1640KX1 mantém exatamente a mesma mecânica de 760W da versão padrão, mas resolve a organização da oficina ao incluir maleta rígida e um jogo de nove brocas para madeira, aço e alvenaria.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para quem está montando sua caixa de ferramentas do zero, essa conveniência evita correr atrás de brocas compatíveis logo após receber a encomenda e protege a furadeira contra poeira guardada.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Tenha em mente apenas que brocas incluídas em combos de entrada tendem a gastar mais depressa que conjuntos comprados separadamente em concreto severo, além de a maleta exigir espaço extra no armário.
              </p>
            </div>

            <AffiliateCard id="Furadeira Makita HP1640KX" />

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h3 className="font-bold text-green-800 mb-3 flex items-center gap-2 text-base">
                  <Check size={18} /> Prós
                </h3>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Maleta rígida inclusa mantém máquina e brocas protegidas</li>
                  <li>Nove brocas selecionadas para madeira, metal e parede</li>
                  <li>Mesma força de 760W e mandril 1/2&quot; da HP1640</li>
                  <li>Praticidade imediata para começar reformas sem compras extras</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h3 className="font-bold text-red-800 mb-3 flex items-center gap-2 text-base">
                  <X size={18} /> Contras
                </h3>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Durabilidade mediana das brocas originais em concreto duro</li>
                  <li>Maleta ocupa mais volume na garagem ou porta-malas</li>
                </ul>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-yellow-50 p-5 rounded-xl border border-[#FFD700]/40">
                <h3 className="font-bold text-[#713f12] mb-2 text-sm uppercase">Quando vale a pena</h3>
                <p className="text-sm text-gray-800 leading-relaxed">
                  Se você está comprando sua primeira furadeira de porte profissional e ainda não tem estojo nem jogo inicial de brocas.
                </p>
              </div>
              <div className="bg-gray-100 p-5 rounded-xl border border-gray-200">
                <h3 className="font-bold text-gray-800 mb-2 text-sm uppercase">Quando evitar</h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Se a diferença de preço estiver muito alta frente à HP1640 avulsa e você já possuir maleta e brocas profissionais de marca.
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Banner do Meio */}
        <BunnerDoMeio />

        {/* Cross-Sell Estratégico */}
        <section className="my-16 p-6 md:p-8 bg-gradient-to-br from-yellow-50 to-orange-50/70 rounded-2xl border-2 border-[#FFD700]/50 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <ShoppingBag className="text-[#854d0e]" />
            <h2 className="text-2xl font-bold text-[#1a1a1a]">
              Acessórios Que Extraem o Máximo dos 760W da HP1640
            </h2>
          </div>
          <p className="text-gray-700 mb-6 text-sm sm:text-base">
            Como os 760W com impacto exigem{' '}
            <a href="/melhor-broca-para-concreto/" className="text-[#854d0e] font-semibold hover:underline">
              brocas resistentes para concreto
            </a>{' '}
            e proteção ocular firme, estes complementos evitam patinação no mandril de 1/2&quot; e desgaste rápido.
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

        {/* Seções Técnicas */}
        <section className="space-y-10 text-gray-700 mb-16">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
              Potência de 760W, Rotação Reversível e Aperto do Mandril 1/2&quot;
            </h2>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Diferente de furadeiras leves que perdem força sob pressão, o motor de 760W da HP1640 mantém torque estável combinando seletor de impacto na parte superior com gatilho eletrônico progressivo e rotação reversível para resgatar brocas presas.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              A empunhadura lateral ajustável e o limitador de profundidade trazem precisão extra em concreto e aço, lembrando sempre de apertar bem o mandril de chave — veja técnicas extras em{' '}
              <a href="/como-furar-parede-de-concreto-com-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                como furar parede de concreto com furadeira
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
              Segurança Elétrica e Manutenção Para Durar Décadas
            </h2>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              A carcaça em polímero industrial possui isolamento elétrico duplo, empunhadura emborrachada que amortece vibrações e cabo reforçado na saída, exigindo apenas atenção à voltagem correta da rede conforme explicamos em{' '}
              <a href="/como-saber-se-a-furadeira-e-110-ou-220/" className="text-[#854d0e] font-semibold hover:underline">
                como identificar se a furadeira é 110 ou 220
              </a>
              .
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Para preservar o conjunto por anos na oficina, limpe a poeira das frestas de refrigeração após o uso, substitua as escovas de carvão ao notar faíscas excessivas e pingue ocasionalmente uma gota de óleo lubrificante no mandril.
            </p>
          </div>

          {/* Dica do Especialista */}
          <div className="bg-amber-50 border-l-4 border-[#FFD700] p-6 rounded-r-xl">
            <h3 className="font-bold text-[#1a1a1a] text-lg mb-2 flex items-center gap-2">
              <Info className="text-[#854d0e]" /> Dica do Especialista na Bancada
            </h3>
            <p className="text-gray-800 text-sm sm:text-base leading-relaxed">
              Ao usar brocas grossas de 10 mm a 13 mm no modo impacto em concreto duro, dê um segundo aperto com a chave nos três furos do mandril após o primeiro teste rápido para impedir que a haste afrouxe pela vibração.
            </p>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 flex items-center gap-2">
            <HelpCircle className="text-[#854d0e]" /> Perguntas Frequentes Sobre a Makita HP1640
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
            Conclusão: A Furadeira Makita HP1640 Vale a Pena?
          </h2>
          <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
            <p className="leading-relaxed">
              Sim: para quem quer abandonar furadeiras frágeis de entrada e investir em uma máquina com 760W reais, capacidade até 16 mm em concreto e reposição fácil de peças, a Makita HP1640 é uma das compras mais seguras do mercado.
            </p>
            <p className="leading-relaxed">
              Escolha a versão avulsa se já conta com brocas de primeira linha na oficina, ou opte pelo kit HP1640KX1 caso queira maleta rígida e nove brocas iniciais organizadas.
            </p>
            <p className="leading-relaxed">
              Caso ainda queira comparar outros modelos equivalentes da Bosch ou DeWalt antes da decisão final, consulte também o guia geral de{' '}
              <a href="/melhor-furadeira/" className="text-[#FFD700] font-semibold hover:underline">
                melhores furadeiras
              </a>
              .
            </p>
          </div>
        </section>
      </div>
      <ExitIntentPopup />
    </article>
  );
};
