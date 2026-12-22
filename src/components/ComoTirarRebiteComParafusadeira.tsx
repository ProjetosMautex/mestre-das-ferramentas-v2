import React, { useState } from 'react';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface RivetSpecRow {
  rivetSize: string;
  bitSize: string;
  speedAndCooling: string;
  holeCare: string;
}

const rivetSpecRows: RivetSpecRow[] = [
  {
    rivetSize: 'Rebite 3,2 mm (1/8") — alumínio comum',
    bitSize: 'Broca HSS de 3,0 mm ou 3,2 mm',
    speedAndCooling: 'Rotação baixa a média, pressão leve a seco ou óleo fino',
    holeCare: 'Parar assim que o chapéu soltar sem varar a chapa',
  },
  {
    rivetSize: 'Rebite 4,0 mm (5/32") — esquadrias e calhas',
    bitSize: 'Broca HSS de 3,5 mm ou 4,0 mm',
    speedAndCooling: 'Início lento no punção, depois corte firme sem tranco',
    holeCare: 'Nunca inclinar a máquina para não ovalizar o furo',
  },
  {
    rivetSize: 'Rebite 4,8 mm (3/16") — reforçado',
    bitSize: 'Broca HSS de 4,5 mm ou 4,8 mm (ou guia de 3 mm antes)',
    speedAndCooling: 'Marcha 1 com lubrificante de corte leve',
    holeCare: 'Usar a chapa protegida com fita crepe ao redor',
  },
  {
    rivetSize: 'Rebite de aço ou inox estrutural',
    bitSize: 'Broca HSS-Co (cobalto) no diâmetro do corpo',
    speedAndCooling: 'Rotação bem baixa com óleo de corte constante',
    holeCare: 'Evitar calor excessivo para não temperar o aço do rebite',
  },
];

const steps = [
  {
    number: 1,
    title: 'Prepare as ferramentas e escolha brocas HSS afiadas',
    paragraphs: [
      'Reúna uma parafusadeira com bateria carregada, brocas de aço rápido (HSS) compatíveis com o diâmetro do rebite, punção de centro, martelo leve, alicate de bico fino e óculos de proteção.',
      'Confira antes se a ponta da broca está realmente afiada, pois uma broca cega patina no topo arredondado e risca a pintura ao redor do furo.',
    ],
  },
  {
    number: 2,
    title: 'Avalie e proteja a área de trabalho antes de furar',
    paragraphs: [
      'Apoie firmemente a chapa ou estrutura na bancada para que o material não vibre nem escorregue durante o corte metálico.',
      'Cole tiras de fita crepe ao redor da cabeça do rebite para proteger superfícies pintadas, escovadas ou plásticas contra eventuais desvios iniciais.',
    ],
  },
  {
    number: 3,
    title: 'Marque exatamente o centro do rebite com punção',
    paragraphs: [
      'Apoie a ponta do punção de centro bem no meio da cabeça do rebite (ou exatamente sobre o orifício deixado pelo pino quebrado) e dê uma batida leve e firme com o martelo.',
      'Esse pequeno ponto recuado funciona como guia mecânico para ancorar a broca e impedir que ela deslize para fora da peça.',
    ],
  },
  {
    number: 4,
    title: 'Posicione a broca a 90 graus e comece em giro lento',
    paragraphs: [
      'Encoste a ponta da broca exatamente no sulco marcado mantendo o corpo da parafusadeira perfeitamente perpendicular à chapa.',
      'Inicie em rotação baixa na marcha 1 até a broca morder o metal; só então mantenha giro constante, aliviando se ouvir chiado agudo ou aquecimento excessivo.',
    ],
  },
  {
    number: 5,
    title: 'Desgaste apenas a cabeça do rebite sem atravessar a peça',
    paragraphs: [
      'Aplique pressão leve e contínua para o fio da broca descascar o colar externo sem forçar o motor nem endurecer o metal por superaquecimento.',
      'Assim que a cabeça do rebite perder espessura, destacar ou passar a girar solta na ponta da broca, pare o gatilho na hora para não alargar o furo original da chapa.',
    ],
    image: {
      src: '/images/blog/melhor-furadeira-e-parafusadeira/Desgastando-o-metal-do-rebite.webp',
      alt: 'Desgaste controlado apenas da cabeça metálica do rebite com broca HSS',
    },
  },
  {
    number: 6,
    title: 'Retire o corpo restante e limpe todas as rebarbas',
    paragraphs: [
      'Puxe a arruela solta e utilize um alicate de bico fino (ou empurre com um pino fino e batida leve) para remover o restante do cilindro do rebite do furo.',
      'Limpe os cavacos metálicos com escova seca ou soprador para garantir encaixe limpo ao instalar o novo rebite ou parafuso.',
    ],
  },
];

