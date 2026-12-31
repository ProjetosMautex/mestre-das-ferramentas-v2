import React, { useState } from 'react';
import { BunnerDoMeio as BannerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface BrushSymptomRow {
  symptom: string;
  brushCondition: string;
  riskIfIgnored: string;
  recommendedAction: string;
}

const brushSymptomRows: BrushSymptomRow[] = [
  {
    symptom: 'Faíscas intensas pelas frestas de ventilação',
    brushCondition: 'Escova curta ou mola sem pressão contra o coletor',
    riskIfIgnored: 'Superaquecimento e danos nas lâminas do rotor',
    recommendedAction: 'Abrir os compartimentos laterais e medir o par',
  },
  {
    symptom: 'Queda súbita de força ou falhas no gatilho',
    brushCondition: 'Contato elétrico intermitente com o comutador',
    riskIfIgnored: 'Parada total do motor no meio da furação',
    recommendedAction: 'Substituir as duas escovas simultaneamente',
  },
  {
    symptom: 'Ruído metálico seco e acúmulo de pó preto',
    brushCondition: 'Grafite gasto até perto da mola ou do fio interno',
    riskIfIgnored: 'Riscos profundos no induzido inviabilizando conserto',
    recommendedAction: 'Limpar o trilho e instalar escovas originais novas',
  },
  {
    symptom: 'Cheiro forte de queimado com corpo quente',
    brushCondition: 'Arco elétrico contínuo por peça quebrada ou esfarelada',
    riskIfIgnored: 'Queima definitiva do enrolamento do motor',
    recommendedAction: 'Desligar imediatamente da tomada para inspeção',
  },
];

const maintenanceSteps = [
  {
    number: 1,
    title: 'Identifique os sinais de desgaste antes de forçar o motor',
    paragraphs: [
      'A inspeção visual é a forma mais segura de evitar surpresas: se o bloco de carvão estiver com menos da metade do comprimento original ou com pontas lascadas, já passou da hora de trocar.',
      'Também observe faíscas circulando excessivamente nas frestas traseiras, oscilações na velocidade de giro, pó denso de grafite e odor característico de componente aquecido.',
      'Agir assim que os primeiros sintomas surgem impede que a mola ou a ponta metálica risquem o comutador de cobre do induzido.',
    ],
    image: {
      src: '/images/blog/melhor-parafusadeira-custo-beneficio/Para-que-serve-o-carvao-da-furadeira 2.webp',
      alt: 'Comparação entre escova de carvão desgastada e peça nova pronta para troca na furadeira',
      title: 'Sinais de desgaste no carvão da furadeira',
    },
  },
  {
    number: 2,
    title: 'Desligue da energia, abra o compartimento e remova as peças usadas',
    paragraphs: [
      'Antes de tocar em qualquer parafuso da carcaça, retire o plugue da tomada (ou desconecte a bateria) para eliminar qualquer risco de choque ou partida acidental.',
      'Separe os parafusos da tampa lateral em um recipiente raso, localize os porta-escovas dos dois lados, solte a trava metálica da mola e puxe as escovas gastas observando exatamente a posição de encaixe.',
      'Também vale conferir se o equipamento estava ligado na rede elétrica compatível seguindo as instruções de como saber se a furadeira é 110 ou 220.',
    ],
    linkNote: {
      href: '/como-saber-se-a-furadeira-e-110-ou-220/',
      prefix: 'Notou aquecimento anormal ao ligar na tomada? Confira ',
      anchor: 'como saber se a furadeira é 110 ou 220',
      suffix: ' antes de religar a máquina.',
    },
  },
  {
    number: 3,
    title: 'Limpe os trilhos, instale o par novo e faça o teste sem carga',
    paragraphs: [
      'Passe o pincel macio seco nos alojamentos internos e nas entradas de ar para retirar toda a fuligem preta de grafite acumulada antes de inserir as escovas novas.',
      'Encaixe cada bloco original deslizando livremente no trilho até a mola pressionar sua traseira, reconecte o terminal de cobre sem dobrar o fio e aperte a tampa novamente.',
      'Ligue a ferramenta e acione o gatilho sem broca por alguns segundos; se quiser ver variações por marca, consulte nosso passo a passo detalhado de troca de carvão.',
    ],
    linkNote: {
      href: '/como-trocar-o-carvao-da-furadeira/',
      prefix: 'Quer acompanhar os cuidados por tipo de tampa lateral e mola? Veja ',
      anchor: 'como trocar o carvão da furadeira',
      suffix: ' na prática.',
    },
  },
  {
    number: 4,
    title: 'Vantagens reais de manter as escovas de carvão sempre em dia',
    paragraphs: [
      'Quando o par de carvão trabalha na medida certa, a corrente elétrica flui sem falhas até o rotor e o motor mantém rotação suave com menos vibração.',
      'Essa manutenção de baixo custo evita superaquecimentos no enrolamento, reduz o ruído estridente durante furos em alvenaria e preserva o valor da ferramenta por muitos anos.',
      'Trocar sempre as duas escovas juntas garante pressão equilibrada em ambos os lados do coletor.',
    ],
  },
  {
    number: 5,
    title: 'Alternativa moderna: máquinas sem escovas de carvão',
    paragraphs: [
      'Nos modelos mais atuais a bateria, os fabricantes substituíram as escovas físicas de grafite por placas eletrônicas com controle magnético sem atrito.',
      'Essa arquitetura reduz a geração de calor, aumenta o rendimento por carga e elimina a necessidade de abrir o motor para trocar peças de desgaste periódico.',
      'Veja em detalhe como funciona essa tecnologia comparando os dois projetos na oficina.',
    ],
    linkNote: {
      href: '/o-que-e-uma-parafusadeira-brushless/',
      prefix: 'Quer entender como os motores atuais eliminaram o carvão? Leia ',
      anchor: 'o que é uma parafusadeira brushless',
      suffix: '.',
    },
  },
];

const faqItems: { question: string; paragraphs: React.ReactNode[] }[] = [
  {
    question: 'Qual a frequência ideal para verificar o estado do carvão da furadeira?',
    paragraphs: [
      'Para uso doméstico esporádico, inspecionar as escovas a cada seis meses é suficiente para garantir tranquilidade nos reparos.',
      'Em rotinas profissionais contínuas em obra ou marcenaria, vale abrir e conferir o comprimento uma vez por mês, trocando assim que passar da metade do tamanho original.',
    ],
  },
  {
    question: 'É possível usar a furadeira sem escovas de carvão?',
    paragraphs: [
      'Não, em motores universais tradicionais as escovas fecham o circuito elétrico até o rotor; sem elas, o motor simplesmente não recebe energia para girar.',
      'Forçar o gatilho com carvão ausente ou quebrado gera arcos elétricos que danificam rapidamente as lâminas do coletor.',
    ],
  },
  {
    question: 'Posso adaptar qualquer escova de carvão parecida na minha furadeira?',
    paragraphs: [
      'Não é recomendado, porque cada modelo pede dureza de grafite, bitola de cabo e dimensões exatas específicas para a corrente daquele motor.',
      'Lixar ou improvisar escovas genéricas provoca faíscas fortes, desgaste acelerado no coletor e risco de curto interno.',
    ],
  },
  {
    question: 'Troquei o carvão e a ferramenta ainda parece sem força: o que verificar?',
    paragraphs: [
      'Confira se os novos carvões correm livres nos trilhos sem travar tortos e se a mola está bem encaixada atrás do bloco.',
      'Para investigar outras causas mecânicas ou elétricas de queda de rendimento, confira nosso diagnóstico completo.',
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

export const ParaQueServeOCarvaoDaFuradeira: React.FC = () => {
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
            src="/images/blog/melhor-parafusadeira-custo-beneficio/Para-que-serve-o-carvao-da-furadeira.webp"
            alt="Escovas de carvão utilizadas no motor elétrico de furadeiras na bancada"
            title="Carvão da Furadeira: Para Que Serve e Como Trocar"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-25 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black mb-6 leading-tight uppercase tracking-tighter">
            Carvão da Furadeira na Prática:
            <span className="block text-[#FFD700] mt-1">Para Que Serve, Sinais e Troca</span>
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
            Quando uma furadeira com fio perde força de repente ou começa a soltar faíscas intensas pelas frestas traseiras, na maioria das vezes o motor não queimou — apenas as escovas de carvão chegaram ao limite.
          </p>
          <p className="mb-5 leading-relaxed">
            Entender para que serve o carvão da furadeira esclarece por que essa pequena peça de grafite protege o induzido contra danos elétricos caros.
          </p>
          <p className="mb-5 leading-relaxed">
            Aprender a reconhecer os sinais de desgaste e fazer a substituição no momento certo prolonga a vida útil da ferramenta por anos gastando pouco.
          </p>

          <div className="w-full flex justify-center my-8">
            <img
              src="/images/blog/melhor-parafusadeira-custo-beneficio/Para-que-serve-o-carvao-da-furadeira.webp"
              alt="Par de escovas de carvão com molas e terminais de cobre ao lado de furadeira na bancada"
              title="Escovas de carvão para motor de furadeira"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-100 max-w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
        </section>

        {/* 3. O QUE É, FUNCIONAMENTO E TABELA DE DIAGNÓSTICO */}
        <section className="mb-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            O Que É o Carvão da Furadeira e Como Funciona no Motor
          </h2>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none mb-8">
            <p className="mb-4 leading-relaxed">
              Tecnicamente chamado de escova de carvão, esse bloco prensado de grafite e carbono atua como a ponte elétrica que leva corrente da carcaça fixa (estator) até o coletor giratório do rotor.
            </p>
            <p className="mb-4 leading-relaxed">
              Uma mola metálica empurra constantemente a ponta do carvão contra as lâminas de cobre do comutador para manter o contato contínuo mesmo em alta rotação.
            </p>
            <p className="mb-4 leading-relaxed">
              Como trabalha por atrito controlado contra o metal girando rápido, o grafite é projetado como peça de sacrifício que se desgasta aos poucos justamente para não riscar o rotor do motor.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="bg-[#1a1a1a] text-white">
                <tr>
                  <th className="p-3.5 font-bold">Sintoma na Bancada</th>
                  <th className="p-3.5 font-bold">Estado do Carvão</th>
                  <th className="p-3.5 font-bold">Risco Se Ignorar</th>
                  <th className="p-3.5 font-bold">Ação Segura</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-gray-700">
                {brushSymptomRows.map((row) => (
                  <tr key={row.symptom} className="hover:bg-gray-50 transition-colors">
                    <td className="p-3.5 font-semibold text-[#1a1a1a]">{row.symptom}</td>
                    <td className="p-3.5">{row.brushCondition}</td>
                    <td className="p-3.5">{row.riskIfIgnored}</td>
                    <td className="p-3.5 text-[#713f12] font-medium">{row.recommendedAction}</td>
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
                Ferramentas Necessárias Para Conferir e Trocar o Carvão
              </h2>
              <p className="text-sm text-gray-600 mt-1 mb-1">
                Separe estes quatro itens básicos antes de abrir as tampas laterais da carcaça:
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Chave de Fenda ou Phillips</span>
                <span className="text-xs text-gray-600">Remove as tampas laterais de acesso ou os parafusos da carcaça plástica.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Pincel Macio e Pano Seco</span>
                <span className="text-xs text-gray-600">Retiram o pó fino de grafite acumulado nos trilhos sem arranhar o coletor.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Luvas de Proteção</span>
                <span className="text-xs text-gray-600">Evitam sujeira de grafite e protegem os dedos ao soltar molas tensionadas.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Multímetro (Opcional)</span>
                <span className="text-xs text-gray-600">Confirma continuidade elétrica após encaixar o novo par nos terminais.</span>
              </div>
            </div>
          </div>
        </section>

        {/* 5. BANNER DO MEIO */}
        <div className="my-12 flex justify-center">
          <BannerDoMeio />
        </div>

        {/* 6. PASSO A PASSO E VANTAGENS NUMERADAS */}
        <div className="space-y-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Sinais de Desgaste, Substituição Segura e Alternativas
          </h2>

          {maintenanceSteps.map((step) => (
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

        {/* 7. BOX DE ALERTA ELÉTRICO */}
        <section className="mt-14 bg-amber-50 border-l-4 border-amber-500 p-6 sm:p-8 rounded-r-2xl shadow-sm">
          <div className="flex items-start gap-4">
            <div className="text-amber-600 shrink-0 mt-1">
              <ShieldAlert size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-amber-900 mb-3 uppercase tracking-wide">
                Nunca Opere Sem Carvão ou Com Peças Improvisadas
              </h3>
              <div className="space-y-3 text-sm text-amber-950 font-medium">
                <p className="mb-3 leading-relaxed">
                  Ligar a furadeira faltando uma das escovas ou com a mola frouxa gera arcos elétricos que derretem os contatos do coletor em segundos.
                </p>
                <p className="mb-3 leading-relaxed">
                  Jamais lixe ou adapte escovas de outro modelo esperando economizar, pois a densidade errada de grafite risca e superaquece o induzido.
                </p>
                <p className="leading-relaxed">
                  Confirme sempre a referência exata da ferramenta na etiqueta lateral antes de comprar o par de reposição original.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. ERROS COMUNS VS PRÁTICA RECOMENDADA */}
        <section className="mt-14">
          <h2 className="text-2xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            O Que Evitar vs. Prática Recomendada na Manutenção
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-red-50 p-6 rounded-2xl border border-red-200">
              <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
                <AlertTriangle size={20} className="text-red-600" /> O que NÃO Fazer
              </h4>
              <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                <li>Trocar apenas um dos lados deixando o outro carvão já gasto pela metade.</li>
                <li>Aplicar óleo ou graxa dentro do trilho das escovas esperando deslizar melhor.</li>
                <li>Continuar furando concreto depois de notar faíscas fortes e cheiro de queimado.</li>
                <li>Abrir a carcaça sem antes conferir se o plugue foi retirado da tomada.</li>
              </ul>
            </div>

            <div className="bg-yellow-50 p-6 rounded-2xl border border-[#FFD700]/50">
              <h4 className="font-bold text-[#713f12] mb-3 flex items-center gap-2 text-base">
                <Check size={20} className="text-[#854d0e]" /> Prática Recomendada
              </h4>
              <ul className="space-y-2 text-gray-800 text-sm list-disc list-inside">
                <li>Substituir sempre o par completo assim que atingir menos de 50% do comprimento.</li>
                <li>Limpar poeira de gesso e pó preto de grafite apenas com pincel macio seco.</li>
                <li>Verificar se o fio flexível de cobre não ficou preso ao fechar a carcaça.</li>
                <li>Deixar a máquina rodar 30 segundos sem carga após instalar escovas novas.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 9. PERGUNTAS FREQUENTES */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">
            Perguntas Frequentes Sobre Carvão da Furadeira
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
                              Para investigar outras causas mecânicas ou elétricas de queda de rendimento, confira nosso diagnóstico sobre{' '}
                              <a
                                href="/como-aumentar-a-potencia-da-parafusadeira/"
                                className="text-[#854d0e] font-semibold hover:underline"
                              >
                                como aumentar a potência da parafusadeira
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
              Motor Protegido e Rotação Firme na Bancada
            </h2>

            <div className="prose prose-lg text-gray-300 max-w-none mx-auto font-medium space-y-4 text-sm sm:text-base">
              <p className="mb-4 leading-relaxed">
                Saber para que serve o carvão da furadeira evita interpretar um desgaste natural simples como se fosse motor queimado ou ferramenta condenada.
              </p>
              <p className="mb-4 leading-relaxed">
                Observar faíscas exageradas, queda súbita de força e fazer a troca preventiva do par antes de atingir a mola protege o induzido contra danos irreparáveis.
              </p>
              <p className="leading-relaxed">
                Com peças originais compatíveis e limpeza periódica dos trilhos, sua furadeira mantém potência estável por muitos anos de serviço.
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
                Logo depois de instalar um par novo de escovas de carvão, deixe a furadeira rodar livre em velocidade baixa sem broca nem esforço por cerca de um minuto.
              </p>
              <p className="leading-relaxed">
                Esse curto assentamento molda a face reta do grafite novo à curvatura exata do coletor de cobre, reduzindo faíscas iniciais antes do primeiro furo pesado.
              </p>
            </div>
          </div>
        </div>
      </div>

      <ExitIntentPopup />
    </div>
  );
};

export default ParaQueServeOCarvaoDaFuradeira;
