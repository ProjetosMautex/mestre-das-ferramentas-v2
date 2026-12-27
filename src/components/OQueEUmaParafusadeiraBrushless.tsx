import React, { useState } from 'react';
import { BunnerDoMeio as BannerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface MotorCompareRow {
  criterion: string;
  brushed: string;
  brushless: string;
  impactOnBench: string;
}

const motorCompareRows: MotorCompareRow[] = [
  {
    criterion: 'Transmissão de energia',
    brushed: 'Escovas de carvão raspam contra o coletor giratório',
    brushless: 'Placa eletrônica alterna o campo em bobinas fixas sem contato',
    impactOnBench: 'Zero faíscas internas e menor perda elétrica em calor',
  },
  {
    criterion: 'Rendimento da bateria',
    brushed: 'Parte da carga aquece o motor por atrito contínuo',
    brushless: 'Converte mais energia elétrica diretamente em giro e torque',
    impactOnBench: 'Mais parafusos apertados antes de precisar trocar o pack',
  },
  {
    criterion: 'Tamanho e peso do corpo',
    brushed: 'Carcaça mais longa para alojar porta-escovas e coletor',
    brushless: 'Cabeçote mais curto e equilibrado na empunhadura',
    impactOnBench: 'Entra com facilidade dentro de gaveteiros e nichos estreitos',
  },
  {
    criterion: 'Manutenção periódica',
    brushed: 'Exige limpeza do pó de grafite e troca das escovas gastas',
    brushless: 'Sem escovas de desgaste físico sujeitas a substituição',
    impactOnBench: 'Menos paradas na assistência e vida útil estendida',
  },
];

const advantageSteps = [
  {
    number: 1,
    title: 'Maior mobilidade, leveza e otimização do espaço',
    paragraphs: [
      'Sem o conjunto mecânico das escovas de carvão e do comutador, o bloco do motor fica visivelmente mais curto e leve na mão.',
      'Essa arquitetura compacta reduz o cansaço nos braços em instalações acima da cabeça e facilita o acesso em cantos apertados onde ferramentas longas travam.',
      'Na oficina ou na maleta de atendimento externo, máquinas menores liberam espaço útil e tornam o transporte diário mais prático.',
    ],
  },
  {
    number: 2,
    title: 'Eficiência energética superior em cada carga',
    paragraphs: [
      'A gestão eletrônica monitora a carga exigida no eixo e libera corrente conforme a resistência do material trabalhado.',
      'Como não há atrito mecânico desperdiçando bateria em calor, o mesmo pack de lítio entrega autonomia maior antes de pedir tomada.',
      'Esse ganho evita interrupções frequentes no meio de montagens grandes e mantém o ritmo estável durante o expediente.',
    ],
  },
  {
    number: 3,
    title: 'Torque consistente e maior potência útil',
    paragraphs: [
      'Motores tradicionais perdem rotação rápido quando a broca encontra madeira dura ou ferragem espessa.',
      'No sistema sem escovas, o circuito ajusta o campo magnético em tempo real para sustentar o giro firme sob carga alta.',
      'O resultado na bancada é menos engasgo ao conduzir parafusos compridos e perfurações mais limpas em materiais densos.',
    ],
  },
  {
    number: 4,
    title: 'Controle refinado de gatilho, menos ruído e menor vibração',
    paragraphs: [
      'A comutação eletrônica permite partidas progressivas bem graduadas, evitando que a ponteira escape no primeiro toque sobre MDF ou dobradiças.',
      'Sem peças sólidas raspando em alta velocidade no interior da carcaça, o funcionamento também produz menos chiado e vibração no punho.',
      'Esse conforto extra ajuda a trabalhar por horas em ambientes residenciais com menos fadiga e acabamento mais limpo.',
    ],
  },
  {
    number: 5,
    title: 'Menos manutenção corretiva, maior vida útil e confiabilidade',
    paragraphs: [
      'Em ferramentas convencionais, entender para que serve o carvão da furadeira faz parte da rotina porque o grafite desgasta e pede substituição periódica.',
      'Ao eliminar esse ponto de desgaste por fricção, o motor sem escovas acumula menos fuligem interna e roda sempre em temperatura mais baixa.',
      'Para quem depende da máquina no trabalho diário, menos peças móveis significam menos riscos de falha elétrica súbita no meio da obra.',
    ],
    linkNote: {
      href: '/para-que-serve-o-carvao-da-furadeira/',
      prefix: 'Quer entender o papel das escovas nos motores tradicionais? Veja ',
      anchor: 'para que serve o carvão da furadeira',
      suffix: ' e compare o desgaste entre os dois sistemas.',
    },
    image: {
      src: '/images/blog/melhor-parafusadeira-custo-beneficio/O-que-e-uma-parafusadeira-brushless-1.webp',
      alt: 'Comparação prática entre parafusadeira com motor tradicional e modelo brushless na bancada',
      title: 'Parafusadeira tradicional versus modelo brushless',
    },
  },
  {
    number: 6,
    title: 'Aplicações exigentes na marcenaria e na indústria',
    paragraphs: [
      'Além de oficinas domésticas e instaladores de móveis planejados, o motor BLDC domina linhas de montagem que não toleram variações de aperto.',
      'Na indústria moveleira, automotiva e de eletroeletrônicos, o controle repetível de torque protege chapas e componentes sensíveis sem espanar roscas.',
      'Em setores de alta responsabilidade técnica, como manutenção industrial e montagem estrutural, a estabilidade térmica garante turnos longos sem queda de rendimento.',
    ],
  },
];

const faqItems: { question: string; paragraphs: React.ReactNode[] }[] = [
  {
    question: 'Toda parafusadeira brushless é mais forte do que uma comum da mesma voltagem?',
    paragraphs: [
      'Em regra, sim, porque aproveita melhor a energia da bateria sem perdas por atrito nas escovas e ajusta eletronicamente a entrega de corrente sob esforço.',
      'Ainda assim, confira sempre o torque nominal em Nm e a qualidade do mandril na ficha técnica antes de comparar dois modelos.',
    ],
  },
  {
    question: 'Motor brushless significa que a parafusadeira nunca vai quebrar?',
    paragraphs: [
      'Não, a tecnologia elimina o desgaste das escovas de carvão, mas engrenagens da caixa de redução, mandril, gatilho e placa eletrônica ainda sofrem com quedas, umidade ou sobrecarga extrema.',
      'Respeitar a marcha 1 para parafusos pesados e manter a ventilação limpa garante que a eletrônica dure muitos anos.',
    ],
  },
  {
    question: 'Para reparos simples em casa, vale a pena investir em um modelo sem escovas?',
    paragraphs: [
      'Para montar um armário eventual ou apertar dobradiças poucas vezes no ano, uma parafusadeira tradicional simples dá conta com menor gasto inicial.',
      'Se você pretende fazer móveis, reformas frequentes ou quer uma máquina durável sem trocar peças internas, o modelo brushless compensa rapidamente a diferença.',
    ],
  },
  {
    question: 'O que olhar além do motor sem escovas antes de escolher o equipamento?',
    paragraphs: [
      'Avalie a voltagem entre 12V para mobilidade e 18V ou 20V para furos pesados, verifique se acompanha duas baterias de lítio e prefira mandril de aperto rápido firme.',
      'Para saber exatamente como cruzar esses critérios na hora da compra, consulte nosso guia sobre como escolher parafusadeira.',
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

export const OQueEUmaParafusadeiraBrushless: React.FC = () => {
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
            src="/images/blog/melhor-parafusadeira-custo-beneficio/O-que-e-uma-parafusadeira-brushless.webp"
            alt="Parafusadeira com motor brushless sem escovas operando em bancada de marcenaria"
            title="O Que É Parafusadeira Brushless"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-25 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black mb-6 leading-tight uppercase tracking-tighter">
            O Que É Parafusadeira Brushless:
            <span className="block text-[#FFD700] mt-1">Como Funciona e Por Que Rende Mais</span>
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
        <section className="space-y-4 prose prose-lg max-w-none text-gray-700 mb-12">
          <p className="lead text-xl md:text-2xl font-medium text-gray-800 border-l-4 border-[#FFD700] pl-6 py-2 mb-5 leading-relaxed">
            Quem trabalha com aperto frequente em madeira densa ou metal logo nota quando o motor convencional perde fôlego e aquece rápido demais.
          </p>
          <p className="mb-5 leading-relaxed">
            Entender o que é uma parafusadeira brushless esclarece exatamente por que os modelos sem escovas entregam mais autonomia por carga e exigem menos paradas na oficina.
          </p>
          <p className="mb-5 leading-relaxed">
            A diferença nasce dentro da carcaça, onde a eletrônica substitui peças sujeitas a atrito mecânico e transforma mais energia da bateria em trabalho real no mandril.
          </p>

          <div className="w-full flex justify-center my-8">
            <img
              src="/images/blog/melhor-parafusadeira-custo-beneficio/O-que-e-uma-parafusadeira-brushless.webp"
              alt="Parafusadeira com motor brushless em uso prático sobre peça de madeira"
              title="Funcionamento prático de uma parafusadeira brushless"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-100 max-w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
        </section>

        {/* 3. EXPLICAÇÃO TÉCNICA + TABELA COMPARATIVA */}
        <section className="mb-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Afinal, O Que É Uma Parafusadeira Brushless?
          </h2>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none mb-8">
            <p className="mb-4 leading-relaxed">
              O termo brushless significa literalmente sem escovas e identifica máquinas equipadas com motor de corrente contínua acionado por circuito eletrônico e ímãs permanentes (BLDC).
            </p>
            <p className="mb-4 leading-relaxed">
              Nos motores comuns, duas pequenas peças de carvão deslizam continuamente contra um anel metálico giratório para conduzir eletricidade, criando atrito, faíscas e desgaste gradual.
            </p>
            <p className="mb-4 leading-relaxed">
              Já no sistema sem escovas, sensores internos guiam uma placa controladora que chaveia as bobinas fixas à distância, girando o rotor sem contato físico entre as partes.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="bg-[#1a1a1a] text-white">
                <tr>
                  <th className="p-3.5 font-bold">Critério Técnico</th>
                  <th className="p-3.5 font-bold">Motor Com Escovas</th>
                  <th className="p-3.5 font-bold">Motor Brushless (Sem Escovas)</th>
                  <th className="p-3.5 font-bold">Ganho Prático na Bancada</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-gray-700">
                {motorCompareRows.map((row) => (
                  <tr key={row.criterion} className="hover:bg-gray-50 transition-colors">
                    <td className="p-3.5 font-semibold text-[#1a1a1a]">{row.criterion}</td>
                    <td className="p-3.5">{row.brushed}</td>
                    <td className="p-3.5">{row.brushless}</td>
                    <td className="p-3.5 text-[#713f12] font-medium">{row.impactOnBench}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. CHECKLIST DE ENGENHARIA */}
        <section className="mb-12 bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-[#FFD700] text-[#1a1a1a] p-2.5 rounded-xl shrink-0">
              <Wrench size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-[#1a1a1a] uppercase tracking-tight">
                O Que Muda Dentro do Motor Brushless
              </h2>
              <p className="text-sm text-gray-600 mt-1 mb-1">
                Quatro diferenças construtivas explicam o ganho direto de rendimento frente ao motor comum:
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Comutação Eletrônica Inteligente</span>
                <span className="text-xs text-gray-600">Sensores dosam a corrente conforme o peso do furo sem desperdício em calor.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Zero Atrito de Grafite</span>
                <span className="text-xs text-gray-600">Elimina faíscas internas, fuligem no coletor e trocas periódicas de carvão.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Corpo Curto e Equilibrado</span>
                <span className="text-xs text-gray-600">Sem porta-escovas traseiro, a máquina fica mais compacta em espaços reduzidos.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Giro Estável Sob Carga</span>
                <span className="text-xs text-gray-600">Sustenta o torque com menos ruído e vibração até concluir o aperto.</span>
              </div>
            </div>
          </div>
        </section>

        {/* 5. BANNER DO MEIO */}
        <div className="my-12 flex justify-center">
          <BannerDoMeio />
        </div>

        {/* 6. VANTAGENS PRÁTICAS NUMERADAS */}
        <div className="space-y-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Quais as Vantagens de Escolher Uma Parafusadeira Brushless?
          </h2>

          {advantageSteps.map((step) => (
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

        {/* 7. BOX DE ALERTA TÉCNICO */}
        <section className="mt-14 bg-amber-50 border-l-4 border-amber-500 p-6 sm:p-8 rounded-r-2xl shadow-sm">
          <div className="flex items-start gap-4">
            <div className="text-amber-600 shrink-0 mt-1">
              <ShieldAlert size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-amber-900 mb-3 uppercase tracking-wide">
                Cuidados Importantes Com a Placa Eletrônica Brushless
              </h3>
              <div className="space-y-3 text-sm text-amber-950 font-medium">
                <p className="mb-3 leading-relaxed">
                  Como o controle do motor depende de sensores e placa encapsulada, nunca lave a máquina com jato líquido nem deixe água escorrer pelas frestas de ventilação.
                </p>
                <p className="mb-3 leading-relaxed">
                  Jamais force adaptadores artesanais com baterias de voltagem superior à especificada na carcaça para não queimar o módulo eletrônico na hora.
                </p>
                <p className="leading-relaxed">
                  Se notar cheiro de queimado ou corte térmico repetido em serviço pesado, alivie o avanço da broca e verifique se a marcha 1 está engatada.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. TRADICIONAL VS BRUSHLESS (2 COLUNAS) */}
        <section className="mt-14">
          <h2 className="text-2xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            É Melhor Comprar Parafusadeira Tradicional ou Brushless?
          </h2>

          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none mb-8">
            <p className="mb-4 leading-relaxed">
              A escolha entre os dois projetos deve considerar o volume real de uso por semana, e não apenas o valor da etiqueta na prateleira.
            </p>
            <p className="mb-4 leading-relaxed">
              Quem já avaliou modelos do mercado pode comparar opções testadas direto na seleção da{' '}
              <a
                href="/melhor-parafusadeira-brushless/"
                className="text-[#854d0e] font-semibold hover:underline"
              >
                melhor parafusadeira brushless
              </a>
              {' '}para ver diferenças de torque e kit de baterias.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-red-50 p-6 rounded-2xl border border-red-200">
              <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
                <AlertTriangle size={20} className="text-red-600" /> Quando Ficar no Motor Comum
              </h4>
              <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                <li>Uso eventual em casa para apertar dobradiças ou montar um móvel por mês.</li>
                <li>Orçamento bem restrito onde uma máquina 12V de entrada já resolve.</li>
                <li>Tarefas curtas sem sequência pesada em madeira maciça ou alvenaria.</li>
              </ul>
            </div>

            <div className="bg-yellow-50 p-6 rounded-2xl border border-[#FFD700]/50">
              <h4 className="font-bold text-[#713f12] mb-3 flex items-center gap-2 text-base">
                <Check size={20} className="text-[#854d0e]" /> Quando Investir no Brushless
              </h4>
              <ul className="space-y-2 text-gray-800 text-sm list-disc list-inside">
                <li>Marcenaria frequente, montagens diárias e instalação profissional contínua.</li>
                <li>Serviços em altura ou nichos apertados que exigem máquina curta e leve.</li>
                <li>Necessidade de extrair o máximo de cada bateria sem paradas para manutenção.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 9. COMO ESCOLHER A MELHOR PARAFUSADEIRA DESSE TIPO */}
        <section className="mt-14 space-y-4">
          <h2 className="text-2xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Como Escolher a Parafusadeira Brushless Certa Para Sua Rotina
          </h2>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
            <p className="mb-4 leading-relaxed">
              Depois de decidir pela tecnologia sem escovas, compare primeiro a faixa de tensão entre 12V para mobilidade em móveis e 18V ou 20V para furos intensos.
            </p>
            <p className="mb-4 leading-relaxed">
              Para entender o impacto prático dessa escolha no peso e no torque final, leia nosso comparativo completo sobre{' '}
              <a
                href="/qual-a-melhor-parafusadeira-12v-ou-20v/"
                className="text-[#854d0e] font-semibold hover:underline"
              >
                parafusadeira 12V ou 20V
              </a>
              .
            </p>
            <p className="mb-4 leading-relaxed">
              Confira também se o equipamento traz mandril metálico de 13 mm para brocas grossas, embreagem graduada com no mínimo 15 níveis e ao menos duas baterias na maleta.
            </p>
            <p className="mb-4 leading-relaxed">
              Se quiser revisar cada critério técnico de seleção antes de bater o martelo, veja o passo a passo de{' '}
              <a
                href="/como-escolher-parafusadeira/"
                className="text-[#854d0e] font-semibold hover:underline"
              >
                como escolher parafusadeira
              </a>
              .
            </p>
          </div>
        </section>

        {/* 10. PERGUNTAS FREQUENTES */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">
            Perguntas Frequentes Sobre Tecnologia Brushless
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

        {/* 11. CONSIDERAÇÕES FINAIS */}
        <section className="mt-16 pt-12 border-t-4 border-[#FFD700]">
          <div className="bg-[#1a1a1a] p-8 sm:p-12 rounded-3xl text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-yellow-300 via-[#FFD700] to-amber-500" />

            <h2 className="text-2xl sm:text-3xl font-black text-white mb-6 uppercase tracking-tight">
              Mais Eficiência em Cada Projeto na Bancada
            </h2>

            <div className="prose prose-lg text-gray-300 max-w-none mx-auto font-medium space-y-4 text-sm sm:text-base">
              <p className="mb-4 leading-relaxed">
                Adotar uma parafusadeira brushless elimina o desgaste mecânico das escovas de carvão e transforma mais carga de bateria em torque útil real.
              </p>
              <p className="mb-4 leading-relaxed">
                Com corpo mais compacto, menor aquecimento interno e gatilho preciso, o equipamento aguenta ritmos intensos com conforto superior ao de motores comuns.
              </p>
              <p className="leading-relaxed">
                Alinhando a escolha ao seu volume de serviço e às especificações corretas de mandril e voltagem, o investimento retorna rápido em produtividade e durabilidade.
              </p>
            </div>
          </div>
        </section>

        {/* 12. DICA DO ESPECIALISTA */}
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
                Ao experimentar uma parafusadeira brushless pela primeira vez, ajuste o anel de torque dois níveis abaixo do que costumava usar em máquinas com escovas.
              </p>
              <p className="leading-relaxed">
                Como a entrega eletrônica responde rápido e sem engasgos, esse cuidado evita afundar a cabeça do parafuso além da superfície do MDF logo nos primeiros apertos.
              </p>
            </div>
          </div>
        </div>
      </div>

      <ExitIntentPopup />
    </div>
  );
};

export default OQueEUmaParafusadeiraBrushless;
