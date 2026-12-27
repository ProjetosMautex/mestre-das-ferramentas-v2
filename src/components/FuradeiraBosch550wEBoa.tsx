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
    id: 'bosch-gsb-550-re',
    productId: 'furadeira-bosch-gsb-550-re',
    shortName: 'Bosch GSB 550 RE (550W Impacto)',
    category: 'Reformas Domésticas e Mandril 13 mm',
    score: '9.3',
    thumbImage: '/images/blog/melhor-parafusadeira/Bosch GSB 550 RE.webp',
  },
];

const comparativeSpecs = [
  { param: 'Potência Nominal', detail: '550W com alimentação elétrica (127V ou 220V — conferir antes da compra)' },
  { param: 'Rotação Sem Carga', detail: 'Até 2.800 rpm com controle de velocidade no gatilho e reversão' },
  { param: 'Impactos por Minuto', detail: 'Até 49.600 ipm com chave seletora para alternar com/sem impacto' },
  { param: 'Mandril', detail: '1/2 polegada (13 mm) robusto com chave e limitador de profundidade' },
  { param: 'Peso Aproximado', detail: '1,7 kg com trava de uso contínuo no punho' },
  { param: 'Indicação Principal', detail: 'Madeira, MDF, alvenaria comum, prateleiras e suportes domésticos' },
];

const crossSellProducts = {
  brocasCyl1: {
    name: 'Jogo de Brocas para Concreto Bosch CYL-1',
    tag: 'Furação em Alvenaria',
    description:
      'Espiral em "U" desenhada para expulsar pó rápido ao aproveitar os 49.600 IPM da GSB 550 RE em tijolo e reboco.',
    link: products['Jogo de Broca para Concreto – Bosch']?.link || 'https://meli.la/19bjqfn',
    image: '/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Broca-para-Concreto-Bosch.webp',
  },
  kitTitanio103: {
    name: 'Kit Maleta Titânio 103 Peças Bosch',
    tag: 'Brocas e Pontas Extras',
    description:
      'Amplia a utilidade do modo reversível em madeira e metal com grande variedade de brocas de aço rápido e pontas.',
    link: products['bosch-kit-maleta-titanio-103-pecas']?.link || 'https://meli.la/2enDio3',
    image: '/images/blog/1/kit brocas de titanio.webp',
  },
  kitEpi: {
    name: 'Óculos de Proteção Antiembaçante',
    tag: 'EPI Indispensável',
    description:
      'Protege os olhos contra fragmentos e poeira fina durante perfurações em teto, alvenaria e madeiras densas.',
    link: products['Óculos de proteção']?.link || 'https://meli.la/1XUZWGd',
    image: '/images/blog/1/Kit de Acessórios.webp',
  },
};

