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

export const SegurancaComFuradeira: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const drillRisksRows = [
    {
      risk: "Choque Elétrico",
      cause: "Cabo rachado, tomada sem aterramento ou piso úmido",
      prevention: "Inspecionar fio e plugue antes de ligar e nunca operar com mãos molhadas"
    },
    {
      risk: "Objetos Projetados",
      cause: "Lascas, pó e estilhaços lançados ou broca torta mal apertada",
      prevention: "Usar óculos de proteção fechados e centralizar bem a haste no mandril"
    },
    {
      risk: "Cortes e Contragolpe",
      cause: "Peça pequena solta girando junto ou travamento brusco do eixo",
      prevention: "Prender a peça em morsa ou grampo e segurar a máquina com duas mãos"
    },
    {
      risk: "Superaquecimento e Faísca",
      cause: "Broca cega forçada sem pausa e serragem tapando a ventilação",
      prevention: "Fazer pausas térmicas, manter frestas limpas e afastar solventes próximos"
    },
    {
      risk: "Danos à Parede",
      cause: "Furar direto sem checar conduítes elétricos ou canos hidráulicos",
      prevention: "Usar detector de fios/metais e observar o alinhamento de tomadas e registros"
    }
  ];

  const faqData: { question: string; answer: React.ReactNode[] }[] = [
    {
      question: "Qual a melhor escolha de brocas e técnicas para não forçar a furadeira?",
      answer: [
        "Para madeira use brocas de três pontas em rotação controlada; em metais prefira aço rápido HSS com lubrificação leve; e em concreto ou alvenaria escolha pontas de vídea com modo impacto ativado.",
        <>
          Se ficar na dúvida diante do material, consulte antes o guia de <a href="/como-saber-qual-broca-usar-na-furadeira/" className="text-[#854d0e] hover:underline font-semibold">qual broca usar na furadeira</a> e evite forçar uma ponta inadequada.
        </>
      ]
    },
    {
      question: "Posso usar qualquer tipo de luva ao operar a furadeira?",
      answer: [
        "Luvas muito largas ou de pano folgado podem enroscar na broca girando e puxar a mão contra o mandril.",
        "Se optar por proteção nas mãos contra rebarbas e vibração, use modelos bem justos ao punho ou prenda primeiro a peça em morsa para manter as mãos no corpo e empunhadura da máquina."
      ]
    },
    {
      question: "O que fazer imediatamente se a broca travar dentro da parede ou do metal?",
      answer: [
        "Solte o gatilho no mesmo instante sem torcer a furadeira lateralmente para não quebrar a broca dentro do furo nem torcer seu punho.",
        <>
          Desligue o modo impacto se estiver ativo, acione o sentido contrário conforme explicamos em <a href="/o-que-e-furadeira-reversivel/" className="text-[#854d0e] hover:underline font-semibold">furadeira reversível</a> e recue a broca devagar em baixa rotação.
        </>
      ]
    },
    {
      question: "Como evitar acertar um cano ou fio elétrico ao furar a parede?",
      answer: [
        "Evite furar exatamente na vertical ou na horizontal alinhado a caixas de tomada, interruptores e registros de água.",
        "Use um detector eletrônico de metais e tensão alternada antes de marcar o ponto e faça uma sondagem inicial com broca fina de menor diâmetro."
      ]
    }
  ];

  return (
    <div className="font-sans bg-white text-[#1a1a1a]">
      {/* 1. HERO SECTION */}
      <div className="relative bg-[#1a1a1a] text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blog/melhor-parafusadeira-custo-beneficio/seguranca-com-furadeira_.webp"
            alt="Operador utilizando óculos, protetor auricular e postura segura ao manusear furadeira"
            title="Operação Segura com Furadeira"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-25 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black mb-6 leading-tight uppercase tracking-tighter">
            Operação Segura na Bancada:
            <span className="block text-[#FFD700]">Segurança com Furadeira para Evitar Acidentes e Danos</span>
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
            Pular o uso de óculos de proteção em um furo rápido ou apoiar a peça pequena com a própria mão aberta é o atalho mais comum para estilhaços nos olhos, cortes e torções no punho.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Cada tipo de furadeira exige cuidados próprios conforme a fonte de energia, a potência e a superfície trabalhada, sejam modelos portáteis com fio ou a bateria, furadeiras de impacto ou furadeiras de coluna.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Antes mesmo de comprar ou ligar uma máquina nova, entender os recursos descritos em{' '}
            <a href="/como-escolher-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
              como escolher furadeira
            </a>{' '}
            evita forçar um equipamento doméstico em concreto duro ou usar impacto exagerado em materiais delicados.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Aplicando protocolos simples de conferência elétrica, postura e fixação da peça, você mantém controle total sobre o giro da broca do início ao fim da tarefa.
          </p>

          <div className="w-full flex justify-center my-8">
            <img
              src="/images/blog/melhor-parafusadeira-custo-beneficio/seguranca-com-furadeira_.webp"
              alt="Cuidados essenciais e equipamentos de proteção individual ao operar uma furadeira"
              title="Equipamentos de proteção e uso seguro de furadeira"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-100 max-w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
        </section>

        {/* 3. DIAGNÓSTICO DOS 5 PRINCIPAIS RISCOS */}
        <section className="mb-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Principais Riscos no Uso de Furadeiras e Como Prevenir
          </h2>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none mb-8">
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Na bancada ou na reforma doméstica, os acidentes com furadeira costumam se concentrar em cinco frentes bem conhecidas pelos técnicos.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Choque elétrico por fio descascado ou piso molhado, partículas lançadas nos olhos, cortes por peça solta, faíscas por superaquecimento e rompimento de canos ou conduítes respondem pela maior parte dos incidentes.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Identificar a origem de cada risco antes de apertar o gatilho permite bloquear o problema com medidas rápidas e baratas.
            </p>
          </div>

          <div className="w-full flex justify-center my-8">
            <img
              src="/images/blog/melhor-parafusadeira-custo-beneficio/Principais-riscos-no-uso-de-furadeiras.webp"
              alt="Ilustração técnica dos principais riscos mecânicos e elétricos ao manusear furadeiras"
              title="Principais riscos no uso de furadeiras"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-100 max-w-full h-auto object-cover"
              loading="lazy"
            />
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#1a1a1a] text-white">
                  <th className="p-4 font-bold">Risco Principal</th>
                  <th className="p-4 font-bold">Causa Mais Comum</th>
                  <th className="p-4 font-bold">Medida Imediata de Prevenção</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {drillRisksRows.map((row, index) => (
                  <tr key={index} className="hover:bg-yellow-50/40 transition-colors">
                    <td className="p-4 font-bold text-[#1a1a1a]">{row.risk}</td>
                    <td className="p-4 text-gray-700">{row.cause}</td>
                    <td className="p-4 text-gray-700">{row.prevention}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. CHECKLIST DE EPIS E PREPARO */}
        <section className="mb-12 bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-[#FFD700] text-[#1a1a1a] p-2.5 rounded-xl">
              <Wrench size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-[#1a1a1a] uppercase tracking-tight">
                Checklist de EPIs e Conferência Pré-Uso
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Confirme esses quatro pontos essenciais antes de conectar a ferramenta ou acionar o gatilho:
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Óculos de Segurança e Protetor Auricular</span>
                <span className="text-xs text-gray-600">Bloqueiam estilhaços em alta rotação e reduzem fadiga auditiva em modo impacto.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Roupa Justa, Cabelo Preso e Sem Adornos</span>
                <span className="text-xs text-gray-600">Mangas largas, correntes e fios soltos podem enroscar instantaneamente no mandril girando.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Inspeção de Cabo, Carcaça e Ventilação</span>
                <span className="text-xs text-gray-600">Confira se o fio não está ressecado e se as saídas de ar do motor estão desobstruídas.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Morsa, Grampos e Detector de Parede</span>
                <span className="text-xs text-gray-600">Fixam peças pequenas na bancada e mapeiam canos ou fiação oculta sob o reboco.</span>
              </div>
            </div>
          </div>
        </section>

        {/* 5. BANNER DO MEIO */}
        <div className="my-12 flex justify-center">
          <BannerDoMeio />
        </div>

        {/* 6. AS 10 MEDIDAS E TÉCNICAS DE OPERAÇÃO SEGURA EM 5 ETAPAS */}
        <div className="space-y-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Protocolo Completo de Segurança em 5 Etapas
          </h2>

          {/* ETAPA 1 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                1
              </span>
              Leia o Manual, Escolha a Máquina Certa e Revise o Mandril
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Consulte o manual de instruções do equipamento para confirmar limites de diâmetro de broca, rotações indicadas e voltagem correta na rede elétrica.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Antes de apertar o gatilho, inspecione cabos, plugue, gatilho, carcaça e mandril para garantir que nenhuma parte esteja trincada ou com folga mecânica.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Use sempre a máquina compatível com a tarefa, reservando a furadeira com impacto para alvenaria e modelos rotativos leves para madeira ou drywall conforme detalhado em{' '}
                <a href="/como-usar-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  como usar furadeira
                </a>
                .
              </p>
            </div>
          </section>

          {/* ETAPA 2 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                2
              </span>
              Organize o Ambiente, Prenda a Peça e Firme Sua Postura
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Retire ferramentas soltas, trapos e extensões enroladas do chão para evitar tropeços durante a perfuração.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Em superfícies altas ou instáveis, confirme antes se a escada ou plataforma está travada em piso plano e use calçados com solado antiderrapante.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Prenda peças soltas com grampos ou morsa em bancada na altura do peito, mantenha os pés afastados na largura dos ombros e segure a furadeira com as duas mãos alinhada ao tronco.
              </p>
            </div>
          </section>

          {/* ETAPA 3 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                3
              </span>
              Desconecte a Energia ao Trocar Brocas e Faça Furo de Sondagem
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Espere o mandril parar por completo e tire o plugue da tomada ou desconecte a bateria antes de colocar ou retirar qualquer broca.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Marque o ponto exato com um punção ou prego guia para evitar que a ponta escorregue e risque o revestimento logo na partida.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Em paredes ou materiais cuja densidade interna gera dúvida, faça uma sondagem inicial com broca fina para conferir a resistência e seguir técnicas seguras como as vistas em{' '}
                <a href="/como-furar-parede-de-concreto-com-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  como furar parede de concreto
                </a>
                .
              </p>
            </div>
          </section>

          {/* ETAPA 4 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                4
              </span>
              Respeite o Limite do Motor e Monitore Calor ou Vibração
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Aplique pressão firme e constante sem jogar o peso do corpo sobre a máquina quando a broca encontrar resistência maior.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Se surgir calor excessivo na carcaça, cheiro de verniz queimado, faísca anormal no coletor ou ruído metálico agudo, solte o gatilho na hora para deixar o motor resfriar.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Em máquinas com escovas apresentando perda de força e faiscamento forte, confira se já é hora de revisar o componente conforme explicamos em{' '}
                <a href="/como-trocar-o-carvao-da-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  como trocar o carvão da furadeira
                </a>
                .
              </p>
            </div>
          </section>

          {/* ETAPA 5 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                5
              </span>
              Limpe, Inspecione e Armazene em Local Seco Após o Serviço
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Ao terminar o projeto, desconecte da tomada e retire o pó de gesso, alvenaria e serragem das entradas de ar com pano seco ou pincel sem usar solventes agressivos.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Limpe também o mandril para evitar que partículas sequem dentro das castanhas e guarde as brocas separadas em estojo próprio.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Acondicione a furadeira seca dentro da maleta longe de umidade e fora do alcance de crianças para preservar o isolamento elétrico até o próximo uso.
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
                Alerta Crítico de Choque e Enrosco
              </h3>
              <div className="space-y-3 text-sm text-amber-950 font-medium">
                <p className="leading-relaxed">
                  Se você sentir qualquer formigamento no gatilho, cheiro de plástico derretido ou notar faiscamento intenso pelas frestas de ventilação, pare imediatamente e não religue a máquina sem revisão técnica.
                </p>
                <p className="leading-relaxed">
                  Jamais opere furadeiras com fio sobre piso encharcado, sob chuva ou com extensões remendadas com fita comum sem proteção contra umidade.
                </p>
                <p className="leading-relaxed">
                  Nunca apoie uma peça pequena na palma da mão para furar, pois se a broca agarrar na saída do furo a chapa gira rápido e causa laceração profunda nos dedos.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. ERROS COMUNS E COMO EVITÁ-LOS */}
        <section className="mt-14">
          <h2 className="text-2xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Erros Frequentes vs. Prática Segura na Oficina
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-red-50 p-6 rounded-2xl border border-red-200">
              <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
                <AlertTriangle size={20} className="text-red-600" /> O que NÃO Fazer
              </h4>
              <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                <li>Trocar broca ou limpar o mandril com a furadeira ainda plugada na tomada.</li>
                <li>Segurar chapas metálicas ou blocos de madeira pequenos com a mão livre.</li>
                <li>Trabalhar de camisa larga, correntes pendentes ou cabelo longo solto.</li>
                <li>Forçar broca cega no máximo até o motor cheirar queimado ou travar no furo.</li>
              </ul>
            </div>

            <div className="bg-green-50 p-6 rounded-2xl border border-green-200">
              <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2 text-base">
                <Check size={20} className="text-green-700" /> Prática Recomendada
              </h4>
              <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                <li>Usar óculos de proteção e protetor auricular em qualquer furo, mesmo rápido.</li>
                <li>Prender peças soltas em morsa ou grampos e testar paredes com detector antes.</li>
                <li>Escolher broca afiada compatível com madeira, aço ou concreto e respeitar pausas.</li>
                <li>Limpar as entradas de ar e guardar a ferramenta em maleta seca ao encerrar.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 9. DICAS RÁPIDAS DE PERFURAÇÃO POR MATERIAL */}
        <section className="mt-14">
          <h2 className="text-2xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Broca Certa para Cada Material Evita Quebra e Superaquecimento
          </h2>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Em madeira, utilize brocas de três pontas em rotação moderada para guiar o centro sem queimar as fibras nem lascar a saída.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              No drywall, aplique pressão leve com broca fina para não esfarelar o gesso por trás da placa e nunca ative a função impacto.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Em concreto e alvenaria, ligue o impacto apenas com broca de vídea afiada e recue a ponta periodicamente para expulsar o pó do furo.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Para reduzir a fadiga auditiva em ambientes fechados ou condomínios, confira também estratégias práticas de como{' '}
              <a href="/como-diminuir-o-barulho-da-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                diminuir o barulho da furadeira
              </a>{' '}
              sem prejudicar o resfriamento do motor.
            </p>
          </div>
        </section>

        {/* 10. PERGUNTAS FREQUENTES */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">
            Perguntas Frequentes sobre Segurança com Furadeira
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
              Furos Precisos Começam no Controle e na Prevenção
            </h2>

            <div className="prose prose-lg text-gray-300 max-w-none mx-auto font-medium space-y-4 text-sm sm:text-base">
              <p className="leading-relaxed">
                Segurança ao operar furadeira não atrasa o serviço; pelo contrário, evita retrabalho em paredes danificadas, quebras de broca e afastamentos por acidente doméstico.
              </p>
              <p className="leading-relaxed">
                Equipado com óculos, peça travada na bancada, cabo revisado e energia desligada na troca de acessórios, você executa qualquer perfuração com tranquilidade.
              </p>
              <p className="leading-relaxed">
                Mantenha suas brocas afiadas e o sistema de ventilação limpo para garantir desempenho estável por muitos anos.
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
                Crie o reflexo automático de puxar o plugue da tomada ou sacar a bateria antes de segurar o mandril para trocar uma broca, mesmo quando for só um furo rápido.
              </p>
              <p className="leading-relaxed">
                Um esbarrão involuntário no gatilho com a mão envolvendo a ponta metálica é a causa mais frequente de ferimentos sérios em oficinas domésticas.
              </p>
            </div>
          </div>
        </div>
      </div>

      <ExitIntentPopup />
    </div>
  );
};

export default SegurancaComFuradeira;
