import React, { useState } from 'react';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface BatteryDockRow {
  dockType: string;
  latchLocation: string;
  removalMotion: string;
  riskIfForced: string;
}

const batteryDockRows: BatteryDockRow[] = [
  {
    dockType: 'Base reta (parafusadeira fica em pé)',
    latchLocation: 'Botão frontal, traseiro ou duas abas laterais',
    removalMotion: 'Pressione a trava e deslize horizontalmente pelos trilhos',
    riskIfForced: 'Quebrar as abas plásticas de trava e deixar a bateria bamba',
  },
  {
    dockType: 'Base alongada / embutida no punho (12V comum)',
    latchLocation: 'Duas abas opostas na base inferior do cabo',
    removalMotion: 'Aperte os dois lados juntos e puxe reto para baixo',
    riskIfForced: 'Entortar as lâminas metálicas internas ou trincar o punho',
  },
];

const faqItems = [
  {
    question: 'O que fazer quando a bateria da parafusadeira emperra e não sai mesmo apertando a trava?',
    paragraphs: [
      'Antes de puxar com força, trave o seletor de sentido no centro e dê leves batidinhas com a palma da mão na lateral da base para soltar poeira de gesso ou serragem presa nos trilhos.',
      'Em modelos com duas travas laterais (como muitas 12V embutidas no cabo), confira se ambos os lados estão totalmente pressionados ao mesmo tempo antes de puxar reto para baixo sem torcer.',
    ],
  },
  {
    question: 'Posso tirar e carregar a bateria antes de ela descarregar totalmente?',
    paragraphs: [
      'Sim, todas as parafusadeiras modernas com células de íon-lítio não sofrem com efeito memória e funcionam melhor quando recarregadas antes de zerar por completo.',
      'Inclusive, para conferir o estado exato da carga ou identificar quando o carregador concluiu o ciclo, veja o guia completo sobre como saber se a parafusadeira está carregada.',
    ],
  },
  {
    question: 'Bateria de outra marca ou de voltagem diferente encaixa na mesma base?',
    paragraphs: [
      'Não, os trilhos de encaixe, pinos de controle térmico e tensões elétricas mudam de marca para marca e também entre linhas de 12V e 20V dentro do mesmo fabricante.',
      'Tentar adaptar ou lixar guias para forçar uma bateria incompatível pode queimar a placa eletrônica e inutilizar as células na hora.',
    ],
  },
  {
    question: 'Quando devo parar de usar e descartar a bateria antiga?',
    paragraphs: [
      'Interrompa imediatamente o uso e não conecte ao carregador se notar carcaça estufada, trincas na capa plástica, cheiro forte químico ou aquecimento anormal em poucos minutos de carga.',
      'Se a bateria não segura mais serviço mesmo após carga completa, entregue em pontos de logística reversa de lojas de ferramentas ou ecopontos especializados.',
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

export const ComoTirarABateriaDaParafusadeira: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira/como-tirar-a-bateria-da-parafusadeira.webp"
            alt="Remoção segura da bateria de íon-lítio da base da parafusadeira"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Manutenção e Energia
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight tracking-tight text-white">
              Como Tirar a Bateria da Parafusadeira Sem Quebrar a Trava
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Veja o movimento correto para remover e recolocar baterias de base reta ou alongada no cabo, limpar contatos e prolongar a vida das células de lítio.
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
              Puxar a bateria no ângulo errado ou forçar um encaixe cheio de pó de gesso é a forma mais rápida de quebrar as travas plásticas do punho ou entortar as lâminas metálicas de contato da parafusadeira.
            </p>
            <p className="leading-relaxed">
              Saber exatamente como tirar a bateria da parafusadeira — e recolocá-la sem folga — depende primeiro de identificar se o seu modelo usa bloco deslizante de base reta (que fica em pé na mesa) ou cartucho embutido no cabo alongado.
            </p>
            <p className="leading-relaxed">
              Se a máquina já está com o carregador plugado e você quer confirmar quando a carga terminou, consulte também o guia sobre{' '}
              <a href="/como-saber-se-a-parafusadeira-esta-carregada/" className="text-[#854d0e] font-semibold hover:underline">
                como saber se a parafusadeira está carregada
              </a>
              .
            </p>
          </div>

          {/* Tabela de Identificação + Remoção */}
          <section className="mb-14 space-y-10">
            <div>
              <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
                Identifique o Tipo de Base Antes de Puxar
              </h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Cada desenho de carcaça exige uma direção diferente de força para destravar sem tensionar os terminais internos.
              </p>
              <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead className="bg-[#1a1a1a] text-white">
                    <tr>
                      <th className="p-3 font-bold">Tipo de Base</th>
                      <th className="p-3 font-bold">Posição da Trava</th>
                      <th className="p-3 font-bold">Movimento Correto</th>
                      <th className="p-3 font-bold">O Que Acontece ao Forçar</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 text-gray-700">
                    {batteryDockRows.map((row) => (
                      <tr key={row.dockType} className="hover:bg-gray-50">
                        <td className="p-3 font-bold text-[#1a1a1a]">{row.dockType}</td>
                        <td className="p-3">{row.latchLocation}</td>
                        <td className="p-3">{row.removalMotion}</td>
                        <td className="p-3">{row.riskIfForced}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                <h2 className="text-xl font-bold text-[#1a1a1a]">
                  Como Tirar Bateria de Base Reta (Que Fica em Pé)
                </h2>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Trave o gatilho centralizando o seletor de rotação para evitar partidas acidentais enquanto segura a máquina apoiada na bancada.
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Aperte firme o botão de liberação frontal (ou as duas abas laterais, conforme o fabricante) e deslize o bloco reto para a frente pelos trilhos, sem torcer para cima nem para baixo.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
                <h2 className="text-xl font-bold text-[#1a1a1a]">
                  Como Tirar Bateria Alongada (Embutida no Punho)
                </h2>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Comum em modelos compactos de 12V que não ficam em pé sozinhos, esse sistema traz duas presilhas opostas na base inferior do cabo.
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Segure a cabeça da ferramenta com uma mão e aperte simultaneamente as duas abas com o polegar e o indicador da outra mão, puxando reto para baixo no eixo do punho.
                </p>
              </div>
            </div>
          </section>

          <BunnerDoMeio />

          {/* Como Colocar a Bateria */}
          <section className="my-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Como Colocar e Travar a Bateria na Parafusadeira
            </h2>
            <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
              <img
                src="/images/blog/melhor-furadeira/como-tirar-a-bateria-da-parafusadeira-1.webp"
                alt="Alinhamento correto dos trilhos ao encaixar bateria na parafusadeira"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-80 w-auto object-contain rounded-xl mix-blend-multiply"
              />
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-3">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#FFD700] text-[#1a1a1a] font-extrabold text-sm flex items-center justify-center shrink-0">
                    1
                  </span>
                  <h3 className="text-xl font-bold text-[#1a1a1a]">
                    Encaixe em modelos com base reta (deslizante)
                  </h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-base">
                  Inspecione os trilhos e limpe qualquer resíduo de poeira ou limalha nos terminais metálicos com pincel seco antes de aproximar o bloco.
                </p>
                <p className="text-gray-700 leading-relaxed text-base">
                  Alinhe as guias laterais e deslize a bateria firme até ouvir o estalo nítido das travas, aplicando em seguida um leve puxão para confirmar que ela não escapa com a vibração do motor.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-3">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#FFD700] text-[#1a1a1a] font-extrabold text-sm flex items-center justify-center shrink-0">
                    2
                  </span>
                  <h3 className="text-xl font-bold text-[#1a1a1a]">
                    Encaixe em modelos com base alongada (no cabo)
                  </h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-base">
                  Observe a marca de encaixe ou chanfro plástico do punho para inserir a bateria no lado certo sem empenar os pinos internos.
                </p>
                <p className="text-gray-700 leading-relaxed text-base">
                  Empurre paralelo ao cabo até o clique das duas abas laterais, puxando levemente para baixo em seguida e dando um toque curto no gatilho para testar a resposta elétrica — para conhecer as diferenças entre essas plataformas, veja nosso comparativo{' '}
                  <a href="/qual-a-melhor-parafusadeira-12v-ou-20v/" className="text-[#854d0e] font-semibold hover:underline">
                    parafusadeira 12V ou 20V
                  </a>
                  .
                </p>
              </div>
            </div>
          </section>

          {/* Cuidados, Preservação e Descarte */}
          <section className="mb-14 space-y-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Cuidados de Manuseio, Conservação e Descarte Seguro
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-2">
                <h3 className="text-lg font-bold text-[#1a1a1a] flex items-center gap-2">
                  <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0" />
                  <span>Inspeção e Mãos Secas</span>
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Nunca tente encaixar ou carregar baterias com carcaça estufada, trincada ou úmida, usando luvas se houver qualquer sinal de resíduo vazado.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-2">
                <h3 className="text-lg font-bold text-[#1a1a1a] flex items-center gap-2">
                  <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0" />
                  <span>Preservação do Lítio</span>
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Recarregue antes de zerar usando o carregador original, espere a peça esfriar após trabalho pesado e limpe os contatos com pano seco.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-2">
                <h3 className="text-lg font-bold text-[#1a1a1a] flex items-center gap-2">
                  <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0" />
                  <span>Armazenamento e Descarte</span>
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Guarde fora da máquina longe do sol e de objetos metálicos, e descarte células mortas apenas em pontos de coleta ou reciclagem autorizada.
                </p>
              </div>
            </div>
            <p className="text-gray-700 leading-relaxed text-base">
              Se você percebe que o bloco já perde carga em poucos minutos mesmo com encaixe limpo e uso correto (saiba mais em{' '}
              <a href="/como-usar-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                como usar parafusadeira
              </a>
              ), ou se os contatos da máquina estiverem gastos, vale comparar novas opções no guia de{' '}
              <a href="/melhor-furadeira-e-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                melhor furadeira e parafusadeira
              </a>{' '}
              ou no ranking de{' '}
              <a href="/melhor-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                melhor parafusadeira
              </a>
              .
            </p>
          </section>

          {/* Erros Comuns na Bancada */}
          <section className="mb-14 bg-amber-50 border border-amber-200 rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
              <AlertTriangleIcon className="w-6 h-6 text-[#854d0e] shrink-0" />
              <span>Erros Comuns ao Trocar ou Guardar a Bateria</span>
            </h2>
            <ul className="space-y-3 text-gray-800 text-sm sm:text-base list-disc pl-5">
              <li>Bater o fundo da bateria contra a mesa ou dar socos para encaixar em vez de limpar os trilhos e alinhar com suavidade.</li>
              <li>Deixar a bateria solta dentro de caixa de ferramentas metálica junto com pregos, chaves e arruelas capazes de fechar curto nos terminais.</li>
              <li>Guardar a bateria 100% descarregada durante meses até a tensão cair abaixo do limite em que o carregador ainda consegue iniciar o ciclo.</li>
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
                    Ao finalizar o trabalho com gesso ou lixamento fino, sempre remova a bateria e passe uma escova macia seca nas fendas das lâminas antes de colocar no carregador — pó acumulado ali oxida os pinos e derruba o contato sob vibração.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    E quando o equipamento for ficar parado por mais de dois meses, retire a bateria da carcaça com cerca de metade da carga (dois pontos no indicador) para evitar drenagem parasita da eletrônica interna.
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
              Perguntas Frequentes sobre Bateria da Parafusadeira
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
              Conclusão: Encaixe Limpo Protege Contatos e Motor
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Identificar o formato da sua base — deslizante reta ou alongada no cabo —, travar o gatilho antes da remoção e manter trilhos e terminais limpos evita quase toda folga ou mau contato ao longo dos anos.
              </p>
              <p className="leading-relaxed">
                Somando recargas antes do esgotamento total com carregador original, armazenamento em local seco e descarte em pontos de reciclagem quando as células chegarem ao fim, você extrai potência estável e protege toda a ferramenta.
              </p>
            </div>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
