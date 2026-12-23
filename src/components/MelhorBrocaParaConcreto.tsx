import React, { useState } from 'react';
import { products } from '../data/products';
import { AffiliateCard } from './AffiliateCard';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

interface ShowcaseItem {
  id: string;
  rank: number;
  productId: keyof typeof products;
  shortName: string;
  category: string;
  score: string;
  thumbImage: string;
}

interface ReviewItem {
  id: string;
  rank: number;
  title: string;
  productId: keyof typeof products;
  image: string;
  imageAlt: string;
  paragraphs: string[];
  pros: string[];
  cons: string[];
  worthIt: string;
  avoidIf: string;
}

const showcaseItems: ShowcaseItem[] = [
  {
    id: 'broca-1',
    rank: 1,
    productId: 'Jogo de Brocas para Concreto – MTX',
    shortName: 'Jogo de Brocas para Concreto MTX',
    category: 'Melhor Custo-Benefício Geral (5 a 10 mm)',
    score: '9.3',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Brocas-para-Concreto-MTX.webp',
  },
  {
    id: 'broca-2',
    rank: 2,
    productId: 'Jogo de Brocas para Concreto – Tramontina',
    shortName: 'Jogo de Brocas Tramontina 43408510',
    category: 'Precisão DIN 8039 (4 a 8 mm)',
    score: '9.2',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Brocas-para-Concreto-Tramontina.webp',
  },
  {
    id: 'broca-3',
    rank: 3,
    productId: 'Jogo de Broca para Concreto – Bosch',
    shortName: 'Jogo Bosch CYL-1 8 Peças',
    category: 'Alvenaria Leve e Uso Doméstico',
    score: '9.4',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Broca-para-Concreto-Bosch.webp',
  },
  {
    id: 'broca-4',
    rank: 4,
    productId: 'BOSCH Pacote de Brocas CYL-1 Bosch ｜ 2 608 590 090',
    shortName: 'Bosch Pacote CYL-1 5 Peças',
    category: 'Compacto Essencial (4 a 10 mm)',
    score: '9.0',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/BOSCH-Pacote-de-Brocas-CYL-1-Bosch-｜-2-608-590-090.webp',
  },
  {
    id: 'broca-5',
    rank: 5,
    productId: 'EDA Brocas com Ponta de Vídia 8 Peças ｜ 5TW',
    shortName: 'Kit EDA Vídea 8 Peças 5TW',
    category: 'Com Estojo Organizador (3 a 10 mm)',
    score: '8.9',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/EDA-Brocas-com-Ponta-de-Vidia-8-Pecas-｜-5TW (1).webp',
  },
  {
    id: 'broca-6',
    rank: 6,
    productId: 'MTX Broca para Concreto 6 X 100 mm Golden Line',
    shortName: 'MTX 6 x 100 mm Golden Line',
    category: 'Unitária Para Bucha 6 mm',
    score: '9.0',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/MTX-Broca-para-Concreto-6-X-100-mm-Golden-Line.webp',
  },
  {
    id: 'broca-7',
    rank: 7,
    productId: 'BOSCH Jogo de Brocas SDS Plus-1 para Concreto ｜ 2607019447',
    shortName: 'Bosch SDS Plus-1 (2607019447)',
    category: 'Melhor Para Martelete e Concreto',
    score: '9.6',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/BOSCH-Jogo-de-Brocas-SDS-Plus-1-para-Concreto-｜-_2607019447.webp',
  },
  {
    id: 'broca-8',
    rank: 8,
    productId: 'MTX Broca para Concreto 6 X 210 mm Tipo SDS Plus',
    shortName: 'MTX 6 x 210 mm SDS Plus',
    category: 'Furos Profundos em Martelete',
    score: '9.1',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/MTX-Broca-para-Concreto-6-X-210-mm-Tipo-SDS-Plus.webp',
  },
  {
    id: 'broca-9',
    rank: 9,
    productId: 'DEWALT Conjunto de Brocas de Alvenaria ｜ DW5207',
    shortName: 'DeWalt DW5207 7 Peças',
    category: 'Haste 3 Planos Sem Deslizar',
    score: '9.5',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/DEWALT-Conjunto-de-Brocas-de-Alvenaria-｜-_DW5207.webp',
  },
  {
    id: 'broca-10',
    rank: 10,
    productId: 'BOSCH Jogo de Brocas EXPERT HEX-9 Hard Ceramic ｜ 2608900597',
    shortName: 'Bosch EXPERT HEX-9 Hard Ceramic',
    category: 'Porcelanato e Cerâmica Rígida',
    score: '9.7',
    thumbImage: '/images/blog/melhor-furadeira-e-parafusadeira/BOSCH-Jogo-de-Brocas-EXPERT-HEX-9-Hard-Ceramic-｜-2608900597.webp',
  },
];

