import React, { useState } from 'react';
import { BunnerDoMeio as BannerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface DirectionRow {
  marking: string;
  englishMeaning: string;
  rotationSide: string;
  practicalUse: string;
}

const directionRows: DirectionRow[] = [
  {
    marking: 'Letra R (ou seta para frente)',
    englishMeaning: 'Right (Direita)',
    rotationSide: 'Sentido horário (vendo da traseira da máquina)',
    practicalUse: 'Furar madeira, metal ou parede e apertar parafusos',
  },
  {
    marking: 'Posição Central (entre L e R)',
    englishMeaning: 'Trava mecânica neutra',
    rotationSide: 'Eixo e gatilho bloqueados',
    practicalUse: 'Trocar brocas/bits e guardar a máquina com segurança',
  },
  {
    marking: 'Letra L (ou seta para trás)',
    englishMeaning: 'Left (Esquerda)',
    rotationSide: 'Sentido anti-horário',
    practicalUse: 'Soltar parafusos, desmontar peças e recuar broca presa',
  },
];

const practiceSteps = [
  {
    number: 1,
    title: 'Como usar a furadeira na prática com o sentido certo',
    paragraphs: [
      'Antes de encostar a broca ou ponteira no material, confirme com um olhar rápido em qual lado a chave seletora está pressionada.',
      'Mantenha a máquina na posição R para abrir furos ou apertar fixadores novos, segurando o punho em ângulo reto de 90 graus contra a peça e aplicando pressão firme sem entortar o eixo.',
      'Caso precise soltar um parafuso antigo ou retirar uma broca que prendeu fundo na madeira, solte totalmente o gatilho, mude para L e acione em giro baixo controlado.',
    ],
    linkNote: {
      href: '/como-usar-furadeira/',
      prefix: 'Ainda está dando os primeiros passos na bancada? Veja o roteiro completo de ',
      anchor: 'como usar furadeira',
      suffix: ' passo a passo.',
    },
  },
  {
    number: 2,
    title: 'Aplicações práticas do sentido R e da reversão em L',
    paragraphs: [
      'A rotação R (horária) responde por praticamente toda operação de corte e montagem: é nela que o fio helicoidal da broca corta cavacos para fora do furo e as roscas comuns avançam na madeira ou bucha.',
      'Já a função L (anti-horária) atua na manutenção e correção: extrai parafusos enferrujados, desmonta ferragens antigas e ajuda a recuar a broca suavemente quando ela enrosca em nós de madeira maciça.',
      'Máquinas equipadas com essa chave lateral permitem inverter a direção em segundos apenas empurrando o botão com o dedo indicador ou polegar.',
    ],
    linkNote: {
      href: '/o-que-e-furadeira-reversivel/',
      prefix: 'Entenda em detalhe como o motor elétrico inverte o giro lendo ',
      anchor: 'o que é furadeira reversível',
      suffix: '.',
    },
  },
  {
    number: 3,
    title: 'Exemplos reais de uso no dia a dia doméstico',
    paragraphs: [
      'Na montagem ou restauração de um guarda-roupa, você aciona L para retirar parafusos tortos das dobradiças antigas sem arrancar a lâmina do MDF e muda para R quando chega a hora de fixar o conjunto alinhado.',
      'Em instalações hidráulicas roscadas simples ou suportes de prateleiras, apertar em R garante firmeza enquanto o retorno em L permite ajustar qualquer desnível rapidamente.',
      'Ao usar a máquina também como parafusadeira residencial, alternar corretamente entre L e R evita espanar fendas tentando girar no sentido errado.',
    ],
    linkNote: {
      href: '/como-usar-parafusadeira/',
      prefix: 'Vai montar móveis planejados em sequência? Confira as técnicas de ',
      anchor: 'como usar parafusadeira',
      suffix: ' com embreagem ajustada.',
    },
    image: {
      src: '/images/blog/melhor-parafusadeira-custo-beneficio/Exemplos-de-situacoes-praticas.webp',
      alt: 'Exemplos práticos do uso dos botões L e R em montagens e furações com furadeira',
      title: 'Exemplos práticos usando os sentidos L e R na furadeira',
    },
  },
  {
    number: 4,
    title: 'Dicas para trabalhar com segurança e bom acabamento',
    paragraphs: [
      'Estabeleça o hábito de checar o sentido selecionado antes de encostar o bit no parafuso, pois acionar L tentando apertar faz a ponta pular fora e risca o móvel.',
      'Use sempre óculos de proteção contra lascas ou pó mineral e mantenha os dedos afastados da área de giro do mandril durante o trabalho.',
      'Ao concluir o serviço, limpe o pó das entradas de ar com pincel seco e deixe a trava posicionada no centro neutro antes de guardar na maleta.',
    ],
  },
  {
    number: 5,
    title: 'Como colocar e tirar a broca respeitando o botão L e R',
    paragraphs: [
      'Antes de mexer no mandril, retire o plugue da tomada (ou desconecte a bateria) e empurre o botão L/R para a trava central neutra evitando qualquer acionamento acidental.',
      'Em mandris de aperto rápido, gire a capa frontal manualmente no sentido anti-horário (mesma direção de L) para abrir as castanhas e no sentido horário (direção de R) para centralizar e travar a haste firme.',
      'Se alguma broca ficar presa por sujeira ou aperto térmico, evite forçar o motor em L direto sem antes seguir as orientações seguras para soltar o mandril.',
    ],
    linkNote: {
      href: '/como-tirar-a-broca-da-parafusadeira/',
      prefix: 'Está com o acessório travado nas castanhas agora? Veja ',
      anchor: 'como tirar a broca da parafusadeira',
      suffix: ' sem estragar a rosca.',
    },
  },
];

const faqItems: { question: string; paragraphs: React.ReactNode[] }[] = [
  {
    question: 'O que acontece se eu tentar furar uma parede ou madeira com o botão em L?',
    paragraphs: [
      'As arestas cortantes da maioria das brocas foram afiadas para cortar apenas no sentido horário (R); girando em L, a ponta não corta e apenas raspa e superaquece o metal.',
      'Além de não avançar no furo, a broca perde o fio rapidamente e pode queimar a superfície da madeira.',
    ],
  },
  {
    question: 'Para que serve a posição do meio entre as letras L e R?',
    paragraphs: [
      'O ponto intermediário trava mecanicamente o gatilho para impedir que a máquina ligue sozinha ao ser manuseada na maleta ou durante trocas de broca.',
      'Se você apertar o gatilho e ele parecer duro e bloqueado, basta empurrar a chave lateral totalmente para L ou R até ouvir o estalo.',
    ],
  },
  {
    question: 'Por que algumas furadeiras mostram setas em vez das letras L e R?',
    paragraphs: [
      'Em vez das iniciais inglesas Left e Right, diversos fabricantes gravam setas apontando para a frente (rotação de aperto e furação) e para trás (reversão).',
      'A função mecânica é idêntica: o botão empurrado do lado esquerdo costuma indicar avanço (R) e do lado direito seleciona recuo (L), mas vale sempre checar no primeiro pulso leve.',
    ],
  },
  {
    question: 'Posso mudar a chave de R para L enquanto a broca ainda está girando?',
    paragraphs: [
      'Não, inverter a polaridade do motor em movimento força as escovas, pode derreter os contatos da chave reversora e aplica tranco seco nas engrenagens.',
      'Solte sempre o gatilho e espere o mandril parar por completo antes de empurrar o seletor para o outro lado.',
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

export const OQueSignificaLeRNaFuradeira: React.FC = () => {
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
            src="/images/blog/melhor-parafusadeira-custo-beneficio/o-que-significa-l-e-r-na-furadeira_.webp"
            alt="Detalhe da chave seletora com as letras L e R acima do gatilho da furadeira"
            title="Significado de L e R na Furadeira"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-25 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black mb-6 leading-tight uppercase tracking-tighter">
            Significado de L e R na Furadeira:
            <span className="block text-[#FFD700] mt-1">Como Usar Cada Sentido de Giro</span>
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
            Acionar a furadeira com o seletor invertido logo acima do gatilho faz a broca patinar sem cortar a madeira ou soltar um parafuso que você queria apertar.
          </p>
          <p className="mb-5 leading-relaxed">
            Entender o que significa L e R na furadeira resolve essa dúvida em segundos, porque as duas letras indicam exatamente a direção para a qual o motor vai girar o mandril.
          </p>
          <p className="mb-5 leading-relaxed">
            Saber quando empurrar a chave para R, quando mudar para L e quando deixá-la parada no centro protege tanto suas brocas quanto o acabamento dos projetos em casa.
          </p>

          <div className="w-full flex justify-center my-8">
            <img
              src="/images/blog/melhor-parafusadeira-custo-beneficio/o-que-significa-l-e-r-na-furadeira_.webp"
              alt="Botão seletor lateral com indicações L e R no corpo da furadeira parafusadeira"
              title="Chave de reversão L e R na furadeira"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-100 max-w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
        </section>

        {/* 3. O QUE SÃO AS LETRAS + TABELA RESUMO */}
        <section className="mb-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            O Que São as Letras L e R na Furadeira
          </h2>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none mb-8">
            <p className="mb-4 leading-relaxed">
              As marcações vêm do inglês e controlam o sentido de rotação do eixo: R significa Right (direita, sentido horário) para furar e apertar parafusos, enquanto L significa Left (esquerda, sentido anti-horário) para soltar e recuar.
            </p>
            <p className="mb-4 leading-relaxed">
              Entre os dois extremos existe ainda um ponto intermediário que bloqueia fisicamente o gatilho para evitar ligações acidentais durante a troca de acessórios ou transporte na maleta.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="bg-[#1a1a1a] text-white">
                <tr>
                  <th className="p-3.5 font-bold">Posição do Botão</th>
                  <th className="p-3.5 font-bold">Origem da Sigla</th>
                  <th className="p-3.5 font-bold">Direção do Giro</th>
                  <th className="p-3.5 font-bold">Uso Correto na Bancada</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-gray-700">
                {directionRows.map((row) => (
                  <tr key={row.marking} className="hover:bg-gray-50 transition-colors">
                    <td className="p-3.5 font-semibold text-[#1a1a1a]">{row.marking}</td>
                    <td className="p-3.5">{row.englishMeaning}</td>
                    <td className="p-3.5">{row.rotationSide}</td>
                    <td className="p-3.5 text-[#713f12] font-medium">{row.practicalUse}</td>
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
                Conferência Rápida Antes de Puxar o Gatilho
              </h2>
              <p className="text-sm text-gray-600 mt-1 mb-1">
                Quatro verificações de dois segundos evitam queimar brocas e espanar fendas de parafusos:
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Conferir L ou R no Seletor</span>
                <span className="text-xs text-gray-600">Empurre R para furar e apertar; mude para L somente ao remover ou recuar.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Trava Central nas Trocas</span>
                <span className="text-xs text-gray-600">Coloque o botão no meio (ou tire a bateria) antes de segurar o mandril.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Mandril Bem Centralizado</span>
                <span className="text-xs text-gray-600">Garanta que as três garras abracem a haste reta sem folga lateral.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Óculos de Proteção no Rosto</span>
                <span className="text-xs text-gray-600">Protege contra poeira de parede, serragem e estilhaços metálicos ao furar.</span>
              </div>
            </div>
          </div>
        </section>

        {/* 5. BANNER DO MEIO */}
        <div className="my-12 flex justify-center">
          <BannerDoMeio />
        </div>

        {/* 6. PASSOS E EXEMPLOS PRÁTICOS */}
        <div className="space-y-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Aplicações Reais e Uso Prático de L e R
          </h2>

          {practiceSteps.map((step) => (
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
                Nunca Inverta Entre L e R Com o Motor Girando
              </h3>
              <div className="space-y-3 text-sm text-amber-950 font-medium">
                <p className="mb-3 leading-relaxed">
                  Empurrar a alavanca de reversão enquanto a broca ainda está em movimento aplica um tranco brusco direto nas engrenagens da caixa de redução e queima os contatos do gatilho.
                </p>
                <p className="mb-3 leading-relaxed">
                  Solte o dedo do gatilho e espere o mandril parar completamente por um segundo antes de alternar de R para L ou vice-versa.
                </p>
                <p className="leading-relaxed">
                  Em máquinas com fio na tomada, desconecte sempre o cabo antes de tentar soltar qualquer broca presa manualmente.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. ERROS COMUNS VS PRÁTICA RECOMENDADA */}
        <section className="mt-14">
          <h2 className="text-2xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            O Que Evitar vs. Prática Recomendada Com o Seletor
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-red-50 p-6 rounded-2xl border border-red-200">
              <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
                <AlertTriangle size={20} className="text-red-600" /> O que NÃO Fazer
              </h4>
              <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                <li>Tentar perfurar alvenaria ou madeira com a chave travada em L.</li>
                <li>Mudar o botão de reversão no meio do furo sem parar o motor antes.</li>
                <li>Guardar a ferramenta com o botão engatado sem usar a trava central.</li>
                <li>Usar a força do motor em alta velocidade para apertar o mandril com a mão.</li>
              </ul>
            </div>

            <div className="bg-yellow-50 p-6 rounded-2xl border border-[#FFD700]/50">
              <h4 className="font-bold text-[#713f12] mb-3 flex items-center gap-2 text-base">
                <Check size={20} className="text-[#854d0e]" /> Prática Recomendada
              </h4>
              <ul className="space-y-2 text-gray-800 text-sm list-disc list-inside">
                <li>Conferir R antes de perfurar e reservar L para extrair parafusos ou recuar brocas.</li>
                <li>Deixar o seletor sempre na posição neutra do meio durante trocas de bits.</li>
                <li>Fazer um toque curto no vazio para confirmar o lado de giro antes de encostar na peça.</li>
                <li>Limpar poeira de gesso ou madeira das entradas de ar após encerrar o serviço.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 9. PERGUNTAS FREQUENTES */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">
            Perguntas Frequentes Sobre o Botão L e R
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
                      {faq.paragraphs.map((p, pIndex) => (
                        <p key={pIndex} className="mb-3 leading-relaxed">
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

        {/* 10. CONSIDERAÇÕES FINAIS */}
        <section className="mt-16 pt-12 border-t-4 border-[#FFD700]">
          <div className="bg-[#1a1a1a] p-8 sm:p-12 rounded-3xl text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-yellow-300 via-[#FFD700] to-amber-500" />

            <h2 className="text-2xl sm:text-3xl font-black text-white mb-6 uppercase tracking-tight">
              Controle Total do Giro Em Qualquer Tarefa
            </h2>

            <div className="prose prose-lg text-gray-300 max-w-none mx-auto font-medium space-y-4 text-sm sm:text-base">
              <p className="mb-4 leading-relaxed">
                Saber exatamente o que significa L e R na furadeira elimina erros simples na largada e garante controle firme tanto ao abrir furos quanto ao soltar parafusos presos.
              </p>
              <p className="mb-4 leading-relaxed">
                Usando R para corte e aperto, L para remoção controlada e a trava central para proteger suas mãos durante trocas, a ferramenta trabalha com segurança e durabilidade.
              </p>
              <p className="leading-relaxed">
                Com essa conferência rápida antes de puxar o gatilho, seus projetos caseiros ganham agilidade e acabamento limpo sem desgastar brocas nem danificar móveis.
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
                Quando terminar de furar uma madeira espessa e a broca continuar enroscada dentro do buraco, nunca puxe a furadeira desligada fazendo força lateral para não entortar a haste.
              </p>
              <p className="leading-relaxed">
                Deixe a broca alinhada, mude o botão para L e dê toques curtos e lentos no gatilho enquanto recua a mão devagar para que a própria rosca expulse a ponta sem esforço.
              </p>
            </div>
          </div>
        </div>
      </div>

      <ExitIntentPopup />
    </div>
  );
};

export default OQueSignificaLeRNaFuradeira;
