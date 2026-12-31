import React, { useState } from 'react';
import { BunnerDoMeio as BannerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface BitSpecRow {
  material: string;
  bitType: string;
  machineRequirement: string;
  chuckCare: string;
}

const bitSpecRows: BitSpecRow[] = [
  {
    material: 'Madeira e MDF',
    bitType: 'Broca três pontas ou ponta chata',
    machineRequirement: 'Parafusadeira comum ou 2 em 1 sem impacto',
    chuckCare: 'Centralizar a haste cilíndrica ou sextavada nas três garras',
  },
  {
    material: 'Ferro, alumínio e aço leve',
    bitType: 'Broca de aço rápido (HSS)',
    machineRequirement: 'Parafusadeira com 2 marchas e boa firmeza no punho',
    chuckCare: 'Apertar firme para não patinar e aguardar esfriar antes de soltar',
  },
  {
    material: 'Parede, tijolo e concreto leve',
    bitType: 'Broca de vídea (metal duro)',
    machineRequirement: 'Furadeira parafusadeira com função impacto ativa',
    chuckCare: 'Limpar o pó mineral do mandril após cada uso para evitar travas',
  },
];

const removalSteps = [
  {
    number: 1,
    title: 'Identifique o tipo de mandril da ferramenta',
    paragraphs: [
      'Antes de forçar qualquer peça na ponta da máquina, observe se o mandril é de aperto rápido ou se utiliza chave dentada.',
      'No sistema de aperto rápido, você vê um anel plástico ou metálico serrilhado que gira diretamente com as mãos para abrir e fechar as três garras internas.',
      'Já no mandril com chave, existem pequenos furos laterais ao redor do colar metálico onde se encaixa uma chave específica com ponta dentada.',
    ],
  },
  {
    number: 2,
    title: 'Confira botões ou travas de liberação do eixo',
    paragraphs: [
      'Diversas parafusadeiras modernas contam com trava automática de eixo (spindle lock) ou botões de liberação na base do mandril.',
      'Quando o eixo trava sozinho com o motor parado, basta girar apenas o colar frontal sem precisar segurar uma segunda luva traseira.',
      'Consulte o manual caso encontre alavancas específicas no seu modelo para não aplicar pressão na direção errada e danificar o mecanismo interno.',
    ],
  },
  {
    number: 3,
    title: 'Retire a broca girando no sentido correto',
    paragraphs: [
      'Desconecte a bateria ou tire o cabo da tomada antes de encostar na ponta da ferramenta, eliminando qualquer risco de acionamento acidental do gatilho.',
      'Segure o corpo da parafusadeira firme, apoie a outra mão na base do anel frontal (ou encaixe a chave de mandril no furo lateral) e gire no sentido anti-horário olhando de frente.',
      'Assim que as três castanhas recuarem e aliviarem a pressão sobre a haste metálica, puxe a broca reto para fora com suavidade.',
    ],
  },
  {
    number: 4,
    title: 'Inspecione e limpe as castanhas após a remoção',
    paragraphs: [
      'Depois que a broca sair, abra o mandril e observe se há pó de gesso, serragem fina ou limalha metálica acumulada entre as garras.',
      'Esses resíduos secam a rosca interna do mecanismo e são os principais responsáveis por fazer a próxima broca girar torta ou emperrar na troca.',
      'Passe um pincel seco de cerdas firmes, feche e abra o curso completo manualmente para confirmar o deslize suave antes de guardar a máquina.',
    ],
  },
  {
    number: 5,
    title: 'O que fazer se a broca quebrar dentro do mandril',
    paragraphs: [
      'Se a haste partir rente às castanhas, mantenha a bateria desconectada e abra o mandril totalmente no sentido anti-horário para liberar a pressão das garras.',
      'Com um alicate de bico fino, segure firme a ponta restante e puxe em linha reta; se houver ferrugem ou pó compactado, aplique uma gota de desengripante e aguarde alguns minutos.',
      'Nunca bata com martelo nem enfie chaves de fenda entre as garras; se o anel inteiro continuar imóvel, siga o método completo para destravar parafusadeira sem danificar a rosca.',
    ],
    linkNote: {
      href: '/como-destravar-parafusadeira/',
      prefix: 'O anel externo do mandril travou por completo junto com a haste? Veja ',
      anchor: 'como destravar parafusadeira',
      suffix: ' em etapas seguras na bancada.',
    },
    image: {
      src: '/images/blog/melhor-parafusadeira-custo-beneficio/Broca-quebrada-na-parafusadeira.webp',
      alt: 'Remoção cuidadosa de haste de broca quebrada presa no mandril da parafusadeira',
      title: 'Como retirar broca quebrada do mandril da parafusadeira',
    },
  },
  {
    number: 6,
    title: 'Entenda a confusão sobre o "bicho do mofo" e proteja contra umidade',
    paragraphs: [
      'Ao pesquisar por broca na oficina, muita gente esbarra na palavra usada também para o besouro xilófago conhecido como broca ou bicho-da-madeira.',
      'Embora a semelhança seja apenas no nome popular, umidade excessiva e má ventilação atraem mofo e aceleram a oxidação das partes de aço da ferramenta.',
      'Ferrugem interna trava justamente as roscas das castanhas do mandril, por isso guardar a parafusadeira limpa e seca evita futuros emperramentos.',
    ],
  },
];

const faqItems: { question: string; paragraphs: React.ReactNode[] }[] = [
  {
    question: 'Como soltar uma broca quando o mandril de aperto rápido travou com a força do furo?',
    paragraphs: [
      'Com a bateria retirada, envolva o anel frontal com um pano grosso ou luva de borracha para ganhar aderência sem machucar a mão e gire com pulso firme no sentido anti-horário.',
      'Se o modelo tiver duas luvas giratórias, segure a de trás parada enquanto gira apenas a ponta frontal no sentido de abertura.',
    ],
  },
  {
    question: 'Posso usar qualquer broca comum na minha parafusadeira sem medo de travar?',
    paragraphs: [
      'Você deve respeitar tanto a espessura máxima suportada pelo mandril (geralmente 10 mm ou 13 mm) quanto a dureza do material perfurado.',
      'Brocas de vídea em concreto exigem máquina com função impacto ativa para não sobrecarregar o motor nem superaquecer a haste.',
    ],
  },
  {
    question: 'Por que a broca fica patinando dentro do mandril mesmo depois de apertar bem?',
    paragraphs: [
      'Isso costuma acontecer quando a haste fica apoiada em apenas duas das três castanhas ou quando há sujeira presa na rosca impedindo o fechamento paralelo.',
      'Abra totalmente, limpe o pó interno com pincel seco e confira se o aperto alcançou o estalo final do mandril antes de furar.',
    ],
  },
  {
    question: 'Quando vale trocar o mandril inteiro depois de uma broca presa?',
    paragraphs: [
      'Se os dentes internos das castanhas estiverem gastos deixando qualquer broca escorregar ou se o eixo apresentar folga lateral visível, a substituição resolve definitivamente.',
      'Confira o processo passo a passo no nosso guia dedicado.',
    ],
  },
];

const Check = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const AlertTriangle = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const Wrench = ({ size = 24, className = '' }: { size?: number; className?: string }) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  </svg>
);