const comparativeRows = [
  { model: 'MTX 4 Peças', shank: 'Cilíndrica', specs: '5 a 10 mm (4 peças)', idealFor: 'Reparos casuais e tijolo' },
  { model: 'Tramontina 43408510', shank: 'Cilíndrica (DIN 8039)', specs: '4 a 8 mm (4 peças)', idealFor: 'Fixações precisas em casa' },
  { model: 'Bosch CYL-1 (8 Peças)', shank: 'Cilíndrica', specs: 'Espiral dupla em U (8 peças)', idealFor: 'Alvenaria padrão e reformas' },
  { model: 'Bosch CYL-1 (5 Peças)', shank: 'Cilíndrica', specs: '4 a 10 mm (5 peças)', idealFor: 'Reposição enxuta doméstica' },
  { model: 'EDA 5TW (8 Peças)', shank: 'Cilíndrica', specs: '3 a 10 mm com estojo', idealFor: 'Bancada organizada residencial' },
  { model: 'MTX Golden Line 6x100', shank: 'Cilíndrica', specs: '6 x 100 mm unitária', idealFor: 'Fixações em série com bucha 6' },
  { model: 'Bosch SDS Plus-1', shank: 'SDS Plus', specs: '100 a 160 mm (martelete)', idealFor: 'Concreto estrutural diário' },
  { model: 'MTX SDS Plus 6x210', shank: 'SDS Plus (Ponta Cruz)', specs: '6 x 210 mm aço 40X', idealFor: 'Paredes duplas e furos longos' },
  { model: 'DeWalt DW5207', shank: '3 Planos (anti-giro)', specs: '7 peças, 4 canais de pó', idealFor: 'Blocos e alvenaria firme' },
  { model: 'Bosch EXPERT HEX-9', shank: 'Hexagonal 1/4"', specs: 'Metal duro centralizador', idealFor: 'Porcelanato e azulejo rígido' },
];

const reviewsData: ReviewItem[] = [
  {
    id: 'broca-1',
    rank: 1,
    title: '1. Jogo de Brocas para Concreto – MTX',
    productId: 'Jogo de Brocas para Concreto – MTX',
    image: '/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Brocas-para-Concreto-MTX.webp',
    imageAlt: 'Jogo de Brocas para Concreto MTX com 4 peças de vídea',
    paragraphs: [
      'O conjunto de quatro peças da MTX cobre as medidas de 5 mm a 10 mm mais usadas em casa, entregando pastilha de vídea que perfura tijolo e arenito sem alargar a borda do furo.',
      'Sua construção também permite uso eventual em metais leves, funcionando como kit básico para quem quer gastar pouco na primeira caixa de ferramentas.',
      'Em concreto armado muito denso a ponta perde o fio mais rápido do que jogos profissionais de martelete, portanto respeite pausas de resfriamento ao trabalhar em vigas.',
    ],
    pros: [
      'Cobre as medidas centrais de 5 mm a 10 mm para buchas comuns',
      'Versátil em alvenaria leve e pequenos ajustes residenciais',
      'Ótimo custo-benefício para uso eventual',
      'Boa avaliação prática entre usuários iniciantes',
    ],
    cons: [
      'Desgaste acelerado se forçada em concreto armado duro',
      'Conjunto limitado a apenas quatro peças',
    ],
    worthIt: 'Para quem precisa instalar prateleiras, varões de cortina e quadros em paredes de tijolo comum gastando o mínimo.',
    avoidIf: 'Se você trabalha com reformas diárias em pilares e lajes de concreto estrutural.',
  },
  {
    id: 'broca-2',
    rank: 2,
    title: '2. Jogo de Brocas para Concreto – Tramontina',
    productId: 'Jogo de Brocas para Concreto – Tramontina',
    image: '/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Brocas-para-Concreto-Tramontina.webp',
    imageAlt: 'Jogo de Brocas para Concreto Tramontina modelo 43408510',
    paragraphs: [
      'O jogo Tramontina 43408510 reúne quatro brocas de 4 mm a 8 mm fabricadas em aço especial com ponta em carboneto de tungstênio, acabamento jateado e atendimento à norma DIN 8039.',
      'Esse padrão de alinhamento reduz o balanço na entrada da parede, evitando que o revestimento lasque em volta da bucha logo nos primeiros giros.',
      'Por parar nos 8 mm, ele deixa de fora passagens hidráulicas ou buchas de 10 mm e 12 mm, atendendo melhor fixações leves e médias.',
    ],
    pros: [
      'Fabricação em aço especial dentro da norma DIN 8039',
      'Furo limpo e bem centralizado na entrada da parede',
      'Boa resistência mecânica da pastilha de carboneto',
      'Rede nacional fácil de encontrar e repor',
    ],
    cons: [
      'Limitado a quatro medidas entre 4 mm e 8 mm',
      'Não traz bitolas largas acima de 8 mm',
    ],
    worthIt: 'Excelente opção se você busca acabamento mais limpo em paredes rebocadas para buchas de 4 mm a 8 mm.',
    avoidIf: 'Caso o seu projeto peça buchas pesadas de 10 mm ou furos profundos em concreto maciço.',
  },
  {
    id: 'broca-3',
    rank: 3,
    title: '3. Jogo de Broca para Concreto – Bosch',
    productId: 'Jogo de Broca para Concreto – Bosch',
    image: '/images/blog/melhor-furadeira-e-parafusadeira/Jogo-de-Broca-para-Concreto-Bosch.webp',
    imageAlt: 'Jogo de Brocas para Concreto Bosch CYL-1 com 8 peças',
    paragraphs: [
      'O conjunto de 8 peças da família Bosch CYL-1 adota espiral dupla em formato de "U", geometria pensada para expulsar o pó rapidamente e impedir que o atrito superaqueça a ponta.',
      'Combinada ao carbeto de tungstênio de boa têmpera, a entrada em tijolos e alvenaria residencial acontece de forma suave e com menor vibração no mandril.',
      'Assim como outras linhas CYL-1, este jogo foi projetado para alvenaria padrão e reformas leves, sofrendo desgaste precoce caso enfrente concreto armado pesado.',
    ],
    pros: [
      'Espiral dupla em "U" que acelera a saída de pó',
      'Menor risco de superaquecimento da ponta de vídea',
      'Oito medidas variadas para diferentes diâmetros de bucha',
      'Controle dimensional consistente da marca',
    ],
    cons: [
      'Não projetado para perfuração pesada em concreto armado',
      'Uso focado em furadeiras de impacto residenciais',
    ],
    worthIt: 'Para moradores e instaladores que querem um kit completo e durável para tijolo, bloco e reboco sem pagar valor industrial.',
    avoidIf: 'Se você precisa romper concreto estrutural de alta resistência com martelete.',
  },
  {
    id: 'broca-4',
    rank: 4,
    title: '4. BOSCH Pacote de Brocas CYL-1 Bosch ｜ 2 608 590 090',
    productId: 'BOSCH Pacote de Brocas CYL-1 Bosch ｜ 2 608 590 090',
    image: '/images/blog/melhor-furadeira-e-parafusadeira/BOSCH-Pacote-de-Brocas-CYL-1-Bosch-｜-2-608-590-090.webp',
    imageAlt: 'Pacote de Brocas Bosch CYL-1 com 5 peças de 4 a 10 mm',
    paragraphs: [
      'Esta edição enxuta da linha Bosch CYL-1 (2608590090-000) concentra as cinco bitolas de 4 mm a 10 mm em um pacote direto para reposição na caixa de ferramentas.',
      'Mantém a espiral em "U" para ejeção constante de resíduos e ponta resistente para alvenaria comum, tijolos e pedras artificiais.',
      'Por vir sem estojo rígido próprio, vale guardar as peças em um organizador ou na maleta da furadeira para não perder os diâmetros menores.',
    ],
    pros: [
      'Cobre de 4 mm a 10 mm nas medidas mais úteis do lar',
      'Boa remoção de pó evita travar dentro da parede',
      'Custo menor que kits maiores com acessórios duplicados',
      'Qualidade Bosch CYL-1 confiável em alvenaria macia',
    ],
    cons: [
      'Embalagem simples sem estojo rígido organizador',
      'Desempenho limitado em concreto estrutural duro',
    ],
    worthIt: 'Ótimo pacote para repor rapidamente as brocas principais que já gastaram na sua maleta.',
    avoidIf: 'Caso você ainda não tenha caixa organizadora ou precise furar colunas de concreto.',
  },
  {
    id: 'broca-5',
    rank: 5,
    title: '5. EDA Brocas com Ponta de Vídia 8 Peças ｜ 5TW',
    productId: 'EDA Brocas com Ponta de Vídia 8 Peças ｜ 5TW',
    image: '/images/blog/melhor-furadeira-e-parafusadeira/EDA-Brocas-com-Ponta-de-Vidia-8-Pecas-｜-5TW (1).webp',
    imageAlt: 'Kit EDA 5TW com 8 brocas de vídea em estojo plástico',
    paragraphs: [
      'O kit EDA 5TW junta oito brocas entre 3 mm e 10 mm dentro de um estojo organizador prático, ajudando quem precisa ter diâmetros variados sempre visíveis na bancada.',
      'A ponta de metal duro segura bem o centro ao encostar em tijolos e pedras comuns, evitando escorregões no início da perfuração.',
      'Pelo peso mais leve das hastes, trata-se de um jogo voltado para reparos domésticos eventuais e não para jornadas contínuas em obra pesada.',
    ],
    pros: [
      'Acompanha estojo plástico organizador por medida',
      'Ampla variação de 3 mm a 10 mm em um único kit',
      'Preço acessível para ter todas as bitolas básicas em casa',
      'Ponta firme para iniciar furos sem patinar no reboco',
    ],
    cons: [
      'Não suporta uso industrial contínuo nem concreto armado',
      'Menor longevidade de corte frente a linhas Bosch ou DeWalt',
    ],
    worthIt: 'Para ter um estojo completo em casa resolvendo emergências pontuais sem investir alto.',
    avoidIf: 'Se você usa a furadeira profissionalmente todos os dias na construção civil.',
  },
];

