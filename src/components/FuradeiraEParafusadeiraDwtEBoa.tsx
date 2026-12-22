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
    id: 'dwt-pfd-020',
    productId: 'Parafusadeira Furadeira 20V DWT PFD 020',
    shortName: 'DWT PFD 020 (20V Sem Fio)',
    category: 'Kit 2 Baterias + Maleta',
    score: '9.0',
    thumbImage: '/images/blog/2/Parafusadeira Furadeira A Bateria 20v Pfd020 Bivolt Dwt.webp',
  },
  {
    id: 'dwt-fid-710',
    productId: 'Furadeira DWT FID-710',
    shortName: 'DWT FID-710 (710W Impacto)',
    category: 'Equilíbrio Geral em Alvenaria',
    score: '9.2',
    thumbImage: '/images/blog/melhores-marcas-de-furadeira/Furadeira-de-Impacto-12-DWT-FID-710.webp',
  },
  {
    id: 'dwt-fid-550',
    productId: 'Furadeira DWT FID-550',
    shortName: 'DWT FID-550 (550W / 1,8 kg)',
    category: 'Reformas Leves e Uso Doméstico',
    score: '8.9',
    thumbImage: '/images/blog/melhores-marcas-de-furadeira/Furadeira-de-Impacto-12-DWT-FID-550.webp',
  },
  {
    id: 'dwt-fid-595',
    productId: 'Furadeira DWT FID-595',
    shortName: 'DWT FID-595 (500W / 44.800 IPM)',
    category: 'Compacta (1,5 kg) Para Espaços Apertados',
    score: '9.0',
    thumbImage: '/images/blog/melhores-marcas-de-furadeira/Furadeira-de-Impacto-38-DWT-FID-595.webp',
  },
  {
    id: 'dwt-fsd-450',
    productId: 'Furadeira DWT FSD-450',
    shortName: 'DWT FSD-450 (3/8" Sem Impacto)',
    category: 'Precisão em Madeira e Chapas Finas',
    score: '8.8',
    thumbImage: '/images/blog/melhores-marcas-de-furadeira/Furadeira-38-DWT-FSD-450.webp',
  },
  {
    id: 'vonder-fiv-595n',
    productId: 'Furadeira com impacto – Vonder',
    shortName: 'Vonder FIV 595N (Alternativa)',
    category: 'Antivibração e Rede Nacional',
    score: '8.7',
    thumbImage: '/images/blog/melhores-marcas-de-furadeira/Furadeira com impacto – Vonder.webp',
  },
  {
    id: 'bosch-gsb-13-re',
    productId: 'Furadeira de Impacto GSB 13 RE-M',
    shortName: 'Bosch GSB 13 RE (750W / 57.000 IPM)',
    category: 'Alternativa Profissional Com Fio',
    score: '9.8',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Furadeira-de-Impacto-750-W-em-Maleta-127-V-｜-GSB-13-RE-M.webp',
  },
  {
    id: 'bosch-gsb-183-li',
    productId: 'Bosch GSB 183-LI',
    shortName: 'Bosch GSB 183-LI (18V / 60 Nm)',
    category: 'Alternativa Profissional Sem Fio',
    score: '9.6',
    thumbImage: '/images/blog/melhor-parafusadeira/Bosch GSB 183-LI.webp',
  },
];

