import React, { useState } from 'react';
import { products } from '../data/products';
import { AffiliateCard } from './AffiliateCard';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface BitShowcaseItem {
  id: string;
  productId: keyof typeof products;
  shortName: string;
  category: string;
  score: string;
  thumbImage: string;
}

const bitShowcaseItems: BitShowcaseItem[] = [
  {
    id: 'bosch-mini-xline-25',
    productId: 'BOSCH Kit de Pontas para Parafusar Mini X-Line com 25 Peças ｜ 2 607 017 400',
    shortName: 'Bosch Mini X-Line (25 Peças)',
    category: 'Móveis e Oficina Compacta',
    score: '9.5',
    thumbImage: '/images/blog/melhor-furadeira/Kit-de-Pontas-para-Parafusar-Mini-X-Line-com-25-Pecas-｜-2-607-017-400.webp',
  },
  {
    id: 'bosch-46-pecas',
    productId: 'BOSCH Kit de Pontas e Soquetes para Parafusar com 46 Peças ｜ 2 607 017 399',
    shortName: 'Bosch 46 Peças (Com Catraca)',
    category: 'Kit Completo + Soquetes',
    score: '9.6',
    thumbImage: '/images/blog/melhor-furadeira/Kit-de-Pontas-e-Soquetes-para-Parafusar-com-46-Pecas-｜-2-607-017-399.webp',
  },
  {
    id: 'eda-8zp-31',
    productId: 'Bits Cromo Vanádio 31 Peças ｜ 8ZP',
    shortName: 'EDA 8ZP (31 Peças Cr-V)',
    category: 'Custo-Benefício / Uso Geral',
    score: '9.0',
    thumbImage: '/images/blog/melhor-furadeira/EDA-Bits-Para-Furadeira-Cromo-Vanadio-Com-31-Pecas-Eda.webp',
  },
  {
    id: 'dewalt-dwmtcir20',
    productId: 'Jogo de 20 Pontas Para Parafusar Com Estojo DEWALT-DWMTCIR20',
    shortName: 'DeWalt DWMTCIR20 (20 Peças Impact)',
    category: 'Impacto / Alto Torque',
    score: '9.7',
    thumbImage: '/images/blog/melhor-furadeira/20-Pontas-Para-Parafusar-Com-Estojo-DEWALT-DWMTCIR20.webp',
  },
  {
    id: 'bosch-impact-control-8',
    productId: 'BOSCH Jogo de Pontas para Parafusar Impact Control 25 mm 8 Peças ｜ 2 608 522 323',
    shortName: 'Bosch Impact Control (8 Peças)',
    category: 'Chave de Impacto Pesada',
    score: '9.8',
    thumbImage: '/images/blog/melhor-furadeira/Jogo-de-Pontas-para-Parafusar-Impact-Control-25-mm-8-Pecas-｜-2-608-522-323.webp',
  },
  {
    id: 'dewalt-dw2163',
    productId: 'DEWALT Jogo 37 Peças para Parafusar com Estojo ｜ DW2163',
    shortName: 'DeWalt DW2163 (37 Peças Modular)',
    category: 'Marcenaria e Manutenção',
    score: '9.5',
    thumbImage: '/images/blog/melhor-furadeira/Jogo-37-Pecas-para-Parafusar-com-Estojo-｜-DW2163.webp',
  },
  {
    id: 'vonder-impacto-s2-9',
    productId: 'Jogo de Bits/Ponteiras de Impacto S2 com 9 Peças ｜ 35.38.009.000 VONDER',
    shortName: 'Vonder Impacto S2 (9 Peças)',
    category: 'Aço S2 / Alto Torque',
    score: '9.4',
    thumbImage: '/images/blog/melhor-parafusadeira/Jogo 9 Peças Bits Ponteiras De Impacto Sextavado Encaixe Furadeira Parafusadeira.webp',
  },
  {
    id: 'makita-b-28606-37',
    productId: 'MAKITA Kit de Bits - Estojo com 37 Peças ｜ B-28606',
    shortName: 'Makita B-28606 (37 Peças)',
    category: 'Bricolagem e Marcenaria',
    score: '9.3',
    thumbImage: '/images/blog/melhor-parafusadeira/Jogo De Bits Com 37 Peças - B-28606.webp',
  },
  {
    id: 'mtx-113879-61',
    productId: 'Jogo de Bits de 25mm com 61 Peças MTX-113879',
    shortName: 'MTX-113879 (61 Peças Cr-V)',
    category: 'Variedade Máxima',
    score: '9.1',
    thumbImage: '/images/blog/melhor-parafusadeira/Jogo De Bits Completo De 25mm Com 61 Peças Mtx.webp',
  },
];

const comparativeBitRows = [
  {
    kit: 'Bosch Mini X-Line 25',
    pieces: '25',
    steel: 'Aço Bosch',
    impactReady: 'Não',
    extras: '16 bits 25 mm + 8 longos 50 mm + suporte magnético',
  },
  {
    kit: 'Bosch 2 607 017 399',
    pieces: '46',
    steel: 'Aço tratado termicamente',
    impactReady: 'Não',
    extras: '32 pontas + 12 soquetes + chave manual com catraca',
  },
  {
    kit: 'EDA 8ZP',
    pieces: '31',
    steel: 'Cromo-Vanádio (Cr-V)',
    impactReady: 'Não',
    extras: 'Estojo plástico compacto + engate rápido',
  },
  {
    kit: 'DeWalt DWMTCIR20',
    pieces: '20',
    steel: 'Liga Impact Ready',
    impactReady: 'Sim',
    extras: 'Estojo magnético + extensão Pivot Holder + 2 brocas + 3 soquetes',
  },
  {
    kit: 'Bosch Impact Control 8',
    pieces: '8',
    steel: 'Alta resistência',
    impactReady: 'Sim',
    extras: '3 unidades PH2 + alta durabilidade sob alto torque',
  },
  {
    kit: 'DeWalt DW2163',
    pieces: '37',
    steel: 'Aço tratado termicamente',
    impactReady: 'Não',
    extras: 'Bits duplos + soquetes magnéticos + extensão + guia magnética',
  },
  {
    kit: 'Vonder 35.38.009.000',
    pieces: '9',
    steel: 'Aço S2 fosfatizado',
    impactReady: 'Sim',
    extras: 'Phillips + Torx + soquete magnético 1/4" + suporte',
  },
  {
    kit: 'Makita B-28606',
    pieces: '37',
    steel: 'Aço',
    impactReady: 'Não',
    extras: '36 ponteiras (11 Torx e 7 Torx c/ furo) + fixador magnético 60 mm',
  },
  {
    kit: 'MTX-113879',
    pieces: '61',
    steel: 'Cromo-Vanádio (Cr-V)',
    impactReady: 'Não',
    extras: '60 pontas 25 mm (inclui guia e Spanner) + adaptador magnético',
  },
];

