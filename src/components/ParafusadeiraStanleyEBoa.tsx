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
    id: 'stanley-scd711c1k',
    productId: 'Furadeira e Parafusadeira Stanley SCD711C1K',
    shortName: 'Stanley 20V Impacto SCD711C1K',
    category: 'Melhor 20V Versátil (50 Nm + Impacto)',
    score: '9.4',
    thumbImage:
      '/images/blog/melhores-marcas-de-furadeira/Furadeira e Parafusadeira de Impacto Stanley 20V – SCD711C1K.webp',
  },
  {
    id: 'stanley-scd711c1h',
    productId: 'Kit Parafusadeira e Furadeira 20V STANLEY SCD711C1H-BR',
    shortName: 'Kit Stanley 20V SCD711C1H-BR (119 Peças)',
    category: 'Kit Mais Completo (Caixa 19" + Acessórios)',
    score: '9.3',
    thumbImage:
      '/images/blog/melhor-furadeira-e-parafusadeira/Parafusadeira-e-Furadeira-20V-STANLEY-SCD711C1H-BR.webp',
  },
  {
    id: 'stanley-scd121s2k',
    productId: 'Furadeira e Parafusadeira Stanley SCD121S2K',
    shortName: 'Stanley 12V SCD121S2K (2 Baterias)',
    category: 'Compacta Para Móveis (1,1 kg)',
    score: '9.1',
    thumbImage:
      '/images/blog/melhor-furadeira-e-parafusadeira/Furadeira e Parafusadeira Stanley 12V com 2 Baterias – SCD121S2K.webp',
  },
];

const comparativeRows = [
  {
    model: 'Stanley SCD711C1K (20V)',
    torque: '50 Nm (com impacto)',
    chuck: '13 mm (1/2")',
    batteries: '1 bateria 20V V20 (1,5 Ah)',
    weight: '1,3 kg',
    bestUse: 'Alvenaria leve, madeira e reformas gerais',
  },
  {
    model: 'Kit Stanley SCD711C1H-BR',
    torque: '50 Nm (com impacto)',
    chuck: '13 mm (1/2")',
    batteries: '1 bateria 20V V20 + 119 peças',
    weight: '1,3 kg (máquina)',
    bestUse: 'Quem precisa de caixa completa pronta para uso',
  },
  {
    model: 'Stanley SCD121S2K (12V)',
    torque: '26 Nm (20 posições)',
    chuck: '10 mm (3/8")',
    batteries: '2 baterias 12V Íon de Lítio',
    weight: '1,1 kg',
    bestUse: 'Montagem de móveis e locais apertados',
  },
];

const crossSellProducts = {
  kitTitanio103: {
    name: 'Kit Maleta Titânio 103 Peças Bosch',
    tag: 'Brocas e Bits Extras',
    description:
      'Complemento ideal para a SCD711C1K ou SCD121S2K com brocas de vídea, aço rápido e pontas tratadas.',
    link: products['bosch-kit-maleta-titanio-103-pecas']?.link || 'https://meli.la/2enDio3',
    image: '/images/blog/1/kit brocas de titanio.webp',
  },
  kitBits25: {
    name: 'Bosch Kit Mini X-Line 25 Pontas',
    tag: 'Precisão em Móveis',
    description:
      'Pontas curtas e extensor magnético para evitar que o bit escape e danifique a cabeça do parafuso.',
    link: products['BOSCH Kit de Pontas para Parafusar Mini X-Line com 25 Peças ｜ 2 607 017 400']?.link || '#',
    image: '/images/blog/melhor-furadeira/Kit-de-Pontas-para-Parafusar-Mini-X-Line-com-25-Pecas-｜-2-607-017-400.webp',
  },
  kitEpi: {
    name: 'Óculos de Proteção Antiembaçante',
    tag: 'Segurança na Oficina',
    description:
      'Protege os olhos contra lascas de madeira, poeira de alvenaria no modo impacto e limalha metálica.',
    link: products['Óculos de proteção']?.link || 'https://meli.la/1XUZWGd',
    image: '/images/blog/1/Kit de Acessórios.webp',
  },
};

