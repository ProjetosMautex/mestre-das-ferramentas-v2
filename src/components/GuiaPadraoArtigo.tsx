/**
 * ============================================================================
 * GUIA MESTRE E PADRÃO DE CRIAÇÃO DE ARTIGOS (NOTA 100 NO PAGESPEED INSIGHTS)
 * Arquivo de Referência Universal — Mestre das Ferramentas (Especialistas em Ferramentas Elétricas e Acessórios)
 * ============================================================================
 *
 * OBJETIVO DESTE ARQUIVO:
 * Servir como documentação definitiva, molde de código (.tsx / .astro) e
 * template de prompt genérico para criar QUALQUER artigo de QUALQUER tema
 * no Mestre das Ferramentas mantendo 100 pontos no Google PageSpeed (Performance,
 * Acessibilidade, Práticas Recomendadas e SEO), alta retenção e conversão.
 *
 * ----------------------------------------------------------------------------
 * PARTE 0: QUESTIONÁRIO PRÉ-ARTIGO (PERGUNTAS OBRIGATÓRIAS ANTES DE ESCREVER)
 * ----------------------------------------------------------------------------
 * Quando o usuário pedir: "olhe no GuiaPadraoArtigo.tsx e me faça as perguntas"
 * (ou quando for iniciar um novo artigo), o assistente/IA DEVE fazer exatamente
 * as seguintes perguntas no chat e aguardar as respostas:
 *
 * ❓ 1. BANCOS DE DADOS E COMPONENTES ESPECÍFICOS DO ARTIGO:
 *    - Qual arquivo de catálogo de artigos deve receber este artigo?
 *      • `src/data/articles.ts` (Atualmente ativo no site)
 *      *(À medida que novos catálogos forem criados para outros nichos, adicione-os nesta lista como opções)*
 *
 *    - Em qual arquivo de catálogo da categoria devo procurar os artigos existentes para fazer os links internos (saindo do novo artigo e em artigos existentes apontando para ele)?
 *      • `src/data/articles.ts` (Atualmente único catálogo ativo; quando houver mais categorias, indique o arquivo correspondente)
 *
 *    - Qual arquivo de banco de produtos deve ser usado para registrar as ofertas?
 *      • Opção 1: `src/data/products.ts` (Atualmente ativo — Parafusadeiras, Furadeiras, Brocas, Bits e Acessórios)
 *      • Opção 2: `src/data/productsmartele.ts` (Atualmente ativo — Marteletes e Ferramentas Pesadas)
 *      *(À medida que novos bancos de produtos forem criados, adicione-os nesta lista como opções)*
 *
 *    - Qual componente de Banner do Meio deve ser importado?
 *      • Opção 1: `src/components/BunnerDoMeio.tsx` (Padrão para Parafusadeiras e Furadeiras)
 *      • Opção 2: `src/components/BunnerDoMeiocentral.tsx` (Banner Central)
 *      • Opção 3: `src/components/BunnerDoMeiobits.tsx` (Focado em Bits e Pontas)
 *      • Opção 4: `src/components/BunnerDoMeiobrocas.tsx` (Focado em Brocas)
 *      *(À medida que novos banners forem criados no projeto, adicione-os nesta lista como opções)*
 *
 *    - Qual componente de Exit Intent Popup deve ser importado?
 *      • Opção 1: `src/components/ExitIntentPopup.tsx` (Padrão para Parafusadeiras e Furadeiras)
 *      • Opção 2: `src/components/ExitIntentPopupcentral.tsx` (Popup Central)
 *      • Opção 3: `src/components/ExitIntentPopupbits.tsx` (Focado em Bits e Pontas)
 *      • Opção 4: `src/components/ExitIntentPopupbrocas.tsx` (Focado em Brocas)
 *      *(À medida que novos popups forem criados no projeto, adicione-os nesta lista como opções)*
 *
 * ❓ 2. PALAVRA-CHAVE PRINCIPAL, TÍTULO E URL (SLUG):
 *    - Qual a palavra-chave principal (foco de SEO)? (ex.: "melhor parafusadeira", "bosch vs dewalt", "melhor furadeira de impacto")
 *    - Qual o título H1 persuasivo do artigo?
 *    - Qual será a URL amigável / slug exato da página Astro? (ex.: `src/pages/[slug-do-artigo].astro` -> `/[slug-do-artigo]/`)
 *
 * ❓ 3. AUTOR DO ARTIGO:
 *    - Quem é o autor responsável pelo artigo?
 *      • `severino-torquato` (Severino Torquato — foto oficial: `/images/autores/severino-torquato-small.webp`)
 *      • `andre-carvalho` (André Carvalho — foto oficial: `/images/autores/andre-carvalho-thumb.webp`)
 *      • `mateus-ribeiro` (Mateus Ribeiro — foto oficial: `/images/autores/mateus-ribeiro.webp`)
 *      • `murilo` (Murilo — foto oficial: `/images/autores/Murilo.webp`)
 *    *(Isso define a assinatura com link para `/author/[slug]/` e avatar 32x32 logo abaixo do H1)*
 *
 * ❓ 4. PRODUTOS, IMAGENS E LINKS DE AFILIADO:
 *    - Quais modelos/produtos serão analisados e recomendados no artigo? (ex.: Bosch GSB 185-LI, DeWalt DCD7781D2, WAP BPF 12K3, Makita DHP485RF1J, etc.)
 *    - Você já tem as imagens (salvas em `/public/images/blog/` ou `/public/images/blog/1/`) e links de afiliado cadastrados no arquivo de produtos, ou fornecerá novos links/imagens neste prompt?
 *
 * ❓ 5. BANNER DE CROSS-SELL E ELEMENTOS EXTRAS:
 *    - O artigo terá a seção de Banner de Cross-Sell (produtos complementares) logo após os produtos principais, ou devemos omitir esse bloco?
 *    - Produtos de cross-sell recomendados no nicho: Jogo de Brocas de Titânio/Aço Rápido, Kit de Bits Magnéticos, Mandril de Aperto Rápido, Bateria Extra 18V/20V, Óculos de Proteção e Protetor Auricular.
 *    - O banner suporta 2 a 3 cards (`grid md:grid-cols-2` ou `grid md:grid-cols-3`), exibindo foto com `mix-blend-multiply`, tag de benefício (`bg-yellow-100 text-[#713f12]`), título, descrição curta e botão de ação `#FFD700` ("VER PREÇO") com `target="_blank" rel="noopener noreferrer sponsored nofollow"`.
 *
 * ----------------------------------------------------------------------------
 * PARTE 1: OS SEGREDOS DOS 100 PONTOS NO PAGESPEED (OBRIGATÓRIO SEGUIR)
 * ----------------------------------------------------------------------------
 *
 * 0. CADASTRO OBRIGATÓRIO DO CARD EM `src/data/articles.ts`:
 *    - Todo novo artigo criado DEVE obrigatoriamente ter seu card adicionado no
 *      array `articles` em `src/data/articles.ts` (na posição indicada
 *      pelo usuário ou logo após os artigos comerciais principais).
 *    - Esse arquivo alimenta automaticamente a vitrine da Home (`/`), a listagem
 *      paginada do Blog (`/blog/`) e a pesquisa interna (`/search/`).
 *    - Estrutura obrigatória do objeto em `src/data/articles.ts`:
 *      `{ title: "...", url: "/[slug-do-artigo]/", image: "/images/blog/[slug-do-artigo].webp", excerpt: "..." }`
 *
 * 1. ARQUIVO DA PÁGINA ASTRO (`src/pages/[slug-do-artigo].astro`):
 *    - Hidratação Inteligente: Use SEMPRE `client:idle` no componente React
 *      (`<NomeDoComponente client:idle />`) em vez de `client:load`.
 *      Isso entrega o HTML 100% renderizado instantaneamente e só carrega o JS
 *      interativo (Simulador e FAQ) quando o navegador estiver livre (TBT = 0).
 *    - O `Layout.astro` já carrega `Header`, `Footer`, `CookieConsent`, `global.css`
 *      e a tag `<link rel="canonical" />` automática com `trailingSlash: 'always'`.
 *    - Exemplo exato do arquivo `.astro`:
 *      ```astro
 *      ---
 *      import Layout from '../layouts/Layout.astro';
 *      import { NomeDoComponente } from '../components/NomeDoComponente';
 *
 *      const title = "[Título SEO do Artigo com Palavra-Chave e Gancho] | Mestre das Ferramentas";
 *      const description = "[Resumo persuasivo de até 155 caracteres convidando ao clique]";
 *      ---
 *      <Layout title={title} description={description}>
 *        <NomeDoComponente client:idle />
 *      </Layout>
 *      ```
 *
 * 2. ÍCONES SVG INLINE (ZERO PESO EXTRA NO BUNDLE JS):
 *    - Evite importar bibliotecas inteiras de ícones no cliente quando possível.
 *    - Declare os SVGs leves diretamente no topo do `.tsx` (`Check`, `X`,
 *      `ArrowRight`, `ChevronDown`, `ChevronUp`, `Sparkles`, `HelpCircle`,
 *      `ShoppingBag`, `Wrench`). Isso mantém o pacote JS mínimo e zera o tempo de bloqueio.
 *
 * 3. OTIMIZAÇÃO DE LCP (IMAGEM DO HERO / TOPO):
 *    - A imagem de fundo do Hero é o elemento LCP (Largest Contentful Paint).
 *    - Ela DEVE conter:
 *      • `fetchPriority="high"` (exatamente com "P" maiúsculo em JSX/TSX)
 *      • Sem `loading="lazy"` (ou com `loading="eager"`)
 *      • Dimensões explícitas `width={800} height={533}`
 *      • `opacity-20 blur-sm` + camada `bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]`
 *        garantindo leitura perfeita e nota máxima de contraste (Acessibilidade 100).
 *
 * 4. IMAGENS DO CORPO, VITRINE E AUTORES (CLS = 0 E CARREGAMENTO ULTRA RÁPIDO):
 *    - Todas as imagens abaixo da dobra DEVEM ter `loading="lazy"`.
 *    - Sempre defina `width` e `height` explícitos para travar a proporção e
 *      impedir saltos de layout (CLS = 0):
 *      • Imagens de seções e produtos: `width={800} height={533}`
 *      • Miniaturas da vitrine/tabela: `width={60} height={60}` carregando a versão
 *        compacta (`-thumb.webp` 120x120 ~1 a 2 KiB), evitando baixar a imagem de
 *        800x533 para um espaço de 60x60.
 *      • Foto do autor no topo: `width={32} height={32}`, com arquivo fonte redimensionado
 *        para no máximo 128x128 px (~3 KiB), nunca carregando arquivos gigantes.
 *    - Em fotos de produtos com fundo branco, use `object-contain mix-blend-multiply`.
 *    - Exclusivamente formato `.webp` (nunca `.png` ou `.jpg` em produção).
 *
 * 5. HIERARQUIA SEMÂNTICA E PALETA OFICIAL (ACESSIBILIDADE WCAG AAA — PROIBIDO USAR VERDE/AZUL COMO COR TEMA):
 *    - ⚠️ REGRA CRÍTICA DE IDENTIDADE VISUAL: O design oficial do Mestre das Ferramentas utiliza EXCLUSIVAMENTE a paleta AMARELO OURO (`#FFD700`, `#e6c200`, `#854d0e`, `#713f12`, `bg-yellow-50`, `bg-yellow-100`) combinada com fundo escuro `#1a1a1a` e fundo claro `#ffffff` / `bg-gray-50`.
 *      JAMAIS use verde (`#16A34A`) em badges do Hero, títulos H1, bordas de seção, avatares ou links de autor, e JAMAIS use azul (`#0056b3`) em links internos! Sempre consulte outro artigo do site para manter 100% de consistência visual.
 *    - Apenas UM `<h1>` por página (dentro do Hero).
 *    - Respeite a ordem estrita de níveis: `<h1>` -> `<h2>` -> `<h3>` -> `<h4>`.
 *    - REGRAS OBRIGATÓRIAS DE CONTRASTE E CORES PARA ARTIGOS COMERCIAIS (APROVAÇÃO TOTAL NO AXE / LIGHTHOUSE):
 *      • Botões de Ação com Texto Escuro: SEMPRE `bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a]` (contraste 12.4:1 — Aprovado WCAG AAA).
 *        ⚠️ NUNCA use texto branco (`text-white`) sobre fundo `#FFD700`: gera contraste baixíssimo (~1.4:1) e FALHA na regra `color-contrast` do Axe/Lighthouse.
 *      • Textos de Destaque e Links em Fundo Claro (#FFFFFF, #F9FAFB, #FEFCE8): SEMPRE use `text-[#854d0e]` ou `text-[#713f12]` (Âmbar/Ouro Escuro, contraste > 6.5:1 AA/AAA). NUNCA use `text-[#FFD700]` sobre fundo claro.
 *      • Textos Amarelos em Fundo Escuro (#1a1a1a, #111827, bg-slate-900): use `text-[#FFD700]` (contraste 12.4:1 WCAG AAA).
 *      • Fundo de Badges e Selos de Destaque: `bg-yellow-100` (ou `bg-[#FFD700]/25`) com borda `border-[#FFD700]/50` e texto em `text-[#713f12]`.
 *      • Badges Numéricos (Passos de Guias ou FAQ): `bg-[#FFD700] text-[#1a1a1a]` (contraste > 12:1).
 *      • Botões Selecionados / Ativos no Simulador: use `bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]`.
 *      • Banners, Popups e CookieConsent: todos os botões de ação e submissão devem usar `bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a]`.
 *    - Acessibilidade de Avatares (Evitar Alt Redundante):
 *      • Quando a foto do autor estiver dentro de um link que já possui o nome textual do autor
 *        (ex: `<a href="/author/..."><img ... /> Severino Torquato</a>`), a tag `<img>`
 *        DEVE conter `alt="" aria-hidden="true"`. Isso impede que leitores de tela leiam
 *        o nome do autor duas vezes consecutivas (regra `image-redundant-alt` do Lighthouse).
 *    - Links de afiliado sempre com `target="_blank" rel="noopener noreferrer sponsored nofollow"`.
 *
 * 6. TEXTO CORRIDO LIMPO E ESPAÇAMENTO OBRIGATÓRIO ENTRE PARÁGRAFOS:
 *    - NÃO use frases, termos técnicos, nomes de produtos ou palavras em negrito
 *      (<strong> ou <b>) no meio do texto corrido dos parágrafos.
 *    - O texto corrido deve ser 100% limpo, leve e natural de ler, evitando poluição visual.
 *    - O negrito fica reservado exclusivamente aos elementos estruturais:
 *      títulos (h1, h2, h3, h4), cabeçalhos de tabelas (th), botões, badges e rótulos de Prós/Contras.
 *    - ESPAÇAMENTO ENTRE PARÁGRAFOS (REGRA CRUCIAL):
 *      • A cada ponto final (.), DEVE haver uma quebra de parágrafo (<p>...</p>).
 *      • Todo parágrafo DEVE ter margem inferior visível e espaçamento confortável:
 *        use sempre classes como `mb-5 leading-relaxed text-base sm:text-lg` (ou no mínimo `mb-4 leading-relaxed`).
 *      • ⚠️ NUNCA use `m-0` em parágrafos de texto corrido ou análises de produtos,
 *        pois a classe `m-0` anula o margin-bottom e deixa os parágrafos colados uns nos outros!
 *
 * 7. BOTÕES DE PREÇO E CARDS DE OFERTA DURANTE O ARTIGO (`AffiliateCard.tsx`):
 *    - Durante o artigo, em CADA bloco de análise individual de produto, é OBRIGATÓRIO
 *      utilizar o componente oficial `<AffiliateCard id="[id-do-produto]" />`
 *      (importado de `src/components/AffiliateCard.tsx`).
 *    - O `<AffiliateCard />` já renderiza o card padronizado com borda `#FFD700`,
 *      sombra suave, ícone de carrinho de compras e o botão de alta conversão
 *      `"CLIQUE AQUI PARA VER O PREÇO"` com link seguro de afiliado.
 *    - Os botões compactos com texto simples `"Ver Preço"` ficam restritos
 *      exclusivamente à Vitrine/Tabela Resumo do início e aos cards do Banner de Cross-Sell.
 *
 * 8. VITRINE / TABELA RESUMO DO INÍCIO (REGRA CRÍTICA MOBILE — PROIBIDO SCROLL LATERAL):
 *    - A vitrine no topo do artigo NUNCA deve forçar o usuário de celular a rolar
 *      para o lado para enxergar o botão `"Ver Preço"`.
 *    - Para isso, no mobile (`< 640px`), APENAS 3 COLUNAS podem ficar visíveis:
 *      1. Coluna `Foto` (`w-[70px] sm:w-[90px]`, miniatura `45x45` no mobile e `60x60` no desktop).
 *      2. Coluna `Modelo / Opção` (`text-left`), contendo o link do modelo + o perfil/resumo
 *         empilhado embaixo com `md:hidden` + a nota empilhada embaixo com `sm:hidden`.
 *      3. Coluna `Ação` (`w-[100px] sm:w-[150px]`), contendo o botão `"Ver Preço"` visível na mesma tela.
 *    - As colunas extras de `"Perfil Indicado"` (`hidden md:table-cell`) e `"Nota"` (`hidden sm:table-cell`)
 *      DEVEM obrigatoriamente ter `hidden` no mobile! JAMAIS crie colunas extras sem `hidden md:table-cell`.
 *    - Estrutura JSX exata obrigatória para a Vitrine de TODOS os artigos comerciais:
 *      ```tsx
 *      <div className="mb-16 max-w-[850px] mx-auto bg-white p-3 rounded-2xl sm:p-6 border border-gray-200 shadow-sm">
 *        <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
 *          Resumo Rápido: Melhores Opções Analisadas
 *        </h2>
 *        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
 *          <table className="w-full border-collapse">
 *            <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold border-b border-gray-200">
 *              <tr>
 *                <th className="p-3 text-center w-[70px] sm:w-[90px]">Foto</th>
 *                <th className="p-3 text-left">Modelo / Opção</th>
 *                <th className="p-3 text-left hidden md:table-cell">Perfil Indicado</th>
 *                <th className="p-3 text-center hidden sm:table-cell">Nota</th>
 *                <th className="p-3 text-center w-[100px] sm:w-[150px]">Ação</th>
 *              </tr>
 *            </thead>
 *            <tbody>
 *              {items.map((item) => {
 *                const prod = products[item.productId];
 *                const displayName = prod?.name || item.shortName;
 *                const affiliateUrl = prod?.link || '#';
 *                return (
 *                  <tr key={item.id} className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50/80 transition-colors">
 *                    <td className="p-2 align-middle text-center">
 *                      <div className="w-[45px] h-[45px] sm:w-[60px] sm:h-[60px] border border-gray-200 rounded flex items-center justify-center p-0.5 bg-white mx-auto">
 *                        <img src={item.thumbImage} alt={displayName} title={displayName} width={60} height={60} className="max-w-full max-h-full block object-contain mix-blend-multiply" loading="lazy" />
 *                      </div>
 *                    </td>
 *                    <td className="p-2 align-middle">
 *                      <a href={`#${item.id}`} className="text-sm sm:text-base font-bold text-[#1a1a1a] hover:text-[#854d0e] hover:underline leading-tight block">
 *                        {item.shortName}
 *                      </a>
 *                      <div className="text-[11px] text-gray-600 mt-1 md:hidden">{item.category}</div>
 *                      <div className="text-[11px] font-bold text-[#854d0e] mt-0.5 sm:hidden">Nota: {item.score} / 10</div>
 *                    </td>
 *                    <td className="p-2 align-middle text-gray-600 text-xs sm:text-sm hidden md:table-cell">{item.category}</td>
 *                    <td className="p-2 align-middle text-center hidden sm:table-cell">
 *                      <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap">
 *                        {item.score} / 10
 *                      </span>
 *                    </td>
 *                    <td className="p-2 align-middle text-center">
 *                      <a href={affiliateUrl} target="_blank" rel="noopener noreferrer sponsored nofollow" className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] font-bold no-underline text-xs py-2 px-3 rounded-lg whitespace-nowrap inline-block transition-all sm:py-2.5 sm:px-5 shadow-sm active:scale-95">
 *                        Ver Preço
 *                      </a>
 *                    </td>
 *                  </tr>
 *                );
 *              })}
 *            </tbody>
 *          </table>
 *        </div>
 *      </div>
 *      ```
 *
 * 9. REDAÇÃO HUMANA, INFORMATION GAIN, ANTI-STUFFING E ZERO VÍDEOS (INDEXAÇÃO NO GOOGLE):
 *    - INTRODUÇÃO DIRETA DE OFICINA / OBRA (PROIBIDO CLICHÊS DE IA):
 *      • JAMAIS comece artigos com frases genéricas e robóticas como "gerar frustração e atrasos na obra",
 *        "projetos impecáveis", "quem nunca passou pela frustração...", "no mundo atual" ou "este guia definitivo".
 *      • Vá direto ao ponto na primeira frase como um técnico/marceneiro experiente falando na bancada
 *        (citando o problema real, o critério técnico decisivo ou a medida/causa prática).
 *    - GANHO REAL DE INFORMAÇÃO (INFORMATION GAIN):
 *      • Todo artigo comercial DEVE entregar utilidade prática original que concorrentes genéricos não entregam:
 *        tabelas comparativas de especificações reais (torque em Nm, voltagem/Ah, RPM, IPM, mandril 3/8" vs 1/2"),
 *        quadros "Quando Vale a Pena vs. Quando Evitar", critérios mecânicos de bancada e dicas reais de oficina.
 *    - ZERO KEYWORD STUFFING E REGRA DO ANO (ANO APENAS NO TÍTULO QUANDO NECESSÁRIO):
 *      • ⚠️ REGRA OBRIGATÓRIA DE H1 E TITLE ÚNICOS (SEMPRE REESCREVER O H1 DO RASCUNHO):
 *        Sempre crie um Título Principal (`<h1>`, `<title>` da página Astro e `title` do card em `src/data/articles.ts`)
 *        100% original e diferente do H1 enviado no rascunho (mantendo a palavra-chave principal de SEO), pois o H1 do rascunho
 *        muitas vezes vem idêntico ao título de algum concorrente. (Esta regra aplica-se apenas ao título H1/title, não ao
 *        aproveitamento informativo da introdução e do corpo do rascunho).
 *      • NUNCA empilhe variações exatas da mesma palavra-chave entre parênteses na introdução
 *        nem crie caixas de "Navegação Rápida" ou H2s repetindo a mesma palavra-chave 5 ou 6 vezes.
 *      • O ano atual (ex.: "em 2026") PODE ser colocado no Título Principal (H1 / title), se necessário,
 *        mas NÃO deve ser espalhado em outras partes do artigo (subtítulos H2/H3, parágrafos do texto ou
 *        resumo/excerpt do card em `src/data/articles.ts`) para não precisar caçar e editar
 *        dezenas de trechos no meio do texto na virada do ano.
 *      • Use linguagem natural, sinônimos técnicos e títulos de seções variados.
 *    - ZERO REPETIÇÃO DE BLOCOS INTERNOS E ANTI-CANIBALIZAÇÃO ENTRE ARTIGOS:
 *      • NÃO repita o mesmo bloco/passo a passo várias vezes dentro do artigo só mudando o nome da marca/modelo;
 *        em vez disso, crie UMA tabela comparativa de particularidades por marca/modelo.
 *      • NÃO reescreva tutoriais longos que já possuem artigo dedicado no site (ex.: destravar mandril,
 *        afiar brocas, escolher bit certo, furar concreto ou azulejo). Faça um resumo breve e envie link interno!
 *      • NÃO crie páginas novas que canibalizem uma página pilar já indexada que cobre o mesmo assunto.
 *    - ZERO VÍDEOS EMBUTIDOS (PAGESPEED 100):
 *      • ⚠️ NUNCA incorpore `<video>` nem iframes do YouTube diretamente nas páginas do site para não
 *        derrubar a nota 100 do Google PageSpeed / LCP / TBT.
 *
 * 10. PROTOCOLO OBRIGATÓRIO DE LINKAGEM INTERNA CONTEXTUAL (SOMENTE ENTRE ARTIGOS — SEM ALTERAR A HOME):
 *    - ⚠️ PROIBIDO CRIAR LINK INTERNO PARA PÁGINA QUE NÃO EXISTE (ZERO ERRO 404):
 *      • ANTES de inserir qualquer `<a href="/...">`, o assistente/IA DEVE ler integralmente o arquivo `src/data/articles.ts` informado no Questionário e conferir `src/pages/`
 *        para validar a lista exata de URLs que realmente existem naquela categoria.
 *      • JAMAIS invente, deduza ou chute slugs de artigos que ainda não foram publicados,
 *        pois isso gera erro 404 para o usuário e penaliza o rastreamento do Google. Todo `href` interno DEVE corresponder a um arquivo `.astro` real em `src/pages/`.
 *    - PASSO A — LINKS SAINDO DO ARTIGO NOVO (OBRIGATÓRIO 2 A 5 LINKS NATURAIS NO TEXTO):
 *      • Identifique palavras, expressões ou dúvidas que JÁ aparecem naturalmente dentro das frases do artigo
 *        (ex.: "mandril", "torque", "brocas para ferro", "bits para parafusadeira", "diferença entre parafusadeira e furadeira", "12V ou 18V")
 *        e transforme essas palavras exatas em links internos `<a href="/slug-existente/">` com classe
 *        `text-[#854d0e] font-semibold hover:underline` (ou `text-[#713f12] font-semibold hover:underline`).
 *      • Os links devem ser 100% naturais dentro do parágrafo — nunca empilhe listas artificiais de links soltos.
 *    - PASSO B — LINKS APONTANDO PARA O ARTIGO NOVO (PÁGINAS FORTES COMO "PUXADORAS"):
 *      • Sempre que criar um artigo novo, procure 1 a 2 artigos já existentes (especialmente páginas pilares
 *        já indexadas como `/melhor-parafusadeira/`, `/melhor-furadeira/`, `/melhor-furadeira-e-parafusadeira/`,
 *        `/melhor-jogo-de-brocas/` ou guias do mesmo cluster) que já mencionam aquele tema no texto e adicione um link interno contextual
 *        dentro da frase apontando para a nova URL. Nenhum artigo pode ficar órfão (0 links internos recebidos).
 *      • ⚠️ NÃO adicione seções extras de links na `HomeContent.tsx` — a Home mantém apenas os 6 cards de "Nossos Artigos".
 *
 * 11. CHECKLIST TÉCNICO ON-PAGE, IMAGENS E INTEGRIDADE DO FECHAMENTO (PRÉ-PUBLICAÇÃO):
 *    - SLUG, TITLE TAG, META DESCRIPTION E CANONICAL (`src/pages/[slug].astro`):
 *      • Slug limpo, em minúsculas, sem acentos, direto ao tema e sem duplicar URL existente.
 *      • `<title>` único com palavra-chave principal + `| Mestre das Ferramentas`, claro e sem empilhamento de termos.
 *      • `<meta name="description">` única (135 a 160 caracteres) com ganho prático claro, sem repetir palavras.
 *      • Canonical configurado automaticamente pelo `Layout.astro` (`https://mestredasferramentas.com.br/[slug]/`).
 *    - IMAGENS WEBP COMPRIMIDAS + ALT DESCRITIVO:
 *      • Todas as imagens devem estar em formato `.webp` comprimido em `public/images/blog/` com `width` e `height`
 *        explícitos (padrão `800x533` nas fotos editoriais e `120x120` nas thumbs).
 *      • Todo `<img>` informativo DEVE ter `alt` descritivo e fiel à cena real (sem keyword stuffing);
 *        somente avatares decorativos repetidos podem usar `alt=""` com `aria-hidden="true"`.
 *    - FINAL COMPLETO E SEM CORTES (E-E-A-T):
 *      • Todo artigo DEVE encerrar de forma limpa, sem frases truncadas, contendo obrigatoriamente:
 *        (1) Bloco de Perguntas Frequentes (FAQ curto e direto com 3 a 6 dúvidas reais em acordeão),
 *        (2) Conclusão/Veredito de Compra e/ou Dica Prática de Oficina, e
 *        (3) Assinatura/Avatar do Autor com link para `/author/[slug-do-autor]/`.
 *
 *
 * ----------------------------------------------------------------------------
 * PARTE 2: ANATOMIA COMPLETA DO ARTIGO (DO TOPO AO FIM — FERRAMENTAS E OFICINA)
 * ----------------------------------------------------------------------------
 *
 * 1. HERO (CABEÇALHO ESCURO):
 *    - Imagem principal ao fundo desfocada com gradiente escuro `#1a1a1a`.
 *    - Título `<h1>` centralizado: primeira linha em branco e gancho principal
 *      destacado em `<span className="text-[#FFD700]">`.
 *    - Assinatura do autor: `"Por"` + link para `/author/[slug-do-autor]/` com avatar circular (`32x32` com borda `#FFD700`) + `[Nome do Autor]`.
 *
 * 2. INTRODUÇÃO CURTA (ABERTURA):
 *    - 2 a 5 parágrafos curtos (1 a 3 linhas cada, quebrando a cada ponto final)
 *      apresentando a dor real (parafuso espanado, bateria morrendo, furo torto, mandril patinando) e a solução do guia.
 *
 * 3. SIMULADOR RÁPIDO DE ENGAJAMENTO / ESCOLHA (INTERATIVO):
 *    - Card escuro (`from-[#1a1a1a] to-gray-900`) posicionado logo no início.
 *    - Pergunta direta adaptada ao tema (ex.: tipo de material, uso profissional vs hobby, frequência de uso).
 *    - Botões interativos de 1 clique direcionando via âncora (`#item-1...`) ao produto ideal.
 *
 * 4. VITRINE / TABELA RESUMO DE PRODUTOS (OBRIGATÓRIO PADRÃO MOBILE SEM SCROLL LATERAL):
 *    - Tabela comparativa idêntica ao `MelhorParafusadeira.tsx`: no mobile, DEVE exibir
 *      a Foto (`w-[70px]`, caixa `45x45`), o Texto (Nome + Perfil empilhado com `md:hidden` + Nota empilhada com `sm:hidden`)
 *      e o botão `"Ver Preço"` (`w-[100px]`, `#FFD700` com texto `#1a1a1a`) na MESMA tela, sem precisar rolar para o lado!
 *    - As colunas separadas de `"Perfil Indicado"` (`hidden md:table-cell`) e `"Nota"` (`hidden sm:table-cell`)
 *      só aparecem como colunas próprias em telas maiores (`sm`/`md`).
 *
 * 5. SEÇÕES DE CONTEÚDO E ANÁLISES DE PRODUTOS (`<h2>` e `<h3>`):
 *    - Seções informativas (`<h2>` e `<h3>`): conceitos técnicos (torque em Nm, motor brushless, voltagem 12V/18V/20V, impacto em concreto, mandril 3/8" vs 1/2").
 *    - Blocos de Produtos (`<section id="[id]" className="scroll-mt-24">`):
 *      a) Título `<h2>` ou `<h3>` com borda lateral amarela (`border-l-4 border-[#FFD700] pl-4`).
 *         Regra: usar o nome exato do arquivo de imagem do produto (sem extensão).
 *      b) Imagem do produto (`800x533`) posicionada LOGO ABAIXO do título `H2`/`H3`.
 *      c) Texto descritivo analítico (1 frase por parágrafo, máx. 3 linhas).
 *      d) Ficha técnica enxuta em tabela.
 *      e) Componente `<AffiliateCard id="[id-do-produto]" />` centralizado.
 *      f) Grid duplo de **Prós** (verde) e **Contras** (vermelho).
 *      g) Tabela de Critérios Avaliados com Notas Individuais.
 *
 * 6. BANNERS DE MEIO DE ARTIGO (`<BunnerDoMeio />`):
 *    - Posicionados em pontos estratégicos de leitura (após o 3º item e antes do FAQ).
 *
 * 7. BANNER DE CROSS-SELL (ACESSÓRIOS E COMPLEMENTOS):
 *    - Posicionado LOGO DEPOIS que terminar a lista de produtos principais.
 *    - Exibe 2 a 3 itens complementares (jogo de brocas, kit de bits, maleta de titânio, óculos de proteção).
 *
 * 8. COMPARATIVOS DIRETOS, GUIA DE COMPRA E DICAS PRÁTICAS:
 *    - Comparativos (ex.: Bosch vs DeWalt, 12V vs 18V, Brushless vs Escovas de Carvão).
 *    - **Box de Destaque "Dica do Especialista"** (`bg-yellow-50 border-l-4 border-[#FFD700] text-gray-800`).
 *    - **Seção "Melhores Marcas" (`<h2>` de Autoridade Tópica)**:
 *      Todo artigo comparativo comercial deve conter uma seção `<h2>Melhores Marcas de [Categoria]</h2>` antes das recomendações finais, analisando os diferenciais de cada montadora avaliada (ex.: Bosch, DeWalt, Makita, Vonder, WAP, Black+Decker, Einhell). Cada marca deve ser apresentada em um card `bg-white p-6 rounded-2xl border border-gray-200 shadow-sm` com `<h3>` em `text-[#854d0e]` e texto em parágrafos de 1 frase limpos (sem negrito).
 *
 * 9. PERGUNTAS FREQUENTES (FAQ EM ACORDEÃO EXPANSÍVEL):
 *    - Perguntas reais buscadas no Google com respostas diretas e escaneáveis.
 *
 * 10. CONCLUSÃO DE ALTO IMPACTO:
 *     - Seção final escura (`bg-[#1a1a1a] text-white`) com título em amarelo (`#FFD700`), resumindo o veredito final.
 *
 * ============================================================================
 * PARTE 3: TEMPLATE DE PROMPT GENÉRICO (COPIE E PREENCHA PARA NOVOS ARTIGOS)
 * ============================================================================
 *
 * 1. Arquivos de Configuração
 * - articles.ts (OBRIGATÓRIO): Insira o card deste novo artigo
 *   no array `articles` em `src/data/articles.ts`
 *   com a URL `/[slug-do-artigo]/`, imagem `/images/blog/[slug-do-artigo].webp` e resumo.
 *   Isso garante que o artigo apareça na página `/blog/`, na Home (`/`)
 *   e na busca (`/search/`). No componente do artigo, a assinatura do autor
 *   logo abaixo do H1 deve linkar para `/author/[slug-do-autor]/` com a foto e
 *   o nome correspondentes.
 * - products.ts / productsmartele.ts: Crie/verifique os IDs no arquivo `src/data/products.ts` (ou `src/data/productsmartele.ts`)
 *   para todos os modelos citados com oferta, adicione os links de afiliado correspondentes
 *   e referencie as imagens dos produtos.
 * - Imagem Principal: Crie/prepare a imagem principal do artigo em 800x533 com tema
 *   relacionado ao assunto. Salve em `/public/images/blog/` e referencie no Hero.
 *
 * 2. Imagens e Otimização Automática
 * - Dimensões obrigatórias: `800 x 533` pixels (exceto ícones SVG, avatares e miniaturas 60x60).
 * - Pipeline: Salve em `.png` ou `.jpg`, rode `npm run optimize-images` no terminal e use `.webp`.
 *
 * 3. Estrutura e Performance (PageSpeed 100)
 * - Página `.astro` usando `<Layout title={title} description={description}><Componente client:idle /></Layout>`.
 * - Ícones SVG leves inline no topo do `.tsx`.
 * - Imagem Hero com `fetchPriority="high"`, sem `loading="lazy"`, e imagens abaixo com `loading="lazy"`.
 *
 * 4. Regra Absoluta de Formatação de Texto
 * - A cada ponto final (`.`), DEVE haver uma quebra de parágrafo (`<p>...</p>`).
 * - Cada parágrafo deve ter no MÍNIMO 1 linha e no MÁXIMO 3 linhas.
 * - Subtítulos dos produtos: nome exato do arquivo de imagem sem extensão.
 *
 * 5. Regras Obrigatórias de Cores e Contraste em Botões e Textos Comerciais
 * - NUNCA use texto branco (`text-white`) em botões com fundo `#FFD700`. Use SEMPRE `bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a]`.
 * - Em fundos brancos/claros, textos de destaque e links DEVEM ser `text-[#854d0e]` ou `text-[#713f12]` para garantir contraste WCAG AA/AAA superior a 6:1.
 * - Botões ativos/selecionados do simulador devem usar `bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]`.
 * ============================================================================
 */