const reviewsDataPart2: ReviewItem[] = [
  {
    id: 'broca-6',
    rank: 6,
    title: '6. MTX Broca para Concreto 6 X 100 mm Golden Line',
    productId: 'MTX Broca para Concreto 6 X 100 mm Golden Line',
    image: '/images/blog/melhor-furadeira-e-parafusadeira/MTX-Broca-para-Concreto-6-X-100-mm-Golden-Line.webp',
    imageAlt: 'Broca unitária MTX Golden Line 6 x 100 mm para concreto',
    paragraphs: [
      'Vendida de forma unitária na medida campeã de uso residencial (6 x 100 mm), a linha Golden Line da MTX aposta em aço reforçado e sulcos antiatrito que ajudam a dissipar calor.',
      'Isso evita precisar trocar de broca no meio de uma instalação com várias buchas de 6 mm, como suporte de cortinas ou quadros pesados.',
      'Como o anúncio traz apenas uma peça de 6 mm, ela funciona melhor como reposição direta da medida mais gasta do que como solução única para a casa.',
    ],
    pros: [
      'Medida exata 6 x 100 mm ideal para buchas de 6 mm',
      'Sulcos antiatrito reduzem o aquecimento na parede',
      'Construção superior à linha mais básica da marca',
      'Excelente custo unitário para reposição rápida',
    ],
    cons: [
      'Venda unitária não cobre buchas de 8 mm ou 10 mm',
      'Requer compra separada de outras bitolas',
    ],
    worthIt: 'Se você já tem um kit guardado e só precisa repor a broca 6 mm que perdeu o corte.',
    avoidIf: 'Caso esteja montando seu primeiro conjunto e precise de medidas variadas.',
  },
  {
    id: 'broca-7',
    rank: 7,
    title: '7. BOSCH Jogo de Brocas SDS Plus-1 para Concreto ｜ 2607019447',
    productId: 'BOSCH Jogo de Brocas SDS Plus-1 para Concreto ｜ 2607019447',
    image: '/images/blog/melhor-furadeira-e-parafusadeira/BOSCH-Jogo-de-Brocas-SDS-Plus-1-para-Concreto-｜-_2607019447.webp',
    imageAlt: 'Jogo de Brocas Bosch SDS Plus-1 modelo 2607019447',
    paragraphs: [
      'Quem opera martelo perfurador enfrenta vibrações que destroem rapidamente brocas lisas comuns, cenário onde o kit Bosch SDS Plus-1 (2607019447) mostra seu valor real.',
      'As arestas em carbeto de tungstênio mantêm a trajetória reta em concreto armado e blocos estruturais, enquanto o canal em "U" expulsa o pó sem empacar o furo.',
      'Fique atento apenas ao acoplamento: o encaixe SDS Plus exige martelete dedicado com lubrificação periódica da haste e não serve em mandris comuns de aperto rápido ou chave.',
    ],
    pros: [
      'Sistema SDS Plus desenhado para aguentar impacto de marteletes',
      'Cortadores em carbeto de alta tenacidade em concreto estrutural',
      'Comprimentos de 100 mm a 160 mm atendem diferentes profundidades',
      'Ótima estabilidade evitando desvios na laje ou viga',
    ],
    cons: [
      'Incompatível com furadeiras residenciais de mandril comum',
      'Pede aplicação regular de graxa no encaixe SDS',
    ],
    worthIt: 'Escolha certeira para profissionais e instaladores que trabalham com martelete SDS Plus em concreto armado.',
    avoidIf: 'Se você possui apenas furadeira de impacto convencional com mandril cilíndrico.',
  },
  {
    id: 'broca-8',
    rank: 8,
    title: '8. MTX Broca para Concreto 6 X 210 mm Tipo SDS Plus',
    productId: 'MTX Broca para Concreto 6 X 210 mm Tipo SDS Plus',
    image: '/images/blog/melhor-furadeira-e-parafusadeira/MTX-Broca-para-Concreto-6-X-210-mm-Tipo-SDS-Plus.webp',
    imageAlt: 'Broca longa MTX 6 x 210 mm com encaixe SDS Plus',
    paragraphs: [
      'Com 210 mm de comprimento em encaixe SDS Plus, esta broca MTX resolve travessias de paredes grossas ou pontos de fixação profundos sem precisar improvisar alongadores.',
      'A ponta em cruz estabiliza a furação logo no primeiro toque e trabalha junto com a espiral dupla em aço 40X temperado para expulsar poeira ao longo de todo o canal.',
      'Em brocas longas assim, comece com rotação controlada e corpo firme para evitar vibração lateral antes de a haste firmar dentro do concreto.',
    ],
    pros: [
      'Comprimento longo de 210 mm atravessa alvenaria espessa',
      'Ponta em cruz reduz desvios ao iniciar o furo',
      'Aço 40X temperado com boa resistência à torção',
      'Espiral dupla mantém o canal profundo limpo',
    ],
    cons: [
      'Exige cuidado inicial para não vibrar pelo comprimento maior',
      'Restrita a marteletes com encaixe SDS Plus',
    ],
    worthIt: 'Indispensável quando o serviço exige alcançar buchas profundas ou atravessar paredes duplas em martelete.',
    avoidIf: 'Para instalações simples e rasas em apartamento com furadeira comum.',
  },
  {
    id: 'broca-9',
    rank: 9,
    title: '9. DEWALT Conjunto de Brocas de Alvenaria ｜ DW5207',
    productId: 'DEWALT Conjunto de Brocas de Alvenaria ｜ DW5207',
    image: '/images/blog/melhor-furadeira-e-parafusadeira/DEWALT-Conjunto-de-Brocas-de-Alvenaria-｜-_DW5207.webp',
    imageAlt: 'Conjunto DeWalt DW5207 com 7 brocas de alvenaria e haste de 3 planos',
    paragraphs: [
      'O destaque técnico do conjunto DeWalt DW5207 de sete peças está na haste com três planos usinados, que trava entre as castanhas do mandril comum e impede a broca de patinar sob impacto.',
      'Na ponta, o carboneto com duas fresas (ângulo de 135 graus) corta tijolo e bloco com rapidez enquanto os quatro canais laterais jogam o pó para fora.',
      'Apesar de muito firme em alvenaria geral, seu foco não é concreto armado pesado, além de pedir atenção ao alinhamento inicial por conta do ângulo agressivo da ponta.',
    ],
    pros: [
      'Haste de 3 planos trava firme sem girar em falso no mandril',
      'Quatro canais de extração reduzem travamentos por poeira',
      'Ponta de carboneto durável em tijolos e blocos de concreto',
      'Sete medidas úteis para uso frequente com furadeira de impacto',
    ],
    cons: [
      'Ângulo de 135° pede firmeza no alinhamento inicial',
      'Não substitui linha SDS Plus em concreto estrutural denso',
    ],
    worthIt: 'Excelente upgrade para quem usa furadeira de impacto comum e cansou de ver broca lisa escorregar no mandril.',
    avoidIf: 'Se o seu foco exclusivo for perfuração intensa em concreto armado com martelete.',
  },
  {
    id: 'broca-10',
    rank: 10,
    title: '10. BOSCH Jogo de Brocas EXPERT HEX-9 Hard Ceramic ｜ 2608900597',
    productId: 'BOSCH Jogo de Brocas EXPERT HEX-9 Hard Ceramic ｜ 2608900597',
    image: '/images/blog/melhor-furadeira-e-parafusadeira/BOSCH-Jogo-de-Brocas-EXPERT-HEX-9-Hard-Ceramic-｜-2608900597.webp',
    imageAlt: 'Jogo Bosch EXPERT HEX-9 Hard Ceramic 2608900597 para porcelanato',
    paragraphs: [
      'Furar porcelanato técnico ou cerâmica vitrificada com broca comum de parede costuma escorregar e trincar o revestimento, motivo pelo qual a Bosch criou a linha EXPERT HEX-9 Hard Ceramic.',
      'Sua ponta centralizadora de metal duro perfura a seco com estabilidade sem precisar de refrigeração constante com água, enquanto a haste hexagonal encaixa firme em furadeiras e parafusadeiras.',
      'Como o projeto foca revestimentos cerâmicos rígidos (e sem usar modo impacto no azulejo), evite forçá-la diretamente em concreto estrutural para não sacrificar a geometria da ponta.',
    ],
    pros: [
      'Ponta centralizadora não escorrega sobre porcelanato liso',
      'Opera a seco em pisos e azulejos de alta dureza',
      'Durabilidade muito acima de brocas padrão para cerâmica',
      'Encaixe hexagonal 1/4" seguro contra giro no mandril',
    ],
    cons: [
      'Preço mais elevado por broca do que conjuntos comuns de vídea',
      'Inadequada para concreto estrutural pesado ou modo martelete',
    ],
    worthIt: 'Obrigatória para instaladores de box, gabinetes e acessórios de banheiro sobre porcelanato sem risco de trinca.',
    avoidIf: 'Caso você só vá furar paredes pintadas de reboco e tijolo comum.',
  },
];

