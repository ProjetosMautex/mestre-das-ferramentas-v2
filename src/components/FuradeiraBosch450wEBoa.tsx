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
    id: 'bosch-gsb-450',
    productId: 'Bosch ｜ Furadeira de Impacto Profissional ｜ GSB 450',
    shortName: 'Bosch GSB 450 RE (450W com Impacto)',
    category: 'Reparos Residenciais e Reforma Leve (1,6 kg)',
    score: '9.3',
    thumbImage:
      '/images/blog/melhor-furadeira-e-parafusadeira/Furadeira-de-Impacto-Profissional-｜-GSB-450.webp',
  },
];

const comparativeSpecs = [
  { param: 'Potência Nominal', detail: '450W alimentada na tomada (127V ou 220V — conferir antes da compra)' },
  { param: 'Velocidade Sem Carga', detail: '0 a 3.100 rpm com controle eletrônico variável e botão reversor' },
  { param: 'Mandril', detail: '3/8" (10 mm) com chave para travamento firme de brocas' },
  { param: 'Capacidade de Furação', detail: 'Até 20 mm em madeira, 13 mm em alvenaria e 10 mm em concreto/metal' },
  { param: 'Modos de Operação', detail: 'Seletor com e sem impacto + trava para trabalho contínuo' },
  { param: 'Peso e Cabo', detail: '1,6 kg com cabo elétrico de 2 metros' },
];

const crossSellProducts = {
  brocasCyl1: {
    name: 'Jogo de Brocas para Concreto Bosch CYL-1',
    tag: 'Upgrade Para Alvenaria',
    description:
      'Brocas de carbeto com espiral em "U" para substituir pontas básicas quando for furar tijolo e concreto mais rígido.',
    link: products['Jogo de Broca para Concreto – Bosch']?.link || 'https://meli.la/19bjqfn',
    image: '/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Broca-para-Concreto-Bosch.webp',
  },
  kitTitanio103: {
    name: 'Kit Maleta Titânio 103 Peças Bosch',
    tag: 'Kit Completo na Bancada',
    description:
      'Complementa a caixa de ferramentas com brocas de aço rápido, madeira e pontas variadas para usar na função reversível.',
    link: products['bosch-kit-maleta-titanio-103-pecas']?.link || 'https://meli.la/2enDio3',
    image: '/images/blog/1/kit brocas de titanio.webp',
  },
  kitEpi: {
    name: 'Óculos de Proteção Antiembaçante',
    tag: 'Segurança Obrigatória',
    description:
      'Protege os olhos contra fragmentos de alvenaria, pó de reboco e cavacos metálicos a até 3.100 rpm.',
    link: products['Óculos de proteção']?.link || 'https://meli.la/1XUZWGd',
    image: '/images/blog/1/Kit de Acessórios.webp',
  },
};