const ShieldAlert = ({ size = 32, className = '' }: { size?: number; className?: string }) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

const Lightbulb = ({ size = 32, className = '' }: { size?: number; className?: string }) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
    <path d="M9 18h6" />
    <path d="M10 22h4" />
  </svg>
);

const ChevronDown = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const ChevronUp = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="18 15 12 9 6 15" />
  </svg>
);

export const ComoTirarABrocaDaParafusadeira: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="font-sans bg-white text-[#1a1a1a]">
      {/* 1. HERO ESCURO */}
      <div className="relative bg-[#1a1a1a] text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blog/melhor-parafusadeira-custo-beneficio/Como-tirar-a-broca-da-parafusadeira.webp"
            alt="Remoção correta da broca presa no mandril da parafusadeira sobre bancada"
            title="Como Tirar a Broca da Parafusadeira"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-25 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black mb-6 leading-tight uppercase tracking-tighter">
            Como Tirar a Broca da Parafusadeira:
            <span className="block text-[#FFD700] mt-1">Passo a Passo Mesmo Com Mandril Preso</span>
          </h1>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-gray-300 text-sm">
            <div className="flex items-center gap-2">
              <span>Por</span>
              <a
                href="/author/severino-torquato/"
                className="flex items-center gap-3 hover:text-[#FFD700] transition-colors font-bold group bg-white/5 pr-4 rounded-full border border-white/10"
              >
                <img
                  src="/images/autores/severino-torquato-small.webp"
                  alt=""
                  aria-hidden="true"
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full border-2 border-[#FFD700] group-hover:scale-105 transition-transform"
                />
                <span>Severino Torquato</span>
              </a>
            </div>
            <span className="hidden sm:inline text-gray-500">•</span>
            <span className="text-gray-400">Técnico em Manutenção</span>
          </div>
        </div>
      </div>

      {/* Conteúdo Centralizado */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 2. INTRODUÇÃO DIDÁTICA */}
        <section className="space-y-4 prose prose-lg max-w-none text-gray-700 mb-12">
          <p className="lead text-xl md:text-2xl font-medium text-gray-800 border-l-4 border-[#FFD700] pl-6 py-2 mb-5 leading-relaxed">
            Forçar o mandril com alicate na tentativa de soltar uma broca emperrada costuma rachar a capa externa e danificar a trava interna do eixo.
          </p>
          <p className="mb-5 leading-relaxed">
            Entender como tirar a broca da parafusadeira corretamente começa por identificar se o encaixe é de aperto rápido manual ou por chave dentada e girar na direção exata de abertura.
          </p>
          <p className="mb-5 leading-relaxed">
            Mesmo quando a haste quebra rente às castanhas ou o pó de obra trava a rosca, o método certo libera o acessório em minutos sem prejudicar o equipamento.
          </p>

          <div className="w-full flex justify-center my-8">
            <img
              src="/images/blog/melhor-parafusadeira-custo-beneficio/Como-tirar-a-broca-da-parafusadeira.webp"
              alt="Mãos soltando o mandril de aperto rápido para retirar a broca da parafusadeira com segurança"
              title="Retirada segura da broca no mandril da parafusadeira"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-100 max-w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
        </section>

        {/* 3. MANDRIL, COMPATIBILIDADE E TIPOS DE BROCA */}
        <section className="mb-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Como Funciona o Mandril e Quais Brocas Usar
          </h2>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none mb-8">
            <p className="mb-4 leading-relaxed">
              O mandril funciona como uma pinça de três castanhas metálicas que avançam ou recuam sobre uma rosca interna para centralizar e travar o acessório no eixo do motor.
            </p>
            <p className="mb-4 leading-relaxed">
              Parafusadeiras aceitam brocas perfeitamente dentro da abertura máxima do mandril, desde que você use a geometria certa para cada material e evite forçar alvenaria dura em modelos sem impacto.
            </p>
            <p className="mb-4 leading-relaxed">
              Para acertar na escolha antes de furar madeira, metal ou parede, confira nosso guia completo sobre{' '}
              <a
                href="/como-saber-qual-broca-usar-na-furadeira/"
                className="text-[#854d0e] font-semibold hover:underline"
              >
                como saber qual broca usar na furadeira
              </a>
              .
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="bg-[#1a1a1a] text-white">
                <tr>
                  <th className="p-3.5 font-bold">Material</th>
                  <th className="p-3.5 font-bold">Broca Indicada</th>
                  <th className="p-3.5 font-bold">Exigência na Ferramenta</th>
                  <th className="p-3.5 font-bold">Cuidado no Mandril</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-gray-700">
                {bitSpecRows.map((row) => (
                  <tr key={row.material} className="hover:bg-gray-50 transition-colors">
                    <td className="p-3.5 font-semibold text-[#1a1a1a]">{row.material}</td>
                    <td className="p-3.5">{row.bitType}</td>
                    <td className="p-3.5">{row.machineRequirement}</td>
                    <td className="p-3.5 text-[#713f12] font-medium">{row.chuckCare}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. CHECKLIST DE BANCADA */}
        <section className="mb-12 bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-[#FFD700] text-[#1a1a1a] p-2.5 rounded-xl shrink-0">
              <Wrench size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-[#1a1a1a] uppercase tracking-tight">
                O Que Separar Antes de Soltar a Broca
              </h2>
              <p className="text-sm text-gray-600 mt-1 mb-1">
                Itens simples que evitam marcar o mandril e facilitam a remoção até de hastes presas:
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Pano Grosso ou Luva Firme</span>
                <span className="text-xs text-gray-600">Melhora a pegada no anel serrilhado sem escorregar nem machucar a mão.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Chave Dentada (Se Aplicável)</span>
                <span className="text-xs text-gray-600">Encaixa no furo lateral dos mandris tradicionais para aliviar o aperto.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Alicate de Bico Fino e Desengripante</span>
                <span className="text-xs text-gray-600">Indispensáveis se a broca quebrar rente ou travar por oxidação leve.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Pincel Seco de Cerdas Firmes</span>
                <span className="text-xs text-gray-600">Limpa poeira de gesso e cavaco das garras antes de colocar outra ponta.</span>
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
            Passo a Passo: Como Tirar a Broca da Parafusadeira
          </h2>

          {removalSteps.map((step) => (
            <section key={step.number} className="space-y-4">
              <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
                <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                  {step.number}
                </span>
                {step.title}
              </h3>
              <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
                {step.paragraphs.map((paragraph, index) => (
                  <p key={index} className="mb-4 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
                {step.linkNote && (
                  <p className="mb-4 leading-relaxed">
                    {step.linkNote.prefix}
                    <a
                      href={step.linkNote.href}
                      className="text-[#854d0e] font-semibold hover:underline"
                    >
                      {step.linkNote.anchor}
                    </a>
                    {step.linkNote.suffix}
                  </p>
                )}
              </div>

              {step.image && (
                <div className="w-full flex justify-center my-6">
                  <img
                    src={step.image.src}
                    alt={step.image.alt}
                    title={step.image.title}
                    width={800}
                    height={533}
                    className="rounded-2xl shadow-sm border border-gray-100 max-w-full h-auto object-cover"
                    loading="lazy"
                  />
                </div>
              )}
            </section>
          ))}
        </div>

        {/* 7. BOX DE ALERTA DE SEGURANÇA */}
        <section className="mt-14 bg-amber-50 border-l-4 border-amber-500 p-6 sm:p-8 rounded-r-2xl shadow-sm">
          <div className="flex items-start gap-4">
            <div className="text-amber-600 shrink-0 mt-1">
              <ShieldAlert size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-amber-900 mb-3 uppercase tracking-wide">
                Alerta de Segurança Antes de Encostar na Broca
              </h3>
              <div className="space-y-3 text-sm text-amber-950 font-medium">
                <p className="mb-3 leading-relaxed">
                  Logo após furar chapas metálicas ou concreto, a ponta e o corpo da broca ficam extremamente quentes e podem queimar os dedos ao toque direto.
                </p>
                <p className="mb-3 leading-relaxed">
                  Jamais acione o gatilho segurando o corpo da broca nua na tentativa de afrouxar ou apertar o mandril rapidamente.
                </p>
                <p className="leading-relaxed">
                  Mantenha sempre a bateria fora do encaixe e utilize luvas firmes ao lidar com fragmentos cortantes de brocas quebradas.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. ERROS COMUNS VS PRÁTICA RECOMENDADA */}
        <section className="mt-14">
          <h2 className="text-2xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            O Que Evitar vs. Prática Recomendada na Troca
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-red-50 p-6 rounded-2xl border border-red-200">
              <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
                <AlertTriangle size={20} className="text-red-600" /> O que NÃO Fazer
              </h4>
              <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                <li>Prender a capa plástica do mandril direto com alicate de pressão.</li>
                <li>Bater na ponta da broca com martelo tentando destravar as castanhas.</li>
                <li>Deixar a máquina guardada com pó de alvenaria ou umidade nas garras.</li>
                <li>Prender broca fina apoiada fora do centro entre apenas duas castanhas.</li>
              </ul>
            </div>

            <div className="bg-yellow-50 p-6 rounded-2xl border border-[#FFD700]/50">
              <h4 className="font-bold text-[#713f12] mb-3 flex items-center gap-2 text-base">
                <Check size={20} className="text-[#854d0e]" /> Prática Recomendada
              </h4>
              <ul className="space-y-2 text-gray-800 text-sm list-disc list-inside">
                <li>Retirar a bateria ou desligar da tomada antes de abrir ou fechar o mandril.</li>
                <li>Limpar poeira acumulada com pincel seco no fim de cada trabalho.</li>
                <li>Centralizar a haste até o fundo das garras antes de girar o anel até travar.</li>
                <li>Armazenar a ferramenta seca e sem broca presa na ponta do eixo.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 9. PERGUNTAS FREQUENTES */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">
            Perguntas Frequentes Sobre Troca e Remoção de Brocas
          </h2>

          <div className="space-y-4">
            {faqItems.map((faq, index) => {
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
                      {faq.paragraphs.map((p, pIndex) => {
                        if (index === 3 && pIndex === 1) {
                          return (
                            <p key={pIndex} className="mb-3 leading-relaxed">
                              Veja todos os passos seguros em{' '}
                              <a
                                href="/como-trocar-o-mandril-da-furadeira/"
                                className="text-[#854d0e] font-semibold hover:underline"
                              >
                                como trocar o mandril da furadeira
                              </a>
                              .
                            </p>
                          );
                        }
                        return (
                          <p key={pIndex} className="mb-3 leading-relaxed">
                            {p}
                          </p>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* 10. CONSIDERAÇÕES FINAIS */}
        <section className="mt-16 pt-12 border-t-4 border-[#FFD700]">
          <div className="bg-[#1a1a1a] p-8 sm:p-12 rounded-3xl text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-yellow-300 via-[#FFD700] to-amber-500" />

            <h2 className="text-2xl sm:text-3xl font-black text-white mb-6 uppercase tracking-tight">
              Troca Rápida e Mandril Preservado na Oficina
            </h2>

            <div className="prose prose-lg text-gray-300 max-w-none mx-auto font-medium space-y-4 text-sm sm:text-base">
              <p className="mb-4 leading-relaxed">
                Saber exatamente como tirar a broca da parafusadeira evita danos caros às castanhas e reduz qualquer imprevisto na bancada a poucos segundos de ajuste.
              </p>
              <p className="mb-4 leading-relaxed">
                Respeitando a desconexão da energia, identificando o tipo de aperto e mantendo a rosca limpa do pó mineral, as trocas voltam a correr livres na mão.
              </p>
              <p className="leading-relaxed">
                Adote esse cuidado preventivo após cada obra e mantenha sua ferramenta centralizada e pronta para o próximo serviço.
              </p>
            </div>
          </div>
        </section>

        {/* 11. DICA DE OURO DA OFICINA */}
        <div className="mt-12 bg-yellow-50 border-l-4 border-[#FFD700] p-6 sm:p-8 rounded-r-2xl shadow-sm flex flex-col sm:flex-row gap-5 items-start">
          <div className="bg-yellow-100 p-3 rounded-full text-[#854d0e] shrink-0 hidden sm:block">
            <Lightbulb size={32} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#713f12] mb-2">
              Dica de Ouro da Oficina
            </h3>
            <div className="space-y-3 text-gray-800 text-sm leading-relaxed">
              <p className="mb-3 leading-relaxed">
                Quando prender uma broca no mandril de aperto rápido antes de furar madeira dura, dê o aperto final com a mão até sentir a catraca travar e volte apenas um toque mínimo em seguida.
              </p>
              <p className="leading-relaxed">
                Esse leve alívio evita que a dilatação térmica do metal trave o anel após o furo, permitindo soltar a ponta sem esforço no final.
              </p>
            </div>
          </div>
        </div>
      </div>

      <ExitIntentPopup />
    </div>
  );
};

export default ComoTirarABrocaDaParafusadeira;
