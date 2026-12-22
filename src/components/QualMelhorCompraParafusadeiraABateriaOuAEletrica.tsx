import React, { useState } from 'react';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface PowerComparisonRow {
  criterion: string;
  batteryModel: string;
  cordedModel: string;
}

const comparisonRows: PowerComparisonRow[] = [
  {
    criterion: 'Mobilidade e alcance',
    batteryModel: 'Total liberdade em áreas externas, escadas e sem tomada',
    cordedModel: 'Depende de tomada e extensões dentro do raio do cabo',
  },
  {
    criterion: 'Entrega de potência',
    batteryModel: 'Alta em 18V/20V, porém varia se a bateria estiver cansada',
    cordedModel: 'Constante e linear em Watts do início ao fim do serviço',
  },
  {
    criterion: 'Autonomia de trabalho',
    batteryModel: 'Limitada pela capacidade (Ah); pede segunda bateria em obra longa',
    cordedModel: 'Ininterrupta enquanto houver energia na rede elétrica',
  },
  {
    criterion: 'Voltagem e compatibilidade',
    batteryModel: 'Carregadores costumam ser bivolt (conferir rótulo)',
    cordedModel: 'Geralmente tensão única 127V ou 220V (exige conferência)',
  },
  {
    criterion: 'Custo de longo prazo',
    batteryModel: 'Packs de íon-lítio têm vida útil e exigem reposição após anos',
    cordedModel: 'Manutenção barata focada em cabo e escovas de carvão',
  },
];

const commonMistakes = [
  'Comprar modelo com fio achando que toda reforma terá tomada fácil no local, acabando preso a emendas precárias de extensão.',
  'Escolher parafusadeira a bateria econômica com apenas uma bateria pequena de 1,3 Ah para montar um guarda-roupa inteiro sem pausas.',
  'Deixar baterias de lítio paradas totalmente descarregadas por meses dentro da maleta, derrubando as células abaixo do nível de recarga.',
  'Ignorar a voltagem fixa (127V ou 220V) de ferramentas elétricas com cabo em obras com redes diferentes.',
];

