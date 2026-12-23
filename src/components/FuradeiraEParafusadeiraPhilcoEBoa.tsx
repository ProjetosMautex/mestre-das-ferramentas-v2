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
    id: 'philco-ppf120mf',
    productId: 'Parafusadeira Philco Force 3 em 1 PPF120MF',
    shortName: 'Philco Force 3 em 1 PPF120MF (12V)',
    category: 'Parafusa, Fura e Tem Impacto (20 Nm)',
    score: '9.0',
    thumbImage: '/images/blog/melhor-parafusadeira/Parafusadeira Philco Force 3 em 1 PPF120MF.webp',
  },
];

const comparativeSpecs = [
  { spec: 'Plataforma e Bateria', detail: '12V Íon de Lítio (1.500 mAh) com carregador bivolt' },
  { spec: 'Torque e Embreagem', detail: 'Até 20 Nm com 23 níveis de ajuste + modo impacto' },
  { spec: 'Rotação Máxima', detail: 'Até 1.500 rpm com controle variável no gatilho' },
  { spec: 'Mandril', detail: '3/8" (10 mm) de aperto rápido sem chave' },
  { spec: 'Peso Aproximado', detail: '1,4 kg (máquina) / 2,7 kg (kit completo na maleta)' },
  { spec: 'Itens Inclusos', detail: 'Maleta rígida e 15 acessórios (brocas para madeira e bits)' },
];

const crossSellProducts = {
  kitTitanio103: {
    name: 'Kit Maleta Titânio 103 Peças Bosch',
    tag: 'Brocas Para Concreto e Ferro',
    description: 'Complementa o estojo original da Philco (focado em madeira) com brocas de vídea e aço rápido.',
    link: products['bosch-kit-maleta-titanio-103-pecas']?.link || 'https://meli.la/2enDio3',
    image: '/images/blog/1/kit brocas de titanio.webp',
  },
  kitBits25: {
    name: 'Bosch Kit Mini X-Line 25 Pontas',
    tag: 'Bits Sem Espanar',
    description: 'Jogo compacto com extensor magnético e pontas tratadas para montagens de móveis mais firmes.',
    link: products['BOSCH Kit de Pontas para Parafusar Mini X-Line com 25 Peças ｜ 2 607 017 400']?.link || '#',
    image: '/images/blog/melhor-furadeira/Kit-de-Pontas-para-Parafusar-Mini-X-Line-com-25-Pecas-｜-2-607-017-400.webp',
  },
  kitEpi: {
    name: 'Óculos de Proteção Antiembaçante',
    tag: 'Segurança na Bancada',
    description: 'Protege a visão contra poeira de reboco e cavacos ao usar o modo impacto em paredes.',
    link: products['Óculos de proteção']?.link || 'https://meli.la/1XUZWGd',
    image: '/images/blog/1/Kit de Acessórios.webp',
  },
};

