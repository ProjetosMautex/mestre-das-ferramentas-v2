/**
 * ============================================================================
 * GUIA MESTRE E PADRÃO DE CRIAÇÃO DE ARTIGOS INFORMATIVOS E TUTORIAIS
 * (NOTA 100 NO PAGESPEED INSIGHTS — PASSO A PASSO, MANUTENÇÃO E "COMO FAZER")
 * Arquivo de Referência Universal — Mestre das Ferramentas (Especialistas em Ferramentas Elétricas e Acessórios)
 * ============================================================================
 *
 * OBJETIVO DESTE ARQUIVO:
 * Servir como documentação definitiva, molde de código (.tsx / .astro) e
 * template de prompt genérico para criar QUALQUER artigo INFORMATIVO, TUTORIAL
 * ou GUIA PRÁTICO (ex.: "Como Destravar Parafusadeira", "Como Afiar Brocas",
 * "Como Furar Concreto", "Como Furar Azulejo", "Qual Bit Usar") no Mestre das Ferramentas
 * mantendo 100 pontos no Google PageSpeed (Performance, Acessibilidade, Práticas Recomendadas e SEO),
 * alta retenção do leitor, didática impecável e conversão sutil em ferramentas/peças.
 *
 * ----------------------------------------------------------------------------
 * PARTE 0: QUESTIONÁRIO PRÉ-ARTIGO (PERGUNTAS OBRIGATÓRIAS ANTES DE ESCREVER)
 * ----------------------------------------------------------------------------
 * Quando o usuário pedir: "olhe no GuiaPadraoArtigoInformativo.tsx e me faça as perguntas"
 * (ou quando for iniciar um novo tutorial/artigo informativo), o assistente/IA
 * DEVE fazer exatamente as seguintes perguntas no chat e aguardar as respostas:
 *
 * ❓ 1. BANCOS DE DADOS E COMPONENTES ESPECÍFICOS DO ARTIGO:
 *    - Qual arquivo de catálogo de artigos deve receber este tutorial?
 *      • `src/data/articles.ts` (Atualmente ativo no site)
 *      *(À medida que novos catálogos de nicho forem criados para outros equipamentos, adicione-os nesta lista como opções)*
 *
 *    - Em qual arquivo de catálogo da categoria devo procurar os artigos existentes para fazer os links internos (saindo do novo tutorial e em artigos existentes apontando para ele)?
 *      • `src/data/articles.ts` (Atualmente único catálogo ativo; quando houver mais categorias, indique o arquivo correspondente)
 *
 *    - Qual arquivo de banco de produtos deve ser usado para consultar/vincular ferramentas e materiais recomendados?
 *      • Opção 1: `src/data/products.ts` (Atualmente ativo — Parafusadeiras, Furadeiras, Brocas, Bits e Acessórios)
 *      • Opção 2: `src/data/productsmartele.ts` (Atualmente ativo — Marteletes e Ferramentas Pesadas)
 *      *(À medida que novos bancos de produtos forem criados, adicione-os nesta lista como opções)*
 *
 *    - Qual componente de Banner do Meio deve ser importado?
 *      • Opção 1: `src/components/BunnerDoMeio.tsx` (Padrão para Parafusadeiras e Furadeiras)
 *      • Opção 2: `src/components/BunnerDoMeiocentral.tsx` (Banner Central)
 *      • Opção 3: `src/components/BunnerDoMeiobits.tsx` (Focado em Bits e Pontas)
 *      • Opção 4: `src/components/BunnerDoMeiobrocas.tsx` (Focado em Brocas)
 *      *(À medida que novos banners temáticos forem criados no projeto, adicione-os nesta lista como opções)*
 *
 *    - Qual componente de Exit Intent Popup deve ser importado?
 *      • Opção 1: `src/components/ExitIntentPopup.tsx` (Padrão para Parafusadeiras e Furadeiras)
 *      • Opção 2: `src/components/ExitIntentPopupcentral.tsx` (Popup Central)
 *      • Opção 3: `src/components/ExitIntentPopupbits.tsx` (Focado em Bits e Pontas)
 *      • Opção 4: `src/components/ExitIntentPopupbrocas.tsx` (Focado em Brocas)
 *      *(À medida que novos popups temáticos forem criados no projeto, adicione-os nesta lista como opções)*
 *
 * ❓ 2. PALAVRA-CHAVE PRINCIPAL, TÍTULO TUTORIAL E URL (SLUG):
 *    - Qual a palavra-chave principal (foco de SEO)? (ex.: "como destravar parafusadeira", "como afiar brocas", "como furar parede de concreto")
 *    - Qual o título H1 didático e persuasivo do tutorial? (ex.: "Como Destravar uma Parafusadeira em Minutos [Passo a Passo]")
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
 * ❓ 4. DIAGNÓSTICO DO PROBLEMA E MATERIAIS / FERRAMENTAS:
 *    - Qual é o problema ou dúvida central que o leitor quer resolver? (ex.: mandril travado, broca cega queimando metal, azulejo trincando ao furar)
 *    - Quais materiais e ferramentas serão necessários na bancada? (ex.: chave allen, lubrificante desengripante, fita crepe, broca de vídea, óculos de proteção, etc.)
 *    - Há produtos ou insumos específicos cadastrados em `src/data/products.ts` (ou `src/data/productsmartele.ts`) que devem ser referenciados na lista de materiais?
 *
 * ❓ 5. QUANTIDADE E NOME DAS ETAPAS DO PASSO A PASSO:
 *    - Quantas etapas compõem o procedimento prático? (ex.: 3 a 5 passos claros)
 *    - Quais são os títulos de cada passo?
 *    - Você já tem as imagens ilustrativas de cada etapa salvas em `/public/images/blog/` em formato `.webp` (800x533)?
 *
 * ----------------------------------------------------------------------------
 * PARTE 1: OS SEGREDOS DOS 100 PONTOS NO PAGESPEED (OBRIGATÓRIO SEGUIR)
 * ----------------------------------------------------------------------------
 *
 * 0. CADASTRO OBRIGATÓRIO DO CARD EM `src/data/articles.ts` (NO FINAL):
 *    - Sempre que criar um novo artigo informativo/tutorial, adicione obrigatoriamente
 *      o seu card no FINAL (última posição do array `articles`) do arquivo
 *      `src/data/articles.ts`.
 *    - Esse arquivo alimenta automaticamente a listagem paginada do Blog (`/blog/`)
 *      e a pesquisa interna (`/search/`), mantendo os artigos comerciais no topo.
 *
 * 1. ARQUIVO DA PÁGINA ASTRO (`src/pages/[slug-do-artigo].astro`):
 *    - Hidratação Inteligente: Use SEMPRE `client:idle` no componente React
 *      (`<NomeDoComponente client:idle />`) em vez de `client:load`.
 *      Isso entrega o HTML 100% renderizado instantaneamente e só carrega o JS
 *      interativo (FAQ) quando o navegador estiver livre (TBT = 0).
 *    - O `Layout.astro` já carrega `Header`, `Footer`, `CookieConsent`, `global.css`
 *      e a tag `<link rel="canonical" />` automática com `trailingSlash: 'always'`.
 *    - Exemplo exato do arquivo `.astro`:
 *      ```astro
 *      ---
 *      import Layout from '../layouts/Layout.astro';
 *      import { ComoNomeDoArtigo } from '../components/ComoNomeDoArtigo';
 *
 *      const title = "Como Destravar Parafusadeira em Minutos [Passo a Passo] | Mestre das Ferramentas";
 *      const description = "Aprenda o passo a passo mecânico comprovado para destravar o mandril da sua parafusadeira e voltar ao trabalho sem danificar a ferramenta.";
 *      ---
 *      <Layout title={title} description={description}>
 *        <ComoNomeDoArtigo client:idle />
 *      </Layout>
 *      ```
 *
 * 2. ÍCONES SVG INLINE (ZERO PESO EXTRA NO CLIENTE):
 *    - Declare SVGs enxutos diretamente no topo do arquivo `.tsx` (`Check`, `AlertTriangle`,
 *      `Wrench`, `Info`, `ChevronDown`, `ChevronUp`, `ShieldAlert`, `Lightbulb`, `Clock`).
 *    - Isso elimina pacotes pesados como lucide-react no cliente e garante TBT = 0 ms.
 *
 * 3. OTIMIZAÇÃO DE LCP (IMAGEM DO HERO / TOPO):
 *    - A imagem de fundo do Hero é o elemento LCP (Largest Contentful Paint).
 *    - Ela DEVE conter:
 *      • `fetchPriority="high"` (com "P" maiúsculo no React/JSX)
 *      • Sem `loading="lazy"` (ou `loading="eager"`)
 *      • Dimensões explícitas `width={800} height={533}`
 *      • `opacity-25 blur-sm` + gradiente escuro `#1a1a1a` para contraste máximo (Acessibilidade 100).
 *
 * 4. IMAGENS DAS ETAPAS E MATERIAIS (CLS = 0):
 *    - Todas as imagens do corpo do tutorial DEVEM ter `loading="lazy"`.
 *    - Sempre declare `width={800} height={533}` explícitos para travar o layout contra saltos.
 *    - Avatar do autor no topo com `width={32} height={32}`, `alt="" aria-hidden="true"`
 *      quando dentro de link com texto visível do autor (evita a falha `image-redundant-alt`).
 *    - Pipeline de imagens: converta sempre para `.webp` rodando `npm run optimize-images`.
 *
 * 5. PALETA OFICIAL DO MESTRE DAS FERRAMENTAS (WCAG AAA) — PROIBIDO USAR VERDE/AZUL COMO COR TEMA:
 *    - ⚠️ REGRA CRÍTICA DE IDENTIDADE VISUAL: A cor oficial do Mestre das Ferramentas é SEMPRE o AMARELO OURO (`#FFD700`, `#e6c200`, `#854d0e`, `#713f12`, `bg-yellow-50`, `bg-yellow-100`) com fundo escuro `#1a1a1a`.
 *      JAMAIS use verde (`#16A34A`) em badges do Hero, títulos H1, bordas de seção, avatares ou links de autor, e JAMAIS use azul (`#0056b3`) em links internos!
 *      (O amarelo/âmbar `bg-amber-50 border-amber-500 text-amber-900` é usado para caixas pontuais de Alerta de Segurança).
 *    - Amarelo Primário de Ação / Destaques no Escuro: `#FFD700` (Ouro)
 *    - Amarelo de Botões, Ícones de Destaque e Badge do Hero com Texto Escuro: `bg-[#FFD700] text-[#1a1a1a]` (Hover `#e6c200` — contraste > 12:1 WCAG AAA)
 *    - Ouro Escuro de Alto Contraste para Textos, Subtítulos e Links Internos em Fundo Claro: `text-[#854d0e]` ou `text-[#713f12]` (contraste superior a 6.5:1 AA/AAA)
 *    - Badge do Topo do Hero: `inline-block bg-[#FFD700] text-[#1a1a1a] text-xs sm:text-sm font-black uppercase px-4 py-1.5 rounded-full mb-4 shadow-md tracking-wider`
 *    - Título H1 no Hero: `text-3xl sm:text-5xl font-black uppercase tracking-tight text-white mb-6 leading-tight` com o gancho final em `<span className="text-[#FFD700]">`
 *    - Assinatura do Autor no Hero: `"Por"` + link `/author/[slug]/` com avatar circular `w-8 h-8 rounded-full border-2 border-[#FFD700]` + nome com `hover:text-[#FFD700]`
 *    - Badges e Selos Numéricos de Passos: `bg-[#FFD700] text-[#1a1a1a] font-black`
 *    - Badges e Cards Suaves: `bg-yellow-100 border-[#FFD700]/50 text-[#713f12]`
 *    - Fundo Escuro Nobre (Hero e Conclusão): `#1a1a1a` com barra superior `bg-gradient-to-r from-yellow-300 via-[#FFD700] to-amber-500`
 *    - Box de Alerta de Segurança: `bg-amber-50 border-l-4 border-amber-500 text-amber-900`
 *    - Box de Dica de Ouro do Especialista: `bg-yellow-50 border-l-4 border-[#FFD700] text-gray-800` com título `text-[#713f12]` e ícone `bg-yellow-100 text-[#854d0e]`
 *
 * 6. REGRA ABSOLUTA DE FORMATAÇÃO DE TEXTO E ESPAÇAMENTO:
 *    - NUNCA coloque palavras, termos técnicos ou frases em negrito (<b> ou <strong>)
 *      no meio dos parágrafos de texto corrido. O texto deve ser limpo e agradável.
 *    - A cada ponto final (`.`), DEVE haver uma quebra de parágrafo (`<p>...</p>`).
 *    - Cada parágrafo deve ter entre 1 e 3 linhas no máximo.
 *    - ESPAÇAMENTO ENTRE PARÁGRAFOS: Garanta sempre margem inferior visível e espaçosa
 *      (use classes como `mb-5 leading-relaxed text-base sm:text-lg` ou `mb-4 leading-relaxed`).
 *      NUNCA use `m-0` em parágrafos de texto corrido para não grudar as frases.
 *
 * 7. REDAÇÃO HUMANA, ANTI-ROBOTIZAÇÃO, ANTI-STUFFING E ZERO VÍDEOS (INDEXAÇÃO NO GOOGLE):
 *    - INTRODUÇÃO DIRETA DE OFICINA / BANCADA (PROIBIDO CLICHÊS DE IA):
 *      • JAMAIS inicie tutoriais com aberturas robóticas ou genéricas como "pode gerar frustração na obra",
 *        "quem nunca passou pela frustração...", "usar uma ferramenta nova pode ser desafiador",
 *        "evite falhas e desgaste" ou "preparamos este guia completo".
 *      • Vá direto ao sintoma real, à causa mecânica ou à resposta prática logo na primeira frase,
 *        como um técnico ou marceneiro explicando o conserto na bancada.
 *    - ZERO KEYWORD STUFFING, ZERO SUMÁRIOS REPETITIVOS E ZERO ANO FIXO NO TEXTO/CARD:
 *      • ⚠️ REGRA OBRIGATÓRIA DE H1 E TITLE ÚNICOS (SEMPRE REESCREVER O H1 DO RASCUNHO):
 *        Sempre crie um Título Principal (`<h1>`, `<title>` da página Astro e `title` do card em `src/data/articles.ts`)
 *        100% original e diferente do H1 enviado no rascunho (mantendo a palavra-chave principal de SEO), pois o H1 do rascunho
 *        muitas vezes vem idêntico ao título de algum concorrente. (Esta regra vale apenas para o título H1/title, não impede
 *        aproveitar os tópicos e informações da introdução e do rascunho).
 *      • NÃO empilhe variações exatas da mesma palavra-chave na introdução (ex.: repetir "como destravar parafusadeira..."
 *        4 vezes seguidas entre parênteses) nem crie blocos de "Navegação Rápida" repetindo a mesma palavra-chave
 *        em cada item da lista.
 *      • O ano atual (ex.: "em 2026") PODE ser colocado apenas no Título Principal (H1 / title) quando necessário,
 *        mas NÃO deve ser colocado no resumo/excerpt do card de `src/data/articles.ts` nem
 *        espalhado nos parágrafos e subtítulos (H2/H3) do texto para não precisar editar manualmente na virada do ano.
 *    - ZERO DUPLICAÇÃO DE PASSOS (INTERNA OU ENTRE ARTIGOS):
 *      • NÃO repita o mesmo passo a passo várias vezes mudando apenas o nome da marca (ex.: bloco geral + bloco
 *        Bosch + bloco DeWalt repetindo os mesmos 6 passos). Faça UM passo a passo claro e UMA tabela enxuta
 *        mostrando apenas as diferenças reais de ferramenta ou medida por marca!
 *      • NÃO reescreva tutoriais completos de temas que já têm página própria no site (como afiação de brocas,
 *        destravamento de mandril, escolha de bits ou furação de concreto): dê o lembrete em 1 linha
 *        e envie link interno para o tutorial dedicado.
 *    - GANHO REAL DE INFORMAÇÃO (INFORMATION GAIN) E ZERO VÍDEOS (PAGESPEED 100):
 *      • Diferencie cada tutorial com elementos originais de alto valor prático que concorrentes genéricos não têm:
 *        tabela "Sintoma ➔ Causa / Ação", tabela de medidas/velocidades por material (Madeira, Metal, Concreto, Azulejo),
 *        diagnóstico "Mandril Travado vs. Gatilho Sem Resposta", teste prático de torque, quadro "O que Evitar vs.
 *        Prática Recomendada", etc.
 *      • ⚠️ NUNCA incorpore `<video>` nem iframes do YouTube diretamente nas páginas do site, pois isso
 *        derruba a performance e o PageSpeed 100.
 *
 * 8. PROTOCOLO OBRIGATÓRIO DE LINKAGEM INTERNA CONTEXTUAL (SOMENTE ENTRE ARTIGOS — SEM ALTERAR A HOME):
 *    - ⚠️ PROIBIDO CRIAR LINK INTERNO PARA PÁGINA QUE NÃO EXISTE (ZERO ERRO 404):
 *      • ANTES de inserir qualquer `<a href="/...">`, leia integralmente o arquivo `src/data/articles.ts` informado no Questionário e confira `src/pages/`
 *        para validar a lista exata de URLs que realmente existem naquela categoria.
 *      • JAMAIS invente, deduza ou chute slugs de artigos que ainda não foram criados,
 *        pois isso gera erro 404 para o leitor e prejudica o SEO. Todo `href` interno DEVE corresponder a um arquivo `.astro` real em `src/pages/`.
 *    - LINKS SAINDO DO ARTIGO NOVO (2 A 5 LINKS NATURAIS DENTRO DAS PALAVRAS DO TEXTO):
 *      • Procure palavras ou assuntos que JÁ aparecem no texto enviado para criação (ex.: "mandril",
 *        "broca de aço rápido", "broca de vídea", "bits para parafusadeira", "furar concreto",
 *        "parafusadeira 12V ou 18V", "afiar brocas", "bateria na parafusadeira") e insira links internos `<a href="/slug/">`
 *        usando exatamente as palavras do próprio texto com classe `text-[#854d0e] font-semibold hover:underline`.
 *    - LINKS APONTANDO PARA O ARTIGO NOVO (PÁGINAS INDEXADAS COMO "PUXADORAS"):
 *      • Ao concluir o artigo novo, encontre 1 a 2 artigos já publicados (priorizando páginas pilares/comerciais
 *        ou tutoriais fortes já indexados do mesmo cluster) que mencionem esse tema no texto e adicione links
 *        internos contextuais dentro das frases apontando para a nova URL. Isso ajuda o Google a sair do status
 *        "Detectada, mas não rastreada" e evita páginas órfãs.
 *      • ⚠️ NÃO adicione blocos extras de links na `HomeContent.tsx` — a Home mantém apenas os 6 cards de "Nossos Artigos".
 *
 * 9. CHECKLIST TÉCNICO ON-PAGE, IMAGENS WEBP E INTEGRIDADE DO FECHAMENTO (PRÉ-PUBLICAÇÃO):
 *    - SLUG, TITLE TAG, META DESCRIPTION E CANONICAL (`src/pages/[slug].astro`):
 *      • Slug limpo, em minúsculas, sem acentos e sem canibalizar outro tutorial ou página pilar existente.
 *      • `<title>` único com palavra-chave principal + `| Mestre das Ferramentas` (direto e sem empilhamento de termos).
 *      • `<meta name="description">` única (135 a 160 caracteres), clara e focada no ganho prático real do tutorial.
 *      • Canonical configurado automaticamente pelo `Layout.astro` (`https://mestredasferramentas.com.br/[slug]/`).
 *    - IMAGENS WEBP COMPRIMIDAS + ALT DESCRITIVO:
 *      • Todas as imagens devem estar em formato `.webp` comprimido em `public/images/blog/` com `width={800}` e
 *        `height={533}` explícitos e `loading="lazy"` abaixo da dobra.
 *      • Toda `<img>` editorial DEVE possuir atributo `alt` descritivo e natural descrevendo a cena técnica real
 *        (sem repetição artificial de palavra-chave).
 *    - FINAL COMPLETO E SEM CORTES (E-E-A-T):
 *      • Nunca finalize um tutorial abruptamente ou com texto cortado. Todo artigo informativo DEVE encerrar com:
 *        (1) Bloco de Perguntas Frequentes (FAQ curto com 3 a 5 dúvidas diretas em acordeão),
 *        (2) Conclusão limpa e/ou Box "Dica de Ouro da Oficina", e
 *        (3) Assinatura/Avatar do Autor com link para `/author/[slug-do-autor]/`.
 *
 * ----------------------------------------------------------------------------
 * PARTE 2: ANATOMIA COMPLETA DO ARTIGO TUTORIAL / INFORMATIVO
 * ----------------------------------------------------------------------------
 *
 * 1. HERO ESCURO (`#1a1a1a`):
 *    - Imagem de fundo com `opacity-25 blur-sm` e gradiente escuro.
 *    - Título `<h1>` centralizado: primeira linha em branco e gancho destacado em `<span className="text-[#FFD700]">`.
 *    - Assinatura do autor: `"Por"` + link `/author/[slug-do-autor]/` com avatar circular 32x32.
 *
 * 2. INTRODUÇÃO DIDÁTICA:
 *    - Parágrafo lead com destaque visual (`border-l-4 border-[#FFD700] pl-6 py-2`).
 *    - Imagem contextual ampla (`800x533 .webp`) mostrando a ferramenta ou o problema na bancada.
 *
 * 3. DIAGNÓSTICO DO PROBLEMA ("O QUE ACONTECE / CAUSAS"):
 *    - `<h2>` explicando em termos claros a mecânica por trás do problema (ex.: castanhas do mandril presas, sujeira na rosca, rotação invertida travada, parafuso interno espanado).
 *
 * 4. MATERIAIS E FERRAMENTAS NECESSÁRIAS:
 *    - `<h2>` detalhando o que separar antes de iniciar o trabalho (chave allen, desengripante, pano, alicate de bico, luvas, etc.).
 *    - Checklist escaneável com ícones de `Check`.
 *    - ⚠️ REGRA ABSOLUTA: NUNCA use links de afiliado externos em artigos informacionais/tutoriais (apenas links internos para outros guias do site).
 *
 * 5. BANNER DO MEIO:
 *    - Componente `<BannerDoMeio />` centralizado no momento exato de transição para a prática.
 *
 * 6. PASSO A PASSO PRÁTICO NUMERADO (O CORAÇÃO DO ARTIGO):
 *    - `<h2>` do Passo a Passo.
 *    - Cada etapa é um `<section>` com `<h3>` contendo o badge numérico circular (`bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center`).
 *    - Explicação passo a passo em parágrafos de 1 a 3 linhas.
 *    - Fotos ilustrativas intercaladas entre as etapas chave.
 *
 * 7. BOX DE ALERTA DE SEGURANÇA E EPIS:
 *    - Box com `bg-amber-50 border-l-4 border-amber-500` com ícone `ShieldAlert`, instruindo a remover a bateria ou desconectar da tomada e usar luvas/óculos antes de manusear o mandril ou brocas.
 *
 * 8. ERROS COMUNS E COMO EVITÁ-LOS:
 *    - Box ou tabela comparativa listando os erros que os operadores mais cometem e o que fazer para prevenir danos mecânicos caros.
 *
 * 9. DICAS DE MANUTENÇÃO PREVENTIVA:
 *    - Recomendações pós-uso para que o operador nunca mais volte a sofrer com o travamento ou desgaste.
 *
 * 10. PERGUNTAS FREQUENTES (FAQ EM ACORDEÃO EXPANSÍVEL):
 *     - Dúvidas reais pesquisadas no Google com respostas práticas em sanfona.
 *
 * 11. CONSIDERAÇÕES FINAIS (BOX ESCURO NOBRE):
 *     - Card escuro (`bg-[#1a1a1a] text-white`) com borda superior amarela (`#FFD700`), reforçando a autonomia do operador.
 *
 * 12. BOX "DICA DO ESPECIALISTA":
 *     - Box amarelo (`bg-yellow-50 border-l-4 border-[#FFD700]`) com ícone de lâmpada, trazendo o "pulo do gato" prático de oficina.
 *
 * ----------------------------------------------------------------------------
 * PARTE 3: TEMPLATE DE PROMPT GENÉRICO (COPIE E PREENCHA PARA NOVOS TUTORIAIS)
 * ----------------------------------------------------------------------------
 *
 * Para solicitar à IA um novo artigo tutorial, copie o modelo abaixo:
 *
 * ```markdown
 * Por favor, crie um novo artigo informativo/tutorial para o Mestre das Ferramentas seguindo rigorosamente o GuiaPadraoArtigoInformativo.tsx:
 * 1. Dados e Componentes:
 *    - Catálogo: `src/data/articles.ts` (SEMPRE adicionar o novo card no FINAL do arquivo)
 *    - Banco de Produtos: `src/data/products.ts` (ou `src/data/productsmartele.ts`)
 *    - Banner do Meio: `src/components/BunnerDoMeio.tsx`
 *    - Exit Intent Popup: `src/components/ExitIntentPopup.tsx`
 * 2. Tema e SEO:
 *    - Palavra-chave principal: [Palavra-Chave]
 *    - Título H1: Como [Ação Prática] em [X] Passos: [Gancho]
 *    - Slug da Página Astro: /[slug-do-artigo]/
 * 3. Autor:
 *    - `severino-torquato` (Severino Torquato), `andre-carvalho` (André Carvalho), `mateus-ribeiro` (Mateus Ribeiro) ou `murilo` (Murilo)
 * 4. Diagnóstico e Materiais:
 *    - Problema abordado: [Descrição do problema]
 *    - Materiais necessários: [Lista de ferramentas/insumos]
 * 5. Passo a Passo:
 *    - Etapas práticas: [Passo 1: ..., Passo 2: ..., Passo 3: ..., Passo 4: ...]
 * 6. Imagens:
 *    - Formato `.webp`, dimensões `800x533` em `/public/images/blog/`
 * ```
 * ============================================================================
 */