const commonMistakes = [
  'Usar uma broca muito mais larga do que o corpo do rebite desde o começo, alargando o furo da chapa original e inviabilizando outro rebite igual.',
  'Acelerar o gatilho no máximo logo no contato inicial, fazendo a broca escapar da cabeça arredondada e riscar a peça inteira.',
  'Forçar contra o rebite sem lubrificação em aço duro, superaquecendo e cegando a broca HSS em segundos.',
  'Furar além da cabeça até atravessar chapas finas ou plásticas em busca do pino traseiro.',
];

const faqItems = [
  {
    question: 'Qual espessura de broca escolher para tirar um rebite sem estragar o furo?',
    paragraphs: [
      'Escolha uma broca de aço rápido com o mesmo diâmetro do corpo interno do rebite — ou cerca de 0,2 mm a 0,5 mm menor do que a parte que entra na chapa —, nunca do tamanho da aba larga da cabeça.',
      'Por exemplo, para um rebite padrão de 4,0 mm, uma broca de 3,5 mm ou 4,0 mm já corta o pescoço da aba superior deixando o furo original intacto.',
    ],
  },
  {
    question: 'O que fazer quando o rebite fica girando junto com a broca sem cortar?',
    paragraphs: [
      'Isso acontece com frequência em rebites frouxos sobre plástico, fibra ou chapas finas quando a broca engancha no centro.',
      'Segure a aba externa do rebite firme com um alicate de pressão fino (ou trave com chave de fenda por baixo se houver acesso), reduza a rotação da parafusadeira ao mínimo e corte usando pressão bem leve.',
    ],
  },
  {
    question: 'Como tirar rebite preso em plástico ou acabamento pintado sem derreter a peça?',
    paragraphs: [
      'Proteja o entorno com duas camadas de fita crepe, use uma broca bem afiada na marcha lenta e faça pausas curtas a cada dois ou três segundos para o metal do rebite não esquentar e derreter o plástico ao redor.',
      'Um pingo de óleo lubrificante ou água com sabão na ponta também reduz bastante o aquecimento.',
    ],
  },
  {
    question: 'Posso usar uma parafusadeira comum de 12V ou preciso de modelo 20V?',
    paragraphs: [
      'Para rebites comuns de alumínio de 3,2 mm e 4,0 mm, qualquer parafusadeira de 12V com mandril concêntrico e broca HSS afiada remove a cabeça rapidamente.',
      'Já para uma sequência longa de rebites de aço ou inox em serralheria, modelos de 18V ou 20V com maior torque e broca de cobalto entregam ritmo muito superior.',
    ],
  },
];

const CheckIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const AlertTriangleIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const LightbulbIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M9 18h6" />
    <path d="M10 22h4" />
    <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
  </svg>
);

const ChevronDownIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

