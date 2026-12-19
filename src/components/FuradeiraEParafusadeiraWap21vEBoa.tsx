import React, { useState } from 'react';
import { products } from '../data/products';
import { AffiliateCard } from './AffiliateCard';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface Wap21ShowcaseItem {
  id: string;
  productId: keyof typeof products;
  shortName: string;
  category: string;
  score: string;
  thumbImage: string;
}

const wap21ShowcaseItems: Wap21ShowcaseItem[] = [
  {
    id: 'wap-k21-id01',
    productId: 'WAP Parafusadeira e Furadeira de Impacto 1/2″ 21V K21-ID01',
    shortName: 'WAP K21-ID01 (60 Nm 1/2")',
    category: 'Versátil para Casa e Reformas',
    score: '9.2',
    thumbImage: '/images/blog/melhor-parafusadeira/WAP K21 ID01.webp',
  },
  {
    id: 'wap-kit-k21-kt01',
    productId: 'WAP Kit Parafusadeira e Furadeira + Chave de Impacto à Bateria 1/2″ 21V K21-KT01',
    shortName: 'WAP Kit K21-KT01 (Combo + 350 Nm)',
    category: 'Furadeira + Chave de Impacto',
    score: '9.4',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/WAP-Kit-Parafusadeira-e-Furadeira.webp',
  },
];

const wap21ComparisonRows = [
  {
    model: 'WAP K21-ID01',
    tools: '1 parafusadeira/furadeira de impacto',
    torque: '60 Nm (20 níveis)',
    chuck: '13 mm (1/2")',
    drilling: '35 mm madeira / 10 mm aço / 10 mm concreto',
    battery: '1x 21V 2,0 Ah (recarga até 5h)',
  },
  {
    model: 'WAP Kit K21-KT01',
    tools: 'Furadeira ID03 + Chave de impacto CH01',
    torque: '60 Nm (furadeira) + 350 Nm (chave)',
    chuck: '13 mm + quadrado 1/2" com 4 soquetes',
    drilling: '35 mm madeira / 13 mm concreto / 10 mm aço',
    battery: 'Sistema modular K21 21V (1 bateria no kit)',
  },
];

