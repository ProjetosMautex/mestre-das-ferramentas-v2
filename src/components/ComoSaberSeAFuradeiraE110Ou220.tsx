import React, { useState } from 'react';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface VoltageRow {
  voltageType: string;
  labelText: string;
  preCheck: string;
  practicalNote: string;
}

const voltageRows: VoltageRow[] = [
  {
    voltageType: '110V / 127V (Tensão única)',
    labelText: '110V, 120V ou 127V isolado',
    preCheck: 'Ligar apenas em tomada 110V/127V; queima em 220V',
    practicalNote: 'Comum em residências antigas e áreas com fase-neutro 127V',
  },
  {
    voltageType: '220V (Tensão única)',
    labelText: '220V ou 230V isolado',
    preCheck: 'Em 110V gira fraca, perde torque e superaquece o bobinado',
    practicalNote: 'Puxa menos corrente em extensões longas e obras pesadas',
  },
  {
    voltageType: 'Bivolt manual (com chave)',
    labelText: '110V / 220V ou 127V / 220V com seletor físico',
    preCheck: 'Conferir a posição da chave antes de encostar na tomada',
    practicalNote: 'Mais comum em ferramentas de bancada do que manuais',
  },
  {
    voltageType: 'Bivolt automático (Full Range)',
    labelText: '100–240V ou Full Range sem botão seletor',
    preCheck: 'Conecta direto em 127V ou 220V sem ajuste manual',
    practicalNote: 'Padrão comum em carregadores de bateria de íon-lítio',
  },
];

const checkMethods = [
  {
    number: 1,
    title: 'Leia a placa ou etiqueta técnica do fabricante na carcaça',
    paragraphs: [
      'A forma mais confiável de identificar a tensão é localizar a etiqueta afixada na lateral ou perto do cabo do motor, onde constam a voltagem em Volts (V), a potência em Watts (W) e o código do modelo.',
      'Procure por marcações diretas como 127V, 220V ou 100–240V; se o adesivo estiver coberto de pó de obra, limpe suavemente com pano seco antes de ligar na tomada.',
    ],
  },
  {
    number: 2,
    title: 'Consulte o manual físico ou baixe o PDF pelo código do modelo',
    paragraphs: [
      'Quando a etiqueta estiver riscada, use a referência gravada no corpo plástico da ferramenta (por exemplo, o modelo exato de catálogo) para buscar o manual oficial em PDF no site da marca.',
      'O documento do fabricante confirma se existem versões distintas de 127V e 220V e detalha a faixa exata de frequência e amperagem suportadas sem invalidar a garantia.',
    ],
  },
  {
    number: 3,
    title: 'Trate o plugue da tomada apenas como pista secundária',
    paragraphs: [
      'Embora pinos de 20A ou etiquetas coloridas antigas no cabo às vezes acompanhem modelos específicos, o formato do plugue não garante a voltagem interna do motor.',
      'Cabos danificados podem ter sido substituídos em oficinas ou recebidos com plugues trocados; jamais arrisque ligar a furadeira confiando apenas na aparência da tomada.',
    ],
  },
];

const commonMistakes = [
  'Testar na tomada por tentativa e erro quando a etiqueta sumiu, arriscando derreter o verniz isolante do motor em fração de segundo.',
  'Confiar no formato do plugue ou em adaptadores antigos em ferramentas compradas usadas sem abrir ou checar a referência técnica.',
  'Achar que toda furadeira elétrica moderna é bivolt automática como carregadores de celular ou baterias sem fio.',
  'Usar transformador subdimensionado (com Watts abaixo da potência de pico da furadeira) causando queda de tensão e aquecimento.',
];

