import React, { useState } from 'react';
import { BunnerDoMeio as BannerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

const Check = ({ size = 20, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const AlertTriangle = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path>
    <line x1="12" y1="9" x2="12" y2="13"></line>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
  </svg>
);

const Wrench = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
  </svg>
);

const ChevronDown = ({ size = 20, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
);

const ChevronUp = ({ size = 20, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="18 15 12 9 6 15"></polyline>
  </svg>
);

const ShieldAlert = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    <line x1="12" y1="8" x2="12" y2="12"></line>
    <line x1="12" y1="16" x2="12.01" y2="16"></line>
  </svg>
);

const Lightbulb = ({ size = 28, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path>
    <path d="M9 18h6"></path>
    <path d="M10 22h4"></path>
  </svg>
);

export const ComoTrocarOMandrilDaFuradeira: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const chuckComparisonRows = [
    {
      chuckType: "Mandril de Aperto com Chave",
      gripForce: "Fixação máxima nas três castanhas",
      speed: "Exige chave dentada para travar",
      bestFor: "Concreto, metal espesso e furos de impacto contínuo",
      maintenance: "Limpar poeira dos dentes da coroa após furações"
    },
    {
      chuckType: "Mandril de Aperto Rápido",
      gripForce: "Firmeza suficiente para uso versátil",
      speed: "Troca com as mãos em segundos",
      bestFor: "Madeira, drywall, montagem e reparos domésticos",
      maintenance: "Manter lubrificação seca leve para não travar o anel"
    }
  ];

  const faqData: { question: string; answer: React.ReactNode[] }[] = [
    {
      question: "Como saber qual medida de rosca e abertura serve na minha furadeira?",
      answer: [
        "Confira na lateral do mandril antigo ou no manual da máquina a capacidade de abertura em polegadas ou milímetros, geralmente de 3/8 polegada (10 mm) ou 1/2 polegada (13 mm), junto do padrão de rosca do eixo.",
        <>
          Se estiver em dúvida antes de comprar a peça de reposição, consulte o comparativo sobre <a href="/qual-melhor-mandril-para-furadeira/" className="text-[#854d0e] hover:underline font-semibold">melhor mandril para furadeira</a> para conferir tipos de encaixe e aberturas.
        </>
      ]
    },
    {
      question: "Para que lado gira o parafuso interno que trava alguns mandris?",
      answer: [
        "O parafuso central que fica no fundo das castanhas quase sempre usa rosca esquerda invertida para não soltar durante a rotação normal da máquina.",
        "Isso significa que você deve girá-lo no sentido horário para afrouxar e no sentido anti-horário para apertar na montagem final."
      ]
    },
    {
      question: "Quando compensa trocar o mandril em vez de apenas tentar destravá-lo?",
      answer: [
        "Se as pontas das castanhas já estiverem arredondadas fazendo a broca patinar ou se o corpo inteiro tiver folga lateral perceptível no eixo, a troca é o caminho seguro.",
        <>
          Caso o acessório tenha apenas engripado por pó seco após um furo pesado, tente primeiro as etapas do guia de <a href="/como-destravar-parafusadeira/" className="text-[#854d0e] hover:underline font-semibold">como destravar parafusadeira</a> antes de condenar a peça.
        </>
      ]
    },
    {
      question: "Posso usar graxa comum ou óleo grosso para lubrificar o mandril novo?",
      answer: [
        "Evite graxa espessa ou óleo pesado dentro das garras porque eles seguram serragem e pó de parede formando uma pasta abrasiva.",
        "Prefira spray de silicone ou grafite seco em quantidade discreta apenas para manter o deslizamento limpo das castanhas."
      ]
    }
  ];

  return (
    <div className="font-sans bg-white text-[#1a1a1a]">
      {/* 1. HERO SECTION */}
      <div className="relative bg-[#1a1a1a] text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blog/melhor-parafusadeira-custo-beneficio/como-trocar-o-mandril-da-furadeira_.webp"
            alt="Mandril metálico de furadeira sendo preparado para substituição na bancada"
            title="Substituição de Mandril da Furadeira com Segurança"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-25 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black mb-6 leading-tight uppercase tracking-tighter">
            Substituição de Mandril na Bancada:
            <span className="block text-[#FFD700]">Como Trocar o Mandril da Furadeira com Segurança</span>
          </h1>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-gray-300 text-sm">
            <div className="flex items-center gap-2">
              <span>Por</span>
              <a
                href="/author/andre-carvalho/"
                className="flex items-center gap-3 hover:text-[#FFD700] transition-colors font-bold group bg-white/5 pr-4 rounded-full border border-white/10"
              >
                <img
                  src="/images/autores/andre-carvalho-small.webp"
                  alt=""
                  aria-hidden="true"
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full border-2 border-[#FFD700] group-hover:scale-105 transition-transform"
                />
                <span>André Carvalho</span>
              </a>
            </div>
            <span className="hidden sm:inline text-gray-500">•</span>
            <span className="text-gray-400">Especialista em Ferramentas</span>
          </div>
        </div>
      </div>

      {/* Conteúdo Centralizado */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 2. INTRODUÇÃO DIDÁTICA */}
        <section className="space-y-6 prose prose-lg max-w-none text-gray-700 mb-12">
          <p className="lead text-xl md:text-2xl font-medium text-gray-800 border-l-4 border-[#FFD700] pl-6 py-2">
            Quando a broca patina dentro das castanhas mesmo após aperto firme ou gira bamboleando fora de centro, os dentes internos do mandril perderam a capacidade de travamento.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Trocar o mandril da furadeira recupera a precisão do furo sem precisar descartar a máquina inteira ou gastar alto em oficina externa.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Na maioria das furadeiras domésticas e profissionais, a substituição pode ser feita pela frente sem abrir a carcaça, desde que você identifique antes o parafuso trava interno e o sentido da rosca.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Apenas quando o eixo oxida ou gira em falso junto do corpo é necessário desmontar a capa para segurar o conjunto mecânico por dentro.
          </p>

          <div className="w-full flex justify-center my-8">
            <img
              src="/images/blog/melhor-parafusadeira-custo-beneficio/como-trocar-o-mandril-da-furadeira_.webp"
              alt="Visão aproximada de mandril de furadeira em processo de inspeção e troca"
              title="Inspeção e troca de mandril de furadeira"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-100 max-w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
        </section>

        {/* 3. DIAGNÓSTICO: FUNÇÃO, TIPOS E QUANDO TROCAR */}
        <section className="mb-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            O Que Faz o Mandril e Sinais Claros de Desgaste
          </h2>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none mb-8">
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              O mandril funciona como a ponte mecânica que centraliza e trava brocas ou pontas no eixo rotativo do motor.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Se as três castanhas internas não apertam por igual, a vibração lateral força os rolamentos dianteiros, entorta brocas finas e alarga o furo na superfície.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Troque a peça sempre que houver dentes quebrados na coroa de aperto, ferrugem travando a abertura, estalos ao fechar as garras ou escorregamento repetido da haste.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Antes de escolher o modelo substituto, vale comparar a resistência entre aperto com chave e aperto rápido conforme o seu tipo de uso.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#1a1a1a] text-white">
                  <th className="p-4 font-bold">Sistema do Mandril</th>
                  <th className="p-4 font-bold">Força de Aperto</th>
                  <th className="p-4 font-bold">Agilidade na Troca</th>
                  <th className="p-4 font-bold">Uso Mais Indicado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {chuckComparisonRows.map((row, index) => (
                  <tr key={index} className="hover:bg-yellow-50/40 transition-colors">
                    <td className="p-4 font-bold text-[#1a1a1a]">{row.chuckType}</td>
                    <td className="p-4 text-gray-700">{row.gripForce}</td>
                    <td className="p-4 text-gray-700">{row.speed}</td>
                    <td className="p-4 text-gray-700">{row.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. MATERIAIS E FERRAMENTAS NECESSÁRIAS */}
        <section className="mb-12 bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-[#FFD700] text-[#1a1a1a] p-2.5 rounded-xl">
              <Wrench size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-[#1a1a1a] uppercase tracking-tight">
                Ferramentas e Insumos Necessários na Bancada
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Separe esses itens antes de começar para não improvisar alavancas perigosas:
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Chave Allen Grossa e Martelo de Borracha</span>
                <span className="text-xs text-gray-600">Prende nas castanhas para dar o primeiro tranco controlado na rosca sem abrir a carcaça.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Chave Philips e Chave Fixa ou de Mandril</span>
                <span className="text-xs text-gray-600">Soltam o parafuso trava interno e auxiliam a segurar ou abrir a carcaça se necessário.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Desengripante, Pano Seco e Lubrificante Seco</span>
                <span className="text-xs text-gray-600">Liberam rosca enferrujada na retirada e protegem as garras novas sem acumular poeira.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Óculos e Luvas de Proteção</span>
                <span className="text-xs text-gray-600">Evitam cortes nas mãos e respingos nos olhos ao soltar peças travadas ou abrir a carcaça.</span>
              </div>
            </div>
          </div>
        </section>

        {/* 5. BANNER DO MEIO */}
        <div className="my-12 flex justify-center">
          <BannerDoMeio />
        </div>

        {/* 6. PASSO A PASSO NUMERADO */}
        <div className="space-y-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Passo a Passo para Trocar o Mandril Sem e Com Abertura
          </h2>

          {/* ETAPA 1 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                1
              </span>
              Desconecte da Energia e Retire o Parafuso Interno
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Tire o plugue da tomada ou desconecte a bateria antes de encostar nas garras metálicas do mandril.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Abra as três castanhas até o fim do curso e ilumine o fundo do furo central para conferir se existe um parafuso trava de cabeça Philips ou Torx.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Como esse parafuso possui rosca esquerda na maioria das máquinas reversíveis, gire a chave no sentido horário para desatarraxar e remover a trava.
              </p>
            </div>
          </section>

          {/* ETAPA 2 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                2
              </span>
              Troca Sem Abrir a Furadeira Usando Chave Allen
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Com o parafuso interno removido, encaixe a ponta curta de uma chave Allen grossa nas castanhas e aperte firme para não escapar.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Apoie a furadeira na bancada, segure o corpo com firmeza e aplique um golpe seco e controlado com martelo de borracha na extremidade longa da chave Allen no sentido anti-horário.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Se o mandril ainda tiver sextavado ou trava no eixo atrás da base, use uma chave fixa para segurar o eixo enquanto gira a peça no sentido de soltura.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Se antes da troca você precisar remover uma broca que ficou presa nas garras, veja antes como proceder em{' '}
                <a href="/como-tirar-a-broca-da-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  como tirar a broca da parafusadeira
                </a>
                .
              </p>
            </div>

            <div className="w-full flex justify-center my-6">
              <img
                src="/images/blog/melhor-parafusadeira-custo-beneficio/trocar-o-mandril-sem-abrir-a-furadeira.webp"
                alt="Procedimento de soltura do mandril com chave Allen sem abrir a carcaça da furadeira"
                title="Como trocar o mandril sem abrir a furadeira"
                width={800}
                height={533}
                className="rounded-2xl shadow-sm border border-gray-100 max-w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
          </section>

          {/* ETAPA 3 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                3
              </span>
              Troca Com a Furadeira Aberta Quando Estiver Travado
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Caso o eixo gire solto junto do mandril e não tenha trava externa, desmonte os parafusos laterais da carcaça para acessar o conjunto mecânico com segurança.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Aplique desengripante na junção entre a rosca traseira do mandril e o eixo metálico, aguardando alguns minutos antes de forçar.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Imobilize o eixo no torno de bancada protegido com borracha ou madeira e gire o mandril com chave adequada sem pressionar engrenagens nem rolamentos.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Ao montar a carcaça de volta depois da troca, alinhe todos os fios e o seletor de impacto exatamente nos encaixes originais antes de apertar a tampa.
              </p>
            </div>
          </section>

          {/* ETAPA 4 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                4
              </span>
              Limpe a Rosca do Eixo e Instale o Mandril Compatível
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Passe um pano seco com pincel sobre os filetes da ponta do eixo para remover ferrugem solta e restos de trava antiga.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Rosqueie o mandril novo com a mão no sentido horário até encostar no batente, confirme com a chave Allen sem exagerar na força e recoloque o parafuso trava girando no sentido anti-horário.
              </p>
            </div>
          </section>

          {/* ETAPA 5 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                5
              </span>
              Lubrifique com Produto Seco e Teste Sem Carga
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Aplique uma película bem fina de lubrificante seco na abertura das castanhas e movimente o fechamento completo algumas vezes para distribuir.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Prenda uma broca reta para conferir se gira alinhada em baixa velocidade antes de voltar a perfurar materiais rígidos seguindo as boas práticas de{' '}
                <a href="/como-usar-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  como usar furadeira
                </a>
                .
              </p>
            </div>
          </section>
        </div>

        {/* 7. BOX DE ALERTA DE SEGURANÇA */}
        <section className="mt-14 bg-amber-50 border-l-4 border-amber-500 p-6 sm:p-8 rounded-r-2xl shadow-sm">
          <div className="flex items-start gap-4">
            <div className="text-amber-600 shrink-0 mt-1">
              <ShieldAlert size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-amber-900 mb-2 uppercase tracking-wide">
                Alerta de Segurança para o Eixo e o Operador
              </h3>
              <div className="space-y-3 text-sm text-amber-950 font-medium">
                <p className="leading-relaxed">
                  Jamais dê marteladas com marreta ou martelo de ferro diretamente na ponta do mandril porque o choque axial entorta o eixo principal e destrói o rolamento dianteiro.
                </p>
                <p className="leading-relaxed">
                  Se o mandril resistir mesmo após a pancada leve com martelo de borracha na chave Allen, pare e deixe o desengripante agir ou verifique se o parafuso trava interno ainda está no lugar.
                </p>
                <p className="leading-relaxed">
                  Mantenha sempre os cuidados gerais de bancada descritos no guia de{' '}
                  <a href="/seguranca-com-furadeira/" className="text-[#854d0e] hover:underline font-semibold">
                    segurança com furadeira
                  </a>{' '}
                  antes de religar o equipamento na rede elétrica.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. ERROS COMUNS E COMO EVITÁ-LOS */}
        <section className="mt-14">
          <h2 className="text-2xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Erros Frequentes ao Trocar o Mandril
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-red-50 p-6 rounded-2xl border border-red-200">
              <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
                <AlertTriangle size={20} className="text-red-600" /> O que NÃO Fazer
              </h4>
              <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                <li>Girar o mandril forçando na marra sem conferir antes o parafuso central de rosca esquerda.</li>
                <li>Forçar um mandril com passo de rosca diferente até espanar os filetes do eixo do motor.</li>
                <li>Apertar a carcaça plástica ou o corpo do mandril direto no torno sem proteção de borracha.</li>
                <li>Encher o mecanismo interno de graxa pesada que retém serragem e trava as garras depois.</li>
              </ul>
            </div>

            <div className="bg-green-50 p-6 rounded-2xl border border-green-200">
              <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2 text-base">
                <Check size={20} className="text-green-700" /> Prática Recomendada
              </h4>
              <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                <li>Confirmar abertura (3/8 ou 1/2 polegada) e especificação exata da rosca antes de comprar.</li>
                <li>Usar desengripante com paciência em mandris oxidados antes de aplicar alavanca na chave.</li>
                <li>Limpar totalmente a rosca do eixo e montar o parafuso trava invertido após encostar o mandril.</li>
                <li>Testar em baixa rotação sem carga observando alinhamento antes de furar qualquer peça.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 9. DICAS EXTRAS DE CONSERVAÇÃO */}
        <section className="mt-14">
          <h2 className="text-2xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Cuidados Extras para Prolongar a Vida do Novo Mandril
          </h2>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Em mandris de aperto com chave, use sempre os três furos laterais da coroa ao travar brocas grandes para distribuir a pressão por igual.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Evite guardar a furadeira apontada para cima quando o mandril estiver sujo de pó de alvenaria, pois as partículas escorrem direto para o fundo das castanhas.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Uma limpeza simples com pincel seco e gota discreta de lubrificante seco mantém o encaixe suave e evita ter que repetir a troca antes do tempo.
            </p>
          </div>
        </section>

        {/* 10. PERGUNTAS FREQUENTES */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">
            Perguntas Frequentes sobre Troca de Mandril
          </h2>

          <div className="space-y-4">
            {faqData.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm transition-all"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-5 text-left font-bold text-gray-900 flex justify-between items-center gap-4 hover:bg-gray-50 transition-colors"
                  >
                    <span className="text-base sm:text-lg">{faq.question}</span>
                    <span className="text-[#854d0e] shrink-0">
                      {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </span>
                  </button>

                  {openFaq === index && (
                    <div className="px-6 pb-6 pt-2 text-gray-700 text-sm leading-relaxed border-t border-gray-100 bg-gray-50/50 space-y-3">
                      {faq.answer.map((p, pIndex) => (
                        <p key={pIndex} className="leading-relaxed">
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

        {/* 11. CONSIDERAÇÕES FINAIS */}
        <section className="mt-16 pt-12 border-t-4 border-[#FFD700]">
          <div className="bg-[#1a1a1a] p-8 sm:p-12 rounded-3xl text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-yellow-300 via-[#FFD700] to-amber-500"></div>

            <h2 className="text-2xl sm:text-3xl font-black text-white mb-6 uppercase tracking-tight">
              Precisão Recuperada sem Comprometer o Eixo
            </h2>

            <div className="prose prose-lg text-gray-300 max-w-none mx-auto font-medium space-y-4 text-sm sm:text-base">
              <p className="leading-relaxed">
                Trocar o mandril da furadeira fica rápido e seguro quando você verifica antes o parafuso trava interno e respeita o passo de rosca do equipamento.
              </p>
              <p className="leading-relaxed">
                Sem pancadas bruscas no eixo e usando peça compatível em abertura e encaixe, a máquina volta a prender brocas e bits no centro exato.
              </p>
              <p className="leading-relaxed">
                Mantenha a limpeza das castanhas em dia após cada obra para garantir estabilidade e furos limpos por vários anos.
              </p>
            </div>
          </div>
        </section>

        {/* 12. DICA DE OURO DA OFICINA */}
        <div className="mt-12 bg-yellow-50 border-l-4 border-[#FFD700] p-6 sm:p-8 rounded-r-2xl shadow-sm flex flex-col sm:flex-row gap-5 items-start">
          <div className="bg-yellow-100 p-3 rounded-full text-[#854d0e] shrink-0 hidden sm:block">
            <Lightbulb size={32} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#713f12] mb-2">
              Dica de Ouro da Oficina
            </h3>
            <div className="space-y-3 text-gray-800 text-sm leading-relaxed">
              <p className="leading-relaxed">
                Antes de aplicar qualquer força para girar o mandril na bancada, abra as castanhas até o batente máximo e olhe com uma lanterna lá no fundo para ter certeza absoluta de que não há um parafuso trava escondido sob poeira seca.
              </p>
              <p className="leading-relaxed">
                Se houver parafuso e você tentar desrosquear o mandril com ele preso, a rosca interna trava e pode até quebrar a cabeça do fixador dentro do eixo.
              </p>
            </div>
          </div>
        </div>
      </div>

      <ExitIntentPopup />
    </div>
  );
};

export default ComoTrocarOMandrilDaFuradeira;