import React, { useState } from 'react';
import { AffiliateCard } from './AffiliateCard';
import { products } from '../data/products';
import { BunnerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

// Itens complementares de Cross-Sell mapeados diretamente do banco de dados do projeto
const crossSellProducts = {
  "kit-brocas-bits": {
    name: "Kit Maleta Titânio 103 Peças Bosch",
    link: products["bosch-kit-maleta-titanio-103-pecas"]?.link || "https://meli.la/2enDio3",
    image: "/images/blog/1/kit brocas de titanio.webp"
  },
  "jogo-bits-25": {
    name: "Jogo de Bits Mini X-Line 25 Peças Bosch",
    link: products["BOSCH Kit de Pontas para Parafusar Mini X-Line com 25 Peças ｜ 2 607 017 400"]?.link || "#",
    image: "/images/blog/melhor-furadeira/EDA-Bits-Para-Furadeira-Cromo-Vanadio-Com-31-Pecas-Eda.webp"
  },
  "kit-epi": {
    name: "Óculos de Proteção Antiembaçante",
    link: products["Óculos de proteção"]?.link || "https://meli.la/1XUZWGd",
    image: "/images/blog/1/Kit de Acessórios.webp"
  }
};

// Ícones SVG Inline Leves (Zero bloat de JS, acessibilidade e PageSpeed 100)
const Check = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);
const X = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);
const ArrowRight = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);
const ChevronDown = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
);
const ChevronUp = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="18 15 12 9 6 15"></polyline>
  </svg>
);
const Sparkles = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"></path>
    <path d="M20 3v4"></path>
    <path d="M22 5h-4"></path>
    <path d="M4 17v2"></path>
    <path d="M5 18H3"></path>
  </svg>
);
const HelpCircle = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10"></circle>
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
  </svg>
);
const ShoppingBag = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <path d="M16 10a4 4 0 0 1-8 0"></path>
  </svg>
);
const Wrench = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
  </svg>
);