const comparativeRows = [
  {
    model: 'DWT PFD 020',
    power: '20V (2 bat. 1,3 Ah)',
    spec: '18 níveis de torque',
    chuck: 'Aperto rápido',
    impact: 'Não',
    bestFor: 'Parafusamentos e madeira sem fio',
  },
  {
    model: 'DWT FID-710',
    power: '710W (Com fio)',
    spec: '0-2.800 rpm variável',
    chuck: '1/2" (13 mm) c/ chave',
    impact: 'Sim',
    bestFor: 'Alvenaria e uso geral em casa',
  },
  {
    model: 'DWT FID-550',
    power: '550W (1,8 kg)',
    spec: 'Botão trava + reversão',
    chuck: '1/2" (13 mm) c/ chave',
    impact: 'Sim',
    bestFor: 'Furos acima da cabeça',
  },
  {
    model: 'DWT FID-595',
    power: '500W (1,5 kg)',
    spec: '44.800 IPM',
    chuck: '3/8" (10 mm)',
    impact: 'Sim',
    bestFor: 'Cantos estreitos e reparos leves',
  },
  {
    model: 'DWT FSD-450',
    power: 'Com fio (1,3 kg)',
    spec: 'Velocidade variável',
    chuck: '3/8" (10 mm) rápido',
    impact: 'Não',
    bestFor: 'Marcenaria e metal fino',
  },
  {
    model: 'Vonder FIV 595N',
    power: 'Com fio',
    spec: '2.800 rpm + antivibração',
    chuck: '3/8" (10 mm)',
    impact: 'Sim',
    bestFor: 'Alternativa de reparos simples',
  },
  {
    model: 'Bosch GSB 13 RE',
    power: '750W (1,8 kg)',
    spec: '57.000 IPM',
    chuck: '1/2" (13 mm)',
    impact: 'Sim',
    bestFor: 'Concreto e uso profissional com fio',
  },
  {
    model: 'Bosch GSB 183-LI',
    power: '18V Li-Ion',
    spec: '60 Nm + impacto',
    chuck: '1/2" (13 mm) metálico',
    impact: 'Sim',
    bestFor: 'Salto profissional sem fio',
  },
];

const crossSellProducts = {
  kitTitanio103: {
    name: 'Kit Maleta Titânio 103 Peças Bosch',
    tag: 'Brocas e Pontas',
    description: 'Estojo completo de brocas para madeira, metal e concreto para acompanhar sua furadeira DWT.',
    link: products['bosch-kit-maleta-titanio-103-pecas']?.link || 'https://meli.la/2enDio3',
    image: '/images/blog/1/kit brocas de titanio.webp',
  },
  kitBits25: {
    name: 'Bosch Kit Mini X-Line 25 Pontas',
    tag: 'Bits Magnéticos',
    description: 'Bits de aço tratado com extensor magnético para aproveitar os 18 níveis de torque da PFD 020.',
    link: products['BOSCH Kit de Pontas para Parafusar Mini X-Line com 25 Peças ｜ 2 607 017 400']?.link || '#',
    image: '/images/blog/melhor-furadeira/Kit-de-Pontas-para-Parafusar-Mini-X-Line-com-25-Pecas-｜-2-607-017-400.webp',
  },
  kitEpi: {
    name: 'Óculos de Proteção Antiembaçante',
    tag: 'Segurança em Obra',
    description: 'Protege os olhos contra lascas de madeira, poeira de alvenaria e cavacos de aço.',
    link: products['Óculos de proteção']?.link || 'https://meli.la/1XUZWGd',
    image: '/images/blog/1/Kit de Acessórios.webp',
  },
};

