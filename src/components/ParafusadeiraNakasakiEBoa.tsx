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
    id: 'nakasaki-kit',
    productId: 'Modelo da marca Nakasaki',
    shortName: 'Parafusadeira Nakasaki (Kit Maleta + 2 Bat.)',
    category: 'Entrada / Bricolagem Esporádica',
    score: '7.8',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Parafusadeira-Furadeira-A-Bateria-25v-Meleta-33-Pecas-Nakasaki.webp',
  },
  {
    id: 'wap-bpfi-12k4',
    productId: 'parafusadeira-wap-bpfi-12k4',
    shortName: 'WAP BPFI 12K4 (12V Com Impacto)',
    category: 'Melhor Degrau Com Garantia BR',
    score: '9.1',
    thumbImage: '/images/blog/melhor-furadeira/Parafusadeira e Furadeira WAP BPFI 12K4.webp',
  },
  {
    id: 'wap-bpf-12k3',
    productId: 'parafusadeira-wap-bpf-12k3',
    shortName: 'WAP BPF 12K3 (12V Sem Impacto)',
    category: 'Leve Para Móveis e Casa',
    score: '8.9',
    thumbImage: '/images/blog/melhor-parafusadeira/Parafusadeira WAP BPF 12K3.webp',
  },
  {
    id: 'bosch-gsb-183-li',
    productId: 'Bosch GSB 183-LI',
    shortName: 'Bosch GSB 183-LI (18V / 60 Nm)',
    category: 'Salto Profissional Sem Fio',
    score: '9.6',
    thumbImage: '/images/blog/melhor-parafusadeira/Bosch GSB 183-LI.webp',
  },
  {
    id: 'bosch-gsb-450-re',
    productId: 'Bosch ｜ Furadeira de Impacto Profissional ｜ GSB 450',
    shortName: 'Bosch GSB 450 RE (450W Com Fio)',
    category: 'Alvenaria Contínua Sem Bateria',
    score: '9.3',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Furadeira-de-Impacto-Profissional-｜-GSB-450.webp',
  },
];

const comparativeRows = [
  {
    model: 'Parafusadeira Nakasaki',
    power: 'Bateria (2 inclusas)',
    torque: '25 posições + 2 vel.',
    chuck: 'Aperto rápido',
    support: 'Importada (rede limitada)',
    bestFor: 'Reparos pontuais e kit econômico',
  },
  {
    model: 'WAP BPFI 12K4',
    power: '12V Li-Ion (1,5 Ah)',
    torque: '30 Nm (18 níveis + imp.)',
    chuck: '3/8" (10 mm) rápido',
    support: 'Assistência nacional WAP',
    bestFor: 'Uso residencial com parede leve',
  },
  {
    model: 'WAP BPF 12K3',
    power: '12V Li-Ion (1,1 kg)',
    torque: '17 Nm (18 níveis)',
    chuck: '3/8" (10 mm) rápido',
    support: 'Assistência nacional WAP',
    bestFor: 'Móveis e reparos sem impacto',
  },
  {
    model: 'Bosch GSB 183-LI',
    power: '18V Li-Ion',
    torque: '60 Nm + impacto',
    chuck: '1/2" (13 mm) metálico',
    support: 'Garantia e rede Bosch BR',
    bestFor: 'Obra exigente e metal pesado',
  },
  {
    model: 'Bosch GSB 450 RE',
    power: '450W (Com fio)',
    torque: '49.600 IPM / 3.100 rpm',
    chuck: '3/8" (10 mm) c/ chave',
    support: 'Garantia e rede Bosch BR',
    bestFor: 'Furos em concreto sem depender de carga',
  },
];

const crossSellProducts = {
  kitTitanio103: {
    name: 'Kit Maleta Titânio 103 Peças Bosch',
    tag: 'Upgrade de Acessórios',
    description: 'Substitui brocas moles de kits básicos por pontas duráveis para madeira, metal e parede.',
    link: products['bosch-kit-maleta-titanio-103-pecas']?.link || 'https://meli.la/2enDio3',
    image: '/images/blog/1/kit brocas de titanio.webp',
  },
  kitBits25: {
    name: 'Bosch Kit Mini X-Line 25 Pontas',
    tag: 'Bits Sem Espanar',
    description: 'Jogo compacto com pontas Phillips, Pozidriv, Torx e extensor magnético resistente.',
    link: products['BOSCH Kit de Pontas para Parafusar Mini X-Line com 25 Peças ｜ 2 607 017 400']?.link || '#',
    image: '/images/blog/melhor-furadeira/Kit-de-Pontas-para-Parafusar-Mini-X-Line-com-25-Pecas-｜-2-607-017-400.webp',
  },
  kitEpi: {
    name: 'Óculos de Proteção Antiembaçante',
    tag: 'Segurança na Bancada',
    description: 'Protege os olhos contra fagulhas, poeira de gesso e cavacos durante furações e montagens.',
    link: products['Óculos de proteção']?.link || 'https://meli.la/1XUZWGd',
    image: '/images/blog/1/Kit de Acessórios.webp',
  },
};