const faqItems = [
  {
    question: 'A Bosch GSB 450 RE consegue furar parede de alvenaria e concreto?',
    answer:
      'Sim: ela traz seletor de impacto e capacidade especificada de até 13 mm em alvenaria e 10 mm em concreto leve com broca de vídea, atendendo com folga instalações residenciais como prateleiras, cortinas e suportes.',
  },
  {
    question: 'A furadeira Bosch 450W serve para parafusar móveis?',
    answer:
      'Ela conta com rotação reversível e gatilho de velocidade variável que ajudam em apertos ocasionais desativando o impacto, mas por não ter anel de controle de torque exige cuidado para não espanar parafusos pequenos em MDF.',
  },
  {
    question: 'O cabo elétrico de 2 metros dispensa extensão na maioria dos reparos?',
    answer:
      'Para paredes próximas a tomadas em quartos, cozinhas e lavanderias, os 2 metros oferecem bom alcance sem depender de extensão curta, embora furos no alto de escadas ou áreas externas ainda peçam um cabo extensor.',
  },
  {
    question: 'Qual a diferença da GSB 450 RE para modelos Bosch mais fortes como GSB 13 RE?',
    answer:
      'A GSB 450 RE foca peso baixo (1,6 kg), preço menor e versatilidade doméstica, enquanto a GSB 13 RE entrega mais potência (750W) e taxa de impacto maior para reformas pesadas contínuas.',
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

export const FuradeiraBosch450wEBoa: React.FC = () => {
  const [quizProfile, setQuizProfile] = useState<'casa' | 'obra' | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <article className="bg-white">
      {/* Hero Section */}
      <header className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blog/melhor-parafusadeira-custo-beneficio/furadeira-bosch-450w-e-boa_.webp"
            alt="Furadeira Bosch 450W GSB 450 RE na bancada de testes"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-20 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-[#FFD700]/20 text-[#FFD700] border border-[#FFD700]/40 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
            Review Furadeira Residencial
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            Furadeira Bosch 450W GSB 450 RE é Boa em 2026?
            <span className="text-[#FFD700] block mt-2">Análise de Desempenho, Impacto e Uso em Casa</span>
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
            Avaliar se a furadeira Bosch 450W (GSB 450 RE) é boa passa por entender seu papel na oficina doméstica: entregar força contínua na tomada com peso de 1,6 kg, rotação até 3.100 rpm e função impacto para alvenaria leve.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Com cabo de 2 metros, botão de reversão e seletor com/sem impacto, ela resolve instalações de quadros, cortinas, prateleiras e furos em madeira ou metal fino sem depender de recarga de bateria.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Abaixo detalhamos sua ficha técnica real, cuidados térmicos e como ela se posiciona frente a opções mais fortes no guia de{' '}
            <a href="/melhor-furadeira-bosch/" className="text-[#854d0e] font-semibold hover:underline">
              melhores furadeiras Bosch
            </a>
            .
          </p>
        </section>

        {/* Simulador Rápido Compacto */}
        <section className="my-10 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
          <h2 className="text-xl sm:text-2xl font-bold text-[#FFD700] mb-2">
            Simulador Rápido: A Bosch GSB 450 RE Atende Você?
          </h2>
          <p className="text-gray-300 text-sm mb-5">
            Selecione o seu tipo de demanda para ver a recomendação direta:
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
              <span>Casa, Prateleiras e Reformas Leves</span>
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
              <span>Concreto Pesado e Obra Contínua</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>
          </div>

          {quizProfile && (
            <div className="mt-5 p-4 bg-gray-800/80 border border-gray-700 rounded-xl text-sm text-gray-200 leading-relaxed">
              {quizProfile === 'casa' ? (
                <p>
                  Recomendação direta: a{' '}
                  <a href="#bosch-gsb-450" className="text-[#FFD700] font-bold underline">
                    Bosch GSB 450 RE (450W)
                  </a>{' '}
                  entrega controle confortável de 1,6 kg, modo impacto para parede residencial e cabo de 2 metros com ótimo retorno financeiro.
                </p>
              ) : (
                <p>
                  Recomendação direta: 450W não foram feitos para vigas de concreto armado todos os dias; compare máquinas de 650W a 850W ou marteletes em{' '}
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

        {/* Review Principal GSB 450 RE */}
        <section id="bosch-gsb-450" className="scroll-mt-24 mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
            Bosch GSB 450 RE: Controle Preciso e Versatilidade no Dia a Dia
          </h2>
          <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
            <img
              src="/images/blog/melhor-furadeira-e-parafusadeira/Furadeira-de-Impacto-Profissional-｜-GSB-450.webp"
              alt="Furadeira de Impacto Bosch GSB 450 RE de 450W"
              width={800}
              height={533}
              loading="lazy"
              className="max-h-80 w-auto object-contain mix-blend-multiply"
            />
          </div>

          <div className="text-gray-700">
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              A Bosch GSB 450 RE combina motor de 450W com velocidade variável até 3.100 rpm e corpo compacto de 1,6 kg, permitindo começar furos devagar para não deslizar a broca e acelerar gradualmente conforme o material.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Seu botão comutador alterna rapidamente entre furação com impacto (até 13 mm em alvenaria e 10 mm em concreto leve) e sem impacto (até 20 mm em madeira e 10 mm em metal), além de contar com reversão para recuar brocas ou apertar parafusos ocasionais.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Nas versões acompanhadas de maleta e conjunto de 41 acessórios, você já recebe brocas básicas, ponteiras fenda/Phillips/Torx e soquetes prontos para instalações residenciais imediatas.
            </p>
          </div>

          <AffiliateCard id="Bosch ｜ Furadeira de Impacto Profissional ｜ GSB 450" />

          {/* Tabela Ficha Técnica */}
          <div className="bg-gray-50 rounded-xl p-6 md:p-7 border border-gray-200 mt-8">
            <h3 className="text-xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
              <Info className="text-[#854d0e]" /> Especificações Técnicas da Bosch GSB 450 RE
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
                <li>Energia constante na tomada sem depender de bateria carregada</li>
                <li>Leve (1,6 kg) com cabo de 2 metros e controle até 3.100 rpm</li>
                <li>Seletor de impacto + rotação reversível + trava contínua</li>
                <li>Engenharia e assistência técnica consolidada da Bosch</li>
              </ul>
            </div>
            <div className="bg-red-50 p-6 rounded-xl border border-red-100">
              <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                <X size={18} /> Contras
              </h4>
              <ul className="space-y-2 text-red-800 text-sm">
                <li>Potência de 450W pede pausas térmicas em concreto mais duro</li>
                <li>Mandril de 10 mm com chave e sem controle mecânico de torque</li>
              </ul>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-yellow-50 p-5 rounded-xl border border-[#FFD700]/40">
              <h4 className="font-bold text-[#713f12] mb-2 text-sm uppercase">Quando vale a pena</h4>
              <p className="text-sm text-gray-800 leading-relaxed">
                Para quem busca uma furadeira elétrica durável para pendurar quadros, instalar suportes de TV, montar prateleiras e resolver pequenos reparos em casa.
              </p>
            </div>
            <div className="bg-gray-100 p-5 rounded-xl border border-gray-200">
              <h4 className="font-bold text-gray-800 mb-2 text-sm uppercase">Quando evitar</h4>
              <p className="text-sm text-gray-700 leading-relaxed">
                Caso seu foco seja furar pilares de concreto todos os dias em obras pesadas ou trabalhar em locais sem tomada elétrica por perto.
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
              Acessórios Que Aumentam a Eficiência da Bosch 450W
            </h2>
          </div>
          <p className="text-gray-700 mb-6 text-sm sm:text-base">
            Em paredes rígidas, brocas simples desgastam depressa e forçam mais o motor de 450W — escolher{' '}
            <a href="/melhor-broca-para-concreto/" className="text-[#854d0e] font-semibold hover:underline">
              melhores brocas para concreto
            </a>{' '}
            reduz o aquecimento e acelera o furo.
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
              Desempenho na Prática, Kit de Acessórios e Gestão Térmica
            </h2>
            <div className="my-6 flex justify-center bg-gray-50 rounded-2xl p-4 border border-gray-100">
              <img
                src="/images/blog/melhor-parafusadeira-custo-beneficio/Kit-de-acessorios-da-Bosch-450-RE.webp"
                alt="Kit de acessórios e brocas que acompanha versões da Bosch GSB 450 RE"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-72 w-auto object-contain rounded-xl"
              />
            </div>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Para fixar suportes de TV, prateleiras ou móveis na parede com bom acabamento sem descascar o reboco, vale aplicar corretamente os cuidados de{' '}
              <a href="/como-furar-parede-com-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                como furar parede com furadeira
              </a>
              .
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Por contar com motor compacto de 450W ligado direto na tomada, respeite pequenos intervalos caso faça vários furos seguidos em concreto duro, preservando as bobinas e evitando aquecimento excessivo.
            </p>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
              Tradição Bosch, Segurança Elétrica e Cuidados no Uso
            </h2>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Fundada em 1886 na Alemanha e presente no Brasil desde 1954, a Bosch garante reposição fácil de escovas, mandris e peças em assistências técnicas autorizadas por todo o país.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Antes de ligar na tomada, confira sempre se a tensão do equipamento (127V ou 220V) bate com sua rede seguindo{' '}
              <a href="/como-saber-se-a-furadeira-e-110-ou-220/" className="text-[#854d0e] font-semibold hover:underline">
                como identificar a voltagem da furadeira
              </a>
              , use óculos de proteção e mantenha a área livre ao guardar.
            </p>
          </div>

          {/* Dica do Especialista */}
          <div className="bg-amber-50 border-l-4 border-[#FFD700] p-6 rounded-r-xl">
            <h3 className="font-bold text-[#1a1a1a] text-lg mb-2 flex items-center gap-2">
              <Info className="text-[#854d0e]" /> Dica do Especialista na Bancada
            </h3>
            <p className="text-gray-800 text-sm sm:text-base leading-relaxed">
              Inicie cada furo em azulejo ou reboco liso com o modo impacto desligado e rotação baixa até marcar a guia na parede, ligando o seletor de percussão somente depois de vencer a camada superficial.
            </p>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 flex items-center gap-2">
            <HelpCircle className="text-[#854d0e]" /> Perguntas Frequentes Sobre a Bosch GSB 450 RE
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
            Conclusão: A Furadeira Bosch 450W GSB 450 RE Vale a Pena?
          </h2>
          <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
            <p className="leading-relaxed">
              Sim: para reparos domésticos, instalação de suportes e pequenas reformas sem depender de baterias, a Bosch GSB 450 RE entrega excelente equilíbrio entre peso de 1,6 kg, rotação variável de 3.100 rpm e função impacto.
            </p>
            <p className="leading-relaxed">
              Mesmo usando mandril com chave e pedindo pausas térmicas em paredes muito rígidas, sua confiabilidade mecânica e rede de assistência superam amplamente modelos hobby genéricos da mesma faixa de preço.
            </p>
            <p className="leading-relaxed">
              Basta escolher a voltagem correta (127V ou 220V) para a sua casa e manter boas brocas na maleta para ter ferramenta por muitos anos.
            </p>
          </div>
        </section>
      </div>
      <ExitIntentPopup />
    </article>
  );
};