const faqItems = [
  {
    question: 'Parafusadeira a bateria tem força suficiente para furar madeira grossa ou parede?',
    paragraphs: [
      'Modelos de entrada de 12V atendem muito bem móveis em MDF, madeira macia e reparos leves, mas sofrem em alvenaria densa.',
      'Já plataformas modernas a bateria de 18V ou 20V (especialmente com função impacto e motor brushless) entregam torque equivalente ao de boas máquinas elétricas para furos em tijolo, reboco e madeiras mais duras.',
    ],
  },
  {
    question: 'Qual opção dura mais ao longo dos anos: a bateria ou com fio?',
    paragraphs: [
      'Em termos puramente mecânicos, ferramentas com fio costumam atravessar décadas com apenas limpeza e troca ocasional de escovas de carvão ou cabo.',
      'Nas máquinas a bateria, o motor também dura muito, mas os packs de lítio perdem capacidade química após centenas de ciclos de carga ou anos parados sem uso.',
    ],
  },
  {
    question: 'Para uso bem esporádico em casa, qual vale mais a pena comprar?',
    paragraphs: [
      'Para quem só monta um móvel ou aperta dobradiças poucas vezes ao ano e sempre tem tomada por perto, um modelo elétrico com fio nunca fica sem carga esquecido na gaveta.',
      'Contudo, se você preza agilidade para mexer dentro de armários, quintais ou prateleiras altas sem puxar fio, um kit a bateria de íon-lítio com carregador rápido traz conforto muito superior.',
    ],
  },
  {
    question: 'Posso guardar a parafusadeira a bateria descarregada quando não for usar?',
    paragraphs: [
      'Não, descarregar totalmente uma bateria de íon-lítio e deixá-la guardada vazia acelera a degradação química e pode impedir o carregador de reconhecer o pack depois.',
      'O ideal ao armazenar por semanas ou meses é desconectar a bateria da máquina com cerca de 40% a 60% de carga em local seco e fresco.',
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

export const QualMelhorCompraParafusadeiraABateriaOuAEletrica: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira-e-parafusadeira/qual-melhor-compra-parafusadeira-a-bateria-ou-a-eletrica.webp"
            alt="Comparativo prático entre parafusadeira a bateria e modelo elétrico com fio"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 via-[#1a1a1a]/95 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Comparativo de Alimentação
            </span>
            <h1 className="text-3xl md:text-5xl font-black mb-6 leading-tight tracking-tight text-white">
              Parafusadeira a Bateria ou Elétrica:{' '}
              <span className="text-[#FFD700]">Autonomia, Força Contínua e Escolha Certa</span>
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Entenda quando a liberdade do modelo sem fio compensa o investimento em baterias extras e quando a potência contínua da rede elétrica ainda é imbatível.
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
              A dúvida entre comprar uma parafusadeira a bateria ou elétrica (com cabo) quase sempre se resolve quando você observa onde vai trabalhar primeiro: dentro de um armário sem tomada perto, no alto de uma escada ou fixo na bancada de casa.
            </p>
            <p className="leading-relaxed">
              Cada formato entrega um equilíbrio diferente entre mobilidade, constância de força e custo de manutenção ao longo dos anos.
            </p>
            <p className="leading-relaxed">
              Se você já sabe que quer comparar versões modernas de ponta nas duas categorias, confira também nossas análises no guia de{' '}
              <a href="/melhor-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                melhores parafusadeiras
              </a>
              .
            </p>
          </div>

          {/* Tabela Comparativa */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
              Comparativo Direto: A Bateria vs. Com Fio (Elétrica)
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Avalie os cinco pontos técnicos que separam as duas tecnologias na prática do dia a dia.
            </p>
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-[#1a1a1a] text-white">
                  <tr>
                    <th className="p-3 font-bold">Critério</th>
                    <th className="p-3 font-bold">Parafusadeira / Furadeira a Bateria</th>
                    <th className="p-3 font-bold">Parafusadeira / Furadeira com Fio</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  {comparisonRows.map((row) => (
                    <tr key={row.criterion} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#1a1a1a]">{row.criterion}</td>
                      <td className="p-3">{row.batteryModel}</td>
                      <td className="p-3">{row.cordedModel}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Finalidade + Modelos a bateria */}
          <section className="mb-14 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Parafusadeira e Furadeira a Bateria: Portabilidade, Versatilidade e Mobilidade
            </h2>
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
              Definir a finalidade principal — montagens rápidas em pontos variados ou uso contínuo em bancada — mostra por que modelos sem fio dominaram os serviços de montagem e manutenção residencial.
            </p>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                <h3 className="text-lg font-bold text-[#1a1a1a]">
                  Portabilidade
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Sem fios atrapalhando o punho, você entra fácil em nichos de armários, gavetas, forros e cantos estreitos começando o serviço em segundos.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                <h3 className="text-lg font-bold text-[#1a1a1a]">
                  Versatilidade
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Ajustes de torque por embreagem, duas velocidades e mandril rápido permitem alternar entre aperto delicado em MDF e furos em madeira ou metal — veja versões fortes em{' '}
                  <a href="/melhor-parafusadeira-20v/" className="text-[#854d0e] font-semibold hover:underline">
                    parafusadeiras 20V
                  </a>
                  .
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                <h3 className="text-lg font-bold text-[#1a1a1a]">
                  Mobilidade Segura
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Eliminar extensões reduz risco de tropeços em obras e permite trabalhar em telhados e áreas externas; basta manter uma bateria reserva carregada para não parar o ritmo.
                </p>
              </div>
            </div>
          </section>

          <BunnerDoMeio />

          {/* Modelos com fio */}
          <section className="my-14 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Parafusadeira e Furadeira com Fio: Força Linear e Uso Contínuo
            </h2>
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
              Ferramentas ligadas diretamente à rede elétrica entregam energia constante sem depender do nível de carga, sendo opções sólidas para oficinas fixas e quem precisa de custo menor por Watt entregue.
            </p>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                <h3 className="text-lg font-bold text-[#1a1a1a]">
                  Potência Constante
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  O motor mantém torque e rotação lineares do primeiro ao último minuto, enfrentando alvenaria, madeira rígida e metal sem queda progressiva por descarga.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                <h3 className="text-lg font-bold text-[#1a1a1a]">
                  Tempo de Uso Ilimitado
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Em jornadas contínuas de oficina ou montagens longas perto de tomadas, você não precisa pausar para recarregar acumuladores nem comprar packs extras.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                <h3 className="text-lg font-bold text-[#1a1a1a]">
                  Manutenção e Voltagem
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Inspecione cabo e escovas de carvão periodicamente e confira a tensão fixa da tomada antes de ligar — veja como checar em{' '}
                  <a href="/como-saber-se-a-furadeira-e-110-ou-220/" className="text-[#854d0e] font-semibold hover:underline">
                    110V ou 220V
                  </a>{' '}
                  ou conheça um clássico com fio na análise da{' '}
                  <a href="/parafusadeira-bosch-gsr-7-14e-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                    Bosch GSR 7-14E
                  </a>
                  .
                </p>
              </div>
            </div>
          </section>

          {/* Qual é melhor na prática */}
          <section className="mb-14 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Qual É a Melhor Para o Seu Caso?
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Escolha a opção a bateria se você busca praticidade diária para montar móveis, ajustar portas, trabalhar fora de casa e evitar extensões elétricas — modelos de 12V atendem reparos leves com ótima leveza, enquanto plataformas de 18V ou 20V já entregam torque robusto para tarefas pesadas (compare no guia{' '}
                <a href="/qual-a-melhor-parafusadeira-12v-ou-20v/" className="text-[#854d0e] font-semibold hover:underline">
                  parafusadeira 12V ou 20V
                </a>
                ).
              </p>
              <p className="leading-relaxed">
                Por outro lado, escolha uma ferramenta elétrica com fio se você trabalha perto de tomadas em bancada fixa, executa séries longas sem querer gerenciar baterias ou precisa de potência firme pagando menos na aquisição inicial.
              </p>
            </div>
          </section>

          {/* Segurança, Cuidados e Armazenamento */}
          <section className="mb-14 space-y-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Segurança, Inspeção Prévia e Armazenamento Correto
            </h2>

            <div className="w-full flex justify-center bg-gray-50 rounded-xl p-4 border border-gray-100">
              <img
                src="/images/blog/melhor-furadeira-e-parafusadeira/Armazene-adequadamente.webp"
                alt="Armazenamento organizado e seco para preservar ferramentas elétricas e baterias"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-96 w-auto object-contain rounded-xl"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                <h3 className="text-lg font-bold text-[#1a1a1a] flex items-center gap-2">
                  <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0" />
                  <span>Inspeção e Bancada Organizada</span>
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Antes de ligar, confira se o cabo não tem cortes nem ressecamento e se a bateria não apresenta estufamento ou oxidação nos pinos, mantendo a bancada limpa e sem objetos no caminho.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                <h3 className="text-lg font-bold text-[#1a1a1a] flex items-center gap-2">
                  <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0" />
                  <span>Zelo com Cabo, Bateria e Manual</span>
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Nunca enrole o cabo quente nem puxe pelo fio ao desconectar; nas máquinas sem fio use só o carregador original e leia o manual para dominar torque e limites do equipamento — veja também{' '}
                  <a href="/como-tirar-a-bateria-da-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                    como remover e preservar a bateria
                  </a>
                  .
                </p>
              </div>
            </div>

            <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
              Ao concluir o serviço, limpe o pó das entradas de ar com pincel macio e guarde a máquina na maleta original ou painel seco, longe do sol direto, umidade e variações extremas de temperatura.
            </p>
          </section>

          {/* Erros Comuns */}
          <section className="mb-14 bg-amber-50 border border-amber-200 rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
              <AlertTriangleIcon className="w-6 h-6 text-[#854d0e] shrink-0" />
              <span>Erros Comuns ao Escolher e Usar Sua Parafusadeira</span>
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
                    Se você escolher uma parafusadeira a bateria, dê preferência a kits que já acompanham duas baterias (mesmo de 1,5 Ah ou 2,0 Ah) e carregador bivolt: enquanto uma trabalha na máquina, a segunda carrega na base sem interromper sua montagem.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    E se optar por uma parafusadeira elétrica com cabo longo (4 m ou 5 m), cheque se há tomada de fácil acesso no cômodo e mantenha o fio apoiado atrás do braço para ele nunca passar perto do mandril giratório.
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
              Perguntas Frequentes: A Bateria ou Elétrica?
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
              Conclusão: Escolha Entre Liberdade Sem Fio ou Força na Tomada
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Decidir entre parafusadeira a bateria ou elétrica depende de equilibrar o local das suas tarefas e a duração do serviço: modelos sem fio vencem pela mobilidade e versatilidade em montagens variadas, enquanto modelos com fio entregam força constante sem pausas para recarga.
              </p>
              <p className="leading-relaxed">
                Somando a escolha correta às rotinas simples de inspeção prévia, armazenamento seco e cuidado com cabos ou células de lítio, você garante desempenho confiável e segurança em qualquer projeto.
              </p>
            </div>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