import React, { useState } from 'react';
import { BunnerDoMeio as BannerDoMeio } from './BunnerDoMeio';
import { ExitIntentPopup } from './ExitIntentPopup';

// Ícones SVG Inline Leves (Zero JS extra no bundle, PageSpeed 100)
const Check = ({ size = 20, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const AlertTriangle = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path>
    <line x1="12" y1="9" x2="12" y2="13"></line>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
  </svg>
);

const Wrench = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
  </svg>
);

const Info = ({ size = 28, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="16" x2="12" y2="12"></line>
    <line x1="12" y1="8" x2="12.01" y2="8"></line>
  </svg>
);

const ChevronDown = ({ size = 20, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
);

const ChevronUp = ({ size = 20, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="18 15 12 9 6 15"></polyline>
  </svg>
);

const ShieldAlert = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    <line x1="12" y1="8" x2="12" y2="12"></line>
    <line x1="12" y1="16" x2="12.01" y2="16"></line>
  </svg>
);

const Lightbulb = ({ size = 28, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path>
    <path d="M9 18h6"></path>
    <path d="M10 22h4"></path>
  </svg>
);

const Clock = ({ size = 18, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
  </svg>
);

/**
 * COMPONENTE EXEMPLO OFICIAL — ARTIGO INFORMATIVO / HOW-TO
 * Serve como referência técnica visual e estrutural para qualquer tutorial do Mestre das Ferramentas.
 */
export const GuiaPadraoArtigoInformativo: React.FC = () => {
  // Estado do FAQ Expansível
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  // Dados do FAQ Informativo
  const faqData: { question: string; answer: React.ReactNode[] }[] = [
    {
      question: "Por que o mandril da parafusadeira trava mesmo sem ter levado quedas?",
      answer: [
        "Na maioria dos casos, o travamento acontece por aperto excessivo no fechamento manual ou por acúmulo de pó fino de gesso e alvenaria entre as castanhas.",
        "Quando a poeira entra na rosca interna sem lubrificação periódica, ela cria atrito seco e trava o giro do anel externo."
      ]
    },
    {
      question: "Posso usar alicate de pressão direto no mandril de plástico para destravar?",
      answer: [
        "Não, pressionar a capa plástica com alicate de pressão pode rachar o revestimento e deformar a trava interna do eixo.",
        "Prefira envolver o mandril com um pano grosso ou usar uma chave allen grossa presa nas castanhas para aplicar alavanca controlada."
      ]
    },
    {
      question: "Quando vale mais a pena trocar o mandril inteiro em vez de apenas lubrificar?",
      answer: [
        "Se as castanhas estiverem com os dentes gastos fazendo a broca patinar ou se o eixo apresentar folga lateral visível, a troca é o caminho mais seguro.",
        <>
          Antes de comprar a peça nova, confira também nosso guia sobre <a href="/qual-melhor-mandril-para-furadeira/" className="text-[#854d0e] hover:underline font-semibold">qual o melhor mandril para furadeira</a> e verifique a medida da rosca.
        </>
      ]
    }
  ];

  return (
    <div className="font-sans bg-white text-[#1a1a1a]">
      {/* =====================================================================
          1. HERO SECTION (LCP Otimizado + Título H1 + Assinatura do Autor)
          ===================================================================== */}
      <div className="relative bg-[#1a1a1a] text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blog/melhor-furadeira/como-destravar-parafusadeira.webp"
            alt="Técnico realizando manutenção em mandril de parafusadeira na bancada da oficina"
            title="Como Destravar uma Parafusadeira em Poucos Minutos"
            width={800}
            height={533}
            fetchPriority="high"
            className="w-full h-full object-cover opacity-25 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/80 to-[#1a1a1a]"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black mb-6 leading-tight uppercase tracking-tighter">
            Como Destravar Parafusadeira em Minutos <br />
            <span className="text-[#FFD700]">[Passo a Passo Prático]</span>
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
                  onError={(e) => {
                    e.currentTarget.src = "https://ui-avatars.com/api/?name=Severino+Torquato&background=FFD700&color=1a1a1a";
                  }}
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
        {/* ===================================================================
            2. INTRODUÇÃO DIDÁTICA (LEAD + FOTO DE ABERTURA)
            =================================================================== */}
        <section className="space-y-6 prose prose-lg max-w-none text-gray-700 mb-12">
          <p className="lead text-xl md:text-2xl font-medium text-gray-800 border-l-4 border-[#FFD700] pl-6 py-2">
            Tentar soltar a broca ou o bit no meio de uma montagem e perceber que o mandril travou por completo é um defeito clássico de bancada.
          </p>
          <p>
            Na grande maioria das vezes em que o mandril se recusa a abrir, as engrenagens internas do motor continuam intactas.
          </p>
          <p>
            O bloqueio costuma vir apenas de sujeira acumulada nas castanhas, excesso de aperto no último furo ou trava de reversão fora de posição.
          </p>
          <p>
            Com a técnica mecânica correta, você libera o mandril na hora e volta a trabalhar em poucos minutos sem quebrar a carcaça.
          </p>

          <div className="w-full flex justify-center my-8">
            <img
              src="/images/blog/melhor-furadeira/como-destravar-parafusadeira.webp"
              alt="Técnico analisando o mandril travado de uma parafusadeira na bancada de trabalho"
              title="Identificação e destravamento de mandril de parafusadeira"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-100 max-w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
        </section>

        {/* ===================================================================
            3. DIAGNÓSTICO DO PROBLEMA ("O QUE ACONTECE NA FERRAMENTA")
            =================================================================== */}
        <section className="mb-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            O Que Causa o Travamento do Mandril
          </h2>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
            <p>
              O mandril de aperto rápido trabalha com três castanhas internas que deslizam sobre uma rosca helicoidal quando você gira o anel externo.
            </p>
            <p>
              Ao apertar o gatilho no sentido de furação com torque elevado, a resistência do material empurra o anel ainda mais fundo na trava.
            </p>
            <p>
              Quando pó de concreto, gesso ou serragem fina entra nesse mecanismo, os filetes da rosca secam e impedem o recuo manual das castanhas.
            </p>
            <p>
              Em alguns modelos, o parafuso interno de rosca esquerda também pode afrouxar e calçar a movimentação do conjunto.
            </p>
          </div>
        </section>

        {/* ===================================================================
            4. MATERIAIS E FERRAMENTAS NECESSÁRIAS (CHECKLIST VISUAL)
            =================================================================== */}
        <section className="mb-12 bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-[#FFD700] text-[#1a1a1a] p-2.5 rounded-xl">
              <Wrench size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-[#1a1a1a] uppercase tracking-tight m-0">
                Materiais e Ferramentas Necessárias
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Separe esses itens simples antes de iniciar o procedimento na sua bancada:
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Chave Allen Grossa (6mm ou 8mm)</span>
                <span className="text-xs text-gray-600">Serve como alavanca segura quando presa nas castanhas.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Pano Grosso e Limpo</span>
                <span className="text-xs text-gray-600">Aumenta a pegada das mãos e protege o acabamento plástico.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Spray Desengripante ou Limpa-Contatos</span>
                <span className="text-xs text-gray-600">Ajuda a soltar pó de gesso e ferrugem na rosca interna.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-[#854d0e] mt-0.5 shrink-0">
                <Check size={20} />
              </span>
              <div>
                <span className="font-bold text-gray-900 block text-sm">Óculos e Luvas de Proteção</span>
                <span className="text-xs text-gray-600">Evita cortes nas mãos caso a broca solte de repente.</span>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            5. BANNER DO MEIO (MOMENTO DE TRANSIÇÃO PARA A PRÁTICA)
            =================================================================== */}
        <div className="my-12 flex justify-center">
          <BannerDoMeio />
        </div>

        {/* ===================================================================
            6. PASSO A PASSO PRÁTICO NUMERADO (O CORAÇÃO DO TUTORIAL)
            =================================================================== */}
        <div className="space-y-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Passo a Passo para Destravar o Mandril com Segurança
          </h2>

          {/* ETAPA 1 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                1
              </span>
              Retire a Bateria e Confira a Chave de Reversão
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p>
                Antes de encostar no mandril, desconecte a bateria ou tire o cabo da tomada para evitar acionamento acidental do gatilho.
              </p>
              <p>
                Verifique se o botão seletor de sentido (horário/anti-horário) não ficou parado exatamente no ponto neutro central.
              </p>
              <p>
                Muitas travas aparentes de gatilho acontecem apenas porque esse seletor deslizou para a trava de segurança intermediária.
              </p>
            </div>
          </section>

          {/* ETAPA 2 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                2
              </span>
              Aplique Desengripante nas Frestas das Castanhas
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p>
                Aponte o bico fino do desengripante diretamente entre as três garras metálicas e na fresta traseira entre o mandril e o corpo da máquina.
              </p>
              <p>
                Dê duas borrifadas curtas e aguarde cerca de três minutos para o líquido penetrar na rosca seca.
              </p>
              <p>
                Se houver excesso de pó de concreto acumulado na ponta, bata levemente com um pincel seco antes de aplicar o spray.
              </p>
            </div>

            <div className="w-full flex justify-center my-6">
              <img
                src="/images/blog/1/como-afiar-brocas.webp"
                alt="Limpeza e verificação técnica do conjunto de corte e fixação na oficina"
                title="Aplicação de limpeza e verificação das castanhas do mandril"
                width={800}
                height={533}
                className="rounded-2xl shadow-sm border border-gray-100 max-w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
          </section>

          {/* ETAPA 3 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                3
              </span>
              Solte o Mandril Usando o Torque na Marcha Lenta
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p>
                Recoloque a bateria, selecione a velocidade 1 (marcha lenta de maior força) e coloque o anel de torque na função perfuração.
              </p>
              <p>
                Envolva o mandril com o pano grosso na mão esquerda e mude o botão de reversão para o sentido anti-horário.
              </p>
              <p>
                Segure firme o corpo do mandril com o pano e dê toques curtos no gatilho para que a redução interna destrave a rosca.
              </p>
            </div>
          </section>

          {/* ETAPA 4 */}
          <section className="space-y-4">
            <h3 className="text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
              <span className="bg-[#FFD700] text-[#1a1a1a] w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                4
              </span>
              Limpeza Final e Teste de Abertura Livre
            </h3>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p>
                Assim que a broca ou bit sair, abra as castanhas até o final do curso e remova o resto de sujeira com um pano seco.
              </p>
              <p>
                Feche e abra o mandril manualmente algumas vezes para confirmar que o giro voltou a correr suave sem pontos de engripamento.
              </p>
              <p>
                Evite guardar a ferramenta com óleo escorrendo dentro das castanhas para não atrair serragem no próximo uso.
              </p>
            </div>
          </section>
        </div>

        {/* ===================================================================
            7. BOX DE ALERTA DE SEGURANÇA E EPIS
            =================================================================== */}
        <section className="mt-14 bg-amber-50 border-l-4 border-amber-500 p-6 sm:p-8 rounded-r-2xl shadow-sm">
          <div className="flex items-start gap-4">
            <div className="text-amber-600 shrink-0 mt-1">
              <ShieldAlert size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-amber-900 mb-2 uppercase tracking-wide">
                Alerta de Segurança Crucial
              </h3>
              <div className="space-y-3 text-sm text-amber-950 font-medium">
                <p>
                  Nunca tente destravar um mandril segurando a broca diretamente com a mão nua enquanto aciona o gatilho com a outra.
                </p>
                <p>
                  As arestas cortantes da broca giram em alto torque e podem causar cortes profundos ou torcer o punho em frações de segundo.
                </p>
                <p>
                  Use sempre luvas de proteção firme e dê apenas pulsos curtos no gatilho após envolver a capa externa do mandril.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            8. ERROS COMUNS E COMO EVITÁ-LOS
            =================================================================== */}
        <section className="mt-14">
          <h2 className="text-2xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Erros Frequentes que Travam o Mandril
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-red-50 p-6 rounded-2xl border border-red-200">
              <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-base">
                <AlertTriangle size={20} className="text-red-600" /> O que NÃO Fazer
              </h4>
              <ul className="space-y-2 text-red-800 text-sm list-disc list-inside">
                <li>Bater com martelo diretamente na ponta das castanhas para tentar soltar a broca.</li>
                <li>Usar alicate de pressão sem proteção sobre a capa plástica do mandril.</li>
                <li>Furar teto ou parede sem soprar o pó acumulado antes de guardar a máquina.</li>
                <li>Prender bits curtos tortos nas garras sem alinhar no centro do mandril.</li>
              </ul>
            </div>

            <div className="bg-green-50 p-6 rounded-2xl border border-green-200">
              <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2 text-base">
                <Check size={20} className="text-green-700" /> Prática Recomendada
              </h4>
              <ul className="space-y-2 text-green-800 text-sm list-disc list-inside">
                <li>Girar o mandril manualmente até o clique de catraca sem usar o motor para travar.</li>
                <li>Usar extensor magnético para bits curtos evitando que sumam dentro das garras.</li>
                <li>Escovar o pó do mandril com pincel seco ao final de cada obra ou reforma.</li>
                <li>Armazenar a máquina com as castanhas levemente recolhidas e sem broca presa.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ===================================================================
            9. DICAS DE MANUTENÇÃO PREVENTIVA
            =================================================================== */}
        <section className="mt-14">
          <h2 className="text-2xl font-black text-[#1a1a1a] mb-6 uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Manutenção Preventiva para Não Voltar a Travar
          </h2>
          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
            <p>
              A conservação das castanhas e da rosca interna é o segredo para trocar brocas e bits com apenas uma mão sem esforço.
            </p>
            <p>
              Ao encerrar furações em alvenaria ou gesso, aponte a ferramenta para baixo e gire o mandril aberto algumas vezes para expulsar o pó solto.
            </p>
            <p>
              Uma gota discreta de lubrificante seco a cada poucos meses evita oxidação sem criar pasta abrasiva com a serragem.
            </p>
            <p>
              Esse cuidado simples impede travamentos bruscos e preserva o alinhamento central da sua ferramenta por muitos anos.
            </p>
          </div>
        </section>

        {/* ===================================================================
            10. PERGUNTAS FREQUENTES (FAQ EXPANSÍVEL EM ACORDEÃO)
            =================================================================== */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">
            Perguntas Frequentes sobre o Procedimento
          </h2>

          <div className="space-y-4">
            {faqData.map((faq, index) => {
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
                      {faq.answer.map((p, pIndex) => (
                        <p key={pIndex} className="leading-relaxed">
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

        {/* ===================================================================
            11. CONSIDERAÇÕES FINAIS (BOX ESCURO NOBRE)
            =================================================================== */}
        <section className="mt-16 pt-12 border-t-4 border-[#FFD700]">
          <div className="bg-[#1a1a1a] p-8 sm:p-12 rounded-3xl text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-yellow-300 via-[#FFD700] to-amber-500"></div>

            <h2 className="text-2xl sm:text-3xl font-black text-white mb-6 uppercase tracking-tight">
              Pronto para Voltar ao Trabalho na Bancada
            </h2>

            <div className="prose prose-lg text-gray-300 max-w-none mx-auto font-medium space-y-4 text-sm sm:text-base">
              <p>
                Dominar esse diagnóstico mecânico simples economiza tempo valioso no projeto e evita gastos desnecessários com assistência técnica.
              </p>
              <p>
                Com as castanhas limpas e a rosca correndo livre, a troca entre brocas e pontas volta a ser rápida e firme.
              </p>
              <p>
                Mantenha sempre sua ferramenta limpa após furações em pó e garanta precisão em todos os seus serviços.
              </p>
            </div>
          </div>
        </section>

        {/* ===================================================================
            12. BOX "DICA DO ESPECIALISTA" (DESTAQUE FINAL)
            =================================================================== */}
        <div className="mt-12 bg-yellow-50 border-l-4 border-[#FFD700] p-6 sm:p-8 rounded-r-2xl shadow-sm flex flex-col sm:flex-row gap-5 items-start">
          <div className="bg-yellow-100 p-3 rounded-full text-[#854d0e] shrink-0 hidden sm:block">
            <Lightbulb size={32} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#713f12] mb-2">
              Dica de Ouro da Oficina
            </h3>
            <div className="space-y-3 text-gray-800 text-sm leading-relaxed">
              <p>
                Ao apertar uma broca no mandril de aperto rápido, dê sempre um leve giro contrário de retorno logo após o estalo final da catraca interna.
              </p>
              <p>
                Esse pequeno alívio evita que o mecanismo trave sob pressão térmica depois de um furo pesado em metal ou madeira maciça.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Exit Intent Popup (mantido inativo até solicitação explícita do usuário) */}
      <ExitIntentPopup />
    </div>
  );
};
export default GuiaPadraoArtigoInformativo;