const faqItems = [
  {
    question: 'Qual a diferença entre 110V, 120V e 127V marcados na etiqueta da furadeira?',
    paragraphs: [
      'Na rede elétrica brasileira atual, o padrão comercial conhecido popularmente como "110V" trabalha nominalmente em 127V.',
      'Por isso, ferramentas vendidas com etiqueta 110V, 120V ou 127V pertencem à mesma faixa baixa e operam normalmente em tomadas residenciais 110V/127V, mas queimam se ligadas em 220V.',
    ],
  },
  {
    question: 'Como descobrir se uma furadeira usada sem etiqueta é 110V ou 220V?',
    paragraphs: [
      'Nunca ligue direto na tomada de 220V para testar; anote primeiro o código do modelo gravado em alto relevo na carcaça ou procure o número de série e confirme no site do fabricante.',
      'Se a máquina foi vendida nas duas versões e o adesivo sumiu, leve a uma assistência técnica para medir a impedância e conferir as bobinas do estator com segurança.',
    ],
  },
  {
    question: 'Carregador de parafusadeira ou furadeira a bateria também pode queimar na tomada errada?',
    paragraphs: [
      'Muitos carregadores modernos de baterias de íon-lítio já são bivolt automáticos (marcados como 100–240V na parte inferior), mas ainda existem modelos econômicos de 127V ou 220V fixos.',
      'Olhe sempre o rótulo na base do carregador antes de plugar na tomada pela primeira vez.',
    ],
  },
  {
    question: 'Posso usar um transformador 220V/110V para ligar uma furadeira de impacto?',
    paragraphs: [
      'Funciona apenas de forma eventual se o transformador suportar folga bem acima dos Watts nominais da máquina (pelo menos o dobro em VA para aguentar o pico de partida do motor).',
      'Para uso contínuo na obra ou marcenaria, o transformador pesado gera queda de tensão em extensões longas e compromete o torque, valendo mais comprar a máquina na tensão da rede.',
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

export const ComoSaberSeAFuradeiraE110Ou220: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira/como-saber-se-a-furadeira-e-110-ou-220_.webp"
            alt="Verificação segura da voltagem 110V ou 220V na etiqueta de uma furadeira"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 via-[#1a1a1a]/95 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Segurança Elétrica na Bancada
            </span>
            <h1 className="text-3xl md:text-5xl font-black mb-6 leading-tight tracking-tight text-white">
              Como Saber se a Furadeira é 110 ou 220:{' '}
              <span className="text-[#FFD700]">Etiqueta, Bivolt e Riscos na Tomada</span>
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Veja onde conferir a tensão real do motor, como distinguir modelos bivolt automáticos ou manuais e o que acontece ao ligar 110V em 220V.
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
              Ligar uma ferramenta elétrica na tomada sem conferir antes a etiqueta de tensão leva menos de dois segundos para queimar o verniz do bobinado e gerar um prejuízo quase sempre sem conserto barato.
            </p>
            <p className="leading-relaxed">
              Aprender como saber se a furadeira é 110 ou 220 antes de encostar o plugue na parede protege o torque do motor, evita curtos-circuitos e impede que você perca a garantia logo no primeiro furo.
            </p>
            <p className="leading-relaxed">
              Se você ainda está avaliando modelos para comprar ou comparar versões disponíveis no mercado, confira nosso guia sobre{' '}
              <a href="/como-escolher-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                como escolher uma furadeira sem errar
              </a>
              .
            </p>
          </div>

          {/* Tabela Resumo de Tensão */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
              Diagnóstico Rápido: 110V, 220V ou Bivolt na Etiqueta
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Confira exatamente o que procurar no rótulo da carcaça ou do carregador antes de acionar o gatilho.
            </p>
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-[#1a1a1a] text-white">
                  <tr>
                    <th className="p-3 font-bold">Tipo de Tensão</th>
                    <th className="p-3 font-bold">Marcação na Etiqueta</th>
                    <th className="p-3 font-bold">Regra Antes de Ligar</th>
                    <th className="p-3 font-bold">Comportamento Prático</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  {voltageRows.map((row) => (
                    <tr key={row.voltageType} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#1a1a1a]">{row.voltageType}</td>
                      <td className="p-3">{row.labelText}</td>
                      <td className="p-3">{row.preCheck}</td>
                      <td className="p-3">{row.practicalNote}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Importância, 110 vs 220 e Parafusadeiras com Fio */}
          <section className="mb-14 grid md:grid-cols-3 gap-6">
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
              <h2 className="text-xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-3">
                Por Que Conferir a Voltagem
              </h2>
              <p className="text-gray-700 text-sm leading-relaxed">
                Operar na tensão exata mantém as bobinas dentro da temperatura projetada, preserva a potência em Watts e evita choques, faíscas ou perda prematura das escovas.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
              <h2 className="text-xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-3">
                Melhor: 110V ou 220V?
              </h2>
              <p className="text-gray-700 text-sm leading-relaxed">
                Não existe superioridade mecânica isolada: em redes 220V a ferramenta trabalha com menos corrente e menor queda de tensão em extensões longas, enquanto 110V acompanha tomadas residenciais comuns sem adaptadores.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-3">
              <h2 className="text-xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-3">
                Parafusadeiras com Fio
              </h2>
              <p className="text-gray-700 text-sm leading-relaxed">
                Parafusadeiras ligadas na tomada — como a{' '}
                <a href="/parafusadeira-bosch-gsr-7-14e-e-boa/" className="text-[#854d0e] font-semibold hover:underline">
                  Bosch GSR 7-14E
                </a>{' '}
                — também são vendidas em versões fixas de 127V ou 220V e queimam igual se plugadas na rede errada.
              </p>
            </div>
          </section>

          {/* Como identificar em 3 passos */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
              Como Identificar a Voltagem da Furadeira com Segurança
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Siga esta ordem de checagem visual e documental antes de conectar qualquer extensão elétrica.
            </p>

            <div className="space-y-6">
              {checkMethods.map((step) => (
                <div key={step.number} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-3">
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
                </div>
              ))}
            </div>
          </section>

          <BunnerDoMeio />

          {/* Aparelho Bivolt */}
          <section className="my-14 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Aparelho Bivolt: Como Identificar e Diferenciar Automático de Manual
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Um equipamento bivolt processa tanto redes de 110V/127V quanto de 220V sem exigir adaptadores ou troca de máquina quando você muda de endereço ou leva ferramentas para outra obra.
              </p>
              <p className="leading-relaxed">
                Para saber se o aparelho é realmente bivolt, procure na placa de especificações a faixa 100–240V ou o termo Full Range (bivolt automático), ou confira a presença de uma chave seletora física 110V/220V próxima ao punho ou carcaça (bivolt manual).
              </p>
              <p className="leading-relaxed">
                Note que a maioria das furadeiras de impacto tradicionais com cabo elétrico ainda possui tensão única na venda, enquanto carregadores de modelos sem fio frequentemente trazem fonte bivolt automática — compare as vantagens em{' '}
                <a href="/qual-melhor-compra-parafusadeira-a-bateria-ou-a-eletrica/" className="text-[#854d0e] font-semibold hover:underline">
                  parafusadeira a bateria ou elétrica
                </a>
                .
              </p>
            </div>
          </section>

          {/* O que acontece ao ligar errado + O que fazer se não estiver claro */}
          <section className="mb-14 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              O Que Acontece se Ligar 110V em 220V (e Vice-Versa)?
            </h2>

            <div className="w-full flex justify-center bg-gray-50 rounded-xl p-4 border border-gray-100">
              <img
                src="/images/blog/melhor-furadeira/O-que-acontece-se-eu-ligar-um-equipamento-110V-em-220V-E-vice-versa.webp"
                alt="Consequências elétricas ao ligar furadeira 110V em 220V e 220V em 110V"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-96 w-auto object-contain rounded-xl"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
                <h3 className="text-xl font-bold text-[#1a1a1a]">
                  Ligar furadeira 110V na tomada 220V
                </h3>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                  A sobretensão aplica o dobro da tensão nominal sobre o estator e o induzido, rompendo a isolação dos fios em segundos com faíscas, fumaça e queima irreversível do bobinado.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
                <h3 className="text-xl font-bold text-[#1a1a1a]">
                  Ligar furadeira 220V na tomada 110V
                </h3>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                  Ocorre subalimentação: o motor gira bem fraco ou quase sem torque para furar, e insistir no gatilho nessa condição causa aquecimento anormal que desgasta o conjunto rapidamente.
                </p>
              </div>
            </div>

            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg pt-2">
              <p className="leading-relaxed">
                Se a voltagem não estiver legível na carcaça nem houver manual físico, nunca teste diretamente na tomada: pesquise o código da máquina no portal da marca, meça suas tomadas com multímetro ou peça avaliação de um eletricista ou assistência autorizada.
              </p>
              <p className="leading-relaxed">
                Modelos confiáveis destacados no guia de{' '}
                <a href="/melhor-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  melhores furadeiras
                </a>{' '}
                trazem essa gravação nítida tanto na placa lateral quanto em etiqueta próxima ao plugue.
              </p>
            </div>
          </section>

          {/* Mudar voltagem e Manutenção elétrica */}
          <section className="mb-14 grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
              <h2 className="text-2xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
                É Possível Mudar a Voltagem?
              </h2>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                A menos que o aparelho tenha chave seletora original de fábrica, modificar a tensão nativa exige rebobinar ou trocar motor e estator, o que anula a garantia e custa perto de uma ferramenta nova.
              </p>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Transformadores externos funcionam apenas como quebra-galho pesado se tiverem potência em VA muito acima do motor, pois costumam derrubar torque sob esforço contínuo.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
              <h2 className="text-2xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
                Manutenção e Segurança Elétrica
              </h2>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Inspecione cabo e plugue em busca de rachaduras antes de usar, limpe as entradas de ventilação com pincel seco para evitar superaquecimento e guarde a máquina em ambiente seco.
              </p>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Revise todos os protocolos operacionais no nosso guia de{' '}
                <a href="/como-usar-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  como usar furadeira com segurança
                </a>
                .
              </p>
            </div>
          </section>

          {/* Erros Comuns */}
          <section className="mb-14 bg-amber-50 border border-amber-200 rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
              <AlertTriangleIcon className="w-6 h-6 text-[#854d0e] shrink-0" />
              <span>Erros Comuns ao Checar a Voltagem da Furadeira</span>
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
                    Em imóveis com tomadas mistas (cozinha ou área de serviço em 220V e quartos em 127V) ou em obras de terceiros, cole uma etiqueta plástica resistente ou fita colorida bem próxima ao plugue macho escrevendo em letras grandes "220V" ou "127V".
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Quando a etiqueta lateral da carcaça gastar com o tempo de obra, esse marcador junto ao plugue força você a checar a tensão exatamente no segundo antes de encaixar na extensão.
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
              Perguntas Frequentes Sobre Voltagem 110V e 220V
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
              Conclusão: Checar a Etiqueta Poupa o Motor
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Entender como saber se a furadeira é 110 ou 220 transforma uma dúvida perigosa em uma checagem rápida: leia a placa lateral do fabricante, confirme no manual digital se o adesivo apagou e não confie apenas no formato do plugue.
              </p>
              <p className="leading-relaxed">
                Respeitando a compatibilidade entre rede e ferramenta — ou escolhendo carregadores e equipamentos realmente bivolts — você garante potência máxima e evita a queima instantânea do motor.
              </p>
            </div>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