export const ComoTirarRebiteComParafusadeira: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira-e-parafusadeira/Como-tirar-rebite-com-parafusadeira.webp"
            alt="Remoção segura de rebite metálico utilizando parafusadeira com broca de aço rápido"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 via-[#1a1a1a]/95 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Manutenção e Serralheria
            </span>
            <h1 className="text-3xl md:text-5xl font-black mb-6 leading-tight tracking-tight text-white">
              Como Tirar Rebite com Parafusadeira:{' '}
              <span className="text-[#FFD700]">Broca HSS, Punção e Retirada Limpa</span>
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Veja qual diâmetro de broca escolher, como marcar o centro para a ponta não patinar e o momento exato de parar para soltar o rebite sem alargar o furo original.
            </p>
            <div className="inline-flex items-center justify-center gap-3 bg-white/10 border border-white/15 px-4 py-2 rounded-full">
              <a
                href="/author/severino-torquato/"
                className="inline-flex items-center gap-2.5 text-sm font-semibold text-white hover:text-[#FFD700] transition-colors"
              >
                <img
                  src="/images/autores/severino-torquato.webp"
                  alt=""
                  aria-hidden="true"
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full object-cover border border-[#FFD700]/60"
                />
                <span>Por Severino Torquato</span>
              </a>
            </div>
          </div>
        </section>

        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Introdução direta de bancada */}
          <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-12">
            <p className="leading-relaxed">
              Quando você precisa soltar uma dobradiça, calha, placa ou suporte preso por rebite pop, tentar arrancar a cabeça no alicate ou na talhadeira quase sempre entorta a chapa ao redor.
            </p>
            <p className="leading-relaxed">
              Aprender como tirar rebite com parafusadeira transforma esse reparo em um corte limpo de poucos segundos, bastando usar uma broca de aço rápido na medida do corpo do rebite e parar assim que a aba superior se solta.
            </p>
            <p className="leading-relaxed">
              Para trabalhos frequentes em chapas metálicas ou rebites de aço, vale escolher brocas resistentes no nosso guia de{' '}
              <a href="/melhor-broca-para-ferro/" className="text-[#854d0e] font-semibold hover:underline">
                melhores brocas para ferro e aço
              </a>{' '}
              e máquinas com bom torque no ranking de{' '}
              <a href="/melhor-parafusadeira-20v/" className="text-[#854d0e] font-semibold hover:underline">
                parafusadeiras de 20V
              </a>
              .
            </p>
          </div>

          {/* Tabela Resumo de Broca por Tamanho de Rebite */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
              Qual Broca HSS Usar para Cada Medida de Rebite
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Combine o diâmetro da broca com o corpo do rebite (e nunca com a largura da aba) para preservar o furo original da peça.
            </p>
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-[#1a1a1a] text-white">
                  <tr>
                    <th className="p-3 font-bold">Tamanho / Tipo do Rebite</th>
                    <th className="p-3 font-bold">Broca HSS Indicada</th>
                    <th className="p-3 font-bold">Rotação e Lubrificação</th>
                    <th className="p-3 font-bold">Cuidado na Chapa</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  {rivetSpecRows.map((row) => (
                    <tr key={row.rivetSize} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#1a1a1a]">{row.rivetSize}</td>
                      <td className="p-3">{row.bitSize}</td>
                      <td className="p-3">{row.speedAndCooling}</td>
                      <td className="p-3">{row.holeCare}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Passo a Passo em 6 Etapas */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
              Como Remover Rebite com Parafusadeira em 6 Passos
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Siga esta sequência na bancada para descascar a cabeça do fixador com precisão sem riscar o acabamento vizinho.
            </p>

            <div className="space-y-6">
              {steps.map((step) => (
                <div key={step.number} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-[#FFD700] text-[#1a1a1a] font-extrabold text-sm flex items-center justify-center shrink-0">
                      {step.number}
                    </span>
                    <h3 className="text-xl font-bold text-[#1a1a1a]">{step.title}</h3>
                  </div>
                  {step.paragraphs.map((text, idx) => (
                    <p key={idx} className="text-gray-700 leading-relaxed text-base">
                      {text}
                    </p>
                  ))}
                  {step.image && (
                    <div className="w-full flex justify-center bg-gray-50 rounded-xl p-4 border border-gray-100 mt-4">
                      <img
                        src={step.image.src}
                        alt={step.image.alt}
                        width={800}
                        height={533}
                        loading="lazy"
                        className="max-h-96 w-auto object-contain rounded-xl"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          <BunnerDoMeio />

          {/* Por que remover + Importância dos EPIs */}
          <section className="my-14 grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
              <h2 className="text-2xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
                Por Que Remover Rebites Danificados?
              </h2>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Rebites oxidados ou afrouxados por vibração criam folgas silenciosas que podem comprometer esquadrias, suportes metálicos, peças automotivas e ferragens pesadas.
              </p>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Retirar o elemento gasto sem deformar o furo permite restaurar o conjunto mantendo o alinhamento original de fábrica e preparando a base para uma nova fixação sólida.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
              <h2 className="text-2xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
                Por Que Usar EPIs Durante a Remoção?
              </h2>
              <ul className="space-y-2.5 text-gray-700 text-sm sm:text-base">
                <li className="flex items-start gap-2.5">
                  <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>Óculos com vedação lateral bloqueiam cavacos metálicos finos e quentes lançados em alta velocidade.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>Luvas ajustadas protegem as mãos contra rebarbas cortantes ao puxar o pino restante ou limpar a chapa, sem nunca usar luvas largas perto do mandril.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0 mt-0.5" />
                  <span>Para mais cuidados ao perfurar superfícies metálicas, veja também{' '}
                    <a href="/como-furar-ferro-com-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                      como furar ferro com segurança
                    </a>
                    .
                  </span>
                </li>
              </ul>
            </div>
          </section>

          {/* Erros Comuns */}
          <section className="mb-14 bg-amber-50 border border-amber-200 rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
              <AlertTriangleIcon className="w-6 h-6 text-[#854d0e] shrink-0" />
              <span>Erros Comuns ao Tirar Rebite com Parafusadeira</span>
            </h2>
            <ul className="space-y-3 text-gray-800 text-sm sm:text-base list-disc pl-5">
              {commonMistakes.map((mistake, idx) => (
                <li key={idx}>{mistake}</li>
              ))}
            </ul>
          </section>

          {/* Dica Prática do Especialista */}
          <section className="mb-16">
            <div className="bg-yellow-50 border border-[#FFD700] rounded-2xl p-6 sm:p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <img
                  src="/images/autores/severino-torquato.webp"
                  alt="Severino Torquato, especialista em ferramentas elétricas"
                  width={128}
                  height={128}
                  loading="lazy"
                  className="w-20 h-20 rounded-full object-cover border-2 border-[#FFD700] shrink-0"
                />
                <div className="space-y-3">
                  <h2 className="text-xl font-bold text-[#1a1a1a] flex items-center gap-2">
                    <LightbulbIcon className="w-5 h-5 text-[#854d0e] shrink-0" />
                    <span>Dica Prática do Especialista na Bancada</span>
                  </h2>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Se o mandril central antigo do rebite ainda estiver entupindo o furinho no meio da cabeça e impedindo o centro da broca de assentar, dê antes uma batidinha firme com um prego de aço ou punção fino para empurrar esse pino alguns milímetros para dentro.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Com o canal central desobstruído e a peça travada no modo broca em marcha lenta, a ponta HSS corta só a borda macia da cabeça e o anel solta inteiro enrolado na própria broca sem encostar na pintura.
                  </p>
                  <p className="text-xs text-[#713f12] font-semibold">
                    Assinado por{' '}
                    <a href="/author/severino-torquato/" className="underline hover:text-[#1a1a1a]">
                      Severino Torquato
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </section>

          <BunnerDoMeio />

          {/* FAQ Acordeão */}
          <section className="my-16">
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-8 text-center">
              Perguntas Frequentes Sobre Remover Rebites
            </h2>
            <div className="space-y-4">
              {faqItems.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors"
                    >
                      <span className="flex items-center gap-3 font-bold text-[#1a1a1a] text-base sm:text-lg">
                        <span className="w-7 h-7 rounded-full bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <span>{item.question}</span>
                      </span>
                      <ChevronDownIcon
                        className={`w-5 h-5 text-gray-600 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-gray-100 space-y-3 text-gray-700 leading-relaxed text-sm sm:text-base">
                        {item.paragraphs.map((p, pIdx) => (
                          <p key={pIdx} className="leading-relaxed">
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

          {/* Conclusão */}
          <section className="mt-14 bg-[#1a1a1a] text-white p-8 md:p-10 rounded-2xl shadow-lg">
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#FFD700] mb-5">
              Conclusão: Precisão Preserva a Chapa Original
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Saber como tirar rebite com parafusadeira evita danos permanentes em esquadrias, chapas e suportes: proteja o contorno com fita crepe, marque o centro com punção, use broca HSS compatível com o corpo e gire em marcha lenta a 90 graus.
              </p>
              <p className="leading-relaxed">
                Interrompendo o corte assim que a cabeça externa soltar e trabalhando sempre com óculos e luvas adequadas, você conclui a remoção limpa e deixa o furo pronto para receber a nova fixação.
              </p>
            </div>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
