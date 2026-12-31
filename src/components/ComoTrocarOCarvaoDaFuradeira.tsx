import React, { useState } from 'react';
import { BunnerDoMeio as BannerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface MaintenanceCheckRow {
  stage: string;
  whatToCheck: string;
  correctAction: string;
}

const maintenanceCheckRows: MaintenanceCheckRow[] = [
  {
    stage: 'Abertura da carcaça',
    whatToCheck: 'Tampas laterais individuais vs. carcaça inteira bipartida',
    correctAction: 'Fotografar os fios antes de soltar qualquer terminal interno',
  },
  {
    stage: 'Comparação do carvão',
    whatToCheck: 'Comprimento abaixo de 50% do novo ou face lascada',
    correctAction: 'Substituir sempre o par completo respeitando a medida original',
  },
  {
    stage: 'Cabo e plugue',
    whatToCheck: 'Dobras ressecadas, cortes na capa ou fios partidos na entrada',
    correctAction: 'Substituir o cabo inteiro em vez de remendar com fita isolante',
  },
  {
    stage: 'Teste após remontar',
    whatToCheck: 'Giro livre da ventoinha à mão antes de apertar os parafusos',
    correctAction: 'Acionar em velocidade baixa sem carga para assentar o grafite',
  },
];

const replacementSteps = [
  {
    number: 1,
    title: 'Desconecte da tomada e faça a desmontagem com método',
    paragraphs: [
      'Retire o cabo da tomada antes de encostar na chave de fenda e verifique se a furadeira possui tampas externas diretas para o porta-escovas ou se exige abrir toda a carcaça bipartida.',
      'Ao retirar os parafusos externos, guarde-os em uma bandeja magnética na ordem exata de tamanho e separe as duas metades da carcaça sem forçar molas ou travas plásticas.',
      'Antes de desconectar qualquer fio interno, tire uma foto nítida do roteamento elétrico para garantir a remontagem correta sem prensar cabos.',
    ],
    image: {
      src: '/images/blog/melhor-parafusadeira-custo-beneficio/Desmontagem-–-Furadeira.webp',
      alt: 'Desmontagem organizada da carcaça da furadeira sobre bancada para acessar as escovas de carvão',
      title: 'Desmontagem cuidadosa da furadeira na bancada',
    },
  },
  {
    number: 2,
    title: 'Substitua o par de carvão sem tocar o grafite com os dedos',
    paragraphs: [
      'Solte a trava ou levante a mola de pressão usando o alicate de bico fino, desconecte o terminal metálico com delicadeza e retire os dois carvões usados comparando o desgaste em relação às peças novas.',
      'Use luvas limpas ou pinça isolada ao segurar o carvão novo, evitando passar a oleosidade natural da pele na face de contato para não gerar faíscas prematuras.',
      'Insira cada bloco no trilho conferindo se ele desliza livre até encostar no coletor de cobre e recoloque a mola exercendo pressão firme na traseira do carvão.',
    ],
  },
  {
    number: 3,
    title: 'Inspecione o cabo elétrico, limpe a poeira e lubrifique engrenagens',
    paragraphs: [
      'Com a carcaça aberta, passe um pincel macio seco nas entradas de ar, na ventoinha e ao redor do porta-escovas para expulsar o pó de sílica e fuligem abrasiva acumulada.',
      'Verifique toda a extensão do cabo de alimentação junto ao prensa-cabos e ao plugue: se houver trincas ou fios expostos, troque o cabo inteiro em vez de improvisar fita isolante.',
      'Aplique graxa específica para ferramentas elétricas apenas nos dentes da caixa de engrenagens dianteira, mantendo rotor, coletor e porta-escovas completamente secos.',
    ],
  },
  {
    number: 4,
    title: 'Remonte a furadeira, gire a ventoinha e teste sem carga',
    paragraphs: [
      'Acomode o motor e guie cada fio exatamente dentro dos canais plásticos originais antes de fechar a tampa para evitar esmagamentos ou curtos ao apertar os parafusos.',
      'Gire a ventoinha manualmente antes de fechar por completo para confirmar que o rotor roda macio sem atrito metálico em nenhum ponto.',
      'Após apertar os parafusos sem exagero para não trincar o plástico, ligue na tomada correta e acione o gatilho em baixa rotação por trinta segundos sem broca para assentar as escovas.',
    ],
  },
  {
    number: 5,
    title: 'Hábitos para aumentar a durabilidade do novo carvão',
    paragraphs: [
      'Evite forçar o avanço da máquina contra concreto duro até fazer o motor perder rotação, pois a sobrecarga eleva a corrente e carboniza rapidamente o grafite.',
      'Faça pequenas pausas em furos repetitivos mantendo sempre as frestas de ventilação limpas e desobstruídas para o motor trabalhar sempre ventilado.',
      'Utilize somente escovas originais ou equivalentes certificadas para o modelo exato, pois peças genéricas macias demais esfarelam e riscam o coletor.',
    ],
    linkNote: {
      href: '/como-usar-furadeira/',
      prefix: 'Quer revisar a postura correta e o controle de velocidade para poupar o motor? Veja ',
      anchor: 'como usar furadeira',
      suffix: '.',
    },
  },
  {
    number: 6,
    title: 'Quando aproveitar a revisão para trocar um mandril com folga',
    paragraphs: [
      'Se além da perda de potência você notou que a broca gira bamba ou escorrega entre as garras ao furar, aproveite a manutenção para inspecionar também o mandril dianteiro.',
      'Após soltar o parafuso trava interno (rosca esquerda) e desenroscar a peça antiga no sentido anti-horário, limpe bem os filetes do eixo antes de rosquear o mandril novo no sentido horário.',
      'Esse cuidado rápido elimina vibrações excessivas e restaura a firmeza original da ponta de corte.',
    ],
    linkNote: {
      href: '/como-trocar-o-mandril-da-furadeira/',
      prefix: 'Precisa substituir o bico completo com folga? Siga o guia de ',
      anchor: 'como trocar o mandril da furadeira',
      suffix: '.',
    },
  },
];

const faqItems: { question: string; paragraphs: React.ReactNode[] }[] = [
  {
    question: 'O que é e por que o carvão da furadeira se desgasta com o uso?',
    paragraphs: [
      'São dois blocos de grafite prensado que conduzem eletricidade da parte fixa para o induzido giratório do motor, desgastando naturalmente pelo atrito e calor ao longo das horas de trabalho.',
      'Para entender em detalhe o papel de cada peça no circuito interno, veja ',
    ],
  },
  {
    question: 'Quais sinais indicam que chegou a hora de trocar o carvão?',
    paragraphs: [
      'Faiscamento intenso pelas entradas de ar, cheiro forte de queimado, ruídos agudos e queda súbita ou intermitente de rotação indicam desgaste avançado.',
      'Na inspeção visual, troque imediatamente o par assim que os blocos estiverem menores que a metade do tamanho original ou com cantos esfarelando.',
    ],
  },
  {
    question: 'É perigoso trocar o carvão da furadeira em casa sem assistência?',
    paragraphs: [
      'O procedimento é simples e seguro desde que a máquina fique desconectada da tomada o tempo todo e você fotografe os fios antes de abrir a carcaça.',
      'Se encontrar fios derretidos, coletor muito riscado ou rolamentos travados, leve o equipamento a uma assistência autorizada antes de ligar novamente.',
    ],
  },
  {
    question: 'Qual a frequência ideal para inspecionar as escovas e prolongar sua vida útil?',
    paragraphs: [
      'Em uso profissional diário, verifique a cada 20 a 30 horas de trabalho (ou mensalmente); em reparos domésticos ocasionais, uma checagem a cada seis meses costuma bastar.',
      'Manter as saídas de ar desobstruídas, guardar em local seco e evitar sobrecarga constante garantem o maior ciclo de vida útil possível.',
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

export const ComoTrocarOCarvaoDaFuradeira: React.FC = () => {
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
            src="/images/blog/melhor-parafusadeira-custo-beneficio/como-trocar-o-carvao-da-furadeira_.webp"
            alt="Substituição das escovas de carvão no motor de furadeira elétrica sobre bancada"
            title="Como Trocar o Carvão da Furadeira Sem Errar"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-25 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black mb-6 leading-tight uppercase tracking-tighter">
            Como Trocar o Carvão da Furadeira:
            <span className="block text-[#FFD700] mt-1">Desmontagem, Limpeza e Encaixe Seguro</span>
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
            Quando a furadeira começa a falhar no gatilho, perde força sob carga ou solta faíscas intensas atrás do motor, trocar o par de escovas de carvão costuma resolver sem precisar de assistência cara.
          </p>
          <p className="mb-5 leading-relaxed">
            Saber como trocar o carvão da furadeira evita que o bloco gasto até a mola risque o coletor de cobre e condene o induzido inteiro.
          </p>
          <p className="mb-5 leading-relaxed">
            Com atenção ao desligar da tomada, cuidados simples ao abrir a carcaça e limpeza rápida dos trilhos, a ferramenta volta à rotação original em poucos minutos.
          </p>

          <div className="w-full flex justify-center my-8">
            <img
              src="/images/blog/melhor-parafusadeira-custo-beneficio/como-trocar-o-carvao-da-furadeira_.webp"
              alt="Troca de escovas de carvão na carcaça aberta de uma furadeira elétrica"
              title="Substituição de escova de carvão em furadeira"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-100 max-w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
        </section>

        {/* 3. POR QUE TROCAR, QUANDO TROCAR + QUADRO DE CONTROLE */}
        <section className="mb-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Por Que e Quando Trocar o Carvão da Furadeira
          </h2>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none mb-8">
            <p className="mb-4 leading-relaxed">
              Por conduzirem energia elétrica em contato físico constante com o rotor giratório, as escovas sofrem desgaste natural contínuo e devem ser substituídas antes de chegar ao pino ou à mola interna.
            </p>
            <p className="mb-4 leading-relaxed">
              Intervir ao notar faiscamento exagerado, odor de queimado ou queda súbita de força preserva o induzido contra superaquecimento e danos permanentes.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="bg-[#1a1a1a] text-white">
                <tr>
                  <th className="p-3.5 font-bold">Etapa da Troca</th>
                  <th className="p-3.5 font-bold">O Que Verificar</th>
                  <th className="p-3.5 font-bold">Procedimento Seguro</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-gray-700">
                {maintenanceCheckRows.map((row) => (
                  <tr key={row.stage} className="hover:bg-gray-50 transition-colors">
                    <td className="p-3.5 font-semibold text-[#1a1a1a]">{row.stage}</td>
                    <td className="p-3.5">{row.whatToCheck}</td>
                    <td className="p-3.5 text-[#713f12] font-medium">{row.correctAction}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. CHECKLIST DE FERRAMENTAS */}
        <section className="mb-12 bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-[#FFD700] text-[#1a1a1a] p-2.5 rounded-xl shrink-0">
              <Wrench size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-[#1a1a1a] uppercase tracking-tight">
                Ferramentas Que Você Vai Precisar na Bancada
              </h2>
              <p className="text-sm text-gray-600 mt-1 mb-1">
                Separe os itens abaixo antes de abrir a máquina para trabalhar sem perder molas ou parafusos:
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Chaves de Fenda, Phillips ou Torx</span>
                <span className="text-xs text-gray-600">Compatíveis com os parafusos da carcaça ou tampas laterais sem espanar fendas.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Alicate de Bico Fino e Luvas Limpas</span>
                <span className="text-xs text-gray-600">Soltam molas de pressão com firmeza sem engordurar o grafite das peças novas.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Pincel Macio, Pano Seco e Bandeja</span>
                <span className="text-xs text-gray-600">Removem pó de grafite interno e organizam os parafusos sem extraviar nenhum.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Par Novo de Escovas Compatíveis</span>
                <span className="text-xs text-gray-600">Sempre originais para o modelo exato da furadeira (mais graxa própria para engrenagens).</span>
              </div>
            </div>
          </div>
        </section>

        {/* 5. BANNER DO MEIO */}
        <div className="my-12 flex justify-center">
          <BannerDoMeio />
        </div>

        {/* 6. PASSO A PASSO COMPLETO NUMERADO */}
        <div className="space-y-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Passo a Passo Completo: Da Desmontagem ao Teste Final
          </h2>

          {replacementSteps.map((step) => (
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

        {/* 7. BOX DE ALERTA DE MANUSEIO E CABOS */}
        <section className="mt-14 bg-amber-50 border-l-4 border-amber-500 p-6 sm:p-8 rounded-r-2xl shadow-sm">
          <div className="flex items-start gap-4">
            <div className="text-amber-600 shrink-0 mt-1">
              <ShieldAlert size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-amber-900 mb-3 uppercase tracking-wide">
                Cuidados Críticos Com Fios, Oleosidade e Carcaça Aberta
              </h3>
              <div className="space-y-3 text-sm text-amber-950 font-medium">
                <p className="mb-3 leading-relaxed">
                  Jamais encoste os dedos nus na ponta de contato das escovas novas, pois a gordura da pele cria película isolante e provoca faíscas logo nos primeiros giros.
                </p>
                <p className="mb-3 leading-relaxed">
                  Nunca tente remendar um cabo de alimentação cortado ou desencapado apenas com fita isolante; substitua o cabo completo para evitar choques e curtos.
                </p>
                <p className="leading-relaxed">
                  Não passe óleo lubrificante ou desengripante no coletor nem dentro do suporte de grafite, mantendo toda a parte elétrica limpa e seca.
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
                <li>Abrir a carcaça sem conferir antes se o plugue foi retirado da tomada.</li>
                <li>Forçar o encaixe de carvão que ficou preso torto ou de medida diferente.</li>
                <li>Fechar as duas metades da furadeira prendendo cabos internos na borda plástica.</li>
                <li>Trocar apenas um lado mantendo a outra escova antiga já desgastada.</li>
              </ul>
            </div>

            <div className="bg-yellow-50 p-6 rounded-2xl border border-[#FFD700]/50">
              <h4 className="font-bold text-[#713f12] mb-3 flex items-center gap-2 text-base">
                <Check size={20} className="text-[#854d0e]" /> Prática Recomendada
              </h4>
              <ul className="space-y-2 text-gray-800 text-sm list-disc list-inside">
                <li>Fotografar toda a fiação interna antes de soltar os porta-escovas.</li>
                <li>Substituir sempre o par completo usando luvas limpas ou pinça isolada.</li>
                <li>Girar a ventoinha manualmente antes de fechar os parafusos para testar folga.</li>
                <li>Rodar 30 segundos em rotação baixa sem carga antes de voltar a furar.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 9. PERGUNTAS FREQUENTES */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">
            Perguntas Frequentes Sobre a Troca do Carvão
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
                        if (index === 0 && pIndex === 1) {
                          return (
                            <p key={pIndex} className="mb-3 leading-relaxed">
                              Para entender em detalhe o papel de cada peça no circuito interno, veja{' '}
                              <a
                                href="/para-que-serve-o-carvao-da-furadeira/"
                                className="text-[#854d0e] font-semibold hover:underline"
                              >
                                para que serve o carvão da furadeira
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
              Manutenção Simples Que Salva o Motor
            </h2>

            <div className="prose prose-lg text-gray-300 max-w-none mx-auto font-medium space-y-4 text-sm sm:text-base">
              <p className="mb-4 leading-relaxed">
                Substituir o carvão da furadeira no momento certo devolve o torque perdido, reduz faíscas perigosas e evita gastos altos com enrolamento novo ou descarte da máquina.
              </p>
              <p className="mb-4 leading-relaxed">
                Trabalhando com a ferramenta desligada da tomada, mantendo o grafite limpo sem oleosidade e guiando os fios no lugar exato antes de fechar, o serviço fica seguro e rápido.
              </p>
              <p className="leading-relaxed">
                Crie o hábito de checar o comprimento das escovas periodicamente e garanta uma furadeira confiável para qualquer reparo ou obra.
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
                Depois de montar os parafusos e confirmar que a ventoinha gira livre, deixe um par de carvões originais extra guardado junto da chave de mandril dentro da maleta.
              </p>
              <p className="leading-relaxed">
                Quando notar perda repentina de potência no meio de uma instalação em obra, você resolve a troca em dez minutos sem perder o dia atrás de loja de peças.
              </p>
            </div>
          </div>
        </div>
      </div>

      <ExitIntentPopup />
    </div>
  );
};

export default ComoTrocarOCarvaoDaFuradeira;
