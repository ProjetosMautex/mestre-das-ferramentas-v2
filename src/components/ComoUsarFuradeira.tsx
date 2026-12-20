import React, { useState } from 'react';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface DrillSurfaceRow {
  material: string;
  bitType: string;
  impactMode: string;
  technique: string;
}

const drillSurfaceRows: DrillSurfaceRow[] = [
  {
    material: 'Madeira, MDF e compensado',
    bitType: '3 pontas (ou chata / Forstner)',
    impactMode: 'Desligado (rotação simples)',
    technique: 'Apoie madeira de sacrifício atrás para não lascar a saída',
  },
  {
    material: 'Ferro, alumínio e aço fino',
    bitType: 'Aço Rápido (HSS) 118° ou 135°',
    impactMode: 'Desligado (rotação simples)',
    technique: 'Bata punção de centro, use baixa RPM e óleo de corte',
  },
  {
    material: 'Tijolo, reboco e concreto',
    bitType: 'Vídea (ponta de metal duro)',
    impactMode: 'Ligado (ícone de martelo)',
    technique: 'Faça vai e vem periódico para expulsar pó sem travar',
  },
  {
    material: 'Azulejo e porcelanato sobre parede',
    bitType: 'Vídea ou diamantada/cerâmica',
    impactMode: 'Desligado no esmalte; ligado só no tijolo',
    technique: 'Cole fita crepe na marcação para a ponta não patinar',
  },
];

