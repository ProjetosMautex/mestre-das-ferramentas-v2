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
    id: 'skil-6600',
    productId: 'Furadeira Skil 6600',
    shortName: 'Skil 6600 de Impacto 570W',
    category: 'Uso Doméstico e Alvenaria Leve (1,2 kg)',
    score: '9.1',
    thumbImage:
      '/images/blog/melhor-furadeira-e-parafusadeira/Skil-Furadeira-De-Impacto-6600-570W-127V-Preto.webp',
  },
];

const comparativeSpecs = [
  { spec: 'Potência do Motor', detail: '570W (versão 6600 em 127V e 6602 em 220V)' },
  { spec: 'Mandril', detail: '3/8" (10 mm) metálico com chave de aperto' },
  { spec: 'Modos de Operação', detail: 'Comutador para furação com impacto (alvenaria) e sem impacto (madeira/metal)' },
  { spec: 'Capacidade de Furação', detail: 'Até 20 mm em madeira, 10 mm em aço e 10 mm em concreto leve' },
  { spec: 'Recursos Práticos', detail: 'Botão trava para uso contínuo e sistema de reversão' },
  { spec: 'Peso Aproximado', detail: '1,2 kg a 1,3 kg (corpo compacto com empunhadura emborrachada)' },
];

const crossSellProducts = {
  kitTitanio103: {
    name: 'Kit Maleta Titânio 103 Peças Bosch',
    tag: 'Maleta + Brocas',
    description:
      'Como a Skil 6600 sai de fábrica em embalagem simples, esta maleta adiciona brocas de vídea, madeira e aço rápido.',
    link: products['bosch-kit-maleta-titanio-103-pecas']?.link || 'https://meli.la/2enDio3',
    image: '/images/blog/1/kit brocas de titanio.webp',
  },
  kitBits25: {
    name: 'Bosch Kit Mini X-Line 25 Pontas',
    tag: 'Bits e Adaptador',
    description:
      'Ajuda a aproveitar a rotação reversível em montagens pontuais usando pontas curtas e extensor magnético.',
    link: products['BOSCH Kit de Pontas para Parafusar Mini X-Line com 25 Peças ｜ 2 607 017 400']?.link || '#',
    image: '/images/blog/melhor-furadeira/Kit-de-Pontas-para-Parafusar-Mini-X-Line-com-25-Pecas-｜-2-607-017-400.webp',
  },
  kitEpi: {
    name: 'Óculos de Proteção Antiembaçante',
    tag: 'Proteção na Parede',
    description:
      'Item indispensável ao furar teto e reboco no modo impacto, evitando poeira fina e estilhaços nos olhos.',
    link: products['Óculos de proteção']?.link || 'https://meli.la/1XUZWGd',
    image: '/images/blog/1/Kit de Acessórios.webp',
  },
};