const crossSellProducts = {
  furadeiraSkil: {
    name: 'Furadeira de Impacto Skil 6600 570W',
    tag: 'Máquina Para Brocas Lisas',
    description:
      'Opção leve (1,2 kg) com mandril de 10 mm e seletor de impacto para usar com kits cilíndricos como Bosch CYL-1 e DeWalt DW5207.',
    link: products['Furadeira Skil 6600']?.link || 'https://meli.la/1huLw1V',
    image: '/images/blog/melhor-furadeira-e-parafusadeira/Skil-Furadeira-De-Impacto-6600-570W-127V-Preto.webp',
  },
  kitBits25: {
    name: 'Bosch Kit Mini X-Line 25 Pontas',
    tag: 'Parafusar Buchas',
    description:
      'Depois de abrir o furo na parede com a broca certa, estas pontas curtas com extensor evitam espanar os parafusos na fixação.',
    link: products['BOSCH Kit de Pontas para Parafusar Mini X-Line com 25 Peças ｜ 2 607 017 400']?.link || '#',
    image: '/images/blog/melhor-furadeira/Kit-de-Pontas-para-Parafusar-Mini-X-Line-com-25-Pecas-｜-2-607-017-400.webp',
  },
  kitEpi: {
    name: 'Óculos de Proteção Antiembaçante',
    tag: 'Segurança na Alvenaria',
    description:
      'Protege os olhos contra pó fino de concreto, cimento e fragmentos lançados durante a ação de impacto na parede.',
    link: products['Óculos de proteção']?.link || 'https://meli.la/1XUZWGd',
    image: '/images/blog/1/Kit de Acessórios.webp',
  },
};