const faqItems = [
  {
    question: 'A parafusadeira Nakasaki aguenta uso profissional diário?',
    answer:
      'Não é recomendada para canteiro de obras ou marcenaria diária. Embora cumpra bem montagens esporádicas em casa, o conjunto tem acabamento simples e não conta com rede nacional de assistência técnica nem reposição fácil de baterias e gatilho.',
  },
  {
    question: 'Os acessórios que acompanham a maleta Nakasaki são suficientes?',
    answer:
      'Sim para reparos pontuais em madeira macia e buchas leves. Para aço ou uso frequente, vale reforçar o estojo com brocas e bits de aço cromo-vanádio ou S2 para não espanar cabeças de parafusos.',
  },
  {
    question: 'Qual é o maior risco de comprar uma marca sem assistência no Brasil?',
    answer:
      'Se uma célula de bateria morrer fora do prazo curto de troca do vendedor ou se a caixa de engrenagens travar, o reparo costuma ficar inviável por falta de peças compatíveis no balcão.',
  },
  {
    question: 'Entre Nakasaki e WAP BPFI 12K4, qual compensa mais?',
    answer:
      'Quando a diferença de preço estiver apertada, a WAP BPFI 12K4 compensa muito mais no médio prazo porque entrega 30 Nm reais, função impacto funcional em alvenaria leve, garantia nacional e rede autorizada em todo o país.',
  },
  {
    question: 'Posso furar parede de concreto com a Bosch GSB 450 RE no lugar da parafusadeira?',
    answer:
      'Sim, com vantagem nítida em alvenaria dura: por trabalhar com fio a 450W e 49.600 impactos por minuto, ela perfura concreto sem perder força mesmo em sequências longas de furos.',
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

export const ParafusadeiraNakasakiEBoa: React.FC = () => {
  const [quizProfile, setQuizProfile] = useState<'casa' | 'seguro' | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <article className="bg-white">
      {/* Hero Section */}
      <header className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blog/melhor-furadeira-e-parafusadeira/parafusadeira-nakasaki-e-boa_.webp"
            alt="Parafusadeira Nakasaki em avaliação técnica de bancada"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-20 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-[#FFD700]/20 text-[#FFD700] border border-[#FFD700]/40 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
            Análise Honesta de Marca
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            Parafusadeira Nakasaki é Boa em 2026?
            <span className="text-[#FFD700] block mt-2">Análise Real, Limites e Alternativas</span>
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
            Os kits da Nakasaki chamam atenção nos marketplaces por entregarem maleta cheia, duas baterias e preço baixo frente às marcas tradicionais, mas a economia só compensa quando o uso combina com o porte mecânico da máquina.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Saber se uma parafusadeira Nakasaki é boa depende de olhar além da lista de acessórios e enxergar autonomia real, precisão de torque e suporte de peças no Brasil.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Em reparos ocasionais dentro de casa ela resolve rápido sem pesar no orçamento, porém sob ritmo contínuo de obra a falta de assistência autorizada cobra o preço.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Abaixo, detalhamos o que o kit principal da marca realmente entrega, quando vale comprar e quais modelos da WAP e da Bosch oferecem mais segurança gastando pouco a mais, além de você poder revisar nosso guia de{' '}
            <a href="/como-escolher-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
              como escolher parafusadeira
            </a>
            .
          </p>
        </section>

        {/* Simulador Rápido */}
        <section className="my-10 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
          <h2 className="text-xl sm:text-2xl font-bold text-[#FFD700] mb-2">
            Simulador Rápido: Nakasaki ou Marca Nacional?
          </h2>
          <p className="text-gray-300 text-sm mb-5">
            Escolha a sua prioridade para ir direto à recomendação certa:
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
              <span>Kit Barato Para Reparos Esporádicos</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => setQuizProfile('seguro')}
              className={`py-3.5 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center cursor-pointer ${
                quizProfile === 'seguro'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Suporte no Brasil e Mais Durabilidade</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>
          </div>

          {quizProfile && (
            <div className="mt-5 p-4 bg-gray-800/80 border border-gray-700 rounded-xl text-sm text-gray-200 leading-relaxed">
              {quizProfile === 'casa' ? (
                <p>
                  Recomendação direta: para uso leve e eventual com maleta completa sem gastar muito, confira a{' '}
                  <a href="#nakasaki-kit" className="text-[#FFD700] font-bold underline">
                    Parafusadeira Nakasaki
                  </a>
                  ; se preferir garantia nacional gastando pouco a mais em móveis, veja a{' '}
                  <a href="#wap-bpf-12k3" className="text-[#FFD700] font-bold underline">
                    WAP BPF 12K3 (12V)
                  </a>
                  .
                </p>
              ) : (
                <p>
                  Recomendação direta: para ter assistência no país e furos em parede leve, escolha a{' '}
                  <a href="#wap-bpfi-12k4" className="text-[#FFD700] font-bold underline">
                    WAP BPFI 12K4 (12V com Impacto)
                  </a>
                  ; para salto profissional sem fio ou concreto contínuo, confira a{' '}
                  <a href="#bosch-gsb-183-li" className="text-[#FFD700] font-bold underline">
                    Bosch GSB 183-LI
                  </a>{' '}
                  e a{' '}
                  <a href="#bosch-gsb-450-re" className="text-[#FFD700] font-bold underline">
                    Bosch GSB 450 RE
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
            Modelo Nakasaki vs. Alternativas Mais Confiáveis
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

        {/* Quem é a marca Nakasaki */}
        <section className="mb-14 text-gray-700">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
            Quem Fabrica a Marca Nakasaki e Como Ela Atua
          </h2>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            A Nakasaki atua no comércio eletrônico brasileiro com ferramentas importadas da China focadas em custo de entrada baixo para entusiastas do faça você mesmo.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            O apelo central da marca é entregar kits completos com maleta, baterias extras e acessórios básicos pelo valor que fabricantes tradicionais cobram apenas na máquina avulsa.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Por outro lado, a empresa não mantém canais oficiais estruturados nem rede de assistência técnica autorizada no Brasil.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Esse cenário coloca a compra dentro de uma faixa de risco controlado apenas para reparos esporádicos, longe da confiabilidade exigida em produção diária.
          </p>
        </section>

        {/* Review Principal Nakasaki */}
        <section id="nakasaki-kit" className="scroll-mt-24 mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
            Análise do Kit Principal: Parafusadeira e Furadeira Nakasaki
          </h2>
          <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
            <img
              src="/images/blog/melhor-furadeira-e-parafusadeira/Parafusadeira-Furadeira-A-Bateria-25v-Meleta-33-Pecas-Nakasaki.webp"
              alt="Kit Parafusadeira e Furadeira Nakasaki com maleta, duas baterias e acessórios"
              width={800}
              height={533}
              loading="lazy"
              className="max-h-80 w-auto object-contain mix-blend-multiply"
            />
          </div>

          <div className="text-gray-700">
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              O modelo mais vendido da Nakasaki aposta na proposta tudo-em-um ao combinar duas baterias recarregáveis, carregador bivolt, maleta rígida e um conjunto variado de brocas, pontas, soquetes e extensor flexível.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Com duas velocidades mecânicas e anel de 25 posições de torque, ela permite dosar o aperto para montar móveis sem afundar a cabeça do parafuso no MDF.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              O mandril de aperto rápido agiliza a troca entre bits e brocas finas, enquanto o LED integrado ajuda a iluminar o interior de armários e nichos escuros.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Em contrapartida, o acabamento plástico mais simples e o peso do conjunto tornam o uso cansativo em sessões longas quando comparado a compactas de marcas nacionais e alemãs.
            </p>
          </div>

          <AffiliateCard id="Modelo da marca Nakasaki" />

          <div className="bg-gray-50 rounded-xl p-6 md:p-7 border border-gray-200 mt-8">
            <h3 className="text-xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
              <Info className="text-[#854d0e]" /> Especificações e Conteúdo do Kit
            </h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
              <div className="space-y-2">
                <p>Velocidades e Torque: 2 marchas com seletor de 25 posições</p>
                <p>Alimentação: Acompanha 2 baterias e carregador bivolt</p>
              </div>
              <div className="space-y-2">
                <p>Mandril e Recursos: Aperto rápido e luz LED frontal</p>
                <p>Acessórios: Maleta com brocas, bits, soquetes e extensor flexível</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-green-50 p-6 rounded-xl border border-green-100">
              <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                <Check size={18} /> Prós
              </h4>
              <ul className="space-y-2 text-green-800 text-sm">
                <li>Kit pronto para começar com maleta, bits, brocas e extensor</li>
                <li>Vem com duas baterias para evitar paradas em montagens</li>
                <li>Controle com 25 níveis de torque e 2 velocidades</li>
                <li>Preço inicial baixo frente a concorrentes com kit completo</li>
              </ul>
            </div>
            <div className="bg-red-50 p-6 rounded-xl border border-red-100">
              <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                <X size={18} /> Contras
              </h4>
              <ul className="space-y-2 text-red-800 text-sm">
                <li>Sem rede de assistência técnica e peças de reposição no Brasil</li>
                <li>Ergonomia inferior em jornadas longas e acessórios básicos</li>
              </ul>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-yellow-50 p-5 rounded-xl border border-[#FFD700]/40">
              <h4 className="font-bold text-[#713f12] mb-2 text-sm uppercase">Quando vale a pena</h4>
              <p className="text-sm text-gray-700 leading-relaxed">
                Para quem quer montar móveis esporadicamente, instalar cortinas leves ou resolver pequenos reparos domésticos gastando o mínimo possível.
              </p>
            </div>
            <div className="bg-gray-50 p-5 rounded-xl border border-gray-200">
              <h4 className="font-bold text-gray-800 mb-2 text-sm uppercase">Quando evitar</h4>
              <p className="text-sm text-gray-700 leading-relaxed">
                Se você trabalha todos os dias com marcenaria ou precisa perfurar concreto denso com garantia confiável.
              </p>
            </div>
          </div>
        </section>

        {/* Veredito Direto e Tabela Comparativa */}
        <section id="veredito-nakasaki" className="mb-16 text-gray-700">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
            Afinal, a Parafusadeira Nakasaki é Boa ou Vale Subir de Nível?
          </h2>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            No uso doméstico leve, a parafusadeira Nakasaki cumpre o que propõe com boa relação custo-benefício, entregando mobilidade sem fio e ajuste de torque para tarefas pontuais.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Entretanto, quando a demanda envolve frequência semanal, materiais mais duros ou expectativa de usar a mesma máquina por muitos anos, a falta de suporte técnico nacional pesa contra.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Quem procura modelos acessíveis mas prefere comparar opções antes de decidir também pode conferir se a{' '}
            <a href="/parafusadeira-black-tools-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
              parafusadeira Black Tools é boa
            </a>{' '}
            ou avançar direto para nossa lista de{' '}
            <a href="/melhor-parafusadeira-custo-beneficio/" className="text-[#854d0e] font-semibold hover:underline">
              melhor parafusadeira custo-benefício
            </a>
            .
          </p>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mt-8">
            <table className="w-full border-collapse text-left bg-white text-sm">
              <thead className="bg-[#1a1a1a] text-white text-xs uppercase">
                <tr>
                  <th className="p-3.5 font-bold">Modelo</th>
                  <th className="p-3.5 font-bold">Energia</th>
                  <th className="p-3.5 font-bold">Força / Impacto</th>
                  <th className="p-3.5 font-bold">Mandril</th>
                  <th className="p-3.5 font-bold">Suporte no Brasil</th>
                </tr>
              </thead>
              <tbody>
                {comparativeRows.map((row) => (
                  <tr key={row.model} className="border-b border-gray-100 last:border-b-0 hover:bg-yellow-50/40">
                    <td className="p-3.5 font-bold text-[#1a1a1a] whitespace-nowrap">{row.model}</td>
                    <td className="p-3.5 text-gray-700">{row.power}</td>
                    <td className="p-3.5 text-gray-700">{row.torque}</td>
                    <td className="p-3.5 text-gray-700">{row.chuck}</td>
                    <td className="p-3.5 font-medium text-[#854d0e]">{row.support}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <BunnerDoMeio />

        {/* Alternativas Analisadas */}
        <section className="mt-16 mb-10 text-gray-700">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4">
            4 Alternativas Mais Confiáveis à Parafusadeira Nakasaki
          </h2>
          <p className="leading-relaxed text-base sm:text-lg">
            Se você quer investir com assistência técnica garantida no país, selecionamos quatro alternativas de WAP e Bosch que vão do uso doméstico leve à obra pesada.
          </p>
        </section>

        <div className="space-y-16">
          {/* Alternativa 1: WAP BPFI 12K4 */}
          <section id="wap-bpfi-12k4" className="scroll-mt-24">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              1. Parafusadeira e Furadeira 12V com Impacto WAP BPFI 12K4
            </h3>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhor-furadeira/Parafusadeira e Furadeira WAP BPFI 12K4.webp"
                alt="Parafusadeira e Furadeira 12V com Impacto WAP BPFI 12K4"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para quem quer sair das marcas sem suporte nacional sem dar um salto grande no orçamento, a WAP BPFI 12K4 oferece 30 Nm de torque reais e função impacto em um corpo bem construído.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Os 18 níveis de embreagem permitem apertar parafusos em móveis delicados sem espanar, enquanto o seletor de perfuração com impacto resolve buchas leves em paredes residenciais.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Ela trabalha com bateria de 12V Li-Ion de 1.500 mAh, duas velocidades (0-400 e 0-1.500 rpm), mandril de aperto rápido de 3/8&quot; (10 mm), LED frontal e empunhadura emborrachada.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Como ponto de atenção, o kit traz apenas uma bateria com tempo de recarga que pode chegar a cinco horas, exigindo planejamento em serviços demorados.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Veja também como a linha nacional se sai frente às concorrentes na análise completa de{' '}
                <a href="/parafusadeira-wap-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                  parafusadeira WAP é boa
                </a>
                .
              </p>
            </div>

            <AffiliateCard id="parafusadeira-wap-bpfi-12k4" />

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Função impacto útil para alvenaria leve e tijolo</li>
                  <li>Torque de 30 Nm com 18 níveis de ajuste</li>
                  <li>Mandril de troca rápida e empunhadura confortável</li>
                  <li>Assistência técnica e peças acessíveis no Brasil</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Tempo de recarga elevado (até 5 horas)</li>
                  <li>Vem com apenas uma bateria no kit</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Alternativa 2: WAP BPF 12K3 */}
          <section id="wap-bpf-12k3" className="scroll-mt-24 pt-6 border-t border-gray-200">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              2. Parafusadeira e Furadeira WAP BPF 12K3 12V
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
                Se você não precisa furar paredes de alvenaria e busca leveza para montagens domésticas, a WAP BPF 12K3 pesa apenas 1,1 kg e entrega 17 Nm com controle seguro.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Seu seletor conta com 18 níveis de torque para parafusar madeira, MDF e plásticos além da posição para perfuração simples sem impacto.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Acompanha maleta com 13 acessórios, indicador de carga na bateria de 12V e iluminação LED para enxergar melhor dentro de gabinetes e estantes.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                É a porta de entrada mais previsível para quem deseja trocar modelos genéricos por uma marca nacional conhecida sem pagar caro.
              </p>
            </div>

            <AffiliateCard id="parafusadeira-wap-bpf-12k3" />

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Leve (1,1 kg) e equilibrada para sessões longas de montagem</li>
                  <li>Maleta organizada com 13 acessórios inclusos</li>
                  <li>Indicador de carga e luz LED integrada</li>
                  <li>Suporte nacional consolidado da WAP</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Sem função impacto para parede ou tijolo</li>
                  <li>Apenas uma marcha mecânica de velocidade</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Alternativa 3: Bosch GSB 183-LI */}
          <section id="bosch-gsb-183-li" className="scroll-mt-24 pt-6 border-t border-gray-200">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              3. Parafusadeira e Furadeira de Impacto Bosch GSB 183-LI (18V)
            </h3>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhor-parafusadeira/Bosch GSB 183-LI.webp"
                alt="Parafusadeira e Furadeira de Impacto Bosch GSB 183-LI 18V"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para quem decidiu dar o salto definitivo rumo ao uso profissional, a Bosch GSB 183-LI entrega 60 Nm de torque em plataforma 18V e mandril metálico robusto de 13 mm (1/2&quot;).
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Diferente das máquinas de entrada, ela encara aço, madeira densa e alvenaria com folga sem patinar a broca nem esquentar rapidamente.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                O corpo traz empunhadura emborrachada confortável, LED para áreas escuras e compatibilidade com todo o ecossistema 18V profissional da fabricante alemã.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                O investimento e o peso são maiores que os da Nakasaki, mas você encontra outras opções parecidas no guia de{' '}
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
                  <li>Torque elevado de 60 Nm para serviços pesados</li>
                  <li>Mandril metálico de 13 mm de alta durabilidade</li>
                  <li>Sistema de baterias 18V com ampla rede de assistência</li>
                  <li>Garantia Bosch e alta precisão mecânica</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Investimento inicial muito acima das linhas hobby</li>
                  <li>Conjunto mais pesado que modelos compactos de 12V</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Alternativa 4: Bosch GSB 450 RE */}
          <section id="bosch-gsb-450-re" className="scroll-mt-24 pt-6 border-t border-gray-200">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              4. Furadeira de Impacto Bosch GSB 450 RE (450W Com Fio)
            </h3>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhor-furadeira-e-parafusadeira/Furadeira-de-Impacto-Profissional-｜-GSB-450.webp"
                alt="Furadeira de Impacto Bosch GSB 450 RE 450W"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Se o seu foco principal é furar paredes de concreto e alvenaria sem se preocupar com bateria arriada no meio da tarefa, a Bosch GSB 450 RE é uma alternativa certeira.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Com motor de 450W e 49.600 impactos por minuto, ela entrega perfuração firme em um corpo leve de apenas 1,2 kg com rotação de até 3.100 rpm.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A chave seletora no topo alterna entre furação com e sem impacto, enquanto o botão-trava facilita trabalhos contínuos junto ao controle reversível.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Você pode ver todos os detalhes dessa máquina elétrica na análise dedicada de{' '}
                <a href="/furadeira-bosch-450w-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                  furadeira Bosch 450W é boa
                </a>
                .
              </p>
            </div>

            <AffiliateCard id="Bosch ｜ Furadeira de Impacto Profissional ｜ GSB 450" />

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                  <Check size={18} /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Desempenho firme em concreto (49.600 IPM)</li>
                  <li>Corpo leve de 1,2 kg e velocidade variável</li>
                  <li>Potência contínua ligada na tomada</li>
                  <li>Suporte e durabilidade da linha azul Bosch</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                  <X size={18} /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Depende de tomada e extensão elétrica</li>
                  <li>Mandril tradicional de 10 mm com chave</li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        {/* Banner de Cross-Sell */}
        <section className="my-16 bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2 text-[#854d0e] font-bold text-xs uppercase tracking-wider mb-2">
            <ShoppingBag size={18} />
            Melhore Sua Caixa de Ferramentas
          </div>
          <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-2">
            Acessórios Para Evitar Parafusos Espanados e Brocas Quebradas
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mb-6">
            Mesmo uma parafusadeira de entrada rende muito mais quando você troca as pontas simples por jogos de aço resistente e protege a visão.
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
            <h3 className="font-bold text-[#713f12] text-lg mb-2">Dica do Especialista Para Kits Econômicos</h3>
            <p className="leading-relaxed text-sm sm:text-base text-gray-700 mb-3">
              Se você comprar uma máquina de entrada como a Nakasaki ou uma WAP 12V, nunca tente forçar parafusos longos em madeira maciça direto na segunda velocidade.
            </p>
            <p className="leading-relaxed text-sm sm:text-base text-gray-700">
              Use sempre a marcha 1 (maior torque em baixa rotação), faça um furo piloto fino com broca de madeira e use bits bem ajustados ao parafuso para poupar o motor e as baterias.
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
            Perguntas Frequentes Sobre a Parafusadeira Nakasaki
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
            Conclusão: Vale a Pena Comprar a Parafusadeira Nakasaki?
          </h2>
          <p className="text-gray-200 mb-4 leading-relaxed text-base sm:text-lg">
            A parafusadeira Nakasaki vale a pena apenas para o usuário doméstico esporádico que precisa de uma maleta completa, duas baterias e baixo investimento inicial para montagens pontuais.
          </p>
          <p className="text-gray-200 mb-4 leading-relaxed text-base sm:text-lg">
            Como a marca não oferece assistência técnica estruturada nem reposição simples de peças no Brasil, usá-la em rotina profissional ou alvenaria pesada traz risco alto de perda rápida.
          </p>
          <p className="text-gray-200 mb-6 leading-relaxed text-base sm:text-lg">
            Se você pretende usar a ferramenta com frequência ou quer suporte garantido no país, subir para a WAP BPFI 12K4, WAP BPF 12K3 ou para a linha Bosch (GSB 183-LI ou GSB 450 RE) protege melhor o seu dinheiro no médio e longo prazo.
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
