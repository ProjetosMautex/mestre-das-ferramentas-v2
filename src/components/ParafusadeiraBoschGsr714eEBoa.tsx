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
    id: 'gsr-7-14e',
    productId: 'bosch-gsr-7-14-e-400w',
    shortName: 'Bosch GSR 7-14 E (400W Cabo 4 m)',
    category: 'Marcenaria Contínua Sem Bateria',
    score: '9.2',
    thumbImage: '/images/blog/melhor-parafusadeira/Bosch GSR 7-14 E 400W-thumb.webp',
  },
];

const comparativeSpecs = [
  { param: 'Alimentação', detail: 'Elétrica com fio (disponível em 127V ou 220V — conferir antes da compra)' },
  { param: 'Potência Nominal', detail: '400W contínuos (sem quedas de força por descarregamento)' },
  { param: 'Comprimento do Cabo', detail: '4 metros (alcança bancadas e cantos sem extensão curta)' },
  { param: 'Ajustes de Torque', detail: '24 posições + 1 de perfuração com embreagem de segurança' },
  { param: 'Velocidades Mecânicas', detail: '2 marchas com controle eletrônico variável no gatilho e reversão' },
  { param: 'Mandril e Encaixe', detail: 'Aperto rápido sem chave (sem função martelete)' },
  { param: 'Capacidade em Materiais', detail: 'Madeira, MDF, plástico, drywall e metal leve (até 10 mm)' },
];

const crossSellProducts = {
  kitBits25: {
    name: 'Bosch Kit Mini X-Line 25 Pontas',
    tag: 'Bits Sem Espanar',
    description:
      'Como a GSR 7-14 E sai de fábrica focada na máquina, este jogo traz pontas tratadas e extensor magnético.',
    link: products['BOSCH Kit de Pontas para Parafusar Mini X-Line com 25 Peças ｜ 2 607 017 400']?.link || '#',
    image: '/images/blog/melhor-furadeira/Kit-de-Pontas-para-Parafusar-Mini-X-Line-com-25-Pecas-｜-2-607-017-400.webp',
  },
  kitTitanio103: {
    name: 'Kit Maleta Titânio 103 Peças Bosch',
    tag: 'Brocas Para Madeira e Ferro',
    description:
      'Completa a bancada com brocas para pré-furos em MDF e chapas metálicas onde a GSR 7-14 E entrega melhor rendimento.',
    link: products['bosch-kit-maleta-titanio-103-pecas']?.link || 'https://meli.la/2enDio3',
    image: '/images/blog/1/kit brocas de titanio.webp',
  },
  kitEpi: {
    name: 'Óculos de Proteção Antiembaçante',
    tag: 'Segurança na Oficina',
    description:
      'Protege os olhos contra limalha de aço e poeira fina de madeira em montagens repetitivas na bancada.',
    link: products['Óculos de proteção']?.link || 'https://meli.la/1XUZWGd',
    image: '/images/blog/1/Kit de Acessórios.webp',
  },
};

