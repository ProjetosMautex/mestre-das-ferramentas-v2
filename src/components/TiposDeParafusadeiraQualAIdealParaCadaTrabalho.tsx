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

export const TiposDeParafusadeiraQualAIdealParaCadaTrabalho: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const categoryComparisonRows = [
    {
      type: "Com Fio (Elétrica)",
      power: "Rede 127V ou 220V",
      idealUse: "Bancadas fixas, drywall e marcenaria contínua perto de tomadas",
      watchOut: "Alcance limitado pelo comprimento do cabo e dependência de extensão"
    },
    {
      type: "A Bateria (12V a 20V)",
      power: "Bateria de íons de lítio",
      idealUse: "Montagem de móveis, obras externas, telhados e locais sem energia",
      watchOut: "Modelos de baixa amperagem (1,5 Ah) pedem bateria reserva em uso intenso"
    },
    {
      type: "De Impacto",
      power: "Bateria ou cabo com golpes tangenciais",
      idealUse: "Madeira maciça, chapas metálicas e parafusos longos ou oxidados",
      watchOut: "Exige bits de impacto e não possui embreagem fina para peças frágeis"
    },
    {
      type: "Angular",
      power: "Bateria ou ar comprimido em L",
      idealUse: "Cantos estreitos de armários, painéis elétricos e cofres de motor",
      watchOut: "Ergonomia específica para espaços fechados e menor velocidade em vãos livres"
    },
    {
      type: "Pneumática",
      power: "Ar comprimido via compressor",
      idealUse: "Linhas industriais, oficinas mecânicas e produção repetitiva por turno",
      watchOut: "Depende de compressor, mangueira e lubrificação diária na linha de ar"
    },
    {
      type: "De Precisão",
      power: "Microbateria recarregável ou USB",
      idealUse: "Celulares, notebooks, placas eletrônicas, óculos e pequenos reparos",
      watchOut: "Torque baixo por segurança; não serve para madeira nem buchas na parede"
    }
  ];

  const faqData: { question: string; answer: React.ReactNode[] }[] = [
    {
      question: "Posso usar uma furadeira comum como parafusadeira?",
      answer: [
        "Embora gire no sentido horário e anti-horário em alguns modelos, usar uma furadeira comum sem embreagem de torque gera alto risco de espanar cabeças de parafusos e afundar ou rachar o MDF.",
        "Enquanto a furadeira prioriza rotação elevada para abrir furos, a parafusadeira entrega controle progressivo no gatilho e parada automática da catraca no torque ajustado.",
        <>
          Veja cada detalhe mecânico no comparativo completo sobre <a href="/qual-a-diferenca-entre-parafusadeira-e-furadeira/" className="text-[#854d0e] hover:underline font-semibold">diferença entre parafusadeira e furadeira</a> antes de improvisar na bancada.
        </>
      ]
    },
    {
      question: "Parafusadeiras a bateria dão conta de trabalho profissional?",
      answer: [
        "Sim, especialmente nas plataformas de 18V e 20V com motores sem escovas e baterias de íons de lítio a partir de 4,0 Ah.",
        "Esse conjunto entrega torque real suficiente para vigas de madeira, estruturas metálicas e instalações em série sem depender de tomadas pela obra.",
        "O único cuidado profissional é trabalhar com duas baterias no kit e carregador rápido para manter uma sempre em ciclo de carga."
      ]
    },
    {
      question: "Os bits e brocas são universais entre todos os tipos de parafusadeira?",
      answer: [
        "O encaixe sextavado de 1/4 polegada é o padrão mais adotado em porta-bits e parafusadeiras de impacto, porém a resistência do aço muda bastante entre linhas.",
        "Pontas comuns de aço cromo-vanádio costumam quebrar rápido quando usadas em parafusadeiras de impacto por causa dos golpes tangenciais repetidos.",
        <>
          Para não perder pontas na primeira tarefa pesada, confira nosso guia técnico sobre <a href="/o-que-e-bits-de-parafusadeira/" className="text-[#854d0e] hover:underline font-semibold">bits de parafusadeira</a> e verifique qual liga suporta alto torque.
        </>
      ]
    },
    {
      question: "Como funciona a manutenção preventiva de cada modelo?",
      answer: [
        "Em modelos elétricos com fio ou a bateria, mantenha as aberturas de ventilação do motor livres de serragem e pó de gesso para evitar aquecimento interno.",
        "Baterias de íons de lítio devem ser guardadas em local seco e fresco, evitando armazenamento prolongado com carga totalmente zerada.",
        "Nas parafusadeiras pneumáticas, a drenagem da umidade do compressor e a lubrificação diária na entrada de ar preservam o conjunto de impacto e as palhetas."
      ]
    }
  ];

  return (
    <div className="font-sans bg-white text-[#1a1a1a]">
      {/* 1. HERO SECTION */}
      <div className="relative bg-[#1a1a1a] text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blog/1/tipos-de-parafusadeira-qual-a-ideal-para-cada-trabalho.webp"
            alt="Diferentes tipos de parafusadeira organizados para marcenaria, oficina e manutenção"
            title="Tipos de Parafusadeira para Cada Trabalho"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-25 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black mb-6 leading-tight uppercase tracking-tighter">
            Tipos de Parafusadeira:
            <span className="block text-[#FFD700]">Qual Modelo Escolher para Cada Tarefa</span>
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
            Escolher uma parafusadeira olhando apenas para o preço ou para a potência estampada na caixa costuma colocar uma máquina errada na bancada: pesada demais para móveis leves ou fraca para madeira maciça.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Cada família de parafusadeira foi projetada com engenharia própria para resolver um tipo de torque, acesso físico ou ritmo de trabalho.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Quem trabalha em bancada fixa com montagens em série precisa de alimentação contínua, enquanto quem circula entre cômodos e telhados depende de mobilidade sem cabo.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Já fixações em estruturas densas exigem golpes tangenciais de impacto, ao passo que placas eletrônicas pedem controle mínimo para não rachar componentes sensíveis.
          </p>

          <div className="w-full flex justify-center my-8">
            <img
              src="/images/blog/1/diferenca-entre-os-tipos-de-parafusadeira.webp"
              alt="Comparativo visual entre parafusadeira manual, com fio, a bateria e pneumática na bancada"
              title="Diferença entre os tipos de parafusadeira"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-100 max-w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
        </section>

        {/* 3. DIAGNÓSTICO E TABELA COMPARATIVA */}
        <section className="mb-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            O Que Diferencia Cada Categoria na Prática
          </h2>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none mb-8">
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              O ambiente de trabalho e o material predominante funcionam como o filtro principal antes da compra de qualquer equipamento.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Para artesanato, pequenos reparos em casa ou montagem de armários em MDF, versões leves reduzem o cansaço no punho e entregam mais sensibilidade no gatilho.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Em canteiros de obra, serralherias ou carpintaria estrutural, torque elevado e autonomia energética deixam de ser extras e passam a sustentar a produtividade do dia inteiro.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#1a1a1a] text-white">
                  <th className="p-4 font-bold">Tipo de Parafusadeira</th>
                  <th className="p-4 font-bold">Alimentação</th>
                  <th className="p-4 font-bold">Onde Entrega Mais Resultado</th>
                  <th className="p-4 font-bold">Limitação Principal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {categoryComparisonRows.map((row, index) => (
                  <tr key={index} className="hover:bg-yellow-50/40 transition-colors">
                    <td className="p-4 font-bold text-[#1a1a1a]">{row.type}</td>
                    <td className="p-4 text-gray-700">{row.power}</td>
                    <td className="p-4 text-gray-700">{row.idealUse}</td>
                    <td className="p-4 text-gray-700">{row.watchOut}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. CHECKLIST TÉCNICO ANTES DA COMPRA */}
        <section className="mb-12 bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-[#FFD700] text-[#1a1a1a] p-2.5 rounded-xl">
              <Wrench size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-[#1a1a1a] uppercase tracking-tight">
                O Que Conferir na Ficha Técnica Antes de Escolher
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Avalie esses quatro critérios objetivos para não errar na capacidade da máquina:
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Voltagem Conforme o Esforço</span>
                <span className="text-xs text-gray-600">Modelos de 12V garantem leveza em móveis; linhas de 18V ou 20V encaram madeira maciça e reformas.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Controle de Torque por Embreagem</span>
                <span className="text-xs text-gray-600">Anel regulador com posições numéricas impede que o parafuso afunde ou espane a peça.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Amperagem da Bateria (Ah)</span>
                <span className="text-xs text-gray-600">Para rotinas contínuas longe da tomada, prefira baterias de 4,0 Ah ou kits com duas unidades.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Empunhadura e Tipo de Mandril</span>
                <span className="text-xs text-gray-600">Grip emborrachado e mandril de aperto rápido bem balanceado reduzem fadiga e vibração no punho.</span>
              </div>
            </div>
          </div>
        </section>

        {/* 5. BANNER DO MEIO */}
        <div className="my-12 flex justify-center">
          <BannerDoMeio />
        </div>

        {/* 6. OS 6 TIPOS DE PARAFUSADEIRA EM DETALHES */}
        <div className="space-y-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Quando Usar Cada Tipo de Parafusadeira
          </h2>

          {/* TIPO 1 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                1
              </span>
              Parafusadeira Com Fio: Força Constante em Bancadas
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A parafusadeira elétrica com cabo é a alternativa mais estável quando o serviço acontece perto de tomadas e não admite pausas para recarga.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Por receber energia direta da rede em 127V ou 220V, ela mantém entrega constante de torque do primeiro ao último parafuso do turno.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                É muito usada em marcenarias estacionárias, instalação contínua de chapas de drywall e oficinas onde o operador permanece no mesmo posto.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Se você ainda está em dúvida entre depender de extensão elétrica ou migrar para o sistema portátil, confira também nosso comparativo entre{' '}
                <a href="/qual-melhor-compra-parafusadeira-a-bateria-ou-a-eletrica/" className="text-[#854d0e] font-semibold hover:underline">
                  parafusadeira a bateria ou elétrica
                </a>
                .
              </p>
            </div>

            <div className="w-full flex justify-center my-6">
              <img
                src="/images/blog/1/uso-profissional-da-parafusadeira-com-fio.webp"
                alt="Parafusadeira elétrica com fio operando em bancada fixa de marcenaria"
                title="Uso profissional da parafusadeira com fio"
                width={800}
                height={533}
                className="rounded-2xl shadow-sm border border-gray-100 max-w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
          </section>

          {/* TIPO 2 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                2
              </span>
              Parafusadeira a Bateria: Mobilidade em Obras e Montagens
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A liberdade de movimento é a maior vantagem da parafusadeira a bateria, principalmente quando você sobe em escadas ou monta móveis em cômodos diferentes.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Sem cabos no caminho, o risco de enroscar extensões ou derrubar ferramentas cai drasticamente em serviços externos e instalações de gesso.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Modelos modernos de 18V ou 20V equipados com{' '}
                <a href="/o-que-e-uma-parafusadeira-brushless/" className="text-[#854d0e] font-semibold hover:underline">
                  parafusadeira brushless
                </a>{' '}
                entregam potência comparável à de máquinas com fio e aquecem menos sob uso repetitivo.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para manter o ritmo sem paradas no meio do dia, vale escolher um conjunto com duas baterias intercambiáveis e conferir como escolher a{' '}
                <a href="/melhor-bateria-para-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  melhor bateria para parafusadeira
                </a>
                .
              </p>
            </div>

            <div className="w-full flex justify-center my-6">
              <img
                src="/images/blog/1/praticidade-e-mobilidade-da-parafusadeira-a-bateria.webp"
                alt="Marceneiro utilizando parafusadeira a bateria sem fio durante instalação de móveis"
                title="Praticidade e mobilidade da parafusadeira a bateria"
                width={800}
                height={533}
                className="rounded-2xl shadow-sm border border-gray-100 max-w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
          </section>

          {/* TIPO 3 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                3
              </span>
              Parafusadeira de Impacto: Alto Torque em Materiais Densos
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A parafusadeira de impacto entra em cena quando o aperto exige força elevada que torceria o punho em uma máquina convencional.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Durante a resistência do material, um martelo interno aplica golpes rotativos rápidos no eixo, mantendo a ponta firme na fenda do parafuso.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Ela se destaca na fixação de parafusos longos em madeira maciça, montagem de decks, estruturas metálicas e remoção de roscas oxidadas.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Se você quer entender em detalhes o mecanismo interno e os limites dessa categoria, leia também o guia sobre{' '}
                <a href="/o-que-e-parafusadeira-de-impacto/" className="text-[#854d0e] font-semibold hover:underline">
                  o que é parafusadeira de impacto
                </a>
                .
              </p>
            </div>
          </section>

          {/* TIPO 4 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                4
              </span>
              Parafusadeira Angular: Acesso em Cantos e Nichos Fechados
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A parafusadeira angular resolve situações em que o corpo alongado de uma máquina reta simplesmente não cabe no espaço disponível.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Com cabeça compacta em formato de L, ela leva o encaixe do bit exatamente aos cantos internos de armários, gavetas montadas e painéis elétricos.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Também aparece bastante em oficinas automotivas para soltar parafusos escondidos próximos a carenagens, chicotes e longarinas.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Usar o equipamento angular certo evita improvisos tortos com chaves curtas que costumam riscar a superfície ou espanar o fixador.
              </p>
            </div>

            <div className="w-full flex justify-center my-6">
              <img
                src="/images/blog/1/uso-de-parafusadeira-angular.webp"
                alt="Parafusadeira angular em formato de L alcançando parafuso em espaço estreito"
                title="Uso de parafusadeira angular em locais apertados"
                width={800}
                height={533}
                className="rounded-2xl shadow-sm border border-gray-100 max-w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
          </section>

          {/* TIPO 5 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                5
              </span>
              Parafusadeira Pneumática: Produção Industrial Contínua
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Movida a ar comprimido em vez de motor elétrico ou bateria, a parafusadeira pneumática foi pensada para repetição intensa em ambiente industrial.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Em linhas de montagem e grandes marcenarias onde o gatilho trabalha centenas de vezes por turno, ela suporta uso contínuo sem superaquecimento de bobinas.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                O ponto de atenção está na infraestrutura necessária, pois o desempenho depende de compressor bem dimensionado, filtro regulador e mangueiras sem vazamentos.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Para ver a pressão de trabalho ideal e os cuidados com a rede de ar, acesse o artigo sobre{' '}
                <a href="/como-funciona-parafusadeira-pneumatica/" className="text-[#854d0e] font-semibold hover:underline">
                  como funciona a parafusadeira pneumática
                </a>
                .
              </p>
            </div>

            <div className="w-full flex justify-center my-6">
              <img
                src="/images/blog/1/como-funciona-parafusadeira-pneumatica.webp"
                alt="Parafusadeira pneumática conectada à linha de ar comprimido em bancada industrial"
                title="Parafusadeira pneumática em linha de produção"
                width={800}
                height={533}
                className="rounded-2xl shadow-sm border border-gray-100 max-w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
          </section>

          {/* TIPO 6 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                6
              </span>
              Parafusadeira de Precisão: Eletrônicos e Microparafusos
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Quando o trabalho envolve placas de circuito, notebooks, consoles ou celulares, aplicar força bruta quebra travas plásticas e arranca trilhas em segundos.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                A parafusadeira de precisão tem formato leve semelhante ao de uma caneta grossa, rotação suave e torque reduzido para microparafusos.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Ela acompanha microbits magnéticos específicos como Torx, Pentalobe e Phillips minúsculos, garantindo agilidade sem espanar cabeças delicadas.
              </p>
            </div>

            <div className="w-full flex justify-center my-6">
              <img
                src="/images/blog/1/parafusadeira-de-precisao.webp"
                alt="Parafusadeira de precisão elétrica trabalhando em placa eletrônica e componentes pequenos"
                title="Parafusadeira de precisão para eletrônicos"
                width={800}
                height={533}
                className="rounded-2xl shadow-sm border border-gray-100 max-w-full h-auto object-cover"
                loading="lazy"
              />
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
                Alerta de Segurança na Escolha e no Uso
              </h3>
              <div className="space-y-3 text-sm text-amber-950 font-medium">
                <p className="leading-relaxed">
                  Nunca encaixe bits comuns em uma parafusadeira de impacto, pois os golpes de torção podem estilhaçar a ponta metálica em direção ao rosto ou às mãos.
                </p>
                <p className="leading-relaxed">
                  Sempre desconecte a bateria, o plugue da tomada ou a mangueira de ar comprimido antes de trocar acessórios, limpar cavacos ou ajustar o mandril.
                </p>
                <p className="leading-relaxed">
                  Use óculos de proteção em qualquer aperto de alto torque e firme peças soltas com grampos de marceneiro em vez de segurá-las com a mão livre.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. ERROS COMUNS E COMO EVITÁ-LOS */}
        <section className="mt-14">
          <h2 className="text-2xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Erros Frequentes na Escolha da Parafusadeira
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-red-50 p-6 rounded-2xl border border-red-200">
              <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
                <AlertTriangle size={20} className="text-red-600" /> O que NÃO Fazer
              </h4>
              <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                <li>Usar furadeira comum ou máquina de impacto sem controle fino para apertar MDF e plásticos.</li>
                <li>Comprar kit a bateria de baixa amperagem esperando trabalhar o dia inteiro sem reserva.</li>
                <li>Escolher modelo com fio para telhados, andaimes ou obras externas sem tomada próxima.</li>
                <li>Misturar microbits ou pontas comuns de chave manual no mandril de impacto pesado.</li>
              </ul>
            </div>

            <div className="bg-green-50 p-6 rounded-2xl border border-green-200">
              <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2 text-base">
                <Check size={20} className="text-green-700" /> Prática Recomendada
              </h4>
              <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                <li>Usar parafusadeira 12V com embreagem numerada para móveis planejados e acabamentos.</li>
                <li>Optar por plataformas 18V ou 20V com motor sem escovas e duas baterias em obras.</li>
                <li>Reservar a linha com fio ou pneumática para bancadas fixas com alto volume diário.</li>
                <li>Usar pontas próprias para impacto quando operar com golpe tangencial em madeira dura.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 9. COM OU SEM FIO E MANUTENÇÃO PREVENTIVA */}
        <section className="mt-14">
          <h2 className="text-2xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Com ou Sem Fio e Cuidados para Durar Mais
          </h2>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Se a rotina fica concentrada em uma única bancada com tomada ao lado e repetição alta, o modelo com fio entrega potência contínua sem exigir gestão de baterias.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Para quem monta móveis na casa de clientes ou circula pela obra, os sistemas sem fio economizam tempo ao eliminar extensões e adaptadores.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Independentemente da categoria escolhida, limpe as entradas de ventilação ao final do serviço para que o pó fino de madeira ou gesso não aqueça o motor.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Em máquinas pneumáticas, aplique algumas gotas de óleo específico na entrada de ar diariamente para preservar o mecanismo interno por anos.
            </p>
          </div>
        </section>

        {/* 10. PERGUNTAS FREQUENTES */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">
            Perguntas Frequentes sobre os Tipos de Parafusadeira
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
              A Máquina Certa para Cada Ritmo de Trabalho
            </h2>

            <div className="prose prose-lg text-gray-300 max-w-none mx-auto font-medium space-y-4 text-sm sm:text-base">
              <p className="leading-relaxed">
                Acertar na escolha da parafusadeira significa cruzar o tipo de material, o espaço disponível ao redor do parafuso e a fonte de energia do seu local de trabalho.
              </p>
              <p className="leading-relaxed">
                Modelos a bateria dominam em mobilidade e versatilidade, versões com fio e pneumáticas lideram em bancadas fixas, enquanto impacto, angular e precisão resolvem demandas específicas.
              </p>
              <p className="leading-relaxed">
                Respeitando o torque indicado e usando bits compatíveis com cada mecanismo, o serviço rende mais e o equipamento dura por vários projetos.
              </p>
            </div>
          </div>
        </section>

        {/* 12. BOX DICA DE OURO DA OFICINA */}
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
                Antes de iniciar uma série de fixações em móveis de MDF ou madeira macia, teste o anel de torque em uma sobra do mesmo material começando por um número baixo.
              </p>
              <p className="leading-relaxed">
                Suba a graduação aos poucos até a cabeça do parafuso facear a peça sem afundar, garantindo acabamento uniforme em todo o projeto.
              </p>
            </div>
          </div>
        </div>
      </div>

      <ExitIntentPopup />
    </div>
  );
};

export default TiposDeParafusadeiraQualAIdealParaCadaTrabalho;