const faqItems = [
  {
    question: 'A Philco Force PPF120MF fura parede de alvenaria?',
    answer:
      'Sim, por ser um modelo 3 em 1 com função impacto, ela consegue perfurar tijolo e reboco residencial para buchas de 6 mm e 8 mm usando brocas de vídea. Para concreto armado pesado todos os dias, vale subir para uma furadeira elétrica ou martelete dedicado.',
  },
  {
    question: 'Para que serve a área magnética no topo da Philco PPF120MF?',
    answer:
      'O imã embutido na carcaça segura parafusos e bits extras enquanto você trabalha em escadas ou dentro de armários, evitando que as peças caiam no chão entre um aperto e outro.',
  },
  {
    question: 'Quem fabrica e presta assistência técnica para a linha Philco no Brasil?',
    answer:
      'A marca atua sob gestão e distribuição da Britânia no Brasil, oferecendo garantia oficial de 12 meses contra defeitos de fabricação e ampla rede de assistências autorizadas para manutenção e reposição de componentes.',
  },
  {
    question: 'Qual a principal limitação relatada pelos usuários?',
    answer:
      'Como o conjunto foi projetado para uso doméstico e bricolagem, o peso total do kit na maleta é moderado (2,7 kg) e o mandril pode sofrer desgaste precoce caso a máquina seja forçada em jornadas profissionais pesadas.',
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

export const FuradeiraEParafusadeiraPhilcoEBoa: React.FC = () => {
  const [quizProfile, setQuizProfile] = useState<'casa' | 'obra' | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <article className="bg-white">
      {/* Hero Section */}
      <header className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blog/melhores-marcas-de-furadeira/furadeira-e-parafusadeira-philco-e-boa.webp"
            alt="Furadeira e Parafusadeira Philco Force avaliada na bancada"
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
            Furadeira e Parafusadeira Philco é Boa em 2026?
            <span className="text-[#FFD700] block mt-2">Análise da PPF120MF, Torque e Garantia</span>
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
            Avaliar se a furadeira e parafusadeira Philco é boa passa por olhar diretamente o quanto a Force 3 em 1 PPF120MF entrega em torque (20 Nm), versatilidade 12V e suporte nacional frente ao custo cobrado.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Sob gestão da Britânia no Brasil, a marca aposta em recursos práticos como base magnética para segurar parafusos, 23 posições de embreagem e garantia de um ano para uso residencial.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Abaixo detalhamos o que ela realmente suporta em madeira, metal e parede leve, quando compensa comprar e como comparar com opções do mesmo segmento no guia de{' '}
            <a href="/como-escolher-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
              como escolher parafusadeira
            </a>
            .
          </p>
        </section>

        {/* Simulador Rápido Compacto */}
        <section className="my-10 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
          <h2 className="text-xl sm:text-2xl font-bold text-[#FFD700] mb-2">
            Simulador Rápido: A Philco PPF120MF Atende Você?
          </h2>
          <p className="text-gray-300 text-sm mb-5">
            Escolha a sua demanda principal para ver a resposta direta:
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
              <span>Móveis, Casa e Reparos Eventuais</span>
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
              <span>Alvenaria Pesada e Obra Contínua</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>
          </div>

          {quizProfile && (
            <div className="mt-5 p-4 bg-gray-800/80 border border-gray-700 rounded-xl text-sm text-gray-200 leading-relaxed">
              {quizProfile === 'casa' ? (
                <p>
                  Recomendação direta: a{' '}
                  <a href="#philco-ppf120mf" className="text-[#FFD700] font-bold underline">
                    Philco Force PPF120MF (3 em 1)
                  </a>{' '}
                  resolve bem com 20 Nm, 23 posições de torque, impacto leve e maleta pronta com 15 acessórios.
                </p>
              ) : (
                <p>
                  Recomendação direta: para uso intenso diário ou concreto estrutural, máquinas 12V residenciais perdem fôlego cedo; compare alternativas de 18V e 20V no guia de{' '}
                  <a href="/melhor-parafusadeira-custo-beneficio/" className="text-[#FFD700] font-bold underline">
                    melhores parafusadeiras custo-benefício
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
            Principal Modelo Philco Analisado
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

        {/* Review Completo PPF120MF */}
        <section id="philco-ppf120mf" className="scroll-mt-24 mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
            Parafusadeira e Furadeira Philco Force 3 em 1 PPF120MF
          </h2>
          <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
            <img
              src="/images/blog/melhor-parafusadeira/Parafusadeira Philco Force 3 em 1 PPF120MF.webp"
              alt="Parafusadeira e Furadeira Philco Force 3 em 1 PPF120MF com maleta e acessórios"
              width={800}
              height={533}
              loading="lazy"
              className="max-h-80 w-auto object-contain mix-blend-multiply"
            />
          </div>

          <div className="text-gray-700">
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              O carro-chefe da marca combina três funções em uma única máquina de 12V: parafusadeira, furadeira sem impacto e furadeira com impacto para pequenos furos em paredes leves.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Um detalhe muito útil no dia a dia é a área magnética no topo da carcaça, que segura parafusos e pontas reservas enquanto você trabalha em escadas ou armários sem deixá-los cair.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Seus 23 níveis de embreagem alcançam até 20 Nm de torque — valor sólido na categoria 12V — e permitem ajustar o aperto ideal conforme explicamos no guia de{' '}
              <a href="/qual-o-melhor-torque-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                torque para parafusadeira
              </a>
              .
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              O gatilho traz controle variável até 1.500 rpm junto ao mandril de aperto rápido de 10 mm (3/8&quot;), bateria de íons de lítio de 1.500 mAh com indicador de carga, carregador bivolt, maleta rígida e 15 acessórios focados em madeira e bits.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Fique atento apenas ao peso de cerca de 1,4 kg na máquina (2,7 kg considerando o kit completo na maleta) e ao foco em uso doméstico, já que exigência profissional pesada pode acelerar o desgaste do mandril.
            </p>
          </div>

          <AffiliateCard id="Parafusadeira Philco Force 3 em 1 PPF120MF" />

          {/* Tabela Ficha Técnica */}
          <div className="bg-gray-50 rounded-xl p-6 md:p-7 border border-gray-200 mt-8">
            <h3 className="text-xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
              <Info className="text-[#854d0e]" /> Especificações Técnicas da PPF120MF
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
                <li>Torque forte de 20 Nm com 23 posições de ajuste</li>
                <li>Área magnética no corpo evita perder parafusos</li>
                <li>Indicador de carga e função 3 em 1 com impacto leve</li>
                <li>Acompanha maleta rígida com 15 acessórios e carregador bivolt</li>
              </ul>
            </div>
            <div className="bg-red-50 p-6 rounded-xl border border-red-100">
              <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                <X size={18} /> Contras
              </h4>
              <ul className="space-y-2 text-red-800 text-sm">
                <li>Acessórios do kit são voltados principalmente a madeira</li>
                <li>Peso completo de 2,7 kg e não indicada para obra pesada</li>
              </ul>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-yellow-50 p-5 rounded-xl border border-[#FFD700]/40">
              <h4 className="font-bold text-[#713f12] mb-2 text-sm uppercase">Quando vale a pena</h4>
              <p className="text-sm text-gray-700 leading-relaxed">
                Para quem quer uma máquina completa 12V com impacto ocasional, boa pegada e garantia nacional de 1 ano sem pagar caro por linhas industriais.
              </p>
            </div>
            <div className="bg-gray-50 p-5 rounded-xl border border-gray-200">
              <h4 className="font-bold text-gray-800 mb-2 text-sm uppercase">Quando evitar</h4>
              <p className="text-sm text-gray-700 leading-relaxed">
                Se sua rotina envolve uso profissional todos os dias, perfurações largas em concreto ou demanda de duas baterias extras na caixa.
              </p>
            </div>
          </div>
        </section>

        <BunnerDoMeio />

        {/* Banner de Cross-Sell */}
        <section className="my-16 bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2 text-[#854d0e] font-bold text-xs uppercase tracking-wider mb-2">
            <ShoppingBag size={18} />
            Complementos Para Sua Philco
          </div>
          <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-2">
            Brocas de Alvenaria, Ferro e Pontas Para Ampliar o Kit Original
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mb-6">
            Como os 15 acessórios que acompanham a PPF120MF atendem principalmente madeira e parafusamento leve, ter brocas de vídea e bits de qualidade faz diferença na parede e no aço.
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

        {/* Segurança, Marca, Fabricação e Garantia */}
        <section className="my-16 text-gray-700">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
            Cuidados de Uso, Origem Britânia e Assistência no Brasil
          </h2>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Antes do primeiro serviço, faça uma carga completa da bateria de 12V e comece sempre regulando o seletor de torque em níveis baixos ao montar MDF para evitar que o parafuso afunde na chapa.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Ative o seletor de impacto exclusivamente em alvenaria leve e mantenha a máquina no modo simples em madeira ou metal — entenda melhor na comparação entre{' '}
            <a href="/furadeira-com-ou-sem-impacto/" className="text-[#854d0e] font-semibold hover:underline">
              furadeira com ou sem impacto
            </a>
            .
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Com trajetória iniciada nos EUA em 1892 e atuação consolidada no Brasil desde meados do século XX, a Philco opera hoje sob gestão e rede logística da Britânia.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Isso garante fabricação com cadeia nacional integrada, peças mais fáceis de achar sem demora de importação e garantia oficial de 12 meses com rede de autorizadas espalhada pelo país.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Se quiser confrontar a proposta da Philco com outra marca popular no segmento residencial, veja também nossa análise completa de{' '}
            <a href="/parafusadeira-wap-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
              parafusadeira WAP é boa
            </a>
            .
          </p>

          {/* Box Dica do Especialista */}
          <div className="mt-8 bg-yellow-50 border-l-4 border-[#FFD700] rounded-r-xl p-6 text-gray-800 shadow-sm">
            <h3 className="font-bold text-[#713f12] text-lg mb-2">Dica do Especialista Para Conservar o Mandril</h3>
            <p className="leading-relaxed text-sm sm:text-base text-gray-700 mb-3">
              Nos relatos de quem força a PPF120MF em concreto duro, o mandril de aperto rápido costuma ser o primeiro ponto a apresentar folga por excesso de pressão manual.
            </p>
            <p className="leading-relaxed text-sm sm:text-base text-gray-700">
              Para evitar desgaste precoce, mantenha a base magnética livre de limalha metálica, trave a broca bem alinhada nas três castanhas e guarde a máquina na maleta rígida longe de umidade.
            </p>
          </div>
        </section>

        <BunnerDoMeio />

        {/* FAQ Interativo */}
        <section className="my-16">
          <div className="flex items-center gap-2 text-[#854d0e] font-bold text-xs uppercase tracking-wider mb-2">
            <HelpCircle size={18} />
            Tire Suas Dúvidas
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6">
            Perguntas Frequentes Sobre a Parafusadeira Philco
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
            Conclusão: A Furadeira e Parafusadeira Philco Vale a Pena?
          </h2>
          <p className="text-gray-200 mb-4 leading-relaxed text-base sm:text-lg">
            Sim para uso residencial e bricolagem: a Philco Force 3 em 1 PPF120MF se destaca pelos 20 Nm de torque, área magnética para parafusos, maleta com 15 acessórios e suporte nacional apoiado pela rede Britânia.
          </p>
          <p className="text-gray-200 mb-4 leading-relaxed text-base sm:text-lg">
            Ela evita os riscos de ferramentas importadas sem garantia e resolve com folga montagens de móveis, prateleiras e pequenos furos em madeira ou parede leve.
          </p>
          <p className="text-gray-200 mb-6 leading-relaxed text-base sm:text-lg">
            Respeitando o limite doméstico para não sobrecarregar o mandril em concreto pesado, é uma compra prática, bem respaldada no pós-venda e equilibrada no preço.
          </p>

          <a
            href="#vitrine"
            className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] font-bold px-6 py-3 rounded-xl inline-flex items-center gap-2 no-underline transition-colors shadow-sm"
          >
            Ver Oferta na Vitrine
            <ArrowRight size={18} />
          </a>
        </section>
      </div>

      <ExitIntentPopup />
    </article>
  );
};
