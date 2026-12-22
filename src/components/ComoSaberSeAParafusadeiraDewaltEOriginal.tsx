import React, { useState } from 'react';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface AuthenticityRow {
  checkpoint: string;
  originalSign: string;
  fakeSign: string;
}

const authenticityRows: AuthenticityRow[] = [
  {
    checkpoint: 'Preço e nota fiscal',
    originalSign: 'Valor alinhado à média de revendedores autorizados, com NF-e',
    fakeSign: 'Desconto acima de 30% a 50% do mercado e venda sem nota',
  },
  {
    checkpoint: 'Carcaça e borracha',
    originalSign: 'Plástico rígido bem ajustado, sem folgas nem rebarbas de molde',
    fakeSign: 'Rebarbas nos encaixes, tonalidade amarela lavada e plástico leve',
  },
  {
    checkpoint: 'Logotipo DeWalt',
    originalSign: 'Gravação nítida, alto-relevo preciso ou placa metálica firme',
    fakeSign: 'Adesivo torto, fonte borrada ou tinta falhando facilmente',
  },
  {
    checkpoint: 'Compartimento de bateria',
    originalSign: 'Trilhos firmes sem jogo, terminais rígidos e grelha bem alinhada',
    fakeSign: 'Bateria bamba nos trilhos, travas moles e frestas assimétricas',
  },
  {
    checkpoint: 'Códigos e placa',
    originalSign: 'Número de modelo oficial (ex.: sufixo -BR), código de data e série legível',
    fakeSign: 'Códigos inexistentes, erros de português ou etiqueta sem número de série',
  },
];

const codeChecks = [
  {
    number: 1,
    title: 'Número do Modelo (linhas a bateria e modelos com fio)',
    paragraphs: [
      'Cada máquina autêntica traz um código padronizado na placa lateral, na caixa e na nota fiscal — nas versões sem fio ele costuma começar com DCD (furadeira/parafusadeira) ou DCF (parafusadeira/chave de impacto), acompanhado do sufixo de bateria ou região (como DCD7781D2-BR ou DCF887).',
      'Ferramentas com fio e conjuntos de oficina também seguem nomenclatura exata de fábrica (como prefixos DW ou DWE gravados de forma nítida), permitindo confirmar peso, rotação e voltagem diretamente no catálogo da DeWalt antes do uso.',
    ],
  },
  {
    number: 2,
    title: 'Código de Data (rastreio do lote de fabricação)',
    paragraphs: [
      'Além do modelo, a marca estampa um código de data gravado no corpo plástico próximo à base da bateria ou na etiqueta da caixa combinando ano, semana e unidade fabril.',
      'Essa marcação permite verificar se a ferramenta corresponde à geração atual vendida pela loja e ajuda a identificar estoques antigos ou etiquetas copiadas em lote.',
    ],
  },
  {
    number: 3,
    title: 'Número de Série individual da unidade',
    paragraphs: [
      'Diferente do código do modelo, o número de série é exclusivo de cada unidade produzida e normalmente aparece na etiqueta principal ou dentro do trilho do compartimento da bateria.',
      'Um número de série limpo, sem raspagens e legível é indispensável para acionar a assistência técnica autorizada e validar a cobertura da garantia de fábrica.',
    ],
  },
  {
    number: 4,
    title: 'Placa de Identificação técnica na carcaça',
    paragraphs: [
      'A placa de identificação reúne tensão (12V, 20V MAX ou 127V/220V nos modelos com cabo), rotação em RPM, país de origem, certificações e advertências impressas em material resistente a atrito e óleo.',
      'Se o adesivo vier colado torto, com letras borradas, erros de tradução ou especificações que não batem com o site oficial, considere sinal forte de falsificação.',
    ],
  },
];