const faqItems = [
  {
    question: 'A bateria da linha WAP K21 serve em outras ferramentas da mesma série?',
    paragraphs: [
      'Sim, a bateria de 21V da linha K21 é intercambiável entre os modelos compatíveis da própria família, como K21-ID01, K21-ID03 e a chave de impacto CH01.',
      'Isso permite ampliar a oficina comprando máquinas avulsas depois sem repetir carregadores no armário.',
    ],
  },
  {
    question: 'A WAP 21V fura parede de concreto e tijolo?',
    paragraphs: [
      'Sim, os modelos K21 com modo impacto perfuram tijolo baiano, bloco cerâmico e reboco comum com brocas de vídea de até 10 mm ou 13 mm.',
      'Em concreto vibrado de viga estrutural ou laje muito dura, o impacto mecânico vibra bastante e exige pausas para não esquentar o motor.',
    ],
  },
  {
    question: 'Quanto tempo leva para carregar a bateria de 21V da WAP?',
    paragraphs: [
      'Com o carregador padrão bivolt incluído nos kits básicos, uma recarga completa leva até cinco horas.',
      'Para quem trabalha em sequência por várias horas seguidas, vale manter uma bateria extra de reserva ou investir no carregador rápido compatível.',
    ],
  },
  {
    question: 'Qual escolher: K21-ID01 avulsa ou o combo K21-KT01?',
    paragraphs: [
      'Escolha a K21-ID01 se você quer apenas furar paredes comuns, montar móveis e trabalhar com parafusos de marcenaria leve.',
      'Opte pelo combo K21-KT01 quando também precisar soltar porcas travadas, rodas de carro ou apertar parafusos sextavados pesados com a chave de impacto de 350 Nm.',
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

export const FuradeiraEParafusadeiraWap21vEBoa: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <div className="flex-grow">
        {/* Hero */}
        <section className="relative bg-[#1a1a1a] text-white py-16 md:py-24 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira-e-parafusadeira/furadeira-e-parafusadeira-wap-21v-e-boa_.webp"
            alt="Furadeira e Parafusadeira WAP 21V sobre bancada de testes"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Teste Prático da Linha K21 21V
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight tracking-tight text-white">
              Furadeira e Parafusadeira WAP 21V é Boa? Teste da K21-ID01 e Kit K21-KT01
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Colocamos os 60 Nm da K21-ID01 e o combo K21-KT01 em madeira, aço e alvenaria para mostrar onde a linha 21V entrega força e onde pede pausa.
            </p>
            <div className="inline-flex items-center justify-center gap-3 bg-white/10 border border-white/15 px-4 py-2 rounded-full">
              <a
                href="/author/severino-torquato/"
                className="inline-flex items-center gap-2.5 text-sm font-semibold text-white hover:text-[#FFD700] transition-colors"
              >
                <img
                  src="/images/autores/severino-torquato.webp"
                  alt=""
                  aria-hidden="true"
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full object-cover border border-[#FFD700]/60"
                />
                <span>Por Severino Torquato</span>
              </a>
            </div>
          </div>
        </section>

        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Introdução direta */}
          <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-12">
            <p className="leading-relaxed">
              Quando um modelo básico de 12V trava ao puxar parafusos longos em madeira dura ou falha ao abrir bucha de 8 mm na parede, subir para a faixa sem fio de 21V resolve a falta de fôlego sem puxar extensão.
            </p>
            <p className="leading-relaxed">
              Avaliar se a furadeira e parafusadeira WAP 21V é boa passa por comparar a versão unitária K21-ID01 de 60 Nm com o combo K21-KT01 que soma chave de impacto de 350 Nm.
            </p>
            <p className="leading-relaxed">
              Se você também compara modelos de entrada da marca ou busca regras para acertar no torque, confira nosso review completo da{' '}
              <a href="/parafusadeira-wap-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                linha WAP 12V e com fio
              </a>{' '}
              e nosso guia de{' '}
              <a href="/como-escolher-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                como escolher parafusadeira
              </a>
              .
            </p>
          </div>

          {/* Vitrine 3 Colunas Mobile */}
          <div className="mb-14 max-w-[850px] mx-auto bg-white p-3 rounded-2xl sm:p-6 border border-gray-200 shadow-sm">
            <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
              Principais Parafusadeiras WAP 21V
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
                  {wap21ShowcaseItems.map((item) => {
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

          {/* Ficha Comparativa K21 (Information Gain) */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">K21-ID01 vs Kit K21-KT01: Diferenças Práticas</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
              <p className="leading-relaxed">
                A família K21 compartilha a mesma bateria modular de 21V para facilitar a troca entre ferramentas sem aumentar a quantidade de carregadores.
              </p>
              <p className="leading-relaxed">
                A tabela abaixo compara diretamente a furadeira avulsa e o kit duplo para você decidir conforme o peso do serviço.
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-[#1a1a1a] text-white text-xs uppercase">
                  <tr>
                    <th className="p-3 font-bold">Opção</th>
                    <th className="p-3 font-bold">Conteúdo</th>
                    <th className="p-3 font-bold">Torque</th>
                    <th className="p-3 font-bold">Encaixe / Mandril</th>
                    <th className="p-3 font-bold">Perfuração Máx.</th>
                    <th className="p-3 font-bold">Bateria</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  {wap21ComparisonRows.map((row) => (
                    <tr key={row.model} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#1a1a1a] whitespace-nowrap">{row.model}</td>
                      <td className="p-3">{row.tools}</td>
                      <td className="p-3 font-semibold text-[#854d0e]">{row.torque}</td>
                      <td className="p-3">{row.chuck}</td>
                      <td className="p-3">{row.drilling}</td>
                      <td className="p-3">{row.battery}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Onde foi útil */}
          <section className="mb-14">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">Em Quais Ocasiões a WAP 21V Foi Muito Útil</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Em montagens de móveis de MDF, os 20 níveis de controle de torque evitam que o parafuso atravesse a chapa fina ou rache o revestimento.
              </p>
              <p className="leading-relaxed">
                Para instalar cortinas, prateleiras e suportes em lugares sem tomada por perto, a falta de cabo acelera o serviço em cantos apertados e escadas.
              </p>
              <p className="leading-relaxed">
                Em madeiras mais firmes e paredes de tijolo ou bloco cerâmico, o torque de 60 Nm somado à função impacto mantém furos estáveis sem travar o eixo.
              </p>
            </div>
          </section>

          {/* Produto 1: K21-ID01 */}
          <section id="wap-k21-id01" className="mb-14 scroll-mt-24">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              1. WAP Parafusadeira e Furadeira de Impacto 1/2&quot; 21V K21-ID01
            </h2>
            <div className="bg-white rounded-xl p-6 mb-6 flex justify-center border border-gray-200 shadow-sm">
              <img
                src="/images/blog/melhor-parafusadeira/WAP K21 ID01.webp"
                alt="WAP Parafusadeira e Furadeira de Impacto 21V K21-ID01"
                width={800}
                height={533}
                className="max-h-72 object-contain mix-blend-multiply w-auto"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
              <p className="leading-relaxed">
                A linha K21-ID01 (e sua evolução K21-ID03) reúne mandril de 13 mm e torque de 60 Nm em um corpo de 21V pensado para ir além das máquinas básicas de entrada.
              </p>
              <p className="leading-relaxed">
                Com 20 níveis de torque, duas velocidades mecânicas e modo impacto, ela fura até 35 mm em madeira, 10 mm em aço e 10 mm em alvenaria comum.
              </p>
              <p className="leading-relaxed">
                A bateria de 2,0 Ah faz parte do sistema intercambiável K21 e traz indicador LED de nível na carcaça para evitar surpresas no meio da tarefa.
              </p>
              <p className="leading-relaxed">
                O principal ponto de atenção está no motor com escovas de carvão e no ciclo de carregamento que pode levar até cinco horas no carregador padrão.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-green-50/70 p-6 rounded-xl border border-green-200">
                <h3 className="font-bold text-green-900 mb-3 flex items-center gap-2 text-base">
                  <CheckIcon className="w-5 h-5 text-green-700 shrink-0" /> Prós
                </h3>
                <ul className="space-y-2 text-green-900 text-sm sm:text-base">
                  <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Torque de 60 Nm bem acima de máquinas de 12V</span></li>
                  <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Mandril de 13 mm (1/2&quot;) aceita brocas mais largas</span></li>
                  <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Bateria intercambiável 2,0 Ah com indicador em LED</span></li>
                  <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Controle em 20 níveis de torque e 2 marchas</span></li>
                </ul>
              </div>
              <div className="bg-red-50/70 p-6 rounded-xl border border-red-200">
                <h3 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
                  <XIcon className="w-5 h-5 text-red-700 shrink-0" /> Contras
                </h3>
                <ul className="space-y-2 text-red-900 text-sm sm:text-base">
                  <li className="flex items-start gap-2"><span className="text-red-700 font-bold" aria-hidden="true">•</span><span>Recarga demorada de até 5 horas no carregador padrão</span></li>
                  <li className="flex items-start gap-2"><span className="text-red-700 font-bold" aria-hidden="true">•</span><span>Motor com escovas pede pausas em carga contínua pesada</span></li>
                </ul>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-yellow-50/70 border border-[#FFD700]/60 rounded-xl p-4">
                <h3 className="font-bold text-[#713f12] text-sm uppercase tracking-wide mb-1.5">Quando Vale a Pena</h3>
                <p className="text-gray-800 text-sm leading-relaxed">
                  Para reformas domésticas, instalação de móveis e trabalhos ocasionais que pedem mandril de 1/2 polegada sem pagar preço industrial.
                </p>
              </div>
              <div className="bg-gray-100 border border-gray-200 rounded-xl p-4">
                <h3 className="font-bold text-[#1a1a1a] text-sm uppercase tracking-wide mb-1.5">Quando Evitar</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Se você trabalha oito horas por dia furando vigas de concreto ou depende de recarga rápida em 40 minutos.
                </p>
              </div>
            </div>

            <AffiliateCard id="WAP Parafusadeira e Furadeira de Impacto 1/2″ 21V K21-ID01" />
          </section>

          <BunnerDoMeio />

          {/* Produto 2: Kit K21-KT01 */}
          <section id="wap-kit-k21-kt01" className="mb-14 scroll-mt-24">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              2. WAP Kit K21-KT01 (Furadeira + Chave de Impacto 350 Nm)
            </h2>
            <div className="bg-white rounded-xl p-6 mb-6 flex justify-center border border-gray-200 shadow-sm">
              <img
                src="/images/blog/melhor-furadeira-e-parafusadeira/WAP-Kit-Parafusadeira-e-Furadeira.webp"
                alt="WAP Kit K21-KT01 com Furadeira e Chave de Impacto 21V"
                width={800}
                height={533}
                className="max-h-72 object-contain mix-blend-multiply w-auto"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
              <p className="leading-relaxed">
                O combo WAP K21-KT01 junta a furadeira e parafusadeira K21 ID03 com a chave de impacto K21 CH01 dentro de uma única maleta com quatro soquetes.
              </p>
              <p className="leading-relaxed">
                Enquanto a ID03 cuida das montagens em até 20 níveis de torque e perfura até 35 mm em madeira ou 13 mm em concreto leve, a CH01 entrega 350 Nm para porcas e parafusos travados.
              </p>
              <p className="leading-relaxed">
                As duas ferramentas usam a mesma bateria 21V da linha K21, economizando tempo de troca de acessório quando você alterna entre furar e apertar estruturas maiores.
              </p>
              <p className="leading-relaxed">
                Lembre apenas de conferir quantas baterias acompanham o anúncio escolhido, pois alguns pacotes trazem apenas uma célula compartilhada e exigem planejamento da recarga.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-green-50/70 p-6 rounded-xl border border-green-200">
                <h3 className="font-bold text-green-900 mb-3 flex items-center gap-2 text-base">
                  <CheckIcon className="w-5 h-5 text-green-700 shrink-0" /> Prós
                </h3>
                <ul className="space-y-2 text-green-900 text-sm sm:text-base">
                  <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Combo completo com furadeira e chave de impacto de 350 Nm</span></li>
                  <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Bateria 21V compartilhada entre os dois equipamentos</span></li>
                  <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Maleta rígida organizada com soquetes incluídos</span></li>
                  <li className="flex items-start gap-2"><span className="text-green-700 font-bold" aria-hidden="true">•</span><span>Ótima produtividade ao evitar trocas constantes de bit por soquete</span></li>
                </ul>
              </div>
              <div className="bg-red-50/70 p-6 rounded-xl border border-red-200">
                <h3 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
                  <XIcon className="w-5 h-5 text-red-700 shrink-0" /> Contras
                </h3>
                <ul className="space-y-2 text-red-900 text-sm sm:text-base">
                  <li className="flex items-start gap-2"><span className="text-red-700 font-bold" aria-hidden="true">•</span><span>Recarga lenta e bateria única na versão básica</span></li>
                  <li className="flex items-start gap-2"><span className="text-red-700 font-bold" aria-hidden="true">•</span><span>Maleta maior ocupa mais espaço no armário ou porta-malas</span></li>
                </ul>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-yellow-50/70 border border-[#FFD700]/60 rounded-xl p-4">
                <h3 className="font-bold text-[#713f12] text-sm uppercase tracking-wide mb-1.5">Quando Vale a Pena</h3>
                <p className="text-gray-800 text-sm leading-relaxed">
                  Para quem alterna entre marcenaria, pergolados, estruturas metálicas e manutenção automotiva na garagem.
                </p>
              </div>
              <div className="bg-gray-100 border border-gray-200 rounded-xl p-4">
                <h3 className="font-bold text-[#1a1a1a] text-sm uppercase tracking-wide mb-1.5">Quando Evitar</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Se você nunca mexe com porcas sextavadas pesadas e só precisa furar parede ou montar móveis leves.
                </p>
              </div>
            </div>

            <AffiliateCard id="WAP Kit Parafusadeira e Furadeira + Chave de Impacto à Bateria 1/2″ 21V K21-KT01" />
          </section>

          {/* Cross-Sell */}
          <div className="my-16 p-6 md:p-8 bg-gray-100 rounded-2xl border border-gray-200">
            <h2 className="text-2xl font-bold text-center text-[#1a1a1a] mb-3">
              Acessórios para Extrair os 60 Nm Sem Quebrar Pontas
            </h2>
            <p className="text-gray-700 text-center max-w-2xl mx-auto mb-8 leading-relaxed">
              Com torque de 60 Nm na furadeira e 350 Nm na chave, pontas comuns espanam fácil; combine a máquina com{' '}
              <a href="/melhor-bits-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                bits de impacto em aço S2
              </a>{' '}
              e{' '}
              <a href="/melhor-jogo-de-brocas/" className="text-[#854d0e] font-semibold hover:underline">
                brocas resistentes
              </a>
              .
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow text-center flex flex-col items-center">
                <div className="h-24 flex items-center justify-center mb-4">
                  <img
                    src="/images/blog/melhor-furadeira/Jogo-de-Pontas-para-Parafusar-Impact-Control-25-mm-8-Pecas-｜-2-608-522-323.webp"
                    alt="Bosch Jogo de Pontas Impact Control 8 Peças"
                    width={200}
                    height={200}
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  Aço S2 Alto Torque
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Bits Bosch Impact Control</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Zona de torção preparada para suportar apertos pesados sem partir.
                </p>
                <a
                  href={products['BOSCH Jogo de Pontas para Parafusar Impact Control 25 mm 8 Peças ｜ 2 608 522 323']?.link || '#'}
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
                  Madeira, Metal e Parede
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Jogo de Brocas Mistas Bosch</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Aproveita o mandril de 13 mm com corte limpo sem aquecer a bateria 21V.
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

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow text-center flex flex-col items-center">
                <div className="h-24 flex items-center justify-center mb-4">
                  <img
                    src="/images/blog/1/Óculos de proteção incolor segurança epi supermedy.webp"
                    alt="Óculos de proteção incolor"
                    width={200}
                    height={200}
                    className="max-h-20 w-auto object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <span className="inline-block bg-yellow-100 text-[#713f12] text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  EPI Obrigatório
                </span>
                <h3 className="font-bold text-[#1a1a1a] text-base mb-2">Óculos de Proteção Incolor</h3>
                <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                  Protege os olhos contra pó de concreto e cavacos metálicos em furos altos.
                </p>
                <a
                  href={products['Óculos de proteção']?.link || '#'}
                  target="_blank"
                  rel="noopener noreferrer sponsored nofollow"
                  className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-sm font-bold px-5 py-2.5 rounded-lg transition-colors mt-auto w-full"
                >
                  Ver Preço
                </a>
              </div>
            </div>
          </div>

          {/* Limitações e Opinião dos Usuários */}
          <section className="mb-14 space-y-10">
            <div>
              <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">Situação em que a WAP 21V Não Saiu Tão Bem</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Em concreto vibrado de viga estrutural ou chapas de aço espessas, o mecanismo mecânico de impacto vibra mais e esquenta o motor se trabalhar sem pausas.
                </p>
                <p className="leading-relaxed">
                  Sob carga pesada contínua, a bateria de 2,0 Ah entrega perto de cinquenta minutos de fôlego antes de pedir até cinco horas na tomada.
                </p>
                <p className="leading-relaxed">
                  Quem enfrenta obra o dia inteiro ganha mais investindo em segunda bateria reserva ou subindo para plataformas sem escovas listadas em{' '}
                  <a href="/melhor-parafusadeira-20v/" className="text-[#854d0e] font-semibold hover:underline">
                    melhores parafusadeiras 20V
                  </a>
                  .
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">O Que os Usuários Dizem?</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Nas avaliações de compradores em grandes lojas online, os modelos K21 mantêm média acima de 4,5 de 5 estrelas pela entrega de força frente ao valor pago.
                </p>
                <p className="leading-relaxed">
                  Os elogios destacam a pegada equilibrada, a versatilidade do mandril de 13 mm e a facilidade de usar a mesma bateria na linha modular.
                </p>
                <p className="leading-relaxed">
                  A crítica mais recorrente continua sendo o tempo de carregamento lento quando o kit acompanha apenas uma célula na maleta.
                </p>
              </div>
            </div>
          </section>

          {/* Erros Comuns + Dica Prática do Especialista */}
          <section className="mt-14 space-y-8">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2.5">
                <AlertTriangleIcon className="w-6 h-6 text-[#854d0e] shrink-0" />
                <span>Erros que Reduzem a Vida Útil da Linha WAP 21V</span>
              </h2>
              <ul className="space-y-3 text-gray-700 text-sm sm:text-base">
                <li className="flex items-start gap-2.5">
                  <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>
                    Insistir no modo impacto contra concreto armado espesso em vez de passar a tarefa para um martelete aquece as escovas rápido.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>
                    Usar o torque máximo de 60 Nm ao montar móveis em MDF sem regular o anel de 20 níveis espana e afunda os parafusos.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <WrenchIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>
                    Deixar a bateria de 2,0 Ah descarregada no fundo da maleta por meses reduz sua retenção de energia.
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-yellow-50 border-l-4 border-[#FFD700] rounded-r-2xl p-6 md:p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <img
                  src="/images/autores/severino-torquato.webp"
                  alt="Severino Torquato, especialista em ferramentas elétricas"
                  width={128}
                  height={128}
                  loading="lazy"
                  className="w-20 h-20 rounded-full object-cover border-2 border-[#FFD700] shrink-0"
                />
                <div className="space-y-3">
                  <h2 className="text-xl font-bold text-[#1a1a1a] flex items-center gap-2">
                    <LightbulbIcon className="w-5 h-5 text-[#854d0e] shrink-0" />
                    <span>Dica Prática do Especialista</span>
                  </h2>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Coloque a bateria de 21V para carregar na noite anterior sempre que planejar uma montagem grande no sábado, já que o carregador convencional leva até cinco horas.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Se o uso for recorrente em obra ou oficina, incluir uma segunda bateria da linha K21 elimina praticamente toda espera na tomada.
                  </p>
                  <p className="text-xs text-[#713f12] font-semibold">
                    Assinado por{' '}
                    <a href="/author/severino-torquato/" className="underline hover:text-[#1a1a1a]">
                      Severino Torquato
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </section>

          <BunnerDoMeio />

          {/* FAQ Acordeão */}
          <section className="my-16">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-8 text-center">Perguntas Frequentes sobre a WAP 21V</h2>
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
              Vale a Pena Comprar a Furadeira e Parafusadeira WAP 21V?
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Sim, para reformas domésticas, marcenaria semiprofissional e reparos pesados ocasionais sem cabos, a linha K21 entrega 60 Nm reais e mandril de 13 mm cobrando bem menos que kits industriais.
              </p>
              <p className="leading-relaxed">
                Escolha a K21-ID01 para ter uma máquina forte única na maleta ou o combo K21-KT01 quando a chave de impacto de 350 Nm fizer diferença nas suas fixações.
              </p>
              <p className="leading-relaxed">
                Para comparar todo o mercado antes de decidir, veja também o nosso guia principal de{' '}
                <a href="/melhor-parafusadeira/" className="text-[#FFD700] font-semibold underline">
                  melhor parafusadeira
                </a>
                .
              </p>
            </div>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