const faqItems = [
  {
    question: 'Qual é a diferença entre broca de vídea comum e SDS Plus?',
    answer:
      'A broca cilíndrica comum serve em furadeiras de impacto residenciais com mandril de aperto rápido ou chave, enquanto a SDS Plus possui ranhuras na haste para travamento e batida livre dentro de marteletes perfuradores em concreto estrutural.',
  },
  {
    question: 'Posso usar broca de aço rápido ou madeira para furar parede?',
    answer:
      'Não: brocas sem pastilha de vídea (carboneto de tungstênio) perdem o corte em segundos contra reboco e tijolo, aquecendo a ponta e podendo travar dentro da alvenaria.',
  },
  {
    question: 'Como saber qual diâmetro de broca combina com a bucha?',
    answer:
      'A broca deve ter exatamente o mesmo diâmetro externo da bucha: bucha S6 pede broca de 6 mm, bucha S8 pede 8 mm e bucha S10 pede 10 mm para evitar folga na fixação.',
  },
  {
    question: 'Para furar porcelanato devo ativar o modo impacto da furadeira?',
    answer:
      'Nunca ative o impacto sobre porcelanato ou azulejo, pois a batida trinca o revestimento; use broca específica como a Bosch HEX-9 em rotação sem impacto e só ligue o impacto após atravessar a placa cerâmica.',
  },
];

const Check = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const X = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const Info = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
);

const ChevronDown = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const ChevronUp = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <polyline points="18 15 12 9 6 15" />
  </svg>
);