const commonMistakes = [
  'Comprar em anúncios de marketplace com foto oficial copiada do catálogo só porque o preço está muito abaixo da concorrência.',
  'Aceitar parafusadeira DeWalt entregue em saco plástico ou caixa genérica sem manual em português e sem nota fiscal.',
  'Deixar de conferir se os códigos da caixa e da etiqueta lateral da carcaça são exatamente o mesmo modelo e sufixo.',
  'Ignorar o encaixe da bateria: réplicas frequentemente trazem baterias muito leves, sem proteção eletrônica e com folga lateral no trilho.',
];

const faqItems = [
  {
    question: 'Onde fica o número de série em uma parafusadeira DeWalt original?',
    paragraphs: [
      'Na maioria dos modelos a bateria 12V e 20V MAX, o número de série fica impresso na etiqueta lateral de identificação da carcaça ou em um selo posicionado dentro do trilho inferior onde encaixa a bateria.',
      'Ele também costuma constar na etiqueta externa da caixa original e na nota fiscal emitida por revendedores autorizados.',
    ],
  },
  {
    question: 'Como conferir se a bateria DeWalt que acompanha o kit também é original?',
    paragraphs: [
      'Baterias originais 20V MAX apresentam carcaça densa, parafusos Torx de segurança sem rebarbas, indicadores de carga de LED bem alinhados e peso compatível com células de íon-lítio reais.',
      'Falsificações costumam ser notavelmente mais leves (com menos células por dentro), aquecem rápido no carregador e às vezes nem encaixam macio no carregador original.',
    ],
  },
  {
    question: 'Ferramenta DeWalt comprada sem nota fiscal tem garantia oficial no Brasil?',
    paragraphs: [
      'Sem nota fiscal emitida em território nacional por loja ou revendedor regular, a rede autorizada normalmente não consegue validar a garantia legal nem de fábrica no país.',
      'Além disso, modelos trazidos sem homologação para o mercado local (como variações com outro sufixo de carregador e tomada) podem exigir troca de carregador para a nossa rede elétrica.',
    ],
  },
  {
    question: 'Como confirmar rapidamente no site da DeWalt se o modelo existe?',
    paragraphs: [
      'Digite o código completo da etiqueta (sem espaços extras, por exemplo DCD7781D2) diretamente na busca do site oficial da DeWalt Brasil.',
      'Compare a cor do mandril, o formato da empunhadura, a potência/torque informados e os acessórios de fábrica com a ferramenta que está no anúncio ou em suas mãos.',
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

export const ComoSaberSeAParafusadeiraDewaltEOriginal: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira/Como-saber-se-a-parafusadeira-dewalt-e-original.webp"
            alt="Verificação dos sinais reais de autenticidade em parafusadeira DeWalt"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 via-[#1a1a1a]/95 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Guia de Autenticidade na Compra
            </span>
            <h1 className="text-3xl md:text-5xl font-black mb-6 leading-tight tracking-tight text-white">
              Como Saber se a Parafusadeira DeWalt é Original:{' '}
              <span className="text-[#FFD700]">Selo, Número de Série e Acabamento</span>
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Confira como identificar uma máquina DeWalt legítima analisando preço de mercado, compartimento da bateria, placa de dados, código de data e canal de venda.
            </p>
            <div className="inline-flex items-center justify-center gap-3 bg-white/10 border border-white/15 px-4 py-2 rounded-full">
              <a
                href="/author/andre-carvalho/"
                className="inline-flex items-center gap-2.5 text-sm font-semibold text-white hover:text-[#FFD700] transition-colors"
              >
                <img
                  src="/images/autores/andre-carvalho.webp"
                  alt=""
                  aria-hidden="true"
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full object-cover border border-[#FFD700]/60"
                />
                <span>Por André Carvalho</span>
              </a>
            </div>
          </div>
        </section>

        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Introdução direta de bancada */}
          <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-12">
            <p className="leading-relaxed">
              Réplicas de ferramentas amarelas e pretas copiadas até nos adesivos circulam cada vez mais em anúncios de desconto agressivo, mas basta abrir a caixa na bancada para notar folgas no mandril, plástico leve e baterias sem eletrônica de proteção.
            </p>
            <p className="leading-relaxed">
              Aprender como saber se a parafusadeira DeWalt é original antes mesmo de finalizar o pedido protege seu bolso, garante torque real em obra e assegura assistência técnica válida no Brasil.
            </p>
            <p className="leading-relaxed">
              Para ter referência real dos modelos legítimos da marca e das faixas de preço praticadas hoje, consulte nosso comparativo de{' '}
              <a href="/melhor-parafusadeira-dewalt/" className="text-[#854d0e] font-semibold hover:underline">
                melhores parafusadeiras DeWalt
              </a>
              .
            </p>
          </div>

          {/* Tabela Comparativa: Original vs Falsificada */}
          <section className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
              Checklist Visual: DeWalt Original vs. Réplica Falsificada
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Use este quadro comparativo ao avaliar um anúncio online ou inspecionar a máquina assim que a entrega chegar.
            </p>
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-[#1a1a1a] text-white">
                  <tr>
                    <th className="p-3 font-bold">Ponto de Checagem</th>
                    <th className="p-3 font-bold">Sinal de Produto Original</th>
                    <th className="p-3 font-bold">Alerta de Falsificação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  {authenticityRows.map((row) => (
                    <tr key={row.checkpoint} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#1a1a1a]">{row.checkpoint}</td>
                      <td className="p-3">{row.originalSign}</td>
                      <td className="p-3">{row.fakeSign}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Preço e Onde Comprar */}
          <section className="mb-14 grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
              <h2 className="text-2xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
                Desconfie de Preços Muito Abaixo do Mercado
              </h2>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Ferramentas profissionais de 20V com carregador bivolt e baterias de lítio originais raramente recebem cortes extremos de preço em unidades novas fora de grandes campanhas oficiais.
              </p>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Descontos acima de 30% abaixo do valor médio de grandes lojas costumam indicar réplica montada com células recicladas e engrenagens frágeis — compare médias reais em{' '}
                <a href="/melhor-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                  melhores parafusadeiras
                </a>
                .
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
              <h2 className="text-2xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
                Fique de Olho no Local da Compra
              </h2>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Priorize sempre revendedores oficiais listados pela fabricante ou varejistas consolidados com histórico transparente de nota fiscal, política de devolução e suporte pós-venda.
              </p>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Vendedores informais ou sites recém-criados sem CNPJ claro deixam você sem garantia quando o motor para ou a bateria morre na primeira semana.
              </p>
            </div>
          </section>

          {/* Embalagem, Acabamento e Compartimento de Bateria */}
          <section className="mb-14 space-y-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Embalagem, Acabamento e Compartimento da Bateria
            </h2>

            <div className="w-full flex justify-center bg-gray-50 rounded-xl p-4 border border-gray-100">
              <img
                src="/images/blog/melhor-furadeira/Verifique-a-embalagem-e-o-acabamento-da-parafusadeira-da-parafusadeira-Dewalt.webp"
                alt="Inspeção da embalagem, logotipo em relevo e acabamento de uma parafusadeira DeWalt"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-96 w-auto object-contain rounded-xl"
              />
            </div>

            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Uma unidade legítima vem acomodada em caixa de papelão impressa com nitidez ou maleta resistente com o logotipo DeWalt em relevo bem definido, manual específico do modelo e certificado de garantia sem erros de grafia.
              </p>
              <p className="leading-relaxed">
                Na carcaça, as duas metades do corpo plástico e da borracha preta devem se encontrar com fechamento justo, parafusos bem assentados e entradas de ventilação limpas sem sobras de plástico cortante.
              </p>
              <p className="leading-relaxed">
                No compartimento de bateria na base do punho, confira se os trilhos deslizam macios até o travamento com clique firme, sem jogo lateral e com terminais rígidos de cobre bem fixados.
              </p>
            </div>
          </section>

          <BunnerDoMeio />

          {/* Informações do fabricante e códigos */}
          <section className="my-14 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Como Conferir Modelo, Código de Data, Série e Placa de Identificação
            </h2>

            <div className="w-full flex justify-center bg-gray-50 rounded-xl p-4 border border-gray-100">
              <img
                src="/images/blog/melhor-furadeira/NUMERO-DO-MODELO-da-parafusadeira-Dewalt.webp"
                alt="Localização do número do modelo e placa de especificações na parafusadeira DeWalt"
                width={800}
                height={533}
                loading="lazy"
                className="max-h-96 w-auto object-contain rounded-xl"
              />
            </div>

            <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
              Cruzar os quatro identificadores oficiais na máquina com o site da DeWalt elimina praticamente qualquer risco de adquirir um produto adulterado.
            </p>

            <div className="space-y-6">
              {codeChecks.map((item) => (
                <div key={item.number} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-[#FFD700] text-[#1a1a1a] font-extrabold text-sm flex items-center justify-center shrink-0">
                      {item.number}
                    </span>
                    <h3 className="text-xl font-bold text-[#1a1a1a]">{item.title}</h3>
                  </div>
                  {item.paragraphs.map((text, idx) => (
                    <p key={idx} className="text-gray-700 leading-relaxed text-base">
                      {text}
                    </p>
                  ))}
                </div>
              ))}
            </div>

            <p className="text-gray-700 pt-2 text-base leading-relaxed">
              Se você ainda estiver decidindo entre modelos da marca ou comparando linhas antes da compra, veja nosso comparativo completo{' '}
              <a href="/qual-a-melhor-parafusadeira-bosch-ou-dewalt/" className="text-[#854d0e] font-semibold hover:underline">
                Bosch ou DeWalt: qual escolher
              </a>{' '}
              e o guia sobre{' '}
              <a href="/como-escolher-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                como escolher parafusadeira sem errar
              </a>
              .
            </p>
          </section>

          {/* Erros Comuns */}
          <section className="mb-14 bg-amber-50 border border-amber-200 rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
              <AlertTriangleIcon className="w-6 h-6 text-[#854d0e] shrink-0" />
              <span>Erros Comuns ao Comprar DeWalt Pela Internet</span>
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
                  src="/images/autores/andre-carvalho.webp"
                  alt="André Carvalho, especialista em ferramentas elétricas"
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
                    Ao receber sua máquina, faça dois testes em menos de um minuto antes de jogar a caixa fora: gire o mandril devagar observando se ele roda perfeitamente concêntrico e trave o seletor no modo 1 do anel de torque segurando o mandril com a mão leve para sentir o clique macio da embreagem mecânica.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    Em seguida, confira se o carregador informa a tensão correta da sua região (127V ou 220V ou bivolt oficial) e guarde uma foto nítida da etiqueta com o número de série junto com a nota fiscal eletrônica.
                  </p>
                  <p className="text-xs text-[#713f12] font-semibold">
                    Assinado por{' '}
                    <a href="/author/andre-carvalho/" className="underline hover:text-[#1a1a1a]">
                      André Carvalho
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
              Perguntas Frequentes Sobre Autenticidade DeWalt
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
              Conclusão: Procedência Começa na Nota e nos Códigos
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Saber como saber se a parafusadeira DeWalt é original protege seu trabalho contra baterias fracas, engrenagens sem têmpera e anúncios fraudulentos com desconto irreal.
              </p>
              <p className="leading-relaxed">
                Comprando apenas de lojas confiáveis com nota fiscal e conferindo acabamento da carcaça, encaixe da bateria, placa de identificação, código de data e número de série, você garante o desempenho e a garantia de fábrica da marca.
              </p>
            </div>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
