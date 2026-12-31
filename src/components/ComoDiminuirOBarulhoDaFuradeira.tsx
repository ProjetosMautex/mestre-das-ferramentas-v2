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

export const ComoDiminuirOBarulhoDaFuradeira: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const noiseDiagnosticRows = [
    {
      soundType: "Zumbido agudo crescente sob carga",
      probableCause: "Sobrecarga do motor, rotação exagerada ou escovas gastas",
      action: "Reduzir pressão manual, ajustar velocidade e conferir escovas de carvão"
    },
    {
      soundType: "Batida seca e rítmica constante",
      probableCause: "Mecanismo de percussão ligado para perfuração em alvenaria",
      action: "Desativar o modo impacto sempre que trabalhar em madeira, MDF ou metal"
    },
    {
      soundType: "Rangido ou chiado metálico contínuo",
      probableCause: "Rolamentos ressecados ou falta de lubrificação nas engrenagens",
      action: "Parar o trabalho e realizar revisão técnica antes de travar o eixo"
    },
    {
      soundType: "Sibilo fino nas frestas da carcaça",
      probableCause: "Entradas de ventilação parcialmente entupidas por serragem ou pó",
      action: "Desconectar da rede e limpar as aberturas com pincel seco ou jato de ar"
    },
    {
      soundType: "Trepidação arrastada e som irregular",
      probableCause: "Broca empenada, mal encaixada ou folga nas castanhas do mandril",
      action: "Centralizar a haste corretamente e checar alinhamento da ponta"
    }
  ];

  const faqData: { question: string; answer: React.ReactNode[] }[] = [
    {
      question: "Furadeiras de impacto são sempre mais barulhentas que modelos comuns?",
      answer: [
        "Sim, porque a engrenagem de catraca percussiva gera dezenas de golpes axiais por segundo que vibram diretamente na parede ou laje.",
        "Sempre que o furo for em madeira, plástico ou chapa metálica, desligue o seletor de impacto para trabalhar com muito menos ruído."
      ]
    },
    {
      question: "A marca e a qualidade de construção influenciam no nível de ruído?",
      answer: [
        "Influenciam bastante, já que modelos bem projetados usam engrenagens usinadas com folga menor, rolamentos selados e borrachas internas que amortecem ressonâncias.",
        "Ferramentas de entrada com carcaça fina e encaixes frouxos costumam vibrar mais e amplificar o som agudo do motor."
      ]
    },
    {
      question: "Brocas cegas realmente aumentam o barulho durante a perfuração?",
      answer: [
        "Aumentam muito, porque a ponta sem corte patina e raspa em vez de fatiar o material com fluidez.",
        <>
          Esse atrito extra obriga você a fazer mais força e eleva a rotação sob esforço, por isso vale conferir sempre se está usando a geometria certa no guia de{' '}
          <a href="/como-saber-qual-broca-usar-na-furadeira/" className="text-[#854d0e] hover:underline font-semibold">
            qual broca usar na furadeira
          </a>
          .
        </>
      ]
    },
    {
      question: "Quais barulhos na furadeira indicam que há problema mecânico interno?",
      answer: [
        "Chiados metálicos agudos, batidas irregulares fora do modo impacto e cheiro forte vindo das escovas são sinais claros de falta de lubrificação ou peça desgastada.",
        "Quando o som muda de timbre de repente no meio de um furo, desligue imediatamente antes que um rolamento trave e queime o induzido."
      ]
    },
    {
      question: "Uma furadeira mais potente faz obrigatoriamente mais barulho?",
      answer: [
        "Não necessariamente, pois máquinas potentes com bom controle eletrônico permitem furar em rotação mais baixa sem forçar o motor no limite.",
        "O excesso de ruído surge quando se usa equipamento muito pesado e ruidoso em rotação máxima para furos simples que poderiam ser feitos suavemente."
      ]
    }
  ];

  return (
    <div className="font-sans bg-white text-[#1a1a1a]">
      {/* 1. HERO SECTION */}
      <div className="relative bg-[#1a1a1a] text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blog/melhor-parafusadeira-custo-beneficio/como-diminuir-o-barulho-da-furadeira_.webp"
            alt="Operador realizando perfuração controlada com redução de ruído e protetor auricular"
            title="Como Diminuir o Barulho da Furadeira na Prática"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-25 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black mb-6 leading-tight uppercase tracking-tighter">
            Controle Acústico na Reforma:
            <span className="block text-[#FFD700]">Como Diminuir o Barulho da Furadeira na Prática</span>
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
        <section className="space-y-6 prose prose-lg max-w-none text-gray-700 mb-12">
          <p className="lead text-xl md:text-2xl font-medium text-gray-800 border-l-4 border-[#FFD700] pl-6 py-2">
            Quando uma furadeira grita além do normal no apartamento ou na oficina, o estrondo raramente vem apenas do motor: broca cega, parede oca ressonando e vibração solta amplificam os decibéis em dobro.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            O som gerado durante uma perfuração nasce da combinação de três fontes simultâneas: o atrito interno do motor e das engrenagens, a vibração do mandril e a resistência da superfície perfurada.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Em paredes de alvenaria ou bancadas metálicas finas, a estrutura inteira age como caixa de ressonância propagando frequências graves e agudas pelos cômodos vizinhos.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Ajustando a seleção da ferramenta, o fio de corte da broca, a firmeza do apoio e barreiras acústicas ao redor do ambiente, você corta o incômodo sonoro sem perder rendimento.
          </p>

          <div className="w-full flex justify-center my-8">
            <img
              src="/images/blog/melhor-parafusadeira-custo-beneficio/como-diminuir-o-barulho-da-furadeira_.webp"
              alt="Ajuste técnico de furadeira com proteção auditiva e controle de vibração na bancada"
              title="Redução de ruído e vibração durante o uso da furadeira"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-100 max-w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
        </section>

        {/* 3. DIAGNÓSTICO DOS TIPOS DE BARULHO */}
        <section className="mb-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            O Que Gera o Ruído na Furadeira e Sinais de Alerta Interno
          </h2>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none mb-8">
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Nem todo som vindo da furadeira é normal de trabalho; muitas vezes o ouvido denuncia um desgaste antes mesmo da máquina quebrar.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Chiados agudos contínuos, rangidos de rolamento seco ou trepidações laterais revelam atrito interno desnecessário que rouba força e aquece a bobina.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Use a tabela abaixo para identificar rapidamente a origem do ruído e corrigir a causa na fonte.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#1a1a1a] text-white">
                  <th className="p-4 font-bold">Tipo de Som</th>
                  <th className="p-4 font-bold">Origem Provável</th>
                  <th className="p-4 font-bold">Ação Recomendada</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {noiseDiagnosticRows.map((row, index) => (
                  <tr key={index} className="hover:bg-yellow-50/40 transition-colors">
                    <td className="p-4 font-bold text-[#1a1a1a]">{row.soundType}</td>
                    <td className="p-4 text-gray-700">{row.probableCause}</td>
                    <td className="p-4 text-gray-700">{row.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. CHECKLIST DE ITENS PARA REDUÇÃO SONORA */}
        <section className="mb-12 bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-[#FFD700] text-[#1a1a1a] p-2.5 rounded-xl">
              <Wrench size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-[#1a1a1a] uppercase tracking-tight">
                Recursos que Mais Ajudam a Silenciar a Perfuração
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Separe esses quatro itens antes de começar o trabalho em cômodos fechados ou condomínios:
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Controle Eletrônico e Seletor Sem Impacto</span>
                <span className="text-xs text-gray-600">Permite rodar em baixa velocidade para madeira e metal sem ativar o ruído da percussão.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Brocas Afiadas por Material</span>
                <span className="text-xs text-gray-600">Corte limpo penetra com menor rotação, reduzindo atrito agudo e esforço no gatilho.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Tapete de Borracha e Painel Acústico</span>
                <span className="text-xs text-gray-600">Amortecem vibração transmitida para a bancada e absorvem ecos pelas paredes próximas.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Protetor Auricular (Abafador ou Plug)</span>
                <span className="text-xs text-gray-600">Protege sua audição contra desgaste cumulativo mesmo ao usar as técnicas de isolamento.</span>
              </div>
            </div>
          </div>
        </section>

        {/* 5. BANNER DO MEIO */}
        <div className="my-12 flex justify-center">
          <BannerDoMeio />
        </div>

        {/* 6. AS 6 SOLUÇÕES PRÁTICAS NUMERADAS */}
        <div className="space-y-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            6 Soluções Simples para Diminuir o Barulho da Furadeira
          </h2>

          {/* SOLUÇÃO 1 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                1
              </span>
              Escolha a Furadeira Certa e Controle a Velocidade
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Dê preferência a furadeiras com controle eletrônico no gatilho e boa vedação em elastômeros, que absorvem vibrações da carcaça antes de se espalharem pelo ambiente.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Evite superdimensionar a máquina em tarefas simples ou manter o impacto ligado onde não precisa; entenda quando cada função atua em{' '}
                <a href="/furadeira-com-ou-sem-impacto/" className="text-[#854d0e] font-semibold hover:underline">
                  furadeira com ou sem impacto
                </a>
                .
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Começar o furo em rotação baixa reduz bastante os decibéis em madeira, drywall e plásticos sem comprometer a precisão.
              </p>
            </div>
          </section>

          {/* SOLUÇÃO 2 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                2
              </span>
              Use Brocas Afiadas e Compatíveis com a Superfície
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Grande parte do chiado estridente nasce na ponta de corte quando você tenta vencer concreto, ferro ou madeira dura com uma broca gasta.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Brocas afiadas e próprias para cada densidade abrem o furo mais rápido, exigem menos pressão do braço e eliminam metade do tempo de barulho ligado.
              </p>
            </div>
          </section>

          {/* SOLUÇÃO 3 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                3
              </span>
              Reduza Vibrações na Bancada e no Mandril
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Apoie peças pequenas sobre tapete ou manta de borracha grossa presos em bancada firme para que o tampo não funcione como tambor amplificando a batida.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Inspecione o aperto do mandril e confira se não há folga lateral nas castanhas causando trepidação; se houver desgaste acentuado, veja{' '}
                <a href="/como-trocar-o-mandril-da-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  como trocar o mandril da furadeira
                </a>
                .
              </p>
            </div>
          </section>

          {/* SOLUÇÃO 4 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                4
              </span>
              Planeje os Horários e Organize o Recinto
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Marque todos os pontos antes com trena e lápis para executar os furos em uma única janela contínua de trabalho em horário permitido pelo condomínio.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Retire latas, caixas metálicas ou prateleiras ocas soltas próximas à parede, pois esses objetos vibram junto e multiplicam a reverberação do ambiente.
              </p>
            </div>
          </section>

          {/* SOLUÇÃO 5 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                5
              </span>
              Faça Manutenção Preventiva de Carvão, Rolamentos e Ar
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Mantenha sempre as saídas de refrigeração livres de pó para que o motor não trabalhe sufocado nem varie a rotação com chiados agudos.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Escovas de carvão gastas ou rolamentos ressecados aumentam muito o barulho metálico; saiba como conferir o desgaste no guia de{' '}
                <a href="/como-trocar-o-carvao-da-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  como trocar o carvão da furadeira
                </a>
                .
              </p>
            </div>
          </section>

          {/* SOLUÇÃO 6 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                6
              </span>
              Use Materiais de Isolamento Acústico ao Redor da Área
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Posicionar placas de espuma acústica, painéis de lã de rocha ou até tapetes grossos e cortinas pesadas no perímetro da bancada absorve frequências agudas antes que ecoem pelo cômodo.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Fechar portas que dão para corredores de eco ajuda a conter a propagação sonora, mantendo sempre uma distância segura da ferramenta em funcionamento.
              </p>
            </div>

            <div className="w-full flex justify-center my-6">
              <img
                src="/images/blog/melhor-parafusadeira-custo-beneficio/Use-Materiais-de-Isolamento-Acustico.webp"
                alt="Ambiente preparado com espuma acústica e tapetes para amortecer o barulho da furadeira"
                title="Uso de materiais de isolamento acústico na área de trabalho"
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
                Alerta de Segurança Auditiva e Térmica
              </h3>
              <div className="space-y-3 text-sm text-amber-950 font-medium">
                <p className="leading-relaxed">
                  Nunca enrole panos, toalhas ou espuma diretamente sobre a carcaça da furadeira tentando abafar o som, porque bloquear a passagem de ar faz o motor superaquecer e queimar em minutos.
                </p>
                <p className="leading-relaxed">
                  Mesmo reduzindo vibrações na bancada, utilize sempre protetor auricular e siga todas as medidas de proteção descritas em{' '}
                  <a href="/seguranca-com-furadeira/" className="text-[#854d0e] hover:underline font-semibold">
                    segurança com furadeira
                  </a>
                  .
                </p>
                <p className="leading-relaxed">
                  Se notar aumento repentino de ruído metálico ou travamento da broca, desligue o gatilho na hora e só mexa no mandril após desconectar da tomada.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. ERROS COMUNS E COMO EVITÁ-LOS */}
        <section className="mt-14">
          <h2 className="text-2xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Erros que Aumentam o Barulho vs. Prática Recomendada
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-red-50 p-6 rounded-2xl border border-red-200">
              <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
                <AlertTriangle size={20} className="text-red-600" /> O que NÃO Fazer
              </h4>
              <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                <li>Cobrir as frestas de ventilação da máquina com pano ou papelão para tentar abafar o som.</li>
                <li>Deixar o modo impacto ligado para furar madeira, metal ou chapas de drywall.</li>
                <li>Forçar broca cega no gatilho máximo até o material guinchar e aquecer.</li>
                <li>Trabalhar sem protetor auricular ao lado de janelas abertas e objetos metálicos soltos.</li>
              </ul>
            </div>

            <div className="bg-green-50 p-6 rounded-2xl border border-green-200">
              <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2 text-base">
                <Check size={20} className="text-green-700" /> Prática Recomendada
              </h4>
              <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                <li>Usar brocas bem afiadas e velocidade modulada conforme a dureza de cada material.</li>
                <li>Colocar base de borracha sob a peça na bancada para absorver vibração estrutural.</li>
                <li>Concentrar todos os furos em uma janela única de trabalho após avisar os vizinhos.</li>
                <li>Manter rolamentos, escovas de carvão e saídas de ar limpas e revisadas.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 9. DICAS PARA AMBIENTES FECHADOS */}
        <section className="mt-14">
          <h2 className="text-2xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Como Reduzir Eco em Cômodos Pequenos e Apartamentos
          </h2>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Em salas vazias ou banheiros pequenos revestidos de cerâmica, as ondas sonoras ricocheteiam rápido pelas paredes rígidas e intensificam a sensação de volume.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Trabalhar longe de janelas abertas para o poço de ventilação e manter tapetes felpudos ou cortinas fechadas no ambiente ajuda a quebrar esse eco interno.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Combinar um furo-guia fino antes de abrir o diâmetro final em alvenaria também encurta pela metade o tempo em que o impacto fica batendo na parede.
            </p>
          </div>
        </section>

        {/* 10. PERGUNTAS FREQUENTES */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">
            Perguntas Frequentes sobre Barulho na Furadeira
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
              Menos Ruído, Menos Desgaste e Mais Precisão no Furo
            </h2>

            <div className="prose prose-lg text-gray-300 max-w-none mx-auto font-medium space-y-4 text-sm sm:text-base">
              <p className="leading-relaxed">
                Diminuir o barulho da furadeira depende de atuar na origem mecânica e acústica do som: brocas afiadas, rotação dosada, peças apoiadas sobre borracha e ambiente organizado.
              </p>
              <p className="leading-relaxed">
                Com manutenção preventiva nas saídas de ar e proteção auditiva adequada, o serviço rende mais rápido sem estressar você nem a vizinhança.
              </p>
              <p className="leading-relaxed">
                Observe sempre mudanças no som do motor para agir cedo e preservar sua ferramenta por muito mais tempo.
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
                Para furos largos em parede de apartamento, faça primeiro um furo-guia rápido com broca de vídea fina de 4 mm antes de entrar com a broca definitiva de 8 mm ou 10 mm.
              </p>
              <p className="leading-relaxed">
                Esse pré-furo alivia o impacto na alvenaria, reduz bastante a vibração transmitida para a laje e corta o tempo de barulho pela metade.
              </p>
            </div>
          </div>
        </div>
      </div>

      <ExitIntentPopup />
    </div>
  );
};

export default ComoDiminuirOBarulhoDaFuradeira;