const faqItems = [
  {
    question: 'Qual o bit mais resistente para parafusadeira?',
    paragraphs: [
      'Os bits mais resistentes são os fabricados em aço S2, especialmente os desenvolvidos para linhas de impacto.',
      'Esse material recebe tratamento térmico para suportar alto torque sem torcer ou quebrar durante o aperto.',
      'Na prática, duram muito mais do que pontas comuns de aço cromo-vanádio.',
    ],
  },
  {
    question: 'Qual a melhor potência para parafusadeira ao usar bits?',
    paragraphs: [
      'Para uso doméstico e montagem de móveis, parafusadeiras de 12V com bom controle de torque já atendem perfeitamente.',
      'Em trabalhos pesados ou profissionais, modelos de 18V ou 20V entregam muito mais força.',
      'Nesse caso, use sempre bits de impacto para aguentar o tranco.',
    ],
  },
  {
    question: 'Quais tipos e tamanhos de bits são essenciais em um jogo?',
    paragraphs: [
      'Um bom kit precisa ter pontas Phillips (especialmente PH2), fenda, Torx e Allen nas medidas mais comuns.',
      'Ter unidades extras da PH2 faz muita diferença na rotina.',
      'Também vale contar com bits curtos de 25 mm, longos de 50 mm e um extensor magnético.',
    ],
  },
  {
    question: 'Como evitar que o parafuso espane em furadeiras e parafusadeiras fortes?',
    paragraphs: [
      'Escolha sempre a medida exata da ponteira para que não haja folga no encaixe do parafuso.',
      'Mantenha a ferramenta bem alinhada, pressione com firmeza e comece em velocidade baixa.',
      'Além disso, ajuste corretamente a embreagem de torque para evitar força excessiva.',
    ],
  },
  {
    question: 'Como conservar os bits em bom estado por mais tempo?',
    paragraphs: [
      'Limpe as ponteiras com um pano seco após o uso para remover poeira, serragem e umidade.',
      'Guarde todas as peças organizadas no estojo, evitando contato com água e ferrugem.',
      'Por fim, nunca force um bit desgastado ou de medida errada no parafuso.',
    ],
  },
];

const CheckIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const XIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const ChevronDownIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const WrenchIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  </svg>
);

const AlertTriangleIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const LightbulbIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M9 18h6" />
    <path d="M10 22h4" />
    <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
  </svg>
);

interface BitReviewBlockProps {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
  pros: string[];
  cons: string[];
  productId: keyof typeof products;
}