const faqItems = [
  {
    question: 'A furadeira Skil 6600 consegue furar parede de alvenaria e concreto?',
    answer:
      'Sim, seus 570W combinados ao seletor de impacto dão conta de tijolo, reboco e concreto leve com broca de vídea até 10 mm, desde que não seja usada em ritmo industrial diário.',
  },
  {
    question: 'Qual é a relação entre a Skil e a Bosch no Brasil?',
    answer:
      'A Skil faz parte do Grupo Bosch e mantém operação fabril em Campinas (SP), compartilhando padrões de controle de qualidade e rede autorizada de assistência técnica no país.',
  },
  {
    question: 'Qual é a diferença entre a Skil 6600 e a 6602?',
    answer:
      'Ambas compartilham o mesmo projeto de 570W com mandril de 10 mm e função impacto, mudando apenas a tensão elétrica: 6600 para rede 127V e 6602 para 220V.',
  },
  {
    question: 'O cabo de energia curto atrapalha no uso doméstico?',
    answer:
      'Sim, dependendo da altura da parede onde você vai instalar um varão ou suporte de TV, o cabo curto exige o uso de uma extensão elétrica de bitola compatível.',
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

export const FuradeiraSkilEBoa: React.FC = () => {
  const [quizProfile, setQuizProfile] = useState<'casa' | 'obra' | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <article className="bg-white">
      {/* Hero Section */}
      <header className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blog/melhor-furadeira-e-parafusadeira/furadeira-skil-e-boa_.webp"
            alt="Furadeira de impacto Skil 6600 avaliada na bancada"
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
            Furadeira Skil é Boa em 2026?
            <span className="text-[#FFD700] block mt-2">Análise da Skil 6600 570W, Uso e Garantia</span>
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
            Entender se a furadeira Skil é boa passa por avaliar a proposta da marca no Grupo Bosch: entregar máquinas elétricas simples, leves e confiáveis para o usuário doméstico sem cobrar preço de linha pesada.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Com fabricação nacional em Campinas (SP) em parte do portfólio, modelos como a Skil 6600 de 570W entregam mandril metálico de 10 mm, modo impacto para parede e peso perto de 1,2 kg.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Abaixo detalhamos o que ela entrega na prática em alvenaria, madeira e metal, suas limitações no cabo e na garantia e como se compara às opções do guia de{' '}
            <a href="/melhor-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
              melhores furadeiras
            </a>
            .
          </p>
        </section>

        {/* Simulador Rápido Compacto */}
        <section className="my-10 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
          <h2 className="text-xl sm:text-2xl font-bold text-[#FFD700] mb-2">
            Simulador Rápido: A Furadeira Skil Atende Você?
          </h2>
          <p className="text-gray-300 text-sm mb-5">
            Selecione o seu cenário de trabalho para ver a recomendação direta:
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
              <span>Instalações e Reparos em Casa</span>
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
                  Recomendação direta: a{' '}
                  <a href="#skil-6600" className="text-[#FFD700] font-bold underline">
                    Skil 6600 de Impacto 570W
                  </a>{' '}
                  resolve furos para quadros, cortinas, prateleiras e madeira sem exigir investimento alto nem pesar no braço.
                </p>
              ) : (
                <p>
                  Recomendação direta: para uso intenso em vigas e alvenaria pesada todos os dias, vale subir para máquinas acima de 700W ou marteletes no guia de{' '}
                  <a href="/melhores-marcas-de-furadeira/" className="text-[#FFD700] font-bold underline">
                    melhores marcas de furadeira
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
            Principal Modelo Skil Analisado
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

        {/* Review Completo Skil 6600 */}
        <section id="skil-6600" className="scroll-mt-24 mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
            Skil Furadeira de Impacto 6600 570W (127V e Versão 6602 220V)
          </h2>
          <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
            <img
              src="/images/blog/melhor-furadeira-e-parafusadeira/Skil-Furadeira-De-Impacto-6600-570W-127V-Preto.webp"
              alt="Furadeira de Impacto Skil 6600 570W com mandril metálico de 10 mm"
              width={800}
              height={533}
              loading="lazy"
              className="max-h-80 w-auto object-contain mix-blend-multiply"
            />
          </div>

          <div className="text-gray-700">
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              A Skil 6600 (identificada como 6602 na variante 220V) entrega 570W de potência com corpo compacto de cerca de 1,2 kg a 1,3 kg, tornando furos acima da cabeça ou dentro de armários menos cansativos para iniciantes.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              O mandril metálico de 3/8&quot; (10 mm) garante bom travamento de brocas, enquanto o comutador superior permite desativar o impacto ao perfurar madeira ou aço e ativá-lo para alvenaria e reboco.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Ela conta com sistema de reversão para ajudar a destravar brocas e botão trava de uso contínuo, que mantém o motor girando sem exigir pressão constante do dedo no gatilho.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              O principal ponto de atenção vai para o cabo de alimentação curto (perto de 1 metro em versões de entrada) e para a embalagem simples sem maleta, exigindo extensão elétrica próxima na parede.
            </p>
          </div>

          <AffiliateCard id="Furadeira Skil 6600" />

          {/* Tabela Ficha Técnica */}
          <div className="bg-gray-50 rounded-xl p-6 md:p-7 border border-gray-200 mt-8">
            <h3 className="text-xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
              <Info className="text-[#854d0e]" /> Especificações Técnicas da Skil 6600
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm text-left">
                <tbody>
                  {comparativeSpecs.map((row) => (
                    <tr key={row.spec} className="border-b border-gray-200 last:border-b-0">
                      <th className="py-2.5 pr-4 font-bold text-[#1a1a1a] w-48">{row.spec}</th>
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
                <li>Muito leve (1,2 kg) e fácil de controlar em posições altas</li>
                <li>Motor de 570W com seletor para furos com e sem impacto</li>
                <li>Sistema de reversão eficiente e botão trava para uso contínuo</li>
                <li>Mandril metálico de 10 mm com bom custo-benefício residencial</li>
              </ul>
            </div>
            <div className="bg-red-50 p-6 rounded-xl border border-red-100">
              <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                <X size={18} /> Contras
              </h4>
              <ul className="space-y-2 text-red-800 text-sm">
                <li>Cabo de alimentação curto exige extensão elétrica</li>
                <li>Embalagem simples sem maleta e garantia básica menor que linhas pro</li>
              </ul>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-yellow-50 p-5 rounded-xl border border-[#FFD700]/40">
              <h4 className="font-bold text-[#713f12] mb-2 text-sm uppercase">Quando vale a pena</h4>
              <p className="text-sm text-gray-800 leading-relaxed">
                Para moradores e iniciantes que precisam instalar cortinas, prateleiras, quadros e executar reparos eventuais em madeira, metal e parede comum.
              </p>
            </div>
            <div className="bg-gray-100 p-5 rounded-xl border border-gray-200">
              <h4 className="font-bold text-gray-800 mb-2 text-sm uppercase">Quando evitar</h4>
              <p className="text-sm text-gray-700 leading-relaxed">
                Se você atua diariamente em obras ou perfura concreto estrutural pesado com brocas grossas; confira modelos robustos no guia de{' '}
                <a href="/como-escolher-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  como escolher furadeira
                </a>
                .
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
              Acessórios Essenciais Para Completar a Skil 6600
            </h2>
          </div>
          <p className="text-gray-700 mb-6 text-sm sm:text-base">
            Como a Skil 6600 acompanha apenas a máquina e a chave de mandril em caixa simples, um bom jogo de brocas e proteção ocular coloca a ferramenta pronta para paredes, ferro e madeira.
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

        {/* Análise da Marca Skil */}
        <section className="space-y-10 text-gray-700 mb-16">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
              Qualidade, Engenharia Bosch e Fabricação no Brasil
            </h2>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Integrante do Grupo Bosch desde a década de 1990 e com trajetória centenária, a Skil opera com fábricas globais e produção nacional em Campinas (SP), mantendo padrões consistentes de montagem frente a importadas genéricas.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Esse controle estrutural aparece na redução de vibração e no alinhamento do mandril metálico, entregando furos firmes sem folgas precoces quando a máquina é usada dentro do regime doméstico.
            </p>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
              Potência de 570W, Versatilidade e Uso Correto
            </h2>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Na prática de bancada, 570W bastam para abrir até 20 mm em madeira ou 10 mm em aço sem impacto, além de vencer alvenaria comum ao acionar o seletor martelete com broca de vídea afiada.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Se você vai instalar buchas pela primeira vez em casa, vale conferir o passo a passo de{' '}
              <a href="/como-furar-parede-com-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                como furar parede com furadeira
              </a>{' '}
              e as práticas seguras em{' '}
              <a href="/como-usar-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                como usar furadeira com segurança
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
              Assistência Técnica, Garantia e Custo-Benefício
            </h2>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Ter rede de assistência técnica autorizada espalhada pelo país facilita trocar escovas de carvão, interruptor ou mandril após anos de uso, algo raro em furadeiras sem marca consolidada.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Fique atento apenas à cobertura do anúncio escolhido, já que ofertas de entrada podem listar garantia básica curta enquanto outras linhas variam entre 1 e 3 anos conforme o modelo e nota fiscal.
            </p>
          </div>

          {/* Dica do Especialista */}
          <div className="bg-amber-50 border-l-4 border-[#FFD700] p-6 rounded-r-xl">
            <h3 className="font-bold text-[#1a1a1a] text-lg mb-2 flex items-center gap-2">
              <Info className="text-[#854d0e]" /> Dica do Especialista na Bancada
            </h3>
            <p className="text-gray-800 text-sm sm:text-base leading-relaxed">
              Confira sempre a voltagem da tomada antes de comprar entre Skil 6600 (127V) e 6602 (220V), e desative o modo impacto toda vez que passar da parede para madeira ou metal para não lascar a peça.
            </p>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 flex items-center gap-2">
            <HelpCircle className="text-[#854d0e]" /> Perguntas Frequentes Sobre a Furadeira Skil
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
            Conclusão: A Furadeira Skil Vale a Pena?
          </h2>
          <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
            <p className="leading-relaxed">
              Sim: para reparos domésticos, bricolagem e instalações em casa, a furadeira Skil entrega construção mais confiável que modelos descartáveis mantendo o investimento enxuto.
            </p>
            <p className="leading-relaxed">
              A Skil 6600 (570W) destaca-se pela leveza de 1,2 kg, mandril metálico firme e seletor com impacto, pedindo apenas atenção ao cabo curto (uso com extensão) e compra paralela de um bom kit de brocas.
            </p>
            <p className="leading-relaxed">
              Quem prioriza leveza e praticidade para pendurar quadros, montar prateleiras e fazer pequenas manutenções encontra nela um equilíbrio difícil de bater na faixa de entrada.
            </p>
          </div>
        </section>
      </div>
      <ExitIntentPopup />
    </article>
  );
};