const faqItems = [
  {
    question: 'A Bosch GSB 550 RE fura concreto armado pesado?',
    answer:
      'Ela atende muito bem alvenaria comum, tijolo e reboco com até 49.600 ipm para buchas de parede, mas em vigas de concreto armado denso o motor de 550W trabalha lento e pede intervalos para não superaquecer.',
  },
  {
    question: 'Qual o diferencial da GSB 550 RE frente à GSB 450 RE?',
    answer:
      'A GSB 550 RE sobe para 550W de potência e traz mandril de 1/2" (13 mm) além de limitador de profundidade, aceitando brocas um pouco mais largas em serviços residenciais e reformas.',
  },
  {
    question: 'Dá para usar a GSB 550 RE para montar móveis em MDF?',
    answer:
      'Sim, desativando o impacto e usando a função reversível para apertar ou soltar parafusos; como o controle fino no gatilho exige mão sensível, comece devagar para não afundar o parafuso no MDF.',
  },
  {
    question: 'Preciso conferir a voltagem antes de comprar a GSB 550 RE?',
    answer:
      'Sim: por ser ferramenta elétrica ligada direto na tomada sem fonte bivolt, confirme se o anúncio escolhido corresponde exatamente à rede de 127V ou 220V da sua casa.',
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

export const FuradeiraBosch550wEBoa: React.FC = () => {
  const [quizProfile, setQuizProfile] = useState<'casa' | 'concreto' | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <article className="bg-white">
      {/* Hero Section */}
      <header className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blog/melhor-parafusadeira-custo-beneficio/Furadeira Bosch 550W é Boa.webp"
            alt="Furadeira de impacto Bosch GSB 550 RE 550W na bancada"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-20 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-[#FFD700]/20 text-[#FFD700] border border-[#FFD700]/40 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
            Review Furadeira de Impacto
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            Furadeira Bosch GSB 550 RE é Boa em 2026?
            <span className="text-[#FFD700] block mt-2">Análise de 550W, Mandril 13 mm e Prós/Contras</span>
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
            Avaliar se a furadeira Bosch GSB 550 RE é boa começa por olhar seu equilíbrio na oficina doméstica: motor de 550W com até 49.600 impactos por minuto, mandril de 1/2&quot; (13 mm) e peso contido de 1,7 kg.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Por trazer botão de reversão, trava para trabalho contínuo e limitador de profundidade, ela atende muito bem instalações de painéis de TV, prateleiras na alvenaria comum, madeira densa e ajustes rápidos em casa.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Se quiser comparar esse modelo intermediário diretamente com a versão de entrada da mesma marca, confira também nossa análise sobre a{' '}
            <a href="/furadeira-bosch-450w-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
              furadeira Bosch 450W GSB 450 RE
            </a>
            .
          </p>
        </section>

        {/* Simulador Rápido Compacto */}
        <section className="my-10 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
          <h2 className="text-xl sm:text-2xl font-bold text-[#FFD700] mb-2">
            Simulador Rápido: A GSB 550 RE Atende Seu Projeto?
          </h2>
          <p className="text-gray-300 text-sm mb-5">
            Selecione o seu cenário principal para ver a recomendação direta:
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
              <span>Reformas em Casa, TV e Prateleiras</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => setQuizProfile('concreto')}
              className={`py-3.5 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center cursor-pointer ${
                quizProfile === 'concreto'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Vigas de Concreto Armado Todos os Dias</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>
          </div>

          {quizProfile && (
            <div className="mt-5 p-4 bg-gray-800/80 border border-gray-700 rounded-xl text-sm text-gray-200 leading-relaxed">
              {quizProfile === 'casa' ? (
                <p>
                  Recomendação direta: a{' '}
                  <a href="#bosch-gsb-550-re" className="text-[#FFD700] font-bold underline">
                    Bosch GSB 550 RE (550W)
                  </a>{' '}
                  entrega folga para alvenaria comum, madeira e metal fino com mandril de 13 mm e boa ergonomia de 1,7 kg.
                </p>
              ) : (
                <p>
                  Recomendação direta: em concreto estrutural pesado contínuo o motor de 550W perde ritmo; compare opções de 750W a 870W no guia de{' '}
                  <a href="/melhor-furadeira-bosch/" className="text-[#FFD700] font-bold underline">
                    melhores furadeiras Bosch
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

        {/* Review Completo GSB 550 RE */}
        <section id="bosch-gsb-550-re" className="scroll-mt-24 mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
            Bosch GSB 550 RE: Leveza de 1,7 kg e Mandril 1/2&quot; Para Reformas
          </h2>
          <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
            <img
              src="/images/blog/melhor-parafusadeira/Bosch GSB 550 RE.webp"
              alt="Furadeira de impacto Bosch GSB 550 RE com maleta de transporte"
              width={800}
              height={533}
              loading="lazy"
              className="max-h-80 w-auto object-contain mix-blend-multiply"
            />
          </div>

          <div className="text-gray-700">
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Com 550W de potência, até 2.800 rotações por minuto e 49.600 impactos por minuto, a Bosch GSB 550 RE dá folga adicional sobre modelos básicos para furar paredes de tijolo, madeira densa e perfis metálicos leves.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              O corpo compacto de 1,7 kg facilita trabalhar em ângulos elevados sem fadiga precoce, somando mandril de 1/2&quot; (13 mm), botão trava para uso contínuo, limitador de profundidade e função reversível.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Fique atento apenas ao comportamento do gatilho em partidas milimétricas sobre metais finos ou azulejos, onde é preciso dosar o dedo com suavidade para não acelerar rápido demais no início do furo.
            </p>
          </div>

          <AffiliateCard id="furadeira-bosch-gsb-550-re" />

          {/* Tabela Ficha Técnica */}
          <div className="bg-gray-50 rounded-xl p-6 md:p-7 border border-gray-200 mt-8">
            <h3 className="text-xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
              <Info className="text-[#854d0e]" /> Especificações Técnicas da Bosch GSB 550 RE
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
                <li>550W com até 49.600 IPM agiliza furos em alvenaria comum</li>
                <li>Mandril de 1/2&quot; (13 mm) aceita ampla faixa de brocas</li>
                <li>Leve (1,7 kg), reversível e com limitador de profundidade</li>
                <li>Botão trava contínua e ótima reputação da marca</li>
              </ul>
            </div>
            <div className="bg-red-50 p-6 rounded-xl border border-red-100">
              <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                <X size={18} /> Contras
              </h4>
              <ul className="space-y-2 text-red-800 text-sm">
                <li>Perde ritmo em vigas de concreto armado muito antigas</li>
                <li>Partida no gatilho exige controle manual cuidadoso no metal</li>
              </ul>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-yellow-50 p-5 rounded-xl border border-[#FFD700]/40">
              <h4 className="font-bold text-[#713f12] mb-2 text-sm uppercase">Quando vale a pena</h4>
              <p className="text-sm text-gray-800 leading-relaxed">
                Para moradores, adeptos do faça você mesmo e técnicos em manutenção leve que querem uma furadeira elétrica versátil para móveis, TVs e alvenaria comum.
              </p>
            </div>
            <div className="bg-gray-100 p-5 rounded-xl border border-gray-200">
              <h4 className="font-bold text-gray-800 mb-2 text-sm uppercase">Quando evitar</h4>
              <p className="text-sm text-gray-700 leading-relaxed">
                Se a sua rotina envolve perfuração diária em concreto estrutural duro ou exige liberdade total sem fio longe da tomada.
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
              Acessórios Que Aproveitam o Mandril 13 mm da GSB 550 RE
            </h2>
          </div>
          <p className="text-gray-700 mb-6 text-sm sm:text-base">
            Para evitar desgaste precoce em paredes rígidas e aproveitar o modo reversível da máquina, escolha boas{' '}
            <a href="/melhor-broca-para-concreto/" className="text-[#854d0e] font-semibold hover:underline">
              brocas para concreto
            </a>{' '}
            e equipamentos de proteção.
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

        {/* Análise de Uso Prático e Segurança */}
        <section className="space-y-10 text-gray-700 mb-16">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
              Versatilidade Para Reformas, Móveis e Onde Ela Se Destaca
            </h2>
            <div className="my-6 flex justify-center bg-gray-50 rounded-2xl p-4 border border-gray-100">
              <img
                src="/images/blog/melhor-parafusadeira-custo-beneficio/furadeira-Bosch-550-RE-para-reformas-e-manutencao.webp"
                alt="Furadeira Bosch GSB 550 RE usada em reformas e manutenção doméstica"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-72 w-auto object-contain rounded-xl"
              />
            </div>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Em casa, a combinação entre modo com impacto para fixar suportes de TV/prateleiras e modo sem impacto reversível permite resolver ajustes em MDF, madeiras médias e alvenaria sem precisar trocar de máquina.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Quando a demanda sobe para concreto estrutural muito antigo ou aço espesso em sequência contínua, respeite pausas para resfriamento ou avalie máquinas mais fortes no ranking de{' '}
              <a href="/melhor-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                melhores furadeiras
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
              Segurança Elétrica, Voltagem e Recomendações do Manual
            </h2>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Sempre desconecte o plugue da tomada antes de apertar ou soltar o mandril com a chave, use óculos de proteção e evite roupas largas próximas ao eixo rotativo.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Antes de conectar à rede elétrica, confirme se a versão escolhida corresponde a 127V ou 220V conforme explicamos em{' '}
              <a href="/como-saber-se-a-furadeira-e-110-ou-220/" className="text-[#854d0e] font-semibold hover:underline">
                como identificar se a furadeira é 110V ou 220V
              </a>
              , e guarde o equipamento limpo e longe do alcance de crianças.
            </p>
          </div>

          {/* Dica do Especialista */}
          <div className="bg-amber-50 border-l-4 border-[#FFD700] p-6 rounded-r-xl">
            <h3 className="font-bold text-[#1a1a1a] text-lg mb-2 flex items-center gap-2">
              <Info className="text-[#854d0e]" /> Dica do Especialista na Bancada
            </h3>
            <p className="text-gray-800 text-sm sm:text-base leading-relaxed">
              Use o limitador de profundidade da GSB 550 RE ajustado exatamente ao comprimento da bucha antes de furar a parede da sala ou cozinha, evitando atravessar o tijolo ou atingir tubulações ocultas atrás do reboco.
            </p>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 flex items-center gap-2">
            <HelpCircle className="text-[#854d0e]" /> Perguntas Frequentes Sobre a Bosch GSB 550 RE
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
            Conclusão: Vale a Pena Comprar a Furadeira Bosch GSB 550 RE?
          </h2>
          <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
            <p className="leading-relaxed">
              Sim: para quem quer equipar a casa ou fazer manutenções leves com mais reserva de força que os modelos de 450W, a Bosch GSB 550 RE entrega excelente custo-benefício com 550W, mandril de 13 mm e até 49.600 ipm.
            </p>
            <p className="leading-relaxed">
              Leve (1,7 kg), com trava contínua, reversão e limitador de profundidade, ela resolve instalações cotidianas sem depender de baterias descarregadas na maleta.
            </p>
            <p className="leading-relaxed">
              Apenas lembre de conferir a voltagem correta antes da compra e optar por máquinas de maior potência caso enfrente concreto armado pesado diariamente.
            </p>
          </div>
        </section>
      </div>
      <ExitIntentPopup />
    </article>
  );
};