const faqItems = [
  {
    question: 'A Bosch GSR 7-14 E fura parede de alvenaria ou concreto?',
    answer:
      'Não: ela não tem função martelete (impacto), sendo projetada exclusivamente para parafusar e perfurar madeira, MDF, drywall, plástico e metais leves com controle limpo de torque.',
  },
  {
    question: 'Ela é bivolt automático ou preciso escolher 127V/220V?',
    answer:
      'Não é bivolt: por ser ligada diretamente à rede elétrica sem carregador, confira atentamente se a versão escolhida corresponde à voltagem 127V ou 220V da sua oficina antes de ligar.',
  },
  {
    question: 'Qual a vantagem real do cabo de 4 metros frente a modelos a bateria?',
    answer:
      'O fio de 4 metros dispensa extensões curtas na maioria das bancadas e permite trabalhar horas seguidas sem esperar recarga nem se preocupar com desgaste natural de baterias ao longo dos anos.',
  },
  {
    question: 'A GSR 7-14 E precisa de chave para trocar brocas e pontas?',
    answer:
      'Não, o mandril é do tipo aperto rápido sem chave, agilizando a alternância entre broca de pré-furo e bit na montagem de móveis apenas girando com a mão.',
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

export const ParafusadeiraBoschGsr714eEBoa: React.FC = () => {
  const [quizProfile, setQuizProfile] = useState<'bancada' | 'parede' | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <article className="bg-white">
      {/* Hero Section */}
      <header className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blog/melhor-parafusadeira/parafusadeira-bosch-gsr-7-14e-e-boa.webp"
            alt="Parafusadeira elétrica Bosch GSR 7-14 E com cabo longo"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-20 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-[#FFD700]/20 text-[#FFD700] border border-[#FFD700]/40 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
            Review Parafusadeira Com Fio
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            Bosch GSR 7-14E é Boa em 2026?
            <span className="text-[#FFD700] block mt-2">Análise de Cabo 4m, Torque e Uso Sem Bateria</span>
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
            Avaliar se a parafusadeira Bosch GSR 7-14 E é boa passa por reconhecer seu diferencial raro no mercado: ela troca a bateria por um cabo de 4 metros e motor elétrico de 400W para trabalhar sem interrupções na bancada.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Com duas velocidades mecânicas, 24 ajustes de torque, mandril de aperto rápido sem chave e ausência de martelete, o modelo foca em precisão limpa na marcenaria, montagem de móveis e chapas metálicas leves.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Se você ainda está decidindo entre depender da tomada ou optar por mobilidade sem fio, vale comparar os prós e contras no guia{' '}
            <a href="/qual-melhor-compra-parafusadeira-a-bateria-ou-a-eletrica/" className="text-[#854d0e] font-semibold hover:underline">
              parafusadeira a bateria ou elétrica
            </a>
            .
          </p>
        </section>

        {/* Simulador Rápido Compacto */}
        <section className="my-10 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
          <h2 className="text-xl sm:text-2xl font-bold text-[#FFD700] mb-2">
            Simulador Rápido: A Bosch GSR 7-14 E Faz Sentido Para Você?
          </h2>
          <p className="text-gray-300 text-sm mb-5">
            Selecione o seu ambiente de uso principal para ver a recomendação direta:
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setQuizProfile('bancada')}
              className={`py-3.5 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center cursor-pointer ${
                quizProfile === 'bancada'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Marcenaria, Móveis e Oficina Perto da Tomada</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => setQuizProfile('parede')}
              className={`py-3.5 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center cursor-pointer ${
                quizProfile === 'parede'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Furos em Parede ou Uso Externo Sem Tomada</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>
          </div>

          {quizProfile && (
            <div className="mt-5 p-4 bg-gray-800/80 border border-gray-700 rounded-xl text-sm text-gray-200 leading-relaxed">
              {quizProfile === 'bancada' ? (
                <p>
                  Recomendação direta: a{' '}
                  <a href="#gsr-7-14e" className="text-[#FFD700] font-bold underline">
                    Bosch GSR 7-14 E
                  </a>{' '}
                  atende em cheio, eliminando pausas para recarga graças ao cabo de 4 metros, duas marchas e embreagem fina de 24 níveis.
                </p>
              ) : (
                <p>
                  Recomendação direta: ela não tem função martelete nem bateria; para furar alvenaria ou trabalhar longe de tomadas, confira modelos sem fio em{' '}
                  <a href="/melhor-parafusadeira-bosch/" className="text-[#FFD700] font-bold underline">
                    melhores parafusadeiras Bosch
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
            A Escolha em Destaque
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

        {/* Review Completo GSR 7-14E */}
        <section id="gsr-7-14e" className="scroll-mt-24 mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
            Controle de Torque Ajustável, Cabo de 4 Metros e Mandril Sem Chave
          </h2>
          <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
            <img
              src="/images/blog/melhor-parafusadeira/Bosch GSR 7-14 E 400W.webp"
              alt="Parafusadeira Bosch GSR 7-14 E 400W com cabo de 4 metros"
              width={800}
              height={533}
              loading="lazy"
              className="max-h-80 w-auto object-contain mix-blend-multiply"
            />
          </div>

          <div className="text-gray-700">
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Diferente de parafusadeiras domésticas com fio simples, a Bosch GSR 7-14 E traz anel com 24 posições de ajuste de torque mais posição de perfuração, evitando que parafusos espaneem fendas ou rachem madeira macia.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              O cabo elétrico de 4 metros garante ótima liberdade ao redor da bancada ou na montagem de um armário grande sem precisar emendar extensões curtas no meio do serviço.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              O mandril de aperto rápido dispensa chave para trocar bits e brocas com uma única volta da mão, mantendo a agilidade ao alternar entre pré-furo e fixação.
            </p>
          </div>

          <AffiliateCard id="bosch-gsr-7-14-e-400w" />

          {/* Tabela Ficha Técnica */}
          <div className="bg-gray-50 rounded-xl p-6 md:p-7 border border-gray-200 mt-8">
            <h3 className="text-xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
              <Info className="text-[#854d0e]" /> Especificações Técnicas da Bosch GSR 7-14 E
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm text-left">
                <tbody>
                  {comparativeSpecs.map((row) => (
                    <tr key={row.param} className="border-b border-gray-200 last:border-b-0">
                      <th className="py-2.5 pr-4 font-bold text-[#1a1a1a] w-48">{row.param}</th>
                      <td className="py-2.5 text-gray-700">{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-green-50 p-6 rounded-xl border border-green-100">
              <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                <Check size={18} /> Prós
              </h4>
              <ul className="space-y-2 text-green-800 text-sm">
                <li>24 ajustes de torque evitam espanar ou rachar o MDF</li>
                <li>Cabo longo de 4 metros amplia alcance na bancada</li>
                <li>Duas velocidades mecânicas e gatilho eletrônico suave</li>
                <li>Força contínua sem pausas para carregar baterias</li>
              </ul>
            </div>
            <div className="bg-red-50 p-6 rounded-xl border border-red-100">
              <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                <X size={18} /> Contras
              </h4>
              <ul className="space-y-2 text-red-800 text-sm">
                <li>Depende de tomada e atenção ao fio em áreas amplas</li>
                <li>Sem função martelete e não é bivolt automático</li>
              </ul>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-yellow-50 p-5 rounded-xl border border-[#FFD700]/40">
              <h4 className="font-bold text-[#713f12] mb-2 text-sm uppercase">Quando vale a pena</h4>
              <p className="text-sm text-gray-800 leading-relaxed">
                Para marceneiros, montadores em oficina fixa e quem faz manutenção residencial perto de tomadas sem querer se preocupar com bateria viciada no futuro.
              </p>
            </div>
            <div className="bg-gray-100 p-5 rounded-xl border border-gray-200">
              <h4 className="font-bold text-gray-800 mb-2 text-sm uppercase">Quando evitar</h4>
              <p className="text-sm text-gray-700 leading-relaxed">
                Caso precise furar paredes de tijolo e concreto ou trabalhe frequentemente em telhados, escadas altas e ambientes sem energia elétrica ligada.
              </p>
            </div>
          </div>
        </section>

        {/* Banner do Meio */}
        <BunnerDoMeio />

        {/* Cross-Sell Estratégico */}
        <section className="my-16 p-6 md:p-8 bg-gradient-to-br from-yellow-50 to-orange-50/70 rounded-2xl border-2 border-[#FFD700]/50 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <ShoppingBag className="text-[#854d0e]" />
            <h2 className="text-2xl font-bold text-[#1a1a1a]">
              Acessórios Que Completam a GSR 7-14 E na Oficina
            </h2>
          </div>
          <p className="text-gray-700 mb-6 text-sm sm:text-base">
            Como a GSR 7-14 E é entregue sem maleta cheia de consumíveis, combinar{' '}
            <a href="/melhor-bits-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
              bons bits para parafusadeira
            </a>{' '}
            com brocas tratadas extrai o máximo das duas velocidades na marcenaria.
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
              Duas Velocidades, Controle Eletrônico e Embreagem de Segurança
            </h2>
            <div className="my-6 flex justify-center bg-gray-50 rounded-2xl p-4 border border-gray-100">
              <img
                src="/images/blog/melhor-parafusadeira/parafusadeira-bosch-gsr-7-14e-montando-moveis.webp"
                alt="Parafusadeira Bosch GSR 7-14E montando móveis com precisão"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-72 w-auto object-contain rounded-xl"
              />
            </div>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              O seletor superior permite escolher a marcha reduzida para tracionar parafusos com força controlada ou a marcha rápida para perfurar madeira, plástico e chapas metálicas finas com partida suave no gatilho eletrônico.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              A ausência de martelete reduz vibrações indesejadas em peças delicadas enquanto a embreagem mecânica desarma o torque no ponto exato regulado — veja como calibrar esse ajuste em{' '}
              <a href="/qual-o-melhor-torque-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                torque para parafusadeira
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
              Cuidados Elétricos, Segurança e Confiabilidade Bosch
            </h2>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Por ser alimentada diretamente na tomada sem fonte bivolt, confira sempre se a versão comprada bate com 127V ou 220V antes de ligar — se tiver dúvidas na etiqueta, consulte{' '}
              <a href="/como-saber-se-a-furadeira-e-110-ou-220/" className="text-[#854d0e] font-semibold hover:underline">
                como saber se a ferramenta é 110V ou 220V
              </a>
              .
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Use sempre óculos de proteção, limpe o pó de serragem das entradas de ventilação após o trabalho e conte com a ampla rede de assistência autorizada e peças originais da Bosch no Brasil.
            </p>
          </div>

          {/* Dica do Especialista */}
          <div className="bg-amber-50 border-l-4 border-[#FFD700] p-6 rounded-r-xl">
            <h3 className="font-bold text-[#1a1a1a] text-lg mb-2 flex items-center gap-2">
              <Info className="text-[#854d0e]" /> Dica do Especialista na Bancada
            </h3>
            <p className="text-gray-800 text-sm sm:text-base leading-relaxed">
              Ao montar móveis com a GSR 7-14 E ligada na tomada, passe o cabo de 4 metros por cima do ombro oposto à mão de apoio para evitar que o fio enrosque nas peças recém-parafusadas.
            </p>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 flex items-center gap-2">
            <HelpCircle className="text-[#854d0e]" /> Perguntas Frequentes Sobre a Bosch GSR 7-14 E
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
            Conclusão: A Bosch GSR 7-14 E Vale a Pena?
          </h2>
          <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
            <p className="leading-relaxed">
              Sim: para marcenaria, montagem de móveis e oficina doméstica perto de tomadas, a Bosch GSR 7-14 E entrega controle fino de torque em 24 níveis, duas marchas e cabo de 4 metros sem o custo nem a manutenção de baterias.
            </p>
            <p className="leading-relaxed">
              Ela é especialmente acertada para quem passa meses sem usar a ferramenta e quer plugar na tomada com 100% da força pronta na hora, sem correr risco de achar células descarregadas.
            </p>
            <p className="leading-relaxed">
              Só evite escolhê-la se precisar furar alvenaria ou trabalhar longe da rede elétrica, cenários onde uma parafusadeira de impacto a bateria resolve com mais liberdade.
            </p>
          </div>
        </section>
      </div>
      <ExitIntentPopup />
    </article>
  );
};