const faqItems = [
  {
    question: 'A linha Stanley 20V V20 é intercambiável com outros aparelhos da marca?',
    answer:
      'Sim, as baterias da plataforma V20 alimentam furadeiras, parafusadeiras, chaves de impacto e serras da mesma linha, reduzindo o custo caso você amplie seu kit no futuro.',
  },
  {
    question: 'A Stanley SCD711C1K consegue furar parede de alvenaria e concreto?',
    answer:
      'Por contar com função martelete (até 25.500 impactos por minuto) e mandril de 13 mm, ela perfura tijolo, bloco e reboco residencial com broca de vídea, embora para concreto estrutural diário o ideal ainda seja um martelete SDS.',
  },
  {
    question: 'Qual a vantagem real da SCD121S2K 12V sobre os modelos 20V?',
    answer:
      'Ela pesa cerca de 1,1 kg e já acompanha duas baterias com recarga próxima de 70 minutos, sendo muito mais confortável para montar armários, instalar dobradiças ou trabalhar acima da linha dos ombros.',
  },
  {
    question: 'Qual é o tempo de garantia oficial das parafusadeiras Stanley no Brasil?',
    answer:
      'Os modelos das linhas SCD e V20 contam normalmente com garantia oficial de 2 anos do fabricante e suporte compartilhado pela rede autorizada do grupo Stanley Black & Decker.',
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

export const ParafusadeiraStanleyEBoa: React.FC = () => {
  const [quizProfile, setQuizProfile] = useState<'casa' | 'obra' | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <article className="bg-white">
      {/* Hero Section */}
      <header className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blog/melhores-marcas-de-furadeira/parafusadeira-stanley-e-boa.webp"
            alt="Parafusadeira Stanley na bancada de testes"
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
            Parafusadeira Stanley é Boa em 2026?
            <span className="text-[#FFD700] block mt-2">Análise das Linhas 20V V20, 12V e Custos</span>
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
            Saber se a parafusadeira Stanley é boa passa por diferenciar suas duas principais propostas no Brasil: a linha 20V V20 com função impacto (SCD711C1K e SCD711C1H) e os modelos compactos de 12V focados em agilidade (SCD121S2K).
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Posicionada entre as marcas populares de entrada e a linha pesada da DeWalt (do mesmo grupo industrial), a Stanley entrega carcaças bem acabadas, torque consistente e dois anos de garantia sem cobrar o preço de ferramentas de canteiro pesado.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Abaixo analisamos os números reais de torque, autonomia, pontos de atenção e quando escolher cada modelo frente às opções do guia de{' '}
            <a href="/melhor-parafusadeira-20v/" className="text-[#854d0e] font-semibold hover:underline">
              melhores parafusadeiras 20V
            </a>
            .
          </p>
        </section>

        {/* Simulador Rápido Compacto */}
        <section className="my-10 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
          <h2 className="text-xl sm:text-2xl font-bold text-[#FFD700] mb-2">
            Simulador Rápido: Qual Stanley Combina com Seu Uso?
          </h2>
          <p className="text-gray-300 text-sm mb-5">
            Selecione seu cenário principal para ir direto ao modelo certo:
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
              <span>Montagem de Móveis e Uso Leve (12V)</span>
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
              <span>Alvenaria, Reforma e Oficina (20V)</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>
          </div>

          {quizProfile && (
            <div className="mt-5 p-4 bg-gray-800/80 border border-gray-700 rounded-xl text-sm text-gray-200 leading-relaxed">
              {quizProfile === 'casa' ? (
                <p>
                  Recomendação direta: vá na{' '}
                  <a href="#stanley-scd121s2k" className="text-[#FFD700] font-bold underline">
                    Stanley 12V SCD121S2K
                  </a>{' '}
                  com duas baterias e apenas 1,1 kg, garantindo conforto em armários, dobradiças e serviços rápidos sem cansar o punho.
                </p>
              ) : (
                <p>
                  Recomendação direta: escolha a{' '}
                  <a href="#stanley-scd711c1k" className="text-[#FFD700] font-bold underline">
                    Stanley 20V Impacto SCD711C1K
                  </a>{' '}
                  (ou o{' '}
                  <a href="#stanley-scd711c1h" className="text-[#FFD700] font-bold underline">
                    kit SCD711C1H-BR com 119 acessórios
                  </a>
                  ), que entregam 50 Nm, mandril de 13 mm e 25.500 IPM para madeira dura e parede.
                </p>
              )}
            </div>
          )}
        </section>

        {/* Vitrine / Tabela Resumo Mobile-First */}
        <section id="vitrine" className="mb-16 max-w-[850px] mx-auto bg-white p-3 rounded-2xl sm:p-6 border border-gray-200 shadow-sm">
          <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
            Principais Parafusadeiras Stanley Analisadas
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
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
            Comparativo Técnico Entre os Modelos Stanley
          </h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full border-collapse text-sm text-left">
              <thead className="bg-[#1a1a1a] text-white text-xs uppercase font-bold">
                <tr>
                  <th className="p-3.5">Modelo</th>
                  <th className="p-3.5">Torque</th>
                  <th className="p-3.5">Mandril</th>
                  <th className="p-3.5">Bateria / Kit</th>
                  <th className="p-3.5">Peso</th>
                  <th className="p-3.5">Uso Ideal</th>
                </tr>
              </thead>
              <tbody>
                {comparativeRows.map((row) => (
                  <tr key={row.model} className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50">
                    <th className="p-3.5 font-bold text-[#1a1a1a] whitespace-nowrap">{row.model}</th>
                    <td className="p-3.5 text-gray-700">{row.torque}</td>
                    <td className="p-3.5 text-gray-700">{row.chuck}</td>
                    <td className="p-3.5 text-gray-700">{row.batteries}</td>
                    <td className="p-3.5 text-gray-700 whitespace-nowrap">{row.weight}</td>
                    <td className="p-3.5 text-gray-700">{row.bestUse}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Reviews Detalhados */}
        <div className="space-y-16 mb-16">
          {/* Modelo 1: SCD711C1K */}
          <section id="stanley-scd711c1k" className="scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              1. Furadeira e Parafusadeira de Impacto Stanley 20V – SCD711C1K
            </h2>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhores-marcas-de-furadeira/Furadeira e Parafusadeira de Impacto Stanley 20V – SCD711C1K.webp"
                alt="Furadeira e Parafusadeira de Impacto Stanley 20V SCD711C1K com maleta"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A Stanley SCD711C1K entrega 50 Nm de torque máximo e função martelete com até 25.500 impactos por minuto, resolvendo com folga perfurações em madeira densa, chapas metálicas e alvenaria leve.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                O mandril metálico de aperto rápido de 13 mm (1/2&quot;) aceita brocas mais grossas sem exigir chave, enquanto a caixa de duas velocidades permite dosar giros baixos no parafusamento e alta rotação na furação.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Mesmo dentro da plataforma 20V, o corpo pesa cerca de 1,3 kg, traz iluminação LED na base para armários escuros, acompanha maleta plástica e conta com dois anos de garantia oficial.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                O único cuidado antes de fechar a compra é saber que esta versão vem com apenas uma bateria V20 de 1,5 Ah, exigindo planejamento de carga em serviços externos sem pausa ou aquisição posterior de bateria extra.
              </p>
            </div>

            <AffiliateCard id="Furadeira e Parafusadeira Stanley SCD711C1K" />

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h3 className="font-bold text-green-800 mb-3 flex items-center gap-2 text-base">
                  <Check size={18} /> Prós
                </h3>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Torque de 50 Nm e até 25.500 IPM para alvenaria leve</li>
                  <li>Mandril de 13 mm sem chave para brocas mais largas</li>
                  <li>Compatível com o ecossistema de baterias Stanley V20</li>
                  <li>Corpo compacto de 1,3 kg com luz LED e 2 anos de garantia</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h3 className="font-bold text-red-800 mb-3 flex items-center gap-2 text-base">
                  <X size={18} /> Contras
                </h3>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Kit de entrada inclui apenas uma bateria 1,5 Ah</li>
                  <li>Não substitui martelete dedicado em concreto pesado contínuo</li>
                </ul>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-yellow-50 p-5 rounded-xl border border-[#FFD700]/40">
                <h3 className="font-bold text-[#713f12] mb-2 text-sm uppercase">Quando vale a pena</h3>
                <p className="text-sm text-gray-800 leading-relaxed">
                  Para instaladores, marceneiros e moradores exigentes que querem potência 20V com impacto em uma máquina leve e confiável.
                </p>
              </div>
              <div className="bg-gray-100 p-5 rounded-xl border border-gray-200">
                <h3 className="font-bold text-gray-800 mb-2 text-sm uppercase">Quando evitar</h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Se você precisa trabalhar o dia inteiro longe da tomada sem pausas; nesse caso vale buscar a versão SCD711C2K com duas baterias.
                </p>
              </div>
            </div>
          </section>

          {/* Modelo 2: SCD711C1H-BR */}
          <section id="stanley-scd711c1h" className="scroll-mt-24 pt-10 border-t border-gray-100">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              2. Kit Furadeira e Parafusadeira Stanley 20V SCD711C1H-BR (119 Acessórios)
            </h2>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhor-furadeira-e-parafusadeira/Parafusadeira-e-Furadeira-20V-STANLEY-SCD711C1H-BR.webp"
                alt="Kit Furadeira e Parafusadeira 20V Stanley SCD711C1H-BR com 119 acessórios e caixa de ferramentas"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                O combo SCD711C1H-BR usa a mesma base mecânica de 20V, 50 Nm de torque, até 1.500 rpm e mandril de 13 mm com função impacto, mas aposta em uma caixa de ferramentas de 19 polegadas recheada com 119 acessórios.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Dentro da caixa você já recebe brocas para madeira, aço e alvenaria, variedade ampla de bits, soquetes e adaptadores, eliminando idas extras à loja de ferragens logo na primeira montagem.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Vale considerar que o conjunto prioriza variedade imediata com uma bateria 20V e carregador bivolt, mantendo a mesma flexibilidade de trocar a célula por outras baterias V20 caso a rotina cresça.
              </p>
            </div>

            <AffiliateCard id="Kit Parafusadeira e Furadeira 20V STANLEY SCD711C1H-BR" />

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h3 className="font-bold text-green-800 mb-3 flex items-center gap-2 text-base">
                  <Check size={18} /> Prós
                </h3>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Caixa organizadora de 19&quot; com 119 acessórios variados</li>
                  <li>Torque de 50 Nm com função impacto e mandril de 1/2&quot;</li>
                  <li>Excelente solução &quot;compre e use&quot; para quem está montando oficina</li>
                  <li>Carregador bivolt e bateria compatível com linha V20</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h3 className="font-bold text-red-800 mb-3 flex items-center gap-2 text-base">
                  <X size={18} /> Contras
                </h3>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Traz apenas uma bateria de fábrica no combo</li>
                  <li>Caixa de 19&quot; ocupa mais espaço no porta-malas que maletas compactas</li>
                </ul>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-yellow-50 p-5 rounded-xl border border-[#FFD700]/40">
                <h3 className="font-bold text-[#713f12] mb-2 text-sm uppercase">Quando vale a pena</h3>
                <p className="text-sm text-gray-800 leading-relaxed">
                  Se você ainda não tem jogo de brocas nem pontas em casa e quer resolver furos, reparos e montagens com um único investimento.
                </p>
              </div>
              <div className="bg-gray-100 p-5 rounded-xl border border-gray-200">
                <h3 className="font-bold text-gray-800 mb-2 text-sm uppercase">Quando evitar</h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Se você já possui bits e brocas profissionais de qualidade; comprar só a SCD711C1K ou versão com duas baterias sai mais enxuto.
                </p>
              </div>
            </div>
          </section>

          {/* Banner do Meio */}
          <BunnerDoMeio />

          {/* Modelo 3: SCD121S2K */}
          <section id="stanley-scd121s2k" className="scroll-mt-24 pt-10 border-t border-gray-100">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              3. Furadeira e Parafusadeira Stanley 12V com 2 Baterias – SCD121S2K
            </h2>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhor-furadeira-e-parafusadeira/Furadeira e Parafusadeira Stanley 12V com 2 Baterias – SCD121S2K.webp"
                alt="Furadeira e Parafusadeira Stanley 12V SCD121S2K com maleta e duas baterias"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="text-gray-700">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para quem monta móveis planejados ou trabalha dentro de nichos apertados, a Stanley SCD121S2K reduz o peso para apenas 1,1 kg mantendo 26 Nm de torque bem dosados em 20 posições de embreagem.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                O grande destaque frente aos kits 12V básicos é vir de fábrica com duas baterias de íons de lítio e carregamento em cerca de 70 minutos, garantindo ritmo contínuo enquanto uma célula repõe carga na bancada.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Seu mandril de aperto rápido de 10 mm (3/8&quot;) atende muito bem madeira, MDF, plástico e metais finos, lembrando apenas que o modelo não possui função impacto para concreto rígido.
              </p>
            </div>

            <AffiliateCard id="Furadeira e Parafusadeira Stanley SCD121S2K" />

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h3 className="font-bold text-green-800 mb-3 flex items-center gap-2 text-base">
                  <Check size={18} /> Prós
                </h3>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>Acompanha 2 baterias 12V com recarga aproximada de 70 minutos</li>
                  <li>Peso muito leve (1,1 kg) e ótimo equilíbrio no punho</li>
                  <li>20 ajustes de torque (até 26 Nm) evitam espanar MDF</li>
                  <li>Maleta organizada e boa durabilidade em montagens contínuas</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h3 className="font-bold text-red-800 mb-3 flex items-center gap-2 text-base">
                  <X size={18} /> Contras
                </h3>
                <ul className="space-y-2 text-red-800 text-sm">
                  <li>Não possui função impacto para furos frequentes em alvenaria</li>
                  <li>Mandril de 10 mm limita o uso de brocas estruturais mais grossas</li>
                </ul>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-yellow-50 p-5 rounded-xl border border-[#FFD700]/40">
                <h3 className="font-bold text-[#713f12] mb-2 text-sm uppercase">Quando vale a pena</h3>
                <p className="text-sm text-gray-800 leading-relaxed">
                  Excelente escolha para montadores de móveis, eletricistas e reparos residenciais sem furação em concreto, especialmente para comparar com outros modelos no guia de{' '}
                  <a href="/qual-a-melhor-parafusadeira-12v-ou-20v/" className="text-[#854d0e] font-semibold hover:underline">
                    parafusadeira 12V ou 20V
                  </a>
                  .
                </p>
              </div>
              <div className="bg-gray-100 p-5 rounded-xl border border-gray-200">
                <h3 className="font-bold text-gray-800 mb-2 text-sm uppercase">Quando evitar</h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Caso precise instalar suportes de TV e cortinas em paredes de tijolo duro ou bloco com frequência; prefira a SCD711C1K 20V.
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Cross-Sell Estratégico */}
        <section className="my-16 p-6 md:p-8 bg-gradient-to-br from-yellow-50 to-orange-50/70 rounded-2xl border-2 border-[#FFD700]/50 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <ShoppingBag className="text-[#854d0e]" />
            <h2 className="text-2xl font-bold text-[#1a1a1a]">
              Acessórios Que Extraem o Máximo da Sua Stanley
            </h2>
          </div>
          <p className="text-gray-700 mb-6 text-sm sm:text-base">
            Se você optar pelo kit padrão SCD711C1K ou pela 12V SCD121S2K, completar a caixa com brocas e bits tratados evita que a ponta espane na primeira peça rígida.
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

        {/* Análise Técnica da Marca Stanley */}
        <section className="space-y-10 text-gray-700 mb-16">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
              Sistema V20 vs Linha 12V: Qual Compensa Mais?
            </h2>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              A plataforma 20V V20 da Stanley entrega reserva de força bem superior (50 Nm), aceita brocas de até 13 mm e incorpora martelete para furos ocasionais em parede sem depender de extensão elétrica.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Já a série 12V brilha quando o operador passa horas montando painéis, nichos e portas de armário, pois o peso reduzido de 1,1 kg poupa o antebraço e cabe entre prateleiras estreitas.
            </p>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
              Ergonomia, Construção e Desempenho em Oficinas
            </h2>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Na prática de oficina — incluindo manutenção mecânica, desmontagem de tampas de proteção, painéis automotivos e dutos elétricos — o gatilho progressivo e o controle de torque evitam espanar roscas delicadas na remontagem.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Para prolongar a vida útil da máquina, ajuste sempre a embreagem conforme o material usando as orientações do guia de{' '}
              <a href="/qual-o-melhor-torque-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                torque para parafusadeira
              </a>{' '}
              e limpe as entradas de ventilação após poeira de alvenaria.
            </p>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
              Parafusadeira Comum vs Impacto e Uso Como Furadeira
            </h2>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Toda parafusadeira Stanley com mandril de aperto rápido pode atuar como furadeira em madeira, MDF, plástico e metais finos desde que você escolha a broca certa e use a velocidade alta sem excesso de pressão manual.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Quando a demanda envolve concreto rígido diário ou furos de grande diâmetro, uma furadeira ou martelete dedicado entrega rendimento maior, diferença que detalhamos em{' '}
              <a href="/qual-a-diferenca-entre-parafusadeira-e-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                diferença entre parafusadeira e furadeira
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
              Na hora de parafusar em MDF ou desmontar peças mecânicas com a linha Stanley 20V, comece nos níveis mais baixos do anel de torque e suba um ponto por vez até assentar a cabeça sem afundar o material.
            </p>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 flex items-center gap-2">
            <HelpCircle className="text-[#854d0e]" /> Perguntas Frequentes Sobre Parafusadeiras Stanley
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
            Conclusão: A Parafusadeira Stanley Vale a Pena?
          </h2>
          <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
            <p className="leading-relaxed">
              Sim: a parafusadeira Stanley entrega construção sólida, boa precisão de embreagem e dois anos de garantia oficial ocupando exatamente o meio-termo entre linhas hobby básicas e equipamentos industriais mais caros.
            </p>
            <p className="leading-relaxed">
              Para reformas, madeira dura e furos eventuais em alvenaria, a 20V SCD711C1K (ou o kit SCD711C1H-BR se você ainda precisa dos 119 acessórios) oferece ótimo custo-benefício.
            </p>
            <p className="leading-relaxed">
              Já para montadores de móveis e uso residencial ágil sem impacto, a 12V SCD121S2K com duas baterias e 1,1 kg resolve o trabalho com menos fadiga; se quiser comparar outras faixas de potência antes de decidir, veja o guia de{' '}
              <a href="/como-escolher-parafusadeira/" className="text-[#FFD700] font-semibold hover:underline">
                como escolher parafusadeira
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