const ArrowRight = ({ size = 18, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const HelpCircle = ({ size = 22, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const ShoppingBag = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);

const ProductReviewBlock: React.FC<{ item: ReviewItem }> = ({ item }) => (
  <section id={item.id} className="scroll-mt-24 pt-10 border-t border-gray-100 first:border-t-0 first:pt-0">
    <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
      {item.title}
    </h2>
    <div className="w-full flex justify-center mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
      <img
        src={item.image}
        alt={item.imageAlt}
        width={800}
        height={533}
        loading="lazy"
        className="max-h-80 w-auto object-contain mix-blend-multiply"
      />
    </div>

    <div className="text-gray-700">
      {item.paragraphs.map((text, idx) => (
        <p key={idx} className="mb-5 leading-relaxed text-base sm:text-lg">
          {text}
        </p>
      ))}
    </div>

    <AffiliateCard id={item.productId} />

    <div className="grid md:grid-cols-2 gap-6 mt-6">
      <div className="bg-green-50 p-6 rounded-xl border border-green-100">
        <h3 className="font-bold text-green-800 mb-3 flex items-center gap-2 text-base">
          <Check size={18} /> Prós
        </h3>
        <ul className="space-y-2 text-green-800 text-sm">
          {item.pros.map((pro) => (
            <li key={pro}>{pro}</li>
          ))}
        </ul>
      </div>
      <div className="bg-red-50 p-6 rounded-xl border border-red-100">
        <h3 className="font-bold text-red-800 mb-3 flex items-center gap-2 text-base">
          <X size={18} /> Contras
        </h3>
        <ul className="space-y-2 text-red-800 text-sm">
          {item.cons.map((con) => (
            <li key={con}>{con}</li>
          ))}
        </ul>
      </div>
    </div>

    <div className="grid md:grid-cols-2 gap-6 mt-6">
      <div className="bg-yellow-50 p-5 rounded-xl border border-[#FFD700]/40">
        <h3 className="font-bold text-[#713f12] mb-2 text-sm uppercase">Quando vale a pena</h3>
        <p className="text-sm text-gray-800 leading-relaxed">{item.worthIt}</p>
      </div>
      <div className="bg-gray-100 p-5 rounded-xl border border-gray-200">
        <h3 className="font-bold text-gray-800 mb-2 text-sm uppercase">Quando evitar</h3>
        <p className="text-sm text-gray-700 leading-relaxed">{item.avoidIf}</p>
      </div>
    </div>
  </section>
);

export const MelhorBrocaParaConcreto: React.FC = () => {
  const [quizProfile, setQuizProfile] = useState<'alvenaria' | 'martelete' | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <article className="bg-white">
      {/* Hero Section */}
      <header className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blog/melhor-furadeira-e-parafusadeira/melhor-broca-para-concreto.webp"
            alt="Melhores brocas para concreto, alvenaria e porcelanato"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-20 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-[#FFD700]/20 text-[#FFD700] border border-[#FFD700]/40 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
            Guia Comparativo de Acessórios
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            Melhores Brocas para Concreto em 2026:
            <span className="text-[#FFD700] block mt-2">Top 10 de Vídea, SDS Plus e Porcelanato</span>
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-4 text-gray-300 text-sm md:text-base">
            <a
              href="/author/severino-torquato/"
              className="flex items-center gap-2 hover:text-[#FFD700] transition-colors font-semibold"
            >
              <img
                src="/images/autores/severino-torquato-small.webp"
                alt=""
                aria-hidden="true"
                width={32}
                height={32}
                className="w-8 h-8 rounded-full border-2 border-[#FFD700] object-cover"
              />
              Por Severino Torquato
            </a>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Introdução Direta */}
        <section className="max-w-none text-gray-700 mb-12">
          <p className="mb-5 leading-relaxed text-lg sm:text-xl font-medium text-gray-800">
            Escolher a melhor broca para concreto evita pontas cegas, aquecimento excessivo da furadeira e furos alargados que deixam a bucha frouxa na parede.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Nesta seleção avaliamos dez conjuntos e peças individuais — de kits econômicos MTX e Tramontina até jogos Bosch CYL-1, DeWalt DW5207 de 3 planos, modelos SDS Plus e a EXPERT HEX-9 para porcelanato.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Se também busca opções multiuso para madeira e metal na mesma maleta, confira nossa lista geral de{' '}
            <a href="/melhor-jogo-de-brocas/" className="text-[#854d0e] font-semibold hover:underline">
              melhor jogo de brocas
            </a>
            .
          </p>
        </section>

        {/* Simulador Rápido Compacto */}
        <section className="my-10 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
          <h2 className="text-xl sm:text-2xl font-bold text-[#FFD700] mb-2">
            Simulador Rápido: Qual Encaixe Sua Furadeira Usa?
          </h2>
          <p className="text-gray-300 text-sm mb-5">
            Selecione sua máquina para filtrar a broca compatível sem risco de erro:
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setQuizProfile('alvenaria')}
              className={`py-3.5 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center cursor-pointer ${
                quizProfile === 'alvenaria'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Furadeira de Impacto Comum (Mandril)</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => setQuizProfile('martelete')}
              className={`py-3.5 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center cursor-pointer ${
                quizProfile === 'martelete'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Martelete Perfurador (Concreto Pesado)</span>
              <ArrowRight size={16} className="shrink-0" />
            </button>
          </div>

          {quizProfile && (
            <div className="mt-5 p-4 bg-gray-800/80 border border-gray-700 rounded-xl text-sm text-gray-200 leading-relaxed">
              {quizProfile === 'alvenaria' ? (
                <p>
                  Recomendação direta: prefira haste cilíndrica ou de 3 planos como o{' '}
                  <a href="#broca-3" className="text-[#FFD700] font-bold underline">
                    Jogo Bosch CYL-1 8 Peças
                  </a>{' '}
                  para uso residencial, ou o{' '}
                  <a href="#broca-9" className="text-[#FFD700] font-bold underline">
                    DeWalt DW5207
                  </a>{' '}
                  para travar firme sem girar em falso no mandril.
                </p>
              ) : (
                <p>
                  Recomendação direta: vá no encaixe SDS Plus com o{' '}
                  <a href="#broca-7" className="text-[#FFD700] font-bold underline">
                    Bosch SDS Plus-1 (2607019447)
                  </a>{' '}
                  para concreto armado diário, ou na{' '}
                  <a href="#broca-8" className="text-[#FFD700] font-bold underline">
                    MTX 6 x 210 mm SDS Plus
                  </a>{' '}
                  para furos profundos.
                </p>
              )}
            </div>
          )}
        </section>

        {/* Vitrine / Tabela Resumo Mobile-First */}
        <section id="vitrine" className="mb-16 max-w-[850px] mx-auto bg-white p-3 rounded-2xl sm:p-6 border border-gray-200 shadow-sm">
          <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
            Top 10 Melhores Brocas para Concreto
          </h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
            <table className="w-full border-collapse">
              <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold border-b border-gray-200">
                <tr>
                  <th className="p-3 text-center w-[70px] sm:w-[90px]">Foto</th>
                  <th className="p-3 text-left">Modelo / Kit</th>
                  <th className="p-3 text-left hidden md:table-cell">Destaque</th>
                  <th className="p-3 text-center hidden sm:table-cell">Nota</th>
                  <th className="p-3 text-center w-[100px] sm:w-[150px]">Ação</th>
                </tr>
              </thead>
              <tbody>
                {showcaseItems.map((item) => {
                  const prod = products[item.productId];
                  const displayName = prod?.name || item.shortName;
                  const affiliateUrl = prod?.link || '#';
                  return (
                    <tr key={item.id} className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50/80 transition-colors">
                      <td className="p-2 align-middle text-center">
                        <div className="w-[45px] h-[45px] sm:w-[60px] sm:h-[60px] border border-gray-200 rounded flex items-center justify-center p-0.5 bg-white mx-auto">
                          <img
                            src={item.thumbImage}
                            alt={displayName}
                            title={displayName}
                            width={60}
                            height={60}
                            className="max-w-full max-h-full block object-contain mix-blend-multiply"
                            loading="lazy"
                          />
                        </div>
                      </td>
                      <td className="p-2 align-middle">
                        <a
                          href={`#${item.id}`}
                          className="text-sm sm:text-base font-bold text-[#1a1a1a] hover:text-[#854d0e] hover:underline leading-tight block"
                        >
                          {item.rank}. {item.shortName}
                        </a>
                        <div className="text-[11px] text-gray-600 mt-1 md:hidden">{item.category}</div>
                        <div className="text-[11px] font-bold text-[#854d0e] mt-0.5 sm:hidden">Nota: {item.score} / 10</div>
                      </td>
                      <td className="p-2 align-middle text-gray-600 text-xs sm:text-sm hidden md:table-cell">
                        {item.category}
                      </td>
                      <td className="p-2 align-middle text-center hidden sm:table-cell">
                        <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap">
                          {item.score} / 10
                        </span>
                      </td>
                      <td className="p-2 align-middle text-center">
                        <a
                          href={affiliateUrl}
                          target="_blank"
                          rel="noopener noreferrer sponsored nofollow"
                          className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] font-bold no-underline text-xs py-2 px-3 rounded-lg whitespace-nowrap inline-block transition-all sm:py-2.5 sm:px-5 shadow-sm active:scale-95"
                        >
                          Ver Preço
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Tabela Comparativa Técnica */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
            Comparativo Rápido de Encaixe e Aplicação
          </h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full border-collapse text-sm text-left">
              <thead className="bg-[#1a1a1a] text-white text-xs uppercase font-bold">
                <tr>
                  <th className="p-3.5">Broca / Kit</th>
                  <th className="p-3.5">Encaixe</th>
                  <th className="p-3.5">Bitolas / Specs</th>
                  <th className="p-3.5">Melhor Uso</th>
                </tr>
              </thead>
              <tbody>
                {comparativeRows.map((row) => (
                  <tr key={row.model} className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50">
                    <th className="p-3.5 font-bold text-[#1a1a1a] whitespace-nowrap">{row.model}</th>
                    <td className="p-3.5 text-gray-700">{row.shank}</td>
                    <td className="p-3.5 text-gray-700">{row.specs}</td>
                    <td className="p-3.5 text-gray-700">{row.idealFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Reviews Detalhados 1 a 5 */}
        <div className="space-y-16 mb-12">
          {reviewsData.map((item) => (
            <ProductReviewBlock key={item.id} item={item} />
          ))}
        </div>

        {/* Banner do Meio */}
        <BunnerDoMeio />

        {/* Reviews Detalhados 6 a 10 */}
        <div className="space-y-16 my-16">
          {reviewsDataPart2.map((item) => (
            <ProductReviewBlock key={item.id} item={item} />
          ))}
        </div>

        {/* Cross-Sell Estratégico */}
        <section className="my-16 p-6 md:p-8 bg-gradient-to-br from-yellow-50 to-orange-50/70 rounded-2xl border-2 border-[#FFD700]/50 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <ShoppingBag className="text-[#854d0e]" />
            <h2 className="text-2xl font-bold text-[#1a1a1a]">
              Itens Que Completam Sua Furação em Parede
            </h2>
          </div>
          <p className="text-gray-700 mb-6 text-sm sm:text-base">
            Broca boa rende muito mais quando combinada à furadeira certa para cada encaixe, proteção ocular contra pó de concreto e pontas firmes para apertar os parafusos na bucha.
          </p>

          <div className="grid sm:grid-cols-3 gap-4">
            {Object.values(crossSellProducts).map((item) => (
              <div key={item.name} className="bg-white p-4 rounded-xl border border-gray-200 flex flex-col justify-between shadow-sm">
                <div>
                  <span className="inline-block bg-yellow-100 text-[#713f12] text-[11px] font-bold px-2.5 py-0.5 rounded-full mb-3">
                    {item.tag}
                  </span>
                  <div className="h-28 flex items-center justify-center bg-gray-50 rounded-lg mb-3 p-2">
                    <img
                      src={item.image}
                      alt={item.name}
                      width={120}
                      height={120}
                      loading="lazy"
                      className="max-h-full object-contain mix-blend-multiply"
                    />
                  </div>
                  <h3 className="font-bold text-[#1a1a1a] text-sm mb-1.5">{item.name}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed mb-4">{item.description}</p>
                </div>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer sponsored nofollow"
                  className="block text-center bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] font-bold text-xs py-2.5 px-3 rounded-lg transition-colors"
                >
                  Ver Oferta
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Guia Técnico de Compra */}
        <section className="space-y-10 text-gray-700 mb-16">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
              O Que Diferencia Uma Broca de Concreto e Como Escolher
            </h2>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Toda broca projetada para alvenaria traz uma pastilha soldada na ponta — chamada de vídea ou metal duro — desenhada para triturar concreto e tijolo sem perder a geometria sob batida constante.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Além da dureza da ponta, observe os sulcos em espiral (como os canais em "U" da Bosch ou os quatro canais da DeWalt), responsáveis por expulsar o pó e impedir que o atrito destempere o metal.
            </p>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
              Encaixes Cilíndrico, 3 Planos, Hexagonal e SDS Plus
            </h2>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Furadeiras residenciais usam mandril convencional compatível com haste cilíndrica ou haste de 3 planos (como a DW5207, que reduz escorregamentos), enquanto parafusadeiras aproveitam hastes hexagonais como a HEX-9.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Para vencer vigas, colunas e lajes de concreto armado sem destruir o mandril, mude para um martelete com encaixe SDS Plus — assunto detalhado no guia de{' '}
              <a href="/como-furar-parede-de-concreto-com-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                como furar parede de concreto com furadeira
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-5 border-l-4 border-[#FFD700] pl-4">
              Diâmetro, Comprimento Longo (150 mm+) e Kits com 5 ou Mais Peças
            </h2>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Para buchas domésticas comuns, a bitola de 6 mm funciona como base padrão ao lado de 8 mm e 10 mm, enquanto kits com 5 ou mais peças evitam adaptações improvisadas no meio do reparo.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Se precisar atravessar paredes duplas ou passar conduítes, invista em hastes acima de 150 mm (ou 210 mm como a MTX SDS Plus), lembrando também de manter bom controle da máquina segundo{' '}
              <a href="/como-furar-parede-com-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                como furar parede com furadeira
              </a>{' '}
              e escolher uma base adequada em{' '}
              <a href="/melhor-furadeira/" className="text-[#854d0e] font-semibold hover:underline">
                melhores furadeiras
              </a>
              .
            </p>
          </div>

          {/* Dica do Especialista */}
          <div className="bg-amber-50 border-l-4 border-[#FFD700] p-6 rounded-r-xl">
            <h3 className="font-bold text-[#1a1a1a] text-lg mb-2 flex items-center gap-2">
              <Info className="text-[#854d0e]" /> Dica do Especialista na Bancada
            </h3>
            <p className="text-gray-800 text-sm sm:text-base leading-relaxed">
              Nunca mergulhe a broca quente na água para resfriar entre um furo e outro em concreto, pois o choque térmico cria microtrincas na solda da vídea e quebra a pastilha no furo seguinte.
            </p>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6 flex items-center gap-2">
            <HelpCircle className="text-[#854d0e]" /> Perguntas Frequentes Sobre Brocas para Concreto
          </h2>
          <div className="space-y-3">
            {faqItems.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.question} className="border border-gray-200 rounded-xl overflow-hidden bg-white">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-5 text-left font-bold text-[#1a1a1a] flex justify-between items-center gap-4 hover:bg-gray-50 transition-colors cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span>{item.question}</span>
                    {isOpen ? <ChevronUp className="shrink-0 text-[#854d0e]" /> : <ChevronDown className="shrink-0 text-gray-500" />}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-gray-700 text-sm sm:text-base leading-relaxed border-t border-gray-100 pt-3">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Conclusão */}
        <section className="bg-[#1a1a1a] text-white p-8 md:p-10 rounded-2xl shadow-xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#FFD700] mb-5">
            Conclusão: Qual Broca para Concreto Comprar?
          </h2>
          <div className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
            <p className="leading-relaxed">
              Para reparos residenciais em tijolo e reboco com furadeira comum, o Jogo Bosch CYL-1 de 8 peças entrega excelente escoamento de pó, enquanto a MTX (4 peças) e a Tramontina 43408510 resolvem com economia.
            </p>
            <p className="leading-relaxed">
              Se a broca costuma girar em falso no mandril sob esforço, o conjunto DeWalt DW5207 com haste de 3 planos segura o aperto com muito mais firmeza.
            </p>
            <p className="leading-relaxed">
              Já para obras com martelete em concreto estrutural vá direto no Bosch SDS Plus-1 (2607019447), e reserve a Bosch EXPERT HEX-9 exclusivamente para furar porcelanato sem trincas — combinada com uma máquina dimensionada segundo{' '}
              <a href="/como-escolher-furadeira/" className="text-[#FFD700] font-semibold hover:underline">
                como escolher furadeira
              </a>
              .
            </p>
          </div>
        </section>
      </div>
      <ExitIntentPopup />
    </article>
  );
};