const faqItems = [
  {
    question: 'A DWT faz parte do mesmo grupo da Vonder?',
    answer:
      'Sim, a marca pertence ao mesmo grupo empresarial que administra a Vonder no Brasil, o que ajuda na distribuição logística de equipamentos e na disponibilidade de assistência técnica nacional frente a importadoras sem sede.',
  },
  {
    question: 'A furadeira DWT pode queimar fácil em concreto armado?',
    answer:
      'Modelos de 500W a 550W como FID-595 e FID-550 foram dimensionados para alvenaria leve e reparos residenciais; forçá-los por horas seguidas em concreto estrutural duro causa superaquecimento previsível. Nesses casos, suba para a FID-710 com pausas ou migre para uma linha profissional como a Bosch GSB 13 RE.',
  },
  {
    question: 'Qual DWT escolher se eu também preciso parafusar móveis sem fio?',
    answer:
      'A única parafusadeira sem fio da seleção é a DWT PFD 020 de 20V, que vem com duas baterias de 1,3 Ah, maleta, luz LED e 18 posições de torque.',
  },
  {
    question: 'A DWT FSD-450 serve para furar parede de tijolo?',
    answer:
      'Não, a FSD-450 não possui função impacto. Ela é específica para furos limpos em madeira e chapas finas de metal sem lascar a superfície.',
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

export const FuradeiraEParafusadeiraDwtEBoa: React.FC = () => {
  const [quizProfile, setQuizProfile] = useState<'casa' | 'obra' | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <article className="bg-white">
      {/* Hero Section */}
      <header className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blog/1/furadeira-e-parafusadeira-dwt-e-boa.webp"
            alt="Furadeira e parafusadeira DWT avaliadas na bancada"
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
            Furadeira e Parafusadeira DWT é Boa em 2026?
            <span className="text-[#FFD700] block mt-2">Análise Real de 5 Modelos e Alternativas</span>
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
            Avaliar se a furadeira e parafusadeira DWT é boa exige olhar além do preço baixo e verificar como a construção interna responde quando a máquina enfrenta madeira, aço ou parede de alvenaria.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Pertencente ao mesmo grupo empresarial da Vonder no Brasil, a DWT aposta em ferramentas sem enfeites estéticos para oferecer custo acessível junto à reposição nacional de peças.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Nesta análise reunimos cinco modelos essenciais da marca — começando pela parafusadeira 20V sem fio PFD 020 até as furadeiras elétricas de 450W a 710W — comparados com alternativas da Vonder e da Bosch, além de nosso guia base de{' '}
            <a href="/como-escolher-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
              como escolher uma furadeira
            </a>
            .
          </p>
        </section>

        {/* Simulador Rápido Compacto */}
        <section className="my-10 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
          <h2 className="text-xl sm:text-2xl font-bold text-[#FFD700] mb-2">
            Simulador Rápido: Qual DWT ou Alternativa Escolher?
          </h2>
          <p className="text-gray-300 text-sm mb-5">
            Escolha a sua prioridade na oficina para ir direto ao modelo certo:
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
              <span>Reparos, Móveis e Uso Residencial</span>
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
              <span>Alvenaria Frequente e Longa Vida Útil</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>
          </div>

          {quizProfile && (
            <div className="mt-5 p-4 bg-gray-800/80 border border-gray-700 rounded-xl text-sm text-gray-200 leading-relaxed">
              {quizProfile === 'casa' ? (
                <p>
                  Recomendação direta: para parafusar sem fios, veja a{' '}
                  <a href="#dwt-pfd-020" className="text-[#FFD700] font-bold underline">
                    DWT PFD 020 (20V)
                  </a>
                  ; para furos leves em casa na tomada, escolha a{' '}
                  <a href="#dwt-fid-710" className="text-[#FFD700] font-bold underline">
                    DWT FID-710 (710W)
                  </a>{' '}
                  ou a compacta{' '}
                  <a href="#dwt-fid-595" className="text-[#FFD700] font-bold underline">
                    FID-595
                  </a>
                  .
                </p>
              ) : (
                <p>
                  Recomendação direta: se a rotina envolve parede dura com frequência, dê preferência à alternativa profissional{' '}
                  <a href="#bosch-gsb-13-re" className="text-[#FFD700] font-bold underline">
                    Bosch GSB 13 RE (750W)
                  </a>{' '}
                  ou à sem fio{' '}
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
            Principais Modelos DWT e Alternativas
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
            Comparativo Técnico Entre DWT, Vonder e Bosch
          </h2>
          <p className="mb-6 leading-relaxed text-base sm:text-lg text-gray-700">
            Confira tensão, potência, mandril e presença de impacto para filtrar rapidamente qual ferramenta suporta sua demanda.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full border-collapse text-left bg-white text-sm">
              <thead className="bg-[#1a1a1a] text-white text-xs uppercase">
                <tr>
                  <th className="p-3.5 font-bold">Modelo</th>
                  <th className="p-3.5 font-bold">Energia</th>
                  <th className="p-3.5 font-bold">Torque / Rotação</th>
                  <th className="p-3.5 font-bold">Mandril</th>
                  <th className="p-3.5 font-bold">Impacto</th>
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
                    <td className="p-3.5 text-gray-700">{row.impact}</td>
                    <td className="p-3.5 font-medium text-[#854d0e]">{row.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Lista de Modelos DWT */}
        <div className="space-y-16">
          {/* 1. DWT PFD 020 */}
          <section id="dwt-pfd-020" className="scroll-mt-24 pt-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              1. Parafusadeira e Furadeira 20V DWT PFD 020 (Sem Fio)
            </h2>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/2/Parafusadeira Furadeira A Bateria 20v Pfd020 Bivolt Dwt.webp"
                alt="Parafusadeira e Furadeira a Bateria 20V DWT PFD 020 bivolt"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para quem precisa trabalhar longe de tomadas com uma parafusadeira sem fio da marca, a DWT PFD 020 de 20V resolve fixações exigentes e perfurações em madeira ou aço sem cabos atrapalhando.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Seu seletor conta com 18 posições de torque para regular a força com precisão e evitar estragos em superfícies sensíveis de móveis ou chapas finas.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                O kit sai da caixa bem equipado com duas baterias, carregador bivolt, maleta rígida e iluminação LED frontal para cantos escuros.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Em contrapartida, a capacidade de 1,3 Ah por bateria pede alternância em tarefas longas e o peso total do conjunto de 2,8 kg exige mais fôlego acima da cabeça.
              </p>
            </div>

            <AffiliateCard id="Parafusadeira Furadeira 20V DWT PFD 020" />

            <div className="bg-gray-50 rounded-xl p-6 md:p-7 border border-gray-200 mt-8">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
                <Info className="text-[#854d0e]" /> Especificações Técnicas
              </h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
                <div className="space-y-2">
                  <p>Tensão: 20V com carregador bivolt</p>
                  <p>Embreagem: 18 níveis de ajuste de torque + perfuração</p>
                </div>
                <div className="space-y-2">
                  <p>Baterias e Kit: 2 baterias de 1,3 Ah e maleta</p>
                  <p>Peso e Recursos: 2,8 kg, mandril de aperto rápido e luz LED</p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Mobilidade total sem depender de extensão</li>
                  <li>Kit completo com duas baterias e maleta</li>
                  <li>18 posições de torque para controle em móveis</li>
                  <li>Luz LED frontal bem posicionada</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Baterias de 1,3 Ah têm autonomia moderada</li>
                  <li>Peso elevado em usos contínuos acima dos ombros</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 2. DWT FID-710 */}
          <section id="dwt-fid-710" className="scroll-mt-24 pt-6 border-t border-gray-200">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              2. Furadeira de Impacto 1/2&quot; DWT FID-710 (710W)
            </h2>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhores-marcas-de-furadeira/Furadeira-de-Impacto-12-DWT-FID-710.webp"
                alt="Furadeira de Impacto 1/2 polegada DWT FID-710 de 710W"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para quem busca equilíbrio entre força elétrica e custo acessível na DWT, a FID-710 entrega 710W capazes de encarar alvenaria, madeira e aço em reformas residenciais.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A velocidade variável de até 2.800 rpm permite começar o furo devagar em azulejos ou madeira antes de acelerar, reduzindo o risco de a broca escapar.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                O motor possui dupla isolação e acompanha punho auxiliar, enquanto o mandril de 1/2&quot; (13 mm) exige aperto com chave para prender firme brocas mais grossas.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Como trabalha com escovas convencionais, acompanhar o desgaste e saber a hora da{' '}
                <a href="/como-trocar-o-carvao-da-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  troca do carvão da furadeira
                </a>{' '}
                mantém o equipamento saudável por vários anos.
              </p>
            </div>

            <AffiliateCard id="Furadeira DWT FID-710" />

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Potência versátil de 710W para alvenaria e madeira</li>
                  <li>Controle progressivo de velocidade até 2.800 rpm</li>
                  <li>Dupla isolação elétrica</li>
                  <li>Acompanha punho auxiliar para firmeza</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Troca de brocas manual com chave de mandril</li>
                  <li>Requer manutenção periódica das escovas de carvão</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 3. DWT FID-550 */}
          <section id="dwt-fid-550" className="scroll-mt-24 pt-6 border-t border-gray-200">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              3. Furadeira de Impacto 1/2&quot; DWT FID-550 (550W)
            </h2>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhores-marcas-de-furadeira/Furadeira-de-Impacto-12-DWT-FID-550.webp"
                alt="Furadeira de Impacto 1/2 polegada DWT FID-550 de 550W"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Voltada a reformas domésticas leves, a DWT FID-550 combina 550W de potência com peso enxuto de 1,8 kg e acabamento Soft Grip confortável para trabalhar acima da cabeça.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Ela atende perfurações em tijolo, madeira e metal, trazendo seletor reversível para destravar brocas presas e botão-trava para furos contínuos.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Por ser um motor de porte intermediário, exige pausas curtas para resfriamento em sequências intensas, evitando sobrecarga térmica nos enrolamentos.
              </p>
            </div>

            <AffiliateCard id="Furadeira DWT FID-550" />

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Leveza de 1,8 kg reduz a fadiga no punho</li>
                  <li>Empunhadura Soft Grip ergonômica</li>
                  <li>Sistema reversível e botão-trava no gatilho</li>
                  <li>Versátil para instalações comuns em casa</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Não dimensionada para uso pesado em obra contínua</li>
                  <li>Pede intervalos de resfriamento sob carga longa</li>
                </ul>
              </div>
            </div>
          </section>

          <BunnerDoMeio />

          {/* 4. DWT FID-595 */}
          <section id="dwt-fid-595" className="scroll-mt-24 pt-6 border-t border-gray-200">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              4. Furadeira de Impacto 3/8&quot; DWT FID-595 (500W)
            </h2>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhores-marcas-de-furadeira/Furadeira-de-Impacto-38-DWT-FID-595.webp"
                alt="Furadeira de Impacto 3/8 polegada DWT FID-595"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Com apenas 1,5 kg e corpo reduzido, a DWT FID-595 foi pensada para espaços apertados e manutenções rápidas em armários, rodapés e paredes residenciais.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Seus 500W alcançam até 44.800 impactos por minuto, garantindo avanço ágil em alvenaria leve com buchas de 6 mm e 8 mm sem cansar os braços.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Como o mandril é de 3/8&quot; (10 mm), o diâmetro de brocas fica restrito a hastes menores, não sendo indicada para furos estruturais pesados.
              </p>
            </div>

            <AffiliateCard id="Furadeira DWT FID-595" />

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Leve (1,5 kg) e fácil de manobrar em nichos estreitos</li>
                  <li>Alta cadência de 44.800 IPM para seu tamanho</li>
                  <li>Empunhadura Soft Grip confortável</li>
                  <li>Excelente custo para reparos domésticos</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Mandril limitado a 10 mm (3/8&quot;)</li>
                  <li>Não atende perfurações pesadas em concreto armado</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 5. DWT FSD-450 */}
          <section id="dwt-fsd-450" className="scroll-mt-24 pt-6 border-t border-gray-200">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              5. Furadeira 3/8&quot; DWT FSD-450 (Sem Impacto)
            </h2>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhores-marcas-de-furadeira/Furadeira-38-DWT-FSD-450.webp"
                alt="Furadeira 3/8 polegada DWT FSD-450 sem impacto para marcenaria"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Desenvolvida especificamente para marcenaria limpa e chapas metálicas finas, a DWT FSD-450 pesa apenas 1,3 kg e substitui a trepidação do impacto por rotação suave e precisa.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Seu mandril de aperto rápido de 10 mm agiliza trocas constantes de brocas na bancada, enquanto o gancho para cinto facilita o uso em montagens em escada.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Por trabalhar sem função impacto, entenda antes a{' '}
                <a href="/furadeira-com-ou-sem-impacto/" className="text-[#854d0e] font-semibold hover:underline">
                  diferença entre furadeira com e sem impacto
                </a>{' '}
                e nunca force este modelo contra parede de concreto ou tijolo.
              </p>
            </div>

            <AffiliateCard id="Furadeira DWT FSD-450" />

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Mandril de aperto rápido prático sem chave</li>
                  <li>Peso ultraleve de 1,3 kg e gancho de cinto</li>
                  <li>Velocidade variável precisa para madeira nobre</li>
                  <li>Acabamento limpo sem lascar peças delicadas</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Não perfura concreto nem alvenaria</li>
                  <li>Mandril limitado a 10 mm</li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        {/* Sobre a DWT e Principais Reclamações */}
        <section className="my-16 text-gray-700">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
            Sobre a DWT, Origem, Custo-Benefício e Reclamações
          </h2>
          <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
            <img
              src="/images/blog/1/sobre_a_dwt.webp"
              alt="Estrutura da marca DWT e suporte no Brasil junto ao grupo Vonder"
              width={800}
              height={533}
              loading="lazy"
              className="max-h-72 w-auto object-contain mix-blend-multiply rounded"
            />
          </div>

          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Fabricadas na China sob controle centralizado de qualidade, as ferramentas DWT compartilham estrutura administrativa e logística no Brasil com o mesmo grupo que gerencia a Vonder.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Isso posiciona a marca entre modelos genéricos descartáveis e máquinas industriais caras, oferecendo funcionalidade direta e boa disponibilidade de peças para oficinas domésticas.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Você também pode comparar esse padrão com a marca irmã em nossa análise completa de{' '}
            <a href="/parafusadeira-vonder-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
              parafusadeira Vonder é boa
            </a>
            .
          </p>

          <div className="grid md:grid-cols-3 gap-5 mt-8">
            <div className="bg-gray-50 p-5 rounded-xl border border-gray-200">
              <h3 className="text-base font-bold text-[#1a1a1a] mb-2">Desgaste sob Sobrecarga</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                Queixas de perda precoce de rendimento geralmente vêm do esforço acima da faixa nominal; guardar a nota fiscal eletrônica e registrar a garantia protege em caso de defeito real.
              </p>
            </div>
            <div className="bg-gray-50 p-5 rounded-xl border border-gray-200">
              <h3 className="text-base font-bold text-[#1a1a1a] mb-2">O Mito de Descartável</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                Forçar motores de 500W em concreto armado por horas seguidas causa queima previsível; respeitar o ciclo de uso e a superfície certa garante boa vida útil.
              </p>
            </div>
            <div className="bg-gray-50 p-5 rounded-xl border border-gray-200">
              <h3 className="text-base font-bold text-[#1a1a1a] mb-2">Agilidade na Assistência</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                Alguns compradores relatam lentidão regional para peças no pós-venda; manter protocolos anotados e nota fiscal digitalizada acelera o atendimento junto ao SAC.
              </p>
            </div>
          </div>
        </section>

        {/* 3 Alternativas Analisadas */}
        <section className="mb-10 text-gray-700">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4">
            3 Alternativas à Furadeira e Parafusadeira DWT
          </h2>
          <p className="leading-relaxed text-base sm:text-lg">
            Se você quiser comparar com modelos focados em suporte amplo ou dar um salto de durabilidade profissional, avalie abaixo opções da Vonder e da Bosch.
          </p>
        </section>

        <div className="space-y-16">
          {/* Alternativa 1: Vonder FIV 595N */}
          <section id="vonder-fiv-595n" className="scroll-mt-24">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              1. Furadeira com Impacto Vonder FIV 595N
            </h3>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhores-marcas-de-furadeira/Furadeira com impacto – Vonder.webp"
                alt="Furadeira com Impacto Vonder FIV 595N"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Com operação direta para pequenos reparos em casa, a Vonder FIV 595N entrega até 2.800 rpm com sistema antivibração e revestimento Soft Grip para manter firmeza em alvenaria, madeira e metais.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Ela ajuda bastante quem precisa de praticidade imediata, inclusive em tarefas rápidas explicadas em nosso guia de{' '}
                <a href="/como-usar-furadeira-para-colocar-cortina/" className="text-[#854d0e] font-semibold hover:underline">
                  como usar furadeira para colocar cortina
                </a>
                .
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Atenção apenas à garantia de fábrica de três meses na categoria básica e à necessidade de não forçar o equipamento em concreto muito rígido.
              </p>
            </div>

            <AffiliateCard id="Furadeira com impacto – Vonder" />

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Sistema antivibração e pegada Soft Grip</li>
                  <li>Boa rotação de 2.800 rpm para reparos rápidos</li>
                  <li>Ampla rede de assistência Vonder no país</li>
                  <li>Simples e intuitiva de operar</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Garantia de fábrica reduzida para 3 meses</li>
                  <li>Limitada para concreto pesado contínuo</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Alternativa 2: Bosch GSB 13 RE-M */}
          <section id="bosch-gsb-13-re" className="scroll-mt-24 pt-6 border-t border-gray-200">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              2. Furadeira de Impacto Bosch GSB 13 RE (750W)
            </h3>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhor-furadeira-e-parafusadeira/Furadeira-de-Impacto-750-W-em-Maleta-127-V-｜-GSB-13-RE-M.webp"
                alt="Furadeira de Impacto Bosch GSB 13 RE 750W"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para dar um salto de robustez em alvenaria dura e concreto, a Bosch GSB 13 RE une motor de 750W, impressionantes 57.000 impactos por minuto e mandril de 13 mm estável.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Pesando 1,8 kg com centro de gravidade bem distribuído e controle de velocidade no gatilho, ela acompanha jornadas longas de obra com 12 meses de garantia oficial.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Seu investimento é mais alto que o das furadeiras DWT, mas paga o retorno pela durabilidade mecânica e menor queda de rotação sob carga.
              </p>
            </div>

            <AffiliateCard id="Furadeira de Impacto GSB 13 RE-M" />

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Cadência alta de 57.000 IPM em concreto rígido</li>
                  <li>Motor de 750W muito durável com 12 meses de garantia</li>
                  <li>Peso bem balanceado em 1,8 kg</li>
                  <li>Mandril firme de 13 mm para brocas maiores</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Preço mais elevado que a linha DWT</li>
                  <li>Não é bivolt (verifique 127V ou 220V antes da compra)</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Alternativa 3: Bosch GSB 183-LI */}
          <section id="bosch-gsb-183-li" className="scroll-mt-24 pt-6 border-t border-gray-200">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              3. Parafusadeira e Furadeira Bosch GSB 183-LI (18V / 60 Nm)
            </h3>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhor-parafusadeira/Bosch GSB 183-LI.webp"
                alt="Parafusadeira e Furadeira Bosch GSB 183-LI 18V com mandril metálico"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Se a ideia é migrar da DWT PFD 020 para uma máquina sem fio capaz de unir torque forte de 60 Nm, função impacto e assistência em todo o país, a Bosch GSB 183-LI entrega esse salto.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Seu mandril metálico de 13 mm (1/2&quot;) garante retenção segura em brocas de aço e vídea, evitando as folgas que aparecem com o tempo em modelos econômicos de entrada.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Operando dentro da linha profissional de 18V da fabricante alemã, ela oferece garantia de fábrica de 12 meses e aparece entre os destaques do nosso guia de{' '}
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
                  <li>Torque de 60 Nm com impacto sem depender de cabos</li>
                  <li>Mandril metálico de 13 mm resistente a cargas altas</li>
                  <li>Baterias compatíveis com o sistema 18V Bosch</li>
                  <li>Garantia de 12 meses e ampla rede autorizada</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Investimento inicial mais alto que a PFD 020</li>
                  <li>Mais pesada que modelos compactos de 12V</li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        {/* Banner de Cross-Sell */}
        <section className="my-16 bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2 text-[#854d0e] font-bold text-xs uppercase tracking-wider mb-2">
            <ShoppingBag size={18} />
            Complete Sua Caixa de Ferramentas
          </div>
          <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-2">
            Acessórios Recomendados Para Furos Limpos e Segurança
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mb-6">
            Modelos elétricos como a FID-710 e a FID-550 rendem muito mais quando combinados com brocas bem afiadas e bits magnéticos duráveis.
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
            <h3 className="font-bold text-[#713f12] text-lg mb-2">Dica do Especialista Para Prolongar a Vida Útil da DWT</h3>
            <p className="leading-relaxed text-sm sm:text-base text-gray-700 mb-3">
              Nas versões elétricas de entrada como FID-550 e FID-595, nunca trave o gatilho em potência reduzida por minutos seguidos emparelhado a muita pressão manual.
            </p>
            <p className="leading-relaxed text-sm sm:text-base text-gray-700">
              A ventoinha do induzido gira mais devagar em baixas rotações, então deixe o motor respirar em furos de parede e remova a poeira das frestas após terminar o serviço.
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
            Perguntas Frequentes Sobre a Marca DWT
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
            Conclusão: A Furadeira e Parafusadeira DWT Vale a Pena?
          </h2>
          <p className="text-gray-200 mb-4 leading-relaxed text-base sm:text-lg">
            Sim: a DWT entrega um meio-termo funcional e honesto para uso doméstico, oficinas leves e manutenções ocasionais, apoiado pela rede nacional do grupo Vonder.
          </p>
          <p className="text-gray-200 mb-4 leading-relaxed text-base sm:text-lg">
            Para fixações sem fio vale olhar a PFD 020 de 20V, na parede do dia a dia a FID-710 oferece a melhor reserva de potência, a FID-550 e a FID-595 focam leveza e a FSD-450 acerta em cheio na marcenaria sem impacto.
          </p>
          <p className="text-gray-200 mb-6 leading-relaxed text-base sm:text-lg">
            Se a sua rotina exige uso contínuo em concreto estrutural ou obras diárias, subir diretamente para a Bosch GSB 13 RE ou para a GSB 183-LI garante folga mecânica superior.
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