const faqItems = [
  {
    question: 'Como evitar atingir canos de água ou fios elétricos ao furar a parede?',
    paragraphs: [
      'Nunca fure no alinhamento vertical nem horizontal direto de tomadas, interruptores, registros ou torneiras em cozinhas, banheiros e lavanderias.',
      'Se precisar fixar armários ou suportes perto de prumadas hidráulicas ou quadros de luz, confira a planta do imóvel ou use um detector eletrônico de metais e tensão antes de encostar a broca.',
    ],
  },
  {
    question: 'Quando devo ligar a função de impacto (martelete) da furadeira?',
    paragraphs: [
      'Use o modo impacto exclusivamente em alvenaria, reboco, bloco e concreto após já ter atravessado qualquer revestimento cerâmico superficial.',
      'Manter o impacto ligado em madeira, ferro ou sobre o esmalte de azulejos trinca a peça, quebra a ponta guia e desgasta o mandril sem necessidade.',
    ],
  },
  {
    question: 'Como controlar a profundidade exata do furo para a bucha não ficar sobrando?',
    paragraphs: [
      'Encoste a bucha escolhida (6 mm, 8 mm ou 10 mm) ao lado da broca e dê duas voltas de fita crepe na haste marcando exatamente o comprimento da bucha mais 3 mm de folga para o pó.',
      'Durante a perfuração, basta recuar e parar assim que a borda da fita encostar na face da parede.',
    ],
  },
  {
    question: 'Como impedir que o pó de gesso ou tijolo suje o chão e caia dentro do mandril?',
    paragraphs: [
      'Dobre um post-it em formato de canaleta ou cole um envelope pequeno aberto logo abaixo do ponto marcado na parede para aparar o pó enquanto você fura.',
      'Ao furar tetos acima da cabeça, encaixe uma tampa plástica perfurada na base da broca para evitar que o pó escorra direto para dentro do mandril.',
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

export const ComoUsarFuradeira: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
          <img
            src="/images/blog/melhor-furadeira/como-usar-furadeira.webp"
            alt="Operador usando furadeira com segurança e alinhamento perpendicular"
            width={800}
            height={533}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-[#FFD700] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              Guia Prático de Perfuração
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight tracking-tight text-white">
              Como Usar Furadeira Sem Erros: Guia Prático de Segurança
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Veja como escolher a broca exata para parede, madeira ou ferro, prender a haste no mandril sem trepidar e ajustar o impacto sem trincar acabamentos.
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
          {/* Introdução direta */}
          <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg mb-12">
            <p className="leading-relaxed">
              Fazer a broca patinar riscando o azulejo, abrir um buraco largo demais para a bucha ou empurrar a máquina contra a parede até cheirar verniz queimado são falhas simples de evitar quando você conhece os três controles principais da furadeira.
            </p>
            <p className="leading-relaxed">
              Aprender como usar furadeira do jeito certo resume-se a deixar a rotação cortar o material por você, travar a haste lisa da broca centralizada no mandril e ligar o seletor de impacto somente na alvenaria.
            </p>
            <p className="leading-relaxed">
              Se você ainda avalia modelos para comprar ou trocar o equipamento de casa, vale conferir antes nosso comparativo com a{' '}
              <a href="/melhor-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                melhor furadeira
              </a>{' '}
              para cada faixa de potência e uso.
            </p>
          </div>

          {/* O que é e Tipos de Furadeira */}
          <section className="space-y-10 mb-14">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
                O Que é uma Furadeira e Como Ela Trabalha Sem Forçar o Motor
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Internamente, a furadeira converte a energia elétrica da tomada ou da bateria em rotação controlada transmitida até as três castanhas do mandril.
                </p>
                <p className="leading-relaxed">
                  Empurrar a máquina com o peso do corpo aquece a ponta da broca e força os rolamentos; sua mão serve apenas para estabilizar o ângulo de 90° e manter pressão leve e constante enquanto o gume corta.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                Tipos de Furadeiras e Suas Funções Reais
              </h2>
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-2">
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Furadeira Elétrica com Fio</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Ligada na tomada, entrega potência constante sem quedas de carga em reformas longas e fica sempre pronta na maleta mesmo após meses parada na gaveta.
                  </p>
                </div>

                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-2">
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Furadeira a Bateria (Íon-Lítio)</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Dispensa extensões elétricas dentro de armários, telhados e escadas, mantendo tensão firme até o fim da carga quando equipada com células de íon-lítio.
                  </p>
                </div>

                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-2">
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Furadeira de Impacto</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Soma micro-golpes axiais ao giro rotativo para pulverizar tijolo, reboco e concreto, devendo ter o botão de martelo desligado ao furar madeira, aço ou azulejo.
                  </p>
                </div>

                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-2">
                  <h3 className="text-xl font-bold text-[#1a1a1a]">Furadeira de Bancada</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Fixada sobre coluna rígida, garante furos repetitivos exatamente a 90° em marcenaria fina e serralheria sem oscilação do braço do operador.
                  </p>
                </div>
              </div>

              <div className="w-full flex justify-center bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/1/furadeira-bancada.webp"
                  alt="Furadeira de bancada fixa para perfurações perpendiculares de precisão"
                  width={800}
                  height={533}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain rounded-xl mix-blend-multiply"
                />
              </div>
            </div>
          </section>

          {/* Tabela de Referência por Material */}
          <section className="mb-14">
            <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#FFD700] pl-4">
              Tabela Rápida: Broca Certa, Modo e Técnica por Material
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Consulte a combinação correta antes de acionar o gatilho; mais detalhes sobre medidas estão no guia de{' '}
              <a href="/como-saber-qual-broca-usar-na-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                qual broca usar na furadeira
              </a>
              .
            </p>
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-[#1a1a1a] text-white">
                  <tr>
                    <th className="p-3 font-bold">Superfície</th>
                    <th className="p-3 font-bold">Broca Indicada</th>
                    <th className="p-3 font-bold">Seletor de Impacto</th>
                    <th className="p-3 font-bold">Técnica Segura</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-700">
                  {drillSurfaceRows.map((row) => (
                    <tr key={row.material} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#1a1a1a]">{row.material}</td>
                      <td className="p-3">{row.bitType}</td>
                      <td className="p-3">{row.impactMode}</td>
                      <td className="p-3">{row.technique}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Escolhendo a Broca Certa */}
          <section className="mb-14 space-y-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] border-l-4 border-[#FFD700] pl-4">
              Como Escolher a Broca Certa Para Madeira, Metal e Parede
            </h2>

            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-3">
              <h3 className="text-xl font-bold text-[#1a1a1a]">Madeira: Ponta de Três Pontas</h3>
              <p className="text-gray-700 leading-relaxed text-base">
                As peças de{' '}
                <a href="/melhor-broca-para-madeira/" className="text-[#854d0e] font-semibold hover:underline">
                  broca para madeira
                </a>{' '}
                trazem ponta guia central fina que ancora o centro sem escorregar sobre pinus ou laminado de MDF, riscando a borda antes de cortar o miolo sem lascas.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4">
                <h3 className="text-xl font-bold text-[#1a1a1a]">Metal: Aço Rápido (HSS)</h3>
                <div className="flex justify-center bg-gray-50 rounded-lg p-4">
                  <img
                    src="/images/blog/1/broca-aco-rapido-hss.webp"
                    alt="Broca de aço rápido HSS para perfuração em metais"
                    width={800}
                    height={533}
                    loading="lazy"
                    className="max-h-48 w-auto object-contain rounded-lg mix-blend-multiply"
                  />
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Projetada para suportar calor de atrito, a{' '}
                  <a href="/o-que-e-broca-de-aco-rapido/" className="text-[#854d0e] font-semibold hover:underline">
                    broca de aço rápido (HSS)
                  </a>{' '}
                  deve girar devagar com óleo de corte ou óleo de máquina para a ponta não ficar azulada e perder o fio.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4">
                <h3 className="text-xl font-bold text-[#1a1a1a]">Parede e Concreto: Vídea</h3>
                <div className="flex justify-center bg-gray-50 rounded-lg p-4">
                  <img
                    src="/images/blog/1/broca-videa-alvenaria.webp"
                    alt="Broca de vídea com pastilha em flecha para alvenaria e concreto"
                    width={800}
                    height={533}
                    loading="lazy"
                    className="max-h-48 w-auto object-contain rounded-lg mix-blend-multiply"
                  />
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Reconhecida pela ponta larga em forma de flecha, a{' '}
                  <a href="/o-que-e-broca-de-videa/" className="text-[#854d0e] font-semibold hover:underline">
                    broca de vídea
                  </a>{' '}
                  tritura concreto, tijolo e pedra com auxílio do modo impacto da furadeira.
                </p>
              </div>
            </div>
          </section>

          <BunnerDoMeio />

          {/* Como Colocar a Broca e EPIs */}
          <section className="my-14 space-y-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                Como Colocar a Broca no Mandril e Equipamentos de Proteção
              </h2>
              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/1/como-colocar-broca.webp"
                  alt="Fixação correta da haste lisa da broca dentro das castanhas do mandril"
                  width={800}
                  height={533}
                  loading="lazy"
                  className="max-h-80 w-auto object-contain rounded-xl mix-blend-multiply"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p className="leading-relaxed">
                  Desconecte o plugue da tomada ou remova a bateria antes de tocar no mandril, abrindo as três castanhas até encaixar toda a parte cilíndrica lisa da haste sem morder o canal espiral da broca.
                </p>
                <p className="leading-relaxed">
                  Em mandris com chave, aperte nos três furos laterais ao redor do colar para garantir concentricidade total; em modelos de aperto rápido, gire firme até o clique de trava.
                </p>
                <p className="leading-relaxed">
                  Vista óculos de proteção incolores contra pó abrasivo e limalhas, coloque máscara simples ao furar alvenaria ou MDF e evite luvas de tecido folgadas ou mangas soltas perto do eixo giratório.
                </p>
              </div>
            </div>

            {/* Passo a Passo */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                Passo a Passo para Furar Com Segurança e Precisão
              </h2>
              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/1/passo-a-passo-furadeira.webp"
                  alt="Passo a passo para furar parede, madeira e metal com precisão"
                  width={800}
                  height={533}
                  loading="lazy"
                  className="max-h-80 w-auto object-contain rounded-xl mix-blend-multiply"
                />
              </div>

              <div className="space-y-5">
                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-[#FFD700] text-[#1a1a1a] font-extrabold text-sm flex items-center justify-center shrink-0">
                      1
                    </span>
                    <h3 className="text-xl font-bold text-[#1a1a1a]">Inspecione a parede, marque e prenda um coletor de pó</h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed text-base">
                    Evite linhas de registros, torneiras e tomadas para não atingir canos ou eletrodutos, marque o ponto com lápis ou punção e cole um envelope ou post-it dobrado logo abaixo para aparar o pó.
                  </p>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-[#FFD700] text-[#1a1a1a] font-extrabold text-sm flex items-center justify-center shrink-0">
                      2
                    </span>
                    <h3 className="text-xl font-bold text-[#1a1a1a]">Ajuste o modo de impacto e inicie devagar no gatilho</h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed text-base">
                    Confirme o seletor no modo rotação para madeira, metal ou cerâmica e no modo martelo apenas quando atingir tijolo ou concreto, apertando o gatilho aos poucos até a ponta firmar no furo.
                  </p>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-[#FFD700] text-[#1a1a1a] font-extrabold text-sm flex items-center justify-center shrink-0">
                      3
                    </span>
                    <h3 className="text-xl font-bold text-[#1a1a1a]">Mantenha 90° e faça o movimento de vai e vem</h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed text-base">
                    Segure a ferramenta com as duas mãos alinhada perpendicularmente à superfície e recue a broca girando a cada segundo de avanço para limpar o pó ou cavacos sem superaquecer.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Técnicas por Tarefa + Aplicações Comuns */}
          <section className="mb-14 space-y-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                Cuidados Específicos em Cada Superfície e Aplicações em Casa
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-2">
                  <h3 className="text-lg font-bold text-[#1a1a1a]">Madeira e Furo-Guia para Parafusos</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Apoie um pedaço de compensado atrás da saída para não estourar fibras e abra sempre um furo-guia fino antes de inserir parafusos na madeira — veja detalhes em{' '}
                    <a href="/como-furar-madeira-com-parafusadeira/" className="text-[#854d0e] font-semibold hover:underline">
                      como furar madeira
                    </a>
                    .
                  </p>
                </div>

                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-2">
                  <h3 className="text-lg font-bold text-[#1a1a1a]">Metal e Chapas de Ferro</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Marque com punção para a broca não desviar, use velocidade baixa e óleo de corte, conferindo o guia completo para{' '}
                    <a href="/como-furar-ferro-com-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                      furar ferro com furadeira
                    </a>
                    .
                  </p>
                </div>

                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-2">
                  <h3 className="text-lg font-bold text-[#1a1a1a]">Azulejo e Concreto Rígido</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Aplique fita crepe no ponto marcado e atravesse o esmalte sem impacto seguindo o passo a passo de{' '}
                    <a href="/como-furar-azulejo-com-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                      como furar azulejo
                    </a>
                    , ativando o martelete apenas ao entrar na alvenaria (veja{' '}
                    <a href="/como-furar-parede-de-concreto-com-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                      como furar concreto
                    </a>
                    ).
                  </p>
                </div>

                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-2">
                  <h3 className="text-lg font-bold text-[#1a1a1a]">Quadros, Móveis e Prateleiras</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Para quadros (buchas 6 ou 8), marque a profundidade com fita na broca; em prateleiras, trace os dois pontos com nível de bolha; em móveis de MDF, regule o torque no mínimo se usar embreagem.
                  </p>
                </div>
              </div>
            </div>

            {/* Manutenção */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
                Manutenção, Limpeza e Verificação do Cabo
              </h2>
              <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
                <img
                  src="/images/blog/1/dicas-manutencao-furadeira.webp"
                  alt="Limpeza das entradas de ar e inspeção do mandril e cabo da furadeira"
                  width={800}
                  height={533}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain rounded-xl mix-blend-multiply"
                />
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-2">
                  <h3 className="text-lg font-bold text-[#1a1a1a] flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0" />
                    <span>Limpeza e Armazenamento</span>
                  </h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Escove o pó abrasivo das frestas de ventilação e do mandril após cada serviço, evite solventes fortes na carcaça e guarde em maleta seca longe de umidade.
                  </p>
                </div>
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-2">
                  <h3 className="text-lg font-bold text-[#1a1a1a] flex items-center gap-2">
                    <CheckIcon className="w-5 h-5 text-[#854d0e] shrink-0" />
                    <span>Cabo de Energia Sem Tensão</span>
                  </h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Verifique a borracha na saída do cabo junto ao punho para detectar rachaduras e guarde o fio enrolado com folga em vez de esticá-lo apertado ao redor do corpo.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Erros Comuns na Bancada */}
          <section className="mb-14 bg-amber-50 border border-amber-200 rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
              <AlertTriangleIcon className="w-6 h-6 text-[#854d0e] shrink-0" />
              <span>Erros Comuns ao Operar a Furadeira</span>
            </h2>
            <ul className="space-y-3 text-gray-800 text-sm sm:text-base list-disc pl-5">
              <li>Acionar o modo impacto logo em cima do esmalte de azulejo ou porcelanato, trincando a peça cerâmica no primeiro toque.</li>
              <li>Prender a broca pelas espirais dentro do mandril ou deixar a chave de aperto presa antes de ligar na tomada.</li>
              <li>Furar ferro em velocidade máxima a seco, destemperando a ponta da broca HSS em segundos.</li>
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
                    Ao instalar prateleiras ou suportes de TV em paredes muito duras onde uma broca de 10 mm trava ou desvia, abra primeiro o guia exatamente no ponto com uma broca de vídea de 5 mm ou 6 mm e só depois alargue para a medida final da bucha.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-sm sm:text-base">
                    E se notar que a parede esfarelou alargando o furo antes da bucha entrar justa, enrole uma tira fina de bucha ou palito de madeira ao redor sem forçar a rosca até espanar o tijolo.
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
              Perguntas Frequentes sobre Uso da Furadeira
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
              Conclusão: Broca Certa, Modo Correto e Ritmo Controlado
            </h2>
            <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
              <p className="leading-relaxed">
                Usar a furadeira com segurança depende de casar a broca com a superfície — três pontas para madeira, HSS para ferro e vídea para alvenaria — e acionar o seletor de impacto apenas quando estiver perfurando parede ou concreto.
              </p>
              <p className="leading-relaxed">
                Mantendo a haste travada na parte lisa do mandril, avançando em movimentos curtos de vai e vem e protegendo olhos e vias aéreas, seus furos saem limpos, no prumo e sem desgaste precoce do motor.
              </p>
            </div>
          </section>
        </article>
      </div>
      <ExitIntentPopup />
    </div>
  );
};