interface GenericShowcaseItem {
  id: string;
  anchorId: string;
  shortName: string;
  category: string;
  score: string;
  thumbSrc: string;
}

export const GuiaPadraoArtigo: React.FC = () => {
  // Estado do Simulador Rápido de Engajamento
  const [quizProfile, setQuizProfile] = useState<'perfilA' | 'perfilB' | null>(null);

  // Estado do FAQ Expansível
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  // Configuração da Vitrine Resumo de Produtos (Exemplo com IDs reais de src/data/products.ts)
  const showcaseItems: GenericShowcaseItem[] = [
    {
      id: "parafusadeira-bosch-gsb-185-li",
      anchorId: "item-1-destaque-principal",
      shortName: "Bosch GSB 185-LI (Melhor Escolha Geral)",
      category: "Obra / Uso Profissional",
      score: "9.8 / 10",
      thumbSrc: "/images/blog/melhor-parafusadeira/Bosch GSB 185-LI e Kit 300 Pecas-thumb.webp"
    },
    {
      id: "parafusadeira-wap-bpf-12k3",
      anchorId: "item-2-custo-beneficio",
      shortName: "WAP BPF 12K3 (Melhor Custo-Benefício)",
      category: "Reparos / Uso Doméstico",
      score: "9.1 / 10",
      thumbSrc: "/images/blog/melhor-parafusadeira/Parafusadeira WAP BPF 12K3-thumb.webp"
    }
  ];

  // Dados do FAQ
  const faqData: { question: string; answer: React.ReactNode[] }[] = [
    {
      question: "Qual é a melhor opção para quem precisa furar concreto e montar móveis?",
      answer: [
        "Para furar parede de alvenaria ou concreto sem forçar o motor, o ideal é escolher uma parafusadeira e furadeira 18V ou 20V com função impacto.",
        "Modelos sem impacto funcionam muito bem em madeira e MDF, mas travam e superaquecem ao tentar vencer tijolo maciço ou vigas.",
        <>
          Se você ainda tem dúvida entre os tipos de máquina, confira nosso guia sobre <a href="/qual-a-diferenca-entre-parafusadeira-e-furadeira/" className="text-[#854d0e] hover:underline font-semibold">qual a diferença entre parafusadeira e furadeira</a>.
        </>
      ]
    },
    {
      question: "Como saber se a ferramenta tem boa durabilidade e peças fáceis de achar?",
      answer: [
        "Prefira marcas com rede autorizada consolidada no país, baterias intercambiáveis de íon-lítio e carcaça bem encaixada.",
        "Também avalie se o mandril é metálico de aperto rápido e se o motor possui tecnologia brushless para menor desgaste."
      ]
    },
    {
      question: "Vale a pena comprar uma máquina profissional logo de início?",
      answer: [
        "Se você trabalha com marcenaria, instalações elétricas ou reformas frequentes, sim, um equipamento de 18V entrega mais torque e economiza horas de serviço.",
        "Já para montar móveis ocasionais ou apertar dobradiças em casa, um modelo leve de 12V resolve com muito mais conforto e preço menor."
      ]
    }
  ];

  return (
    <div className="font-sans bg-gray-50 text-[#1a1a1a]">
      {/* =====================================================================
          1. HERO SECTION (LCP Otimizado + Título H1 + Assinatura do Autor)
          ===================================================================== */}
      <div className="relative bg-[#1a1a1a] text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            fetchPriority="high"
            src="/images/blog/melhor-parafusadeira/melhor-parafusadeira.webp"
            alt="Descrição visual clara do tema central do artigo para SEO"
            title="Título descritivo da imagem principal do artigo"
            width={800}
            height={533}
            className="w-full h-full object-cover opacity-20 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 via-[#1a1a1a]/95 to-[#1a1a1a]"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Único H1 da página: Parte principal em branco + Gancho na cor tema (#FFD700) */}
          <h1 className="text-3xl md:text-5xl font-black mb-6 leading-tight text-white tracking-tight">
            Título Principal do Artigo com Palavra-Chave: <br />
            <span className="text-[#FFD700]">Subtítulo ou Gancho de Destaque?</span>
          </h1>

          {/* Assinatura do Autor logo abaixo do H1 */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-gray-300 text-sm md:text-base">
            <div className="flex items-center gap-2">
              <span>Por</span>
              <a
                href="/author/severino-torquato/"
                className="flex items-center gap-2 hover:text-[#FFD700] transition-colors font-semibold group"
              >
                <img
                  src="/images/autores/severino-torquato-small.webp"
                  alt=""
                  aria-hidden="true"
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full border-2 border-[#FFD700] group-hover:scale-110 transition-transform object-cover"
                />
                Severino Torquato
              </a>
              <span className="text-gray-500">•</span>
              <span className="text-gray-400 text-xs sm:text-sm">Técnico em Manutenção</span>
            </div>
          </div>
        </div>
      </div>

      {/* Container Central de Leitura Confortável */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <ExitIntentPopup />

        {/* ===================================================================
            2. INTRODUÇÃO CURTA (Regra: 1 ponto final = 1 parágrafo de 1-3 linhas)
            =================================================================== */}
        <div className="space-y-4 prose prose-lg max-w-none text-gray-700 mb-10">
          <p>
            Escolher a ferramenta elétrica certa evita gastos com consertos frequentes e impede que você passe aperto no meio de uma instalação.
          </p>
          <p>
            Com tantas variações de torque em Nm, voltagem da bateria e tamanho de mandril no mercado, entender o que realmente funciona na bancada é indispensável antes de comprar.
          </p>
          <p>
            Neste guia completo, avaliamos as especificações reais de cada modelo, testamos os pontos fortes na prática e mostramos qual alternativa vale mais a pena para a sua rotina.
          </p>
        </div>

        {/* ===================================================================
            3. SIMULADOR RÁPIDO DE ENGAJAMENTO / ESCOLHA (1 Clique)
            =================================================================== */}
        <div className="my-8 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
          <div className="flex items-center gap-3 mb-4">
            <HelpCircle className="text-[#FFD700] w-6 h-6 animate-pulse shrink-0" />
            <h2 className="text-xl font-bold">Simulador Rápido: Qual ferramenta é ideal para o seu projeto?</h2>
          </div>
          <p className="text-gray-300 text-sm mb-4">
            Selecione abaixo a sua demanda principal para ver a recomendação direta:
          </p>

          <div className="grid sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setQuizProfile('perfilA')}
              className={`py-3 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center ${
                quizProfile === 'perfilA'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Uso Profissional / Obra e Concreto</span>
              <ArrowRight size={18} />
            </button>

            <button
              type="button"
              onClick={() => setQuizProfile('perfilB')}
              className={`py-3 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center ${
                quizProfile === 'perfilB'
                  ? 'bg-[#FFD700] text-[#1a1a1a] border-[#FFD700]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#FFD700]'
              }`}
            >
              <span>Uso Doméstico / Montagem de Móveis</span>
              <ArrowRight size={18} />
            </button>
          </div>

          {quizProfile && (
            <div className="mt-6 p-4 bg-gray-800/80 border border-gray-700 rounded-xl">
              {quizProfile === 'perfilA' ? (
                <p className="text-sm leading-relaxed text-gray-200">
                  🎯 Recomendação Direta: Dê prioridade a máquinas 18V ou 20V sem escovas de carvão, como o{' '}
                  <a href="#item-1-destaque-principal" className="text-[#FFD700] underline font-bold">
                    Modelo 1
                  </a>
                  , que entrega alto torque para furar madeira maciça e alvenaria sem perder fôlego.
                </p>
              ) : (
                <p className="text-sm leading-relaxed text-gray-200">
                  🎯 Recomendação Direta: O{' '}
                  <a href="#item-2-custo-beneficio" className="text-[#FFD700] underline font-bold">
                    Modelo 2
                  </a>{' '}
                  é a opção mais equilibrada, garantindo aperto firme em MDF e pequenos reparos sem pesar no orçamento.
                </p>
              )}
            </div>
          )}
        </div>

        {/* ===================================================================
            4. VITRINE MISTA COM TABELA RESUMO (Responsiva Mobile & Desktop)
            =================================================================== */}
        <div className="mb-16 max-w-[850px] mx-auto bg-white p-3 rounded-2xl sm:p-6 border border-gray-200 shadow-sm">
          <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
            Resumo Rápido: Melhores Opções Analisadas Neste Guia
          </h2>

          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
            <table className="w-full border-collapse">
              <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold border-b border-gray-200">
                <tr>
                  <th className="p-3 text-center w-[70px] sm:w-[90px]">Foto</th>
                  <th className="p-3 text-left">Modelo / Opção</th>
                  <th className="p-3 text-left hidden md:table-cell">Perfil Indicado</th>
                  <th className="p-3 text-center hidden sm:table-cell">Nota</th>
                  <th className="p-3 text-center w-[100px] sm:w-[150px]">Ação</th>
                </tr>
              </thead>
              <tbody>
                {showcaseItems.map((item) => {
                  const registeredProduct = products[item.id];
                  const displayName = registeredProduct?.name || item.shortName;
                  const affiliateUrl = registeredProduct?.link || '#';

                  return (
                    <tr key={item.id} className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50/80 transition-colors">
                      <td className="p-2 align-middle text-center">
                        <div className="w-[45px] h-[45px] sm:w-[60px] sm:h-[60px] border border-gray-200 rounded flex items-center justify-center p-0.5 bg-white mx-auto">
                          <img
                            src={item.thumbSrc}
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
                        <a href={`#${item.anchorId}`} className="text-sm sm:text-base font-bold text-[#1a1a1a] hover:text-[#854d0e] hover:underline leading-tight block">
                          {item.shortName}
                        </a>
                        <div className="text-[11px] text-gray-500 mt-1 md:hidden">
                          {item.category}
                        </div>
                        <div className="text-[11px] font-bold text-[#854d0e] mt-0.5 sm:hidden">
                          Nota: {item.score}
                        </div>
                      </td>
                      <td className="p-2 align-middle text-gray-600 text-xs sm:text-sm hidden md:table-cell">
                        {item.category}
                      </td>
                      <td className="p-2 align-middle text-center hidden sm:table-cell">
                        <span className="bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 text-xs font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap">
                          {item.score}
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
        </div>

        {/* ===================================================================
            5. SEÇÕES CONTEXTUAIS / TÉCNICAS DO ARTIGO (H2 + H3 + Imagem SEO)
            =================================================================== */}
        <section className="mb-14">
          <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6">
            O Que Avaliar Antes de Escolher a Ferramenta?
          </h2>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
            <p>
              Toda seção informativa deve esclarecer de forma direta o critério técnico que afeta o rendimento na oficina ou na obra.
            </p>
            <p>
              Mantenha o texto leve e escaneável: uma ideia central por frase e quebra de parágrafo a cada ponto final.
            </p>
          </div>

          {/* Imagem Contextual Otimizada (800x533 .webp) */}
          <div className="w-full flex justify-center my-8">
            <img
              src="/images/blog/1/imagem-contextual-da-secao.webp"
              alt="Marceneiro utilizando parafusadeira em bancada com precisão e segurança"
              title="Critérios de teste prático em materiais reais"
              width={800}
              height={533}
              className="rounded-2xl shadow-sm border border-gray-100 max-w-full h-auto"
              loading="lazy"
            />
          </div>

          <h3 className="text-2xl font-bold text-[#1a1a1a] mt-8 mb-4">
            Torque em Nm, Mandril e Função Impacto
          </h3>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
            <p>
              O mandril metálico de meia polegada suporta brocas mais grossas com muito menos folga do que modelos plásticos simples.
            </p>
            <p>
              Evite ativar a função impacto ao trabalhar em madeira maciça ou chapas finas de metal para não lascar a superfície nem entortar a ponta.
            </p>
          </div>
        </section>

        {/* ===================================================================
            6. ANÁLISE INDIVIDUAL DE PRODUTOS / MODELOS RECOMENDADOS
            =================================================================== */}
        <div className="space-y-16">
          <h2 className="text-3xl font-extrabold text-[#1a1a1a] border-b-4 border-[#FFD700] pb-2 mt-16 flex items-center gap-2">
            Análise Detalhada dos Modelos Selecionados
          </h2>

          {/* MODELO 1: DESTAQUE PRINCIPAL */}
          <section id="item-1-destaque-principal" className="scroll-mt-24 pt-4">
            {/* REGRA: Título usa o nome exato do arquivo de imagem sem extensão */}
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Bosch GSB 185-LI e Kit 300 Pecas
            </h3>

            {/* Imagem do produto logo abaixo do título */}
            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-parafusadeira/Bosch GSB 185-LI e Kit 300 Pecas.webp"
                alt="Bosch GSB 185-LI e Kit 300 Pecas para uso profissional e furação em concreto"
                title="Bosch GSB 185-LI e Kit 300 Pecas"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p>
                Este modelo é a melhor indicação para quem precisa enfrentar alvenaria e madeira densa sem perda de torque no aperto.
              </p>
              <p>
                Durante a nossa avaliação prática, o motor sem escovas de carvão manteve temperatura estável mesmo após longas sequências de parafusamento.
              </p>
              <p>
                O conjunto já vem completo na maleta, dispensando gastos extras iniciais com brocas avulsas ou pontas imantadas.
              </p>
            </div>

            {/* Ficha Técnica Rápida */}
            <div className="overflow-x-auto mt-6">
              <table className="min-w-full border-collapse bg-white rounded-lg shadow-sm border border-gray-200">
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <th className="px-4 py-3 bg-gray-50 text-left text-sm font-semibold text-gray-700">Tensão / Torque Máximo</th>
                    <td className="px-4 py-3 text-sm text-gray-600">18V / 50 Nm (Brushless)</td>
                  </tr>
                  <tr>
                    <th className="px-4 py-3 bg-gray-50 text-left text-sm font-semibold text-gray-700">Mandril / Capacidade</th>
                    <td className="px-4 py-3 text-sm text-gray-600">1/2 polegada (13 mm) de aperto rápido</td>
                  </tr>
                  <tr>
                    <th className="px-4 py-3 bg-gray-50 text-left text-sm font-semibold text-gray-700">Acessórios Inclusos</th>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      <Check className="text-green-600 inline mr-1" size={18} /> Maleta, bateria, carregador bivolt e kit de 300 acessórios
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Card Principal de Afiliado (Usando ID real de src/data/products.ts) */}
            <AffiliateCard id="parafusadeira-bosch-gsb-185-li" />

            {/* Prós e Contras */}
            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Excelente entrega de torque em madeira dura e alvenaria.</li>
                  <li>Motor brushless com maior vida útil e menor aquecimento.</li>
                  <li>Empunhadura ergonômica que reduz fadiga em montagens longas.</li>
                  <li>Kit completo pronto para uso imediato na obra.</li>
                </ul>
              </div>

              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Investimento inicial mais alto que modelos de entrada 12V.</li>
                  <li>Peso ligeiramente maior em trabalhos acima da cabeça.</li>
                </ul>
              </div>
            </div>

            {/* Tabela de Notas por Critério */}
            <div className="mt-8 overflow-x-auto rounded-xl border border-gray-200 bg-white">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Critério Avaliado</th>
                    <th className="px-4 py-3 text-center text-xs font-bold text-gray-500 uppercase tracking-wider w-[100px]">Nota</th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">O que percebemos no teste</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-sm text-gray-700">
                  <tr>
                    <td className="px-4 py-3 font-semibold">Força Bruta e Controle de Parafusamento</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.8 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Motor sem escovas com embreagem precisa que evita espanar cabeças de parafuso.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Ergonomia e Qualidade do Mandril</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.5 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Punho emborrachado equilibrado com mandril metálico firme sem folgas.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Custo-Benefício e Durabilidade</td>
                    <td className="px-4 py-3 text-center font-bold text-[#854d0e]">9.3 / 10</td>
                    <td className="px-4 py-3 text-gray-600">Construção robusta e assistência nacional ampla que justificam o valor.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Banner do Meio */}
          <BunnerDoMeio />

          {/* MODELO 2: CUSTO-BENEFÍCIO */}
          <section id="item-2-custo-beneficio" className="scroll-mt-24 pt-8 border-t border-gray-100">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#FFD700] pl-4">
              Parafusadeira WAP BPF 12K3
            </h3>

            <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <img
                src="/images/blog/melhor-parafusadeira/Parafusadeira WAP BPF 12K3.webp"
                alt="Parafusadeira WAP BPF 12K3 focada em manutenção residencial"
                title="Parafusadeira WAP BPF 12K3"
                width={800}
                height={533}
                className="max-h-80 object-contain mix-blend-multiply"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p>
                Esta segunda opção é perfeita para quem tem foco em montagem de móveis planejados leves e pequenos reparos domésticos.
              </p>
              <p>
                Seu grande destaque fica por conta do peso reduzido e da simplicidade de operação, facilitando o acesso dentro de armários e nichos estreitos.
              </p>
            </div>

            {/* Card Principal de Afiliado (Usando ID real de src/data/products.ts) */}
            <AffiliateCard id="parafusadeira-wap-bpf-12k3" />

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <Check size={20} className="text-green-700" /> Prós
                </h4>
                <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                  <li>Preço acessível para quem precisa resolver tarefas em casa.</li>
                  <li>Leve e fácil de manobrar em cantos apertados e gavetas.</li>
                </ul>
              </div>

              <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                  <X size={20} className="text-red-600" /> Contras
                </h4>
                <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                  <li>Não indicada para furação contínua em concreto estrutural.</li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        {/* ===================================================================
            7. BANNER DE CROSS-SELL (ACESSÓRIOS COMPLEMENTARES)
            (Omitir este bloco caso não haja itens complementares no artigo)
            =================================================================== */}
        <div className="my-16 p-8 bg-gray-50 border border-gray-200 rounded-2xl shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <ShoppingBag className="text-[#854d0e] w-7 h-7 shrink-0" />
            <h3 className="text-2xl font-bold text-[#1a1a1a]">
              Acessórios Recomendados para Completar Sua Caixa de Ferramentas
            </h3>
          </div>
          <p className="text-gray-600 mb-6 text-base">
            Para garantir furos limpos, parafusamento sem folgas e máxima segurança na bancada, vale a pena ter estes complementos no seu kit:
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Cross-Sell 1: Maleta de Brocas e Bits */}
            <div className="bg-white p-5 rounded-xl border border-gray-200 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <span className="text-xs font-bold bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 py-1 px-3 rounded-full uppercase tracking-wider mb-3 inline-block">
                  Essencial
                </span>
                <div className="h-44 w-full flex items-center justify-center p-3 mb-4 bg-gray-50 rounded-lg border border-gray-100 overflow-hidden">
                  <img
                    src={crossSellProducts["kit-brocas-bits"].image}
                    alt="Kit Maleta Titânio 103 Peças Bosch com brocas e bits"
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <h4 className="text-lg font-bold text-[#1a1a1a] mb-2">
                  Kit Maleta Titânio 103 Peças Bosch
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  Reúne brocas para madeira, metal e alvenaria junto com pontas variadas em uma maleta organizada para qualquer tarefa.
                </p>
              </div>
              <a
                href={crossSellProducts["kit-brocas-bits"].link}
                target="_blank"
                rel="noopener noreferrer sponsored nofollow"
                className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-center font-bold text-sm py-2.5 px-4 rounded-lg block mt-4 transition-all no-underline shadow-sm"
              >
                VER PREÇO
              </a>
            </div>

            {/* Cross-Sell 2: Jogo de Bits */}
            <div className="bg-white p-5 rounded-xl border border-gray-200 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <span className="text-xs font-bold bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 py-1 px-3 rounded-full uppercase tracking-wider mb-3 inline-block">
                  Precisão
                </span>
                <div className="h-44 w-full flex items-center justify-center p-3 mb-4 bg-gray-50 rounded-lg border border-gray-100 overflow-hidden">
                  <img
                    src={crossSellProducts["jogo-bits-25"].image}
                    alt="Jogo de Bits de Precisão para Parafusadeira"
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <h4 className="text-lg font-bold text-[#1a1a1a] mb-2">
                  Jogo de Bits Mini X-Line 25 Peças
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  Estojo compacto com pontas de aço resistente e suporte magnético para evitar que o parafuso escorregue durante o aperto.
                </p>
              </div>
              <a
                href={crossSellProducts["jogo-bits-25"].link}
                target="_blank"
                rel="noopener noreferrer sponsored nofollow"
                className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-center font-bold text-sm py-2.5 px-4 rounded-lg block mt-4 transition-all no-underline shadow-sm"
              >
                VER PREÇO
              </a>
            </div>

            {/* Cross-Sell 3: EPI */}
            <div className="bg-white p-5 rounded-xl border border-gray-200 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <span className="text-xs font-bold bg-yellow-100 text-[#713f12] border border-[#FFD700]/50 py-1 px-3 rounded-full uppercase tracking-wider mb-3 inline-block">
                  Segurança
                </span>
                <div className="h-44 w-full flex items-center justify-center p-3 mb-4 bg-gray-50 rounded-lg border border-gray-100 overflow-hidden">
                  <img
                    src={crossSellProducts["kit-epi"].image}
                    alt="Óculos de proteção para trabalhos com furadeira e parafusadeira"
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <h4 className="text-lg font-bold text-[#1a1a1a] mb-2">
                  Óculos de Proteção Antiembaçante
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  Protege os olhos contra limalhas metálicas, lascas de madeira e pó de alvenaria durante furações em alta rotação.
                </p>
              </div>
              <a
                href={crossSellProducts["kit-epi"].link}
                target="_blank"
                rel="noopener noreferrer sponsored nofollow"
                className="bg-[#FFD700] hover:bg-[#e6c200] text-[#1a1a1a] text-center font-bold text-sm py-2.5 px-4 rounded-lg block mt-4 transition-all no-underline shadow-sm"
              >
                VER PREÇO
              </a>
            </div>
          </div>
        </div>

        {/* ===================================================================
            8. COMPARATIVO COM CONCORRENTES / GUIA DE COMPRA E DICAS DO ESPECIALISTA
            =================================================================== */}
        <section className="mt-20 pt-12 border-t border-gray-200">
          <h2 className="text-3xl font-bold text-[#1a1a1a] mb-8">
            Como Escolher a Opção Ideal para o Seu Projeto
          </h2>

          <div className="space-y-8 prose prose-lg max-w-none text-gray-700">
            <div className="space-y-4">
              <p>
                Comprar a máquina mais barata costuma sair caro se o motor não tiver torque suficiente para a dureza do material que você precisa perfurar.
              </p>
              <p>
                Avalie sempre a voltagem da bateria, a qualidade do mandril e a presença de controle de torque antes da decisão final.
              </p>
            </div>

            {/* Subseção de Comparativo */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">
                Parafusadeira 12V vs 18V/20V: Qual Escolher?
              </h3>
              <p className="mb-4 leading-relaxed">
                As versões de 12V são imbatíveis em leveza e praticidade para montagem de móveis em MDF e pequenos consertos internos.
              </p>
              <p className="leading-relaxed">
                Já os modelos de 18V ou 20V garantem maior autonomia e o fôlego necessário para madeira maciça, estruturas metálicas e furos em alvenaria.
              </p>
            </div>

            {/* Avatar Circular do Autor (Reforço de Autoridade E-E-A-T) */}
            <div className="w-full flex justify-center my-6 not-prose">
              <a href="/author/severino-torquato/" aria-label="Perfil de Severino Torquato">
                <img
                  src="/images/autores/severino-torquato.webp"
                  alt="Severino Torquato"
                  width={128}
                  height={128}
                  className="w-32 h-32 rounded-full object-cover border-4 border-[#FFD700] hover:scale-105 transition-transform duration-200 shadow-md"
                  loading="lazy"
                />
              </a>
            </div>

            {/* Box de Destaque: Dica do Especialista */}
            <div className="my-8 p-6 bg-yellow-50 border-l-4 border-[#FFD700] rounded-r-xl shadow-sm text-gray-800 not-prose">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="text-[#854d0e] shrink-0" size={20} />
                <h3 className="text-lg font-bold text-[#713f12]">
                  Dica Prática do Especialista
                </h3>
              </div>
              <p className="text-base leading-relaxed font-medium text-gray-800">
                Nunca force uma bateria de íon-lítio até descarregar completamente e evite guardá-la em locais úmidos ou sob sol forte. Recarregar no momento em que a ferramenta perde força preserva as células e dobra a vida útil do pacote.
              </p>
            </div>

            {/* Lista Escaneável de Cuidados */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                Erros Comuns que Você Deve Evitar
              </h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Ativar a função impacto ao apertar parafusos em madeira ou móveis de MDF.</li>
                <li>Usar brocas cegas em metal e forçar o avanço até queimar as bobinas do motor.</li>
                <li>Trabalhar sem óculos de proteção e sem verificar a folga do mandril.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Ponto Estratégico 2 do Banner do Meio (Antes do FAQ) */}
        <BunnerDoMeio />

        {/* ===================================================================
            9. PERGUNTAS FREQUENTES (FAQ EM ACORDEÃO EXPANSÍVEL)
            =================================================================== */}
        <section className="mt-16 bg-white p-6 md:p-8 rounded-2xl border border-gray-200 shadow-sm">
          <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4 text-center">
            Perguntas Frequentes (FAQ)
          </h2>
          <p className="text-gray-600 text-center mb-8 max-w-2xl mx-auto">
            Clique sobre as perguntas abaixo para ver respostas diretas e esclarecer suas dúvidas sobre uso e manutenção.
          </p>

          <div className="space-y-4">
            {faqData.map((faq, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left px-5 py-4 flex items-center justify-between font-bold text-gray-900 hover:bg-gray-100/80 transition-colors focus:outline-none"
                >
                  <span className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#FFD700] text-[#1a1a1a] flex items-center justify-center font-bold text-xs shrink-0">
                      {index + 1}
                    </span>
                    {faq.question}
                  </span>
                  {openFaq === index ? (
                    <ChevronUp className="text-gray-600 shrink-0" />
                  ) : (
                    <ChevronDown className="text-gray-600 shrink-0" />
                  )}
                </button>

                {openFaq === index && (
                  <div className="px-5 pb-5 pt-2 text-gray-700 border-t border-gray-200 space-y-3 bg-white">
                    {faq.answer.map((paragraph, pIndex) => (
                      <p key={pIndex} className="leading-relaxed text-sm">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ===================================================================
            10. CONCLUSÃO DE ALTO CONTRASTE (VEREDITO DIRETO)
            =================================================================== */}
        <section className="mt-16 bg-[#1a1a1a] text-white p-8 md:p-12 rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#FFD700] opacity-10 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#FFD700] opacity-10 rounded-full blur-3xl -ml-32 -mb-32"></div>

          <div className="relative z-10 space-y-4">
            <h2 className="text-3xl font-black mb-6 text-[#FFD700] tracking-tight">
              Conclusão: Qual Ferramenta Vale Mais a Pena?
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed">
              Acertar na escolha da sua máquina garante furos precisos e apertos firmes na metade do tempo sem desgaste prematuro.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Para obras, instalações pesadas e alvenaria, o investimento em um modelo 18V ou 20V sem escovas se paga rapidamente na durabilidade e produtividade diária.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Já para a rotina doméstica em móveis e reparos pontuais, modelos leves de 12V entregam o controle ideal com máximo conforto.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};
export default GuiaPadraoArtigo;