const BitReviewBlock: React.FC<BitReviewBlockProps> = ({
  id,
  title,
  image,
  imageAlt,
  paragraphs,
  pros,
  cons,
  productId,
}) => (
  <div id={id} className="mb-16 scroll-mt-24">
    <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">{title}</h3>
    <div className="bg-white rounded-xl p-6 mb-6 flex justify-center border border-gray-200 shadow-sm">
      <img
        src={image}
        alt={imageAlt}
        width={800}
        height={533}
        className="max-h-72 object-contain mix-blend-multiply w-auto"
        loading="lazy"
      />
    </div>

    <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
      {paragraphs.map((p, idx) => (
        <p key={idx} className="leading-relaxed">
          {p}
        </p>
      ))}
    </div>

    <div className="grid md:grid-cols-2 gap-6 mb-6">
      <div className="bg-green-50/70 p-6 rounded-xl border border-green-200">
        <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2 text-base">
          <CheckIcon className="w-5 h-5 text-green-700 shrink-0" /> Prós
        </h4>
        <ul className="space-y-2 text-green-900 text-sm sm:text-base">
          {pros.map((pro, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="text-green-700 font-bold" aria-hidden="true">•</span>
              <span>{pro}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-red-50/70 p-6 rounded-xl border border-red-200">
        <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
          <XIcon className="w-5 h-5 text-red-700 shrink-0" /> Contras
        </h4>
        <ul className="space-y-2 text-red-900 text-sm sm:text-base">
          {cons.map((con, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="text-red-700 font-bold" aria-hidden="true">•</span>
              <span>{con}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>

    <AffiliateCard id={productId} />
  </div>
);

export const MelhorBitsParaParafusadeira: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <div className="flex-grow">
        {/* Hero */}
        <section className="relative bg-[#1a1a1a] text-white py-16 md:py-24 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira/melhor-bits-para-parafusadeira.webp"
            alt="Jogos de bits para parafusadeira organizados em bancada"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Guia Prático de Acessórios
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight tracking-tight text-white">
              Melhor Bits para Parafusadeira: Top 9 Jogos (2027)
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Comparamos nove jogos de Bosch, EDA, DeWalt, Vonder, Makita e MTX por tipo de aço, encaixe e resistência ao impacto.
            </p>
            <div className="inline-flex items-center justify-center gap-3 bg-white/10 border border-white/15 px-4 py-2 rounded-full">
              <a
                href="/author/andre-carvalho/"
                className="inline-flex items-center gap-2.5 text-sm font-semibold text-white hover:text-[#FFD700] transition-colors"
              >
                <img
                  src="/images/autores/andre-carvalho-thumb.webp"
                  alt=""
                  aria-hidden="true"
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full object-cover border border-[#FFD700]/60"
                />
                <span>Por André Carvalho</span>
              </a>
            </div>
          </div>
        </section>

        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Introdução direta */}
          <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-12">
            <p className="leading-relaxed">
              Escolher os melhores bits para parafusadeira é o segredo para trabalhar rápido e sem espanar parafusos.
            </p>
            <p className="leading-relaxed">
              Quem usa parafusadeira no dia a dia sabe que uma ponteira ruim estraga o serviço, desperdiça material e ainda pode danificar o{' '}
              <a href="/qual-melhor-mandril-para-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                mandril
              </a>
              .
            </p>
            <p className="leading-relaxed">
              Na prática, não basta comprar o estojo com mais peças, mas sim avaliar o tipo de aço, o encaixe e a resistência ao impacto.
            </p>
            <p className="leading-relaxed">
              Neste guia completo, reuni os melhores jogos de bits, passando por opções de entrada até kits profissionais de alta durabilidade.
            </p>
            <p className="leading-relaxed">
              Assim, você garante precisão, firmeza e ótimo custo-benefício em qualquer montagem, instalação ou manutenção na sua bancada.
            </p>
          </div>

          {/* Vitrine 3 Colunas Mobile */}
          <div className="mb-14 max-w-[850px] mx-auto bg-white p-3 rounded-2xl sm:p-6 border border-gray-200 shadow-sm">
            <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
              Resumo Rápido: 9 Jogos de Bits Analisados
            </h2>
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold border-b border-gray-200">
                  <tr>
                    <th className="p-3 text-center w-[70px] sm:w-[90px]">Foto</th>
                    <th className="p-3 text-left">Modelo / Kit</th>
                    <th className="p-3 text-left hidden md:table-cell">Perfil Indicado</th>
                    <th className="p-3 text-center hidden sm:table-cell">Nota</th>
                    <th className="p-3 text-center w-[100px] sm:w-[150px]">Ação</th>
                  </tr>
                </thead>
                <tbody>
                  {bitShowcaseItems.map((item) => {
                    const prod = products[item.productId];
                    const displayName = prod?.name || item.shortName;
                    const affiliateUrl = prod?.link || '#';
                    return (
                      <tr
                        key={item.id}
                        className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50/80 transition-colors"
                      >
                        <td className="p-2 align-middle text-center">
                          <div className="w-[45px] h-[45px] sm:w-[60px] sm:h-[60px] border border-gray-200 rounded flex items-center justify-center p-0.5 bg-white mx-auto">
                            <img
                              src={item.thumbImage}
                              alt={displayName}
                              title={displayName}
                              width={60}
                              height={60}
                              loading="lazy"
                              className="w-full h-full object-contain mix-blend-multiply"
                            />
                          </div>
                        </td>
                        <td className="p-2 align-middle text-left">
                          <a
                            href={`#${item.id}`}
                            className="text-sm sm:text-base font-bold text-[#1a1a1a] hover:text-[#854d0e] hover:underline leading-tight block"
                          >
                            {item.shortName}
                          </a>
                          <div className="text-[11px] text-gray-600 mt-1 md:hidden">{item.category}</div>
                          <div className="text-[11px] font-bold text-[#854d0e] mt-0.5 sm:hidden">
                            Nota: {item.score} / 10
                          </div>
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
          </div>

          {/* O que são bits */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">O Que São Bits para Parafusadeira?</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-8">
              <p className="leading-relaxed">
                Os{' '}
                <a href="/o-que-e-bits-de-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  bits para parafusadeira
                </a>
                , também chamados de ponteiras, são os acessórios metálicos encaixados na ponta da ferramenta para apertar ou soltar parafusos.
              </p>
              <p className="leading-relaxed">
                Na prática, eles fazem o papel da ponta de uma chave manual, mas aproveitando o torque e a velocidade do motor elétrico.
              </p>
              <p className="leading-relaxed">
                A grande vantagem está no encaixe sextavado padrão de 1/4&quot;, que permite alternar rapidamente entre pontas Phillips, fenda, Torx ou Allen.
              </p>
              <p className="leading-relaxed">
                Eles podem ser usados direto no mandril, em extensores magnéticos ou até em cabos manuais para reparos rápidos.
              </p>
              <p className="leading-relaxed">
                Fabricados em aços resistentes, evitam que a cabeça do parafuso espane durante o aperto.
              </p>
              <p className="leading-relaxed">
                Por isso, investir em ponteiras de qualidade é tão importante quanto ter uma boa parafusadeira na bancada.
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-[#1a1a1a] text-white text-xs uppercase">
                  <tr>
                    <th className="p-3 font-bold">Kit</th>
                    <th className="p-3 font-bold">Peças</th>
                    <th className="p-3 font-bold">Liga / Material</th>
                    <th className="p-3 font-bold">Impacto</th>
                    <th className="p-3 font-bold">Diferenciais</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  {comparativeBitRows.map((row) => (
                    <tr key={row.kit} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#1a1a1a] whitespace-nowrap">{row.kit}</td>
                      <td className="p-3 whitespace-nowrap">{row.pieces}</td>
                      <td className="p-3">{row.steel}</td>
                      <td className="p-3 font-semibold text-[#854d0e] whitespace-nowrap">{row.impactReady}</td>
                      <td className="p-3">{row.extras}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Quais os tipos de bits */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">Quais os tipos de bits para parafusadeira?</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-8">
              <p className="leading-relaxed">
                Conhecer os diferentes tipos de bits para parafusadeira evita que você force o encaixe errado e acabe destruindo a cabeça do parafuso.
              </p>
              <p className="leading-relaxed">
                No mercado, as ponteiras variam não apenas no formato da ponta, mas também no comprimento, na magnetização e na resistência do aço.
              </p>
              <p className="leading-relaxed">
                Cada modelo resolve uma necessidade específica, desde alcançar cantos apertados até suportar o torque de montagens pesadas.
              </p>
              <p className="leading-relaxed">
                A seguir, detalho os principais tipos que fazem diferença real na prática.
              </p>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-[#1a1a1a] mb-3">Bit longo para parafusadeira</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    O bit longo, geralmente encontrado em comprimentos de 50 mm, 75 mm ou até 150 mm, é indispensável para alcançar parafusos em locais profundos ou estreitos.
                  </p>
                  <p className="leading-relaxed">
                    Diferente das ponteiras curtas de 25 mm, ele dispensa o uso de extensor em muitas situações, oferecendo mais firmeza e menos folga no giro.
                  </p>
                  <p className="leading-relaxed">
                    Na prática, é ideal para montagem de móveis, instalações elétricas e manutenções onde o mandril não consegue entrar.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-[#1a1a1a] mb-3">Bit magnético</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    O bit magnético facilita muito a rotina na bancada porque segura o parafuso na ponta da ferramenta antes mesmo de encostar na madeira ou na parede.
                  </p>
                  <p className="leading-relaxed">
                    Isso permite trabalhar com apenas uma mão livre, trazendo agilidade e segurança em instalações no alto ou em cantos apertados.
                  </p>
                  <p className="leading-relaxed">
                    Além de evitar que parafusos caiam e se percam durante o serviço, o magnetismo ajuda a manter o alinhamento perfeito no início do aperto.
                  </p>
                  <p className="leading-relaxed">
                    Mesmo usando ponteiras comuns, você consegue esse benefício com um bom extensor imantado.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-[#1a1a1a] mb-3">Bit Allen</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    O bit Allen, também conhecido como ponta hexagonal, é essencial para apertar parafusos com encaixe sextavado interno.
                  </p>
                  <p className="leading-relaxed">
                    Na prática, ele substitui a tradicional chave L, trazendo muito mais agilidade e precisão na montagem de móveis planejados, bicicletas e estruturas metálicas.
                  </p>
                  <p className="leading-relaxed">
                    Disponível em medidas métricas e em polegadas, garante encaixe firme quando escolhido no tamanho exato, evitando folgas e desgaste prematuro.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-[#1a1a1a] mb-3">Bit Phillips, fenda e torx</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Esses são os três perfis de pontas mais utilizados em qualquer rotina de montagem ou manutenção.
                  </p>
                  <p className="leading-relaxed">
                    O{' '}
                    <a href="/como-saber-qual-bit-usar-para-cada-parafuso/" className="text-[#854d0e] font-semibold hover:underline">
                      bit Phillips
                    </a>{' '}
                    tem formato em cruz e é o mais comum no dia a dia, especialmente na medida PH2 para madeira, drywall e reparos gerais.
                  </p>
                  <p className="leading-relaxed">
                    Já o bit de fenda possui ponta reta simples, sendo muito presente em tomadas, interruptores e ferragens tradicionais, exigindo atenção extra para não escapar durante o giro.
                  </p>
                  <p className="leading-relaxed">
                    Por fim, o bit Torx traz um formato estrelado de seis pontas que distribui melhor o torque e evita que a ponteira espane o parafuso.
                  </p>
                  <p className="leading-relaxed">
                    Na prática, o Torx é imbatível em marcenaria pesada, estruturas metálicas e manutenções automotivas.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-[#1a1a1a] mb-3">Extensor de bits para parafusadeira</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    O extensor de bits é o acessório que aumenta o alcance da parafusadeira em locais estreitos, cantos fechados e furos profundos.
                  </p>
                  <p className="leading-relaxed">
                    Na prática, ele funciona como um prolongador entre o mandril e as ponteiras curtas de 25 mm, agilizando muito a troca rápida de bits.
                  </p>
                  <p className="leading-relaxed">
                    A maioria dos modelos conta com ponta magnética ou trava mecânica, mantendo o conjunto firme durante o giro.
                  </p>
                  <p className="leading-relaxed">
                    Existem ainda versões flexíveis, perfeitas para contornar obstáculos em montagens difíceis.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Análises individuais dos 9 kits */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-8">Análise dos 9 Jogos de Bits</h2>

            <BitReviewBlock
              id="bosch-mini-xline-25"
              title="1. Bosch Kit Mini X-Line 25 Peças (2 607 017 400)"
              image="/images/blog/melhor-furadeira/Kit-de-Pontas-para-Parafusar-Mini-X-Line-com-25-Pecas-｜-2-607-017-400.webp"
              imageAlt="Bosch Kit Mini X-Line 25 Peças"
              productId="BOSCH Kit de Pontas para Parafusar Mini X-Line com 25 Peças ｜ 2 607 017 400"
              paragraphs={[
                'O Bosch Kit Mini X-Line com 25 peças é uma excelente escolha para quem busca organização e precisão em reparos e montagens.',
                'O conjunto traz 24 ponteiras em aço e um suporte universal magnético que garante encaixe firme na parafusadeira.',
                'São 16 bits de 25 mm nos formatos Phillips, Pozidriv, fenda, hexagonal e Torx, além de 8 pontas longas de 50 mm para locais mais profundos.',
                'Seu design reduz o desgaste dos parafusos em trabalhos com madeira, metal e alvenaria.',
                'A caixa organizadora com gancho e visor transparente facilita muito o transporte e a visualização das peças no dia a dia.',
              ]}
              pros={[
                'Ótima variedade de perfis (Phillips, Pozidriv, fenda, hexagonal e Torx)',
                'Inclui 8 pontas longas de 50 mm além das 16 de 25 mm',
                'Acompanha suporte universal magnético',
                'Estojo compacto com visor transparente e gancho',
              ]}
              cons={[
                'Não é voltado para uso em parafusadeiras de impacto de alto torque',
                'Não acompanha soquetes sextavados',
              ]}
            />

            <BitReviewBlock
              id="bosch-46-pecas"
              title="2. Bosch Kit de Pontas e Soquetes 46 Peças (2 607 017 399)"
              image="/images/blog/melhor-furadeira/Kit-de-Pontas-e-Soquetes-para-Parafusar-com-46-Pecas-｜-2-607-017-399.webp"
              imageAlt="Bosch Kit de Pontas e Soquetes com 46 Peças"
              productId="BOSCH Kit de Pontas e Soquetes para Parafusar com 46 Peças ｜ 2 607 017 399"
              paragraphs={[
                'O Kit Bosch Extra Hard de 46 peças é uma solução super versátil para quem precisa de bits e soquetes no mesmo estojo.',
                'Fabricadas em aço com tratamento térmico, as ponteiras entregam ótima resistência e durabilidade em diferentes serviços de fixação.',
                'O conjunto conta com 32 pontas de 25 mm nos perfis Phillips, Pozidriv, fenda, hexagonal e Torx, além de 12 soquetes de 3/16" a 13 mm.',
                'Com encaixe de 1/4" e 756 g, ainda traz suporte universal magnético e uma prática chave manual com catraca e porta-bits no cabo.',
              ]}
              pros={[
                'Conjunto bem completo com 32 pontas e 12 soquetes sextavados',
                'Acompanha chave manual com função catraca e porta-bits no cabo',
                'Aço com tratamento térmico que aumenta a vida útil das ponteiras',
                'Inclui suporte universal magnético com encaixe padrão de 1/4"',
              ]}
              cons={[
                'Não inclui pontas longas de 50 mm para locais mais profundos',
                'Não é indicado para parafusadeiras de impacto de alto torque',
              ]}
            />

            <BitReviewBlock
              id="eda-8zp-31"
              title="3. EDA Bits Cromo-Vanádio 31 Peças (8ZP)"
              image="/images/blog/melhor-furadeira/EDA-Bits-Para-Furadeira-Cromo-Vanadio-Com-31-Pecas-Eda.webp"
              imageAlt="Jogo de Bits Cromo Vanádio EDA 8ZP com 31 Peças"
              productId="Bits Cromo Vanádio 31 Peças ｜ 8ZP"
              paragraphs={[
                'O Jogo de Bits EDA 8ZP com 31 peças é uma opção prática e acessível para montagem de móveis e manutenções gerais.',
                'Fabricadas em aço cromo-vanádio, as ponteiras oferecem boa resistência para reparos domésticos e tarefas rotineiras.',
                'O kit reúne pontas de fenda, Phillips, Pozidriv, hexagonais e Torx, além de um engate rápido que agiliza a troca na parafusadeira.',
                'Leve, com cerca de 260 g e 21,4 cm, vem em um estojo plástico compacto que facilita a organização e o transporte.',
              ]}
              pros={[
                'Boa variedade de perfis (fenda, Phillips, Pozidriv, hexagonal e Torx)',
                'Fabricado em aço cromo-vanádio com bom custo-benefício',
                'Acompanha engate rápido para agilizar a troca de pontas',
                'Estojo plástico leve e prático para transporte',
              ]}
              cons={[
                'Aço cromo-vanádio é menos resistente que o aço S2 em uso pesado',
                'Não inclui pontas longas de 50 mm nem soquetes',
              ]}
            />

            <BitReviewBlock
              id="dewalt-dwmtcir20"
              title="4. DeWalt Impact Ready 20 Pontas (DWMTCIR20)"
              image="/images/blog/melhor-furadeira/20-Pontas-Para-Parafusar-Com-Estojo-DEWALT-DWMTCIR20.webp"
              imageAlt="Jogo de 20 Pontas DeWalt DWMTCIR20 Impact Ready"
              productId="Jogo de 20 Pontas Para Parafusar Com Estojo DEWALT-DWMTCIR20"
              paragraphs={[
                'O Jogo de Pontas DeWalt DWMTCIR20, da linha Impact Ready, é fabricado em aço para suportar parafusadeiras e ferramentas de impacto.',
                'Com 20 peças, reúne bits Phillips, quadrados e de fenda em tamanhos de 25,4 mm e 50,8 mm.',
                'O kit ainda traz duas brocas (3,2 mm e 4,7 mm), três soquetes sextavados (1/4", 5/16" e 3/8") e extensão Pivot Holder.',
                'Pesando 600 g, vem em um prático estojo magnético que fixa em superfícies de aço para facilitar o trabalho na bancada.',
              ]}
              pros={[
                'Linha Impact Ready preparada para ferramentas de impacto',
                'Acompanha extensão Pivot Holder, brocas e três soquetes sextavados',
                'Estojo magnético que pode ser fixado em superfícies metálicas',
                'Inclui pontas curtas (25,4 mm) e longas (50,8 mm)',
              ]}
              cons={[
                'Não inclui pontas nos formatos Torx nem Allen (hexagonal)',
                'Menor quantidade total de peças em comparação a kits universais',
              ]}
            />

            <BunnerDoMeio />

            <BitReviewBlock
              id="bosch-impact-control-8"
              title="5. Bosch Impact Control 25 mm 8 Peças (2 608 522 323)"
              image="/images/blog/melhor-furadeira/Jogo-de-Pontas-para-Parafusar-Impact-Control-25-mm-8-Pecas-｜-2-608-522-323.webp"
              imageAlt="Bosch Jogo de Pontas Impact Control 8 Peças"
              productId="BOSCH Jogo de Pontas para Parafusar Impact Control 25 mm 8 Peças ｜ 2 608 522 323"
              paragraphs={[
                'O Jogo de Pontas Bosch Impact Control (2 608 522 323) foi desenvolvido para suportar ferramentas de impacto e alto torque com máxima durabilidade.',
                'Com 8 bits de 25 mm, entrega alta resistência tanto em rotinas profissionais exigentes quanto em reparos domésticos.',
                'O conjunto reúne os perfis mais usados na bancada, trazendo uma ponta Phillips PH1, três PH2, uma PH3, duas Pozidriv PZ2 e uma PZ3.',
                'É a opção certeira para apertar e soltar parafusos sob esforço pesado sem desgastar ou espanar as ponteiras.',
              ]}
              pros={[
                'Projetado especialmente para ferramentas de impacto e alto torque',
                'Traz três unidades da ponta PH2, a mais utilizada no dia a dia',
                'Alta durabilidade para aplicações profissionais e domésticas exigentes',
                'Padrão compacto de 25 mm fácil de guardar ou repor em estojos',
              ]}
              cons={[
                'Não inclui pontas de fenda, Torx ou Allen (hexagonal)',
                'Não acompanha suporte magnético nem pontas longas de 50 mm',
              ]}
            />

            <BitReviewBlock
              id="dewalt-dw2163"
              title="6. DeWalt Jogo 37 Peças com Estojo Modular (DW2163)"
              image="/images/blog/melhor-furadeira/Jogo-37-Pecas-para-Parafusar-com-Estojo-｜-DW2163.webp"
              imageAlt="DeWalt Jogo 37 Peças DW2163 com Estojo Modular"
              productId="DEWALT Jogo 37 Peças para Parafusar com Estojo ｜ DW2163"
              paragraphs={[
                'O Jogo de Pontas DeWalt DW2163 de 37 peças oferece ótima versatilidade para serviços de montagem, fixação, instalação e manutenção.',
                'Com encaixe hexagonal padrão de 1/4", funciona em furadeiras e parafusadeiras elétricas ou a bateria.',
                'Feito em aço com tratamento térmico, reúne pontas Phillips, fenda e quadradas, além de bits duplos, soquetes magnéticos, extensão e guia magnética.',
                'Pesando 500 g, traz estojo rígido modular com divisórias internas (19 × 11 × 4 cm) e conta com 1 ano de garantia de fábrica.',
              ]}
              pros={[
                'Aço com tratamento térmico que garante alta resistência e durabilidade',
                'Kit completo com bits duplos, soquetes magnéticos, extensão e guia magnética',
                'Estojo rígido com divisórias internas que protege e facilita o transporte',
                'Garantia de fábrica de 1 ano e encaixe universal de 1/4"',
              ]}
              cons={[
                'Não inclui pontas nos formatos Torx nem Allen (hexagonal)',
                'Não é voltado para parafusadeiras de impacto de alto torque',
              ]}
            />

            <BitReviewBlock
              id="vonder-impacto-s2-9"
              title='7. Jogo de Bits/Ponteiras de Impacto S2 com 9 Peças Encaixe Sextavado 1/4" ｜ 35.38.009.000 VONDER'
              image="/images/blog/melhor-parafusadeira/Jogo 9 Peças Bits Ponteiras De Impacto Sextavado Encaixe Furadeira Parafusadeira.webp"
              imageAlt="Jogo de Bits de Impacto S2 Vonder 9 Peças 35.38.009.000"
              productId="Jogo de Bits/Ponteiras de Impacto S2 com 9 Peças ｜ 35.38.009.000 VONDER"
              paragraphs={[
                'O Jogo de Bits de Impacto Vonder com 9 peças é fabricado em aço S2 com acabamento fosfatizado para entregar máxima resistência em trabalhos pesados.',
                'Com encaixe sextavado de 1/4" (6,35 mm) e 25 mm de comprimento, é indicado para parafusadeiras e chaves de impacto de alto torque.',
                'O kit reúne três ponteiras Phillips (PH1, PH2 e PH3), quatro Torx (T15, T20, T25 e T30), um soquete magnético de 1/4" e suporte para bits e soquete.',
              ]}
              pros={[
                'Fabricado em aço S2 com acabamento fosfatizado de alta durabilidade',
                'Projetado para parafusadeiras e chaves de impacto de alto torque',
                'Reúne as principais pontas Phillips e Torx, além de soquete magnético de 1/4"',
                'Acompanha suporte prático para bits e soquete',
              ]}
              cons={[
                'Não inclui pontas de fenda, Pozidriv ou Allen (hexagonal)',
                'Traz apenas ponteiras curtas de 25 mm, sem opções longas de 50 mm',
              ]}
            />

            <BitReviewBlock
              id="makita-b-28606-37"
              title="8. MAKITA Kit de Bits - Estojo com 37 Peças ｜ B-28606"
              image="/images/blog/melhor-parafusadeira/Jogo De Bits Com 37 Peças - B-28606.webp"
              imageAlt="MAKITA Kit de Bits Estojo com 37 Peças B-28606"
              productId="MAKITA Kit de Bits - Estojo com 37 Peças ｜ B-28606"
              paragraphs={[
                'O Jogo de Bits Makita B-28606 conta com 37 peças em aço, sendo uma excelente opção para furadeiras e parafusadeiras.',
                'O kit acompanha um fixador magnético de 60 mm e 36 ponteiras em diferentes medidas para aplicações variadas de parafusamento.',
                'Ele reúne 4 bits de fenda, 5 Phillips, 5 Pozidriv, 4 sextavados, 11 Torx e 7 Torx com furo.',
                'Com estojo plástico prático para armazenamento e transporte, atende muito bem serviços domésticos, bricolagem, marcenarias e metalúrgicas.',
              ]}
              pros={[
                'Excelente variedade com 36 ponteiras, incluindo 11 Torx e 7 Torx com furo',
                'Acompanha fixador magnético de 60 mm que agiliza o trabalho',
                'Versátil para uso doméstico, bricolagem, marcenaria e metalúrgica',
                'Estojo plástico compacto que facilita a organização e o transporte',
              ]}
              cons={[
                'Não é projetado para parafusadeiras de impacto de alto torque',
                'Não acompanha soquetes sextavados nem pontas longas de 50 mm',
              ]}
            />

            <BitReviewBlock
              id="mtx-113879-61"
              title="9. Jogo de Bits de 25mm com 61 Peças MTX-113879"
              image="/images/blog/melhor-parafusadeira/Jogo De Bits Completo De 25mm Com 61 Peças Mtx.webp"
              imageAlt="Jogo de Bits de 25mm com 61 Peças MTX-113879"
              productId="Jogo de Bits de 25mm com 61 Peças MTX-113879"
              paragraphs={[
                'O Jogo de Bits MTX-113879 com 61 peças é uma das opções mais completas para quem precisa de máxima variedade no dia a dia.',
                'O kit reúne 60 ponteiras de 25 mm fabricadas em aço cromo-vanádio e um adaptador magnético com encaixe padrão de 1/4".',
                'Compatível com furadeiras e parafusadeiras, oferece perfis de fenda, Phillips, Pozidriv, Allen, Allen com guia, Torx, Torx com guia e Spanner.',
                'Indicado para montagens, desmontagens e reparos domésticos ou profissionais, acompanha estojo plástico organizador que facilita a identificação e o transporte, contando com 3 meses de garantia de fábrica.',
              ]}
              pros={[
                'Grande variedade com 60 pontas, incluindo perfis especiais com guia e Spanner',
                'Acompanha adaptador magnético com encaixe universal de 1/4"',
                'Estojo plástico organizador que facilita o armazenamento e a identificação',
                'Versátil para montagens, manutenções e reparos diversos',
              ]}
              cons={[
                'Aço cromo-vanádio é menos indicado para ferramentas de impacto de alto torque',
                'Traz apenas pontas curtas de 25 mm e garantia de fábrica de 3 meses',
              ]}
            />
          </section>

          {/* Cross-Sell */}
          <div className="my-16 p-6 md:p-8 bg-gray-100 rounded-2xl border border-gray-200">
            <h2 className="text-2xl font-bold text-center text-[#1a1a1a] mb-3">
              Complete o Conjunto com Máquina e Brocas
            </h2>
            <p className="text-gray-700 text-center max-w-2xl mx-auto mb-8 leading-relaxed">
              Combine um bom jogo de bits com a parafusadeira na faixa de torque certa e um{' '}
              <a href="/melhor-jogo-de-brocas/" className="text-[#854d0e] font-semibold hover:underline">
                jogo de brocas mistas
              </a>{' '}
              para fazer pré-furos sem forçar as pontas.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow text-center flex flex-col items-center">
                <div className="h-24 flex items-center justify-center mb-4">
                  <img
                    src="/images/blog/melhor-parafusadeira/Bosch GSB 185-LI e Kit 300 Pecas.webp"
                    alt="Furadeira Parafusadeira Bosch GSB 185-LI"
                    width={200}
                    height={200}
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  Motor Brushless 18V
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Bosch GSB 185-LI (60 Nm)</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Força profissional para tirar máximo proveito dos kits Impact Control.
                </p>
                <a
                  href={products['parafusadeira-bosch-gsb-185-li']?.link || '#'}
                  target="_blank"
                  rel="noopener noreferrer sponsored nofollow"
                  className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-sm font-bold px-5 py-2.5 rounded-lg transition-colors mt-auto w-full"
                >
                  Ver Preço
                </a>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow text-center flex flex-col items-center">
                <div className="h-24 flex items-center justify-center mb-4">
                  <img
                    src="/images/blog/melhor-parafusadeira/Parafusadeira WAP BPF 12K3.webp"
                    alt="Parafusadeira WAP BPF 12K3 12V"
                    width={200}
                    height={200}
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  Montagens em Casa
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">WAP BPF 12K3 (12V)</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Par leve e econômico para usar com os bits Bosch Mini X-Line ou EDA.
                </p>
                <a
                  href={products['parafusadeira-wap-bpf-12k3']?.link || '#'}
                  target="_blank"
                  rel="noopener noreferrer sponsored nofollow"
                  className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-sm font-bold px-5 py-2.5 rounded-lg transition-colors mt-auto w-full"
                >
                  Ver Preço
                </a>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow text-center flex flex-col items-center">
                <div className="h-24 flex items-center justify-center mb-4">
                  <img
                    src="/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Brocas-mistas-15-psecas-Bosch.webp"
                    alt="Jogo de Brocas Mistas Bosch 15 Peças"
                    width={200}
                    height={200}
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  Pré-Furo Sem Tranco
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Jogo de Brocas Mistas 15 Peças</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Evita quebrar bits fazendo pré-furos limpos em madeiras duras.
                </p>
                <a
                  href={products['Jogo de Brocas mistas 15 peças – Bosch']?.link || '#'}
                  target="_blank"
                  rel="noopener noreferrer sponsored nofollow"
                  className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-sm font-bold px-5 py-2.5 rounded-lg transition-colors mt-auto w-full"
                >
                  Ver Preço
                </a>
              </div>
            </div>
          </div>

          {/* Guia de Compra */}
          <section className="mt-16 pt-12 border-t border-gray-200">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6">Como escolher o melhor jogo de bits?</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-8">
              <p className="leading-relaxed">
                Escolher o jogo de bits ideal vai muito além de olhar o preço ou a quantidade de pontas no estojo.
              </p>
              <p className="leading-relaxed">
                Na prática, o tipo de aço, o comprimento e os acessórios definem se a ponteira vai durar anos ou espanar rápido.
              </p>
              <p className="leading-relaxed">
                Confira a seguir os critérios essenciais para fazer um bom investimento.
              </p>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Quantidade de Peças e Variedade Real</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Nem sempre o estojo com mais peças é o melhor investimento para a sua bancada.
                  </p>
                  <p className="leading-relaxed">
                    O segredo é observar se o kit traz os perfis que você usa no dia a dia, como Phillips PH2, fenda, Torx e Allen.
                  </p>
                  <p className="leading-relaxed">
                    Ter pontas repetidas das medidas mais comuns vale mais do que acumular formatos raros.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Comprimento (25 mm vs 50 mm) e Encaixe 1/4&quot;</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Os bits de 25 mm são ideais para usar com extensor magnético, agilizando trocas rápidas.
                  </p>
                  <p className="leading-relaxed">
                    Já as ponteiras de 50 mm dispensam adaptador e alcançam locais profundos com mais firmeza.
                  </p>
                  <p className="leading-relaxed">
                    Verifique sempre o encaixe sextavado padrão de 1/4&quot;, garantindo compatibilidade total com qualquer furadeira ou parafusadeira.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Aço Cromo-Vanádio vs Aço S2 de Impacto</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    O aço cromo-vanádio atende muito bem reparos domésticos e montagens leves, oferecendo ótimo custo-benefício.
                  </p>
                  <p className="leading-relaxed">
                    Já o aço S2 passa por tratamento especial e suporta alto torque sem torcer ou quebrar.
                  </p>
                  <p className="leading-relaxed">
                    Para uso profissional ou{' '}
                    <a href="/melhor-parafusadeira-de-impacto/" className="text-[#854d0e] font-semibold hover:underline">
                      parafusadeiras de impacto
                    </a>
                    , prefira pontas em aço S2.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Extensor Imantado e Cabo Manual</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    O extensor imantado é indispensável para bits de 25 mm, segurando o parafuso com firmeza e agilizando trocas rápidas.
                  </p>
                  <p className="leading-relaxed">
                    Já o cabo manual transforma o estojo em uma chave versátil, ideal para apertos delicados ou locais onde a parafusadeira não entra.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Preço, Marcas e Manutenção Básica</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                  <p className="leading-relaxed">
                    Equilibrar preço e marca evita gastar duas vezes com ponteiras que espanam rápido.
                  </p>
                  <p className="leading-relaxed">
                    Fabricantes como Bosch, DeWalt, Makita e Vonder entregam aço mais confiável no dia a dia.
                  </p>
                  <p className="leading-relaxed">
                    Para durar mais, limpe os bits após o uso e guarde-os sempre secos.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Erros Comuns + Dica Prática do Especialista */}
          <section className="mt-14 space-y-8">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2.5">
                <AlertTriangleIcon className="w-6 h-6 text-[#854d0e] shrink-0" />
                <span>Erros Comuns que Destroem Pontas e Parafusos</span>
              </h2>
              <ul className="space-y-3 text-gray-700 text-sm sm:text-base">
                <li className="flex items-start gap-2.5">
                  <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>
                    Usar a medida errada, como encaixar um bit PH1 em um parafuso PH2, é o jeito mais rápido de espanar a cabeça e estragar a ponteira.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>
                    Outro erro frequente é operar a parafusadeira inclinada ou sem firmeza, fazendo o bit patinar durante o giro.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>
                    Além disso, usar ponteiras comuns em parafusadeiras de impacto reduz drasticamente a vida útil.
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-yellow-50 border-l-4 border-[#FFD700] rounded-r-2xl p-6 md:p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <img
                  src="/images/autores/andre-carvalho.webp"
                  alt="André Carvalho, especialista em ferramentas elétricas"
                  width={128}
                  height={128}
                  loading="lazy"
                  className="w-20 h-20 rounded-full object-cover border-2 border-[#FFD700] shrink-0"
                />
                <div className="space-y-3">
                  <h2 className="text-xl font-bold text-[#1a1a1a] flex items-center gap-2">
                    <LightbulbIcon className="w-5 h-5 text-[#854d0e] shrink-0" />
                    <span>Dica Prática do Especialista na Bancada</span>
                  </h2>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Tenha sempre duas ou três ponteiras PH2 de reserva separadas no estojo, porque essa medida responde por mais de dois terços do trabalho em madeira e drywall.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Quando sentir a primeira patinada leve na cabeça do parafuso, troque o bit na hora em vez de insistir até estragar a peça.
                  </p>
                  <p className="text-xs text-[#713f12] font-semibold">
                    Assinado por{' '}
                    <a href="/author/andre-carvalho/" className="underline hover:text-[#1a1a1a]">
                      André Carvalho
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </section>

          <BunnerDoMeio />

          {/* FAQ Acordeão */}
          <section className="my-16">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-8 text-center">Perguntas Frequentes sobre Jogos de Bits</h2>
            <div className="space-y-4">
              {faqItems.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors"
                    >
                      <span className="flex items-center gap-3 font-bold text-[#1a1a1a] text-base sm:text-lg">
                        <span className="w-7 h-7 rounded-full bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <span>{item.question}</span>
                      </span>
                      <ChevronDownIcon
                        className={`w-5 h-5 text-gray-600 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-gray-100 space-y-3 text-gray-700 leading-relaxed text-sm sm:text-base">
                        {item.paragraphs.map((p, pIdx) => (
                          <p key={pIdx} className="leading-relaxed">
                            {p}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Conclusão */}
          <section className="mt-14 bg-[#1a1a1a] text-white p-8 md:p-10 rounded-2xl shadow-lg">
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#FFD700] mb-5">
              Conclusão: Qual Jogo de Bits Escolher?
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Escolher o jogo de bits ideal depende diretamente da sua rotina e do tipo de ferramenta que você utiliza.
              </p>
              <p className="leading-relaxed">
                Para uso doméstico, montagens de móveis e reparos variados, kits completos como o Bosch Mini X-Line, Bosch 46 peças, Makita 37 peças, EDA ou MTX entregam excelente versatilidade.
              </p>
              <p className="leading-relaxed">
                Já quem trabalha com parafusadeiras de impacto e alto torque deve priorizar a resistência das linhas DeWalt Impact Ready, Bosch Impact Control ou Vonder S2.
              </p>
              <p className="leading-relaxed">
                Avalie suas medidas mais usadas, invista em bom aço e garanta serviços mais rápidos, precisos e sem parafusos espanados.
              </p>
            </div>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
