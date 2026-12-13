/**
 * Fonte única de dados verificados de todos os módulos Tormenta20 (rpgascencion).
 * Usada por index.html e pelas 8 páginas dedicadas em modulos/*.html.
 */
window.T20_DATA = {
  modules: [
    {
      id: "classes-extras-t20",
      title: "Classes e Extras (T20)",
      shortTitle: "Classes e Extras",
      version: "0.17.1",
      status: "ativo",
      category: "conteudo",
      style: "t20",
      compat: "Foundry v13 – v14 (T20 1.5+)",
      eyebrow: "Compêndios, Ameaças & Automações · Dragão Brasil (#211–#233) + Bestiário de Arton v1.1",
      summary: "Núcleo de conteúdo extra de Tormenta20 combinando todas as Dragão Brasil (#211–#233) com o livro oficial Bestiário de Arton v1.1 (+ Baú Secreto dos Monstros & Errata v1.1), sem duplicatas: 6 classes, 7 distinções, 14 raças jogáveis (7 do Bestiário + 7 variantes de DB), 11 Bênçãos Vampíricas, 26 parceiros/familiares, 262 ameaças (182 do Bestiário de Arton + 80 exclusivas de DB, com 205 tokens oficiais emoldurados), 4 diários de regras (Chefes Finais, Lobisomens, Engenhômatos, Baú Secreto), 38 poderes de combate, 25 defeitos, 28 condições extras e ponte automática com o T20 Hayd Itens.",
      manifest: "https://raw.githubusercontent.com/rpgascencion/classes-extras-t20/main/module.json",
      github: "https://github.com/rpgascencion/classes-extras-t20",
      stats: "11 compêndios · 650 documentos · 287 Active Effects · 262 ameaças",
      kpis: [
        { val: "11", label: "Compêndios", sub: "DBs Extras (6) + Bestiário de Arton (5)" },
        { val: "650", label: "Documentos", sub: "384 itens/regras + 262 ameaças + 4 diários" },
        { val: "287", label: "Active Effects", sub: "Automação real na ficha" },
        { val: "205", label: "Tokens T20", sub: "80 DB + 125 oficiais do Bestiário (.webp)" }
      ],
      showcaseIcons: [
        ["mistico", "Místico"],
        ["capanga", "Capanga"],
        ["cruzado", "Cruzado"],
        ["miragem", "Miragem (DB #231)"],
        ["sentinela", "Sentinela"],
        ["comandante", "Comandante"],
        ["campeao-das-guildas", "Campeão das Guildas"],
        ["centuriao", "Centurião"],
        ["explorador-destemido", "Explorador Destemido"],
        ["andarilho-do-ocaso", "Andarilho do Ocaso"],
        ["gemeo-do-trovao", "Gêmeo do Trovão"],
        ["retalhador-panzajiri", "Retalhador Panzajiri"],
        ["senhor-das-chamas", "Senhor das Chamas"],
        ["racas-variantes", "14 Raças Jogáveis"],
        ["licantropia", "Licantropia Artoniana"],
        ["poderes-combate-db", "38 Poderes de Combate"],
        ["laminas-sir-duncan", "10 Lâminas Sir Duncan"],
        ["arsenal-alvorada", "Arsenal da Alvorada"],
        ["divinas-organizacoes", "Divinas Organizações"],
        ["bussola-da-sina", "Bússola da Sina"],
        ["halak-tur", "Halak-Tûr (DB #231)"],
        ["zipana", "Zipana"]
      ],
      packs: [
        { nome: "Classes Extras", id: "classes-v2", docs: "134 itens · 95 efeitos", desc: "Sentinela, Comandante, Cruzado, Miragem (revisada DB #231), Capanga e Místico (DB #233 com 10 habilidades, 33 poderes, 13 Ditames e 18 ordens de Guias Elementais)." },
        { nome: "Classes Extras – Distinções", id: "distincoes", docs: "40 itens · 60 efeitos", desc: "7 Distinções completas das DBs com rolltags: Campeão das Guildas, Centurião, Explorador Destemido (DB #215), Andarilho do Ocaso (DB #232), Gêmeo do Trovão, Retalhador Panzajiri e Senhor das Chamas (DB #233)." },
        { nome: "Classes Extras – Itens, Raças e Magias", id: "itens", docs: "64 itens · 73 efeitos", desc: "Arsenal da Alvorada (DB #221), 10 Lâminas de Sir Duncan (DB #222), Bússola da Sina (DB #217), 13 itens de Divinas Organizações + Memorizar Conhecimento (DB #228), 6 Raças Variantes exclusivas de DB + Qareen Ubaneri, Zipana e Controlar Ar." },
        { nome: "Classes Extras – Poderes e Origens (DB)", id: "poderes", docs: "52 itens · 32 efeitos", desc: "38 Poderes Gerais de Combate (DB #227), Licantropia Artoniana completa com Formas Híbrida/Fera dos 5 animais (DB #232), 3 Origens Regionais de Halak-Tûr + Canção da Pedra (DB #231), 3 poderes e 3 parceiros especiais de Divinas Organizações (DB #228)." },
        { nome: "Classes Extras – Defeitos", id: "complicacoes-v2", docs: "25 itens · 13 efeitos", desc: "19 complicações de idade (Heróis de Arton) + Criado na Cidade, Paladar Infantil, Assombrado, Cria de Nimb, Maneta e Emotivo." },
        { nome: "Classes Extras – Ameaças (DB)", id: "ameacas", docs: "80 atores · 80 tokens", desc: "80 ameaças/NPCs exclusivos das DBs #215–#233 (13 previews antigos removidos e substituídos pelo Bestiário de Arton) com tokens .webp emoldurados T20 (1q–6q)." },
        { nome: "Bestiário de Arton – Ameaças", id: "bestiario-ameacas", docs: "182 atores · 125 tokens", desc: "Todas as 181 criaturas do Apêndice B + Ankhenaten (Chefe Final — Mestra da Fonte, Baú Secreto) em 4 pastas por patamar de ND, com Errata v1.1. 125 tokens oficiais emoldurados do livro; 57 ameaças sem ilustração no livro mantidas limpas sem arte customizada." },
        { nome: "Bestiário de Arton – Raças e Poderes", id: "bestiario-racas", docs: "32 itens · 14 efeitos", desc: "7 raças jogáveis (Elfo-do-Gelo, Lâmia, Manotauro, Salamandra, Vampiro, Drigg, Khelk'kar) com Active Effects, 11 Bênçãos Vampíricas, 9 poderes raciais (Alma da Fornalha + 8 do Baú Secreto), 2 chassis de Golens (Palha e Topiaria) e 3 regras de Licantropia." },
        { nome: "Bestiário de Arton – Parceiros e Familiares", id: "bestiario-parceiros", docs: "26 itens", desc: "Todos os 26 parceiros e familiares da Tabela A-2: 13 Montarias/Especiais (Chacal Montaria Pequeno pela Errata v1.1), 4 Engenhômatos, 6 Aspectos Divinos e 3 Vestígios Feéricos." },
        { nome: "Bestiário de Arton – Itens, Materiais e Magias", id: "bestiario-itens", docs: "11 itens", desc: "Gládio, Machado de Lenha, 3 materiais especiais (Cera de Abelha-Grifo, Carapaça de Ankthyr, Osso Entalhado), 4 alquímicos/venenos/catalisadores (Mel de Abelha-Grifo, Veneno Ósseo, Bomba Óssea, Línguas Amaldiçoadas) e 2 magias (Megalon [Transmutação] e Conjurar Noggs)." },
        { nome: "Bestiário de Arton – Regras e Apêndices", id: "bestiario-diarios", docs: "4 diários", desc: "Modelos de Chefe Final (Mestre da Fonte & Vilão Modular), Personagens Lobisomens & Dieta de Sangue, Engenhômatos & Vestígios Feéricos e Baú Secreto dos Monstros & Errata Oficial v1.1." }
      ],
      automated: [
        "Bestiário de Arton v1.1 completo (+ Baú Secreto dos Monstros & Errata v1.1): 182 ameaças com ataques e habilidades roláveis (125 tokens oficiais do livro; 57 sem arte mantidas limpas), 7 raças jogáveis com Active Effects, 11 Bênçãos Vampíricas, 26 parceiros/familiares, 11 itens/magias e 4 diários de regras",
        "6 classes completas com PV/PM, perícias, conjuração, flags de classe/nível para o importador e poderes automatizados — incluindo Místico (DB #233) e revisão 2026 da Miragem (DB #231)",
        "7 distinções completas das Dragão Brasil com rolltags oficiais (@CampeaoDasGuildas, @Centuriao, @ExploradorDestemido, @AndarilhoDoOcaso, @GemeoDoTrovao, @RetalhadorPanzajiri, @SenhorDasChamas) escalando RD, dano, Defesa e perícias sozinhas",
        "80 ameaças exclusivas das Dragão Brasil (#215–#233) deduplicadas contra o Bestiário de Arton (0 duplicatas em todo o módulo) com 80 tokens .webp oficiais T20",
        "38 Poderes Gerais de Combate (DB #227), Licantropia Artoniana completa (DB #232), 3 Origens Regionais de Halak-Tûr + Canção da Pedra (DB #231) e todas as 20 Divinas Organizações (DB #228)",
        "Armas e Itens mágicos/artefatos: Arsenal da Alvorada (DB #221), As 10 Lâminas de Sir Duncan (DB #222), Bússola da Sina (DB #217), Zipana e magias Controlar Ar, Memorizar Conhecimento, Megalon e Conjurar Noggs",
        "Botão 'Aplicar Condição' no chat com duração em rodadas/cena, dano por turno e 28 condições extras (DB) registradas no HUD (compatível v13 e v14) + enricher @STATUS[id]",
        "33+ melhorias novas, 13 materiais, 26 encantos de arma e 31 maldições registrados na ficha do sistema e injetados automaticamente no catálogo do t20-hayd-itens (chaves cx-*)",
        "Conversão automática de efeitos onuse/durationScene para o formato da v14 via compat-v14.mjs"
      ],
      manual: [
        "Escolhas narrativas ou de mesa (ex.: poderes escolhidos ao subir de nível, magias de Ditames, condição de descanso, efeitos de maldições dependentes do mestre)",
        "Materiais com vestuário (Tixonessica) e Magistral/Obra-Prima não entram no catálogo do t20-hayd-itens"
      ],
      integrations: ["tormenta20", "t20-hayd-itens", "t20-hayd-loja", "importador-fichas-t20"]
    },
    {
      id: "origens-t20",
      title: "Origens Automáticas (T20)",
      shortTitle: "Origens Automáticas",
      version: "0.2.5",
      status: "ativo",
      category: "conteudo",
      style: "t20",
      compat: "Foundry v13 – v14 (T20 1.5+)",
      eyebrow: "Livro Básico · Heróis de Arton · Atlas de Arton · DB #233",
      summary: "Compêndio com 135 origens do Tormenta20 (Livro Básico, Heróis de Arton, Atlas de Arton e Dragão Brasil #233). Arrastar uma origem para a ficha aplica perícias, poderes e escolhas extras automaticamente.",
      manifest: "https://raw.githubusercontent.com/rpgascencion/origens-t20/main/module.json",
      github: "https://github.com/rpgascencion/origens-t20",
      stats: "1 compêndio · 140 itens · 8 Active Effects embutidos",
      kpis: [
        { val: "135", label: "Origens jogáveis", sub: "LB + Heróis + Atlas + DB #233" },
        { val: "5", label: "Poderes embutidos", sub: "Desertor + 4 poderes de Ubani" },
        { val: "8", label: "Active Effects", sub: "Bônus de perícias, PM e CD" },
        { val: "100%", label: "Drag-and-Drop", sub: "Aplica ao arrastar para a ficha" }
      ],
      showcaseIcons: [],
      packs: [
        { nome: "Origens", id: "origens", docs: "140 itens · 8 efeitos", desc: "35 do Livro Básico, 30 Especiais (Heróis de Arton), 66 Regionais (Atlas de Arton), 4 de Ubani (DB #233) + 5 poderes de origem embutidos." }
      ],
      automated: [
        "Origens do Livro Básico abrem diálogo interativo para escolher exatamente 2 benefícios (perícia treinada, ofício ou poder geral/combate/Tormenta)",
        "Amnésico abre caixa dedicada para o mestre escolher perícia + poder e adiciona Lembranças Graduais automaticamente",
        "Origens de benefício único (Heróis, Atlas e DB #233) adicionam o poder único e preenchem o campo Origem na ficha sem cliques extras",
        "Escolhas extras automatizadas: Aspirante a herói (+1 atributo), Cosmopolita, Futura Lenda, Estandarte Vivo, Menestrel, Estudante da Academia, De Outro Mundo, Duplo Feérico, Citadino Abastado, Espião e Ajudante Nato (DB #233)",
        "4 origens de Ubani (DB #233) com poderes próprios embutidos e automatizados (Ajudante Nato, Bori Enredado, Celebrante da Vida, Verdugo da Morte)",
        "Subtipo ajustado para o nome da origem (compatível com T20 Hayd GMTools) + conversão automática de efeitos onuse no Foundry v14"
      ],
      manual: [
        "Itens físicos iniciais da origem aparecem descritos no texto, mas não são adicionados ao inventário",
        "Troca por perícia de classe quando o personagem já era treinado na perícia da origem (Heróis/Atlas)"
      ],
      integrations: ["tormenta20", "suplementos-de-arton", "t20-sidebar", "importador-fichas-t20"]
    },
    {
      id: "importador-fichas-t20",
      title: "Importador de Fichas (T20)",
      shortTitle: "Importador de Fichas",
      version: "0.6.10",
      status: "ativo",
      category: "automacao",
      style: "t20",
      compat: "Foundry v13 – v14 (T20 1.5+)",
      eyebrow: "PDF · Planilha XLSX · Leitor Genérico · API Pública",
      summary: "Importa fichas completas de personagem a partir de PDF editável (2 páginas), ficha Área de RPG (4 páginas), planilha .xlsx ou qualquer arquivo de texto/PDF/docx com leitura genérica.",
      manifest: "https://raw.githubusercontent.com/rpgascencion/importador-fichas-t20/main/module.json",
      github: "https://github.com/rpgascencion/importador-fichas-t20",
      stats: "API pública · pdf.js embutido · prévia interativa",
      kpis: [
        { val: "4+", label: "Formatos lidos", sub: "PDF 2p, PDF 4p, XLSX e genérico" },
        { val: "100%", label: "Prévia editável", sub: "Revise antes de criar o ator" },
        { val: "4", label: "Fontes casadas", sub: "Sistema, Suplementos, Origens e Extras" },
        { val: "API", label: "Exposta no módulo", sub: "importarFicha / lerFicha / planImport" }
      ],
      showcaseIcons: [],
      packs: [],
      automated: [
        "Leitura nativa de PDF editável (2 pág.), ficha Área de RPG (4 pág.), planilha .xlsx (com leitura de notas/comentários de célula) e leitor genérico para PDF/docx/txt/md/csv/json/html",
        "Importa nome, raça, classes e multiclasse, origem (+ poder único via origens-t20), atributos, perícias treinadas e bônus, PV/PM, T$, divindade, poderes, defeitos, magias, armas, armadura/escudo e equipamentos",
        "Casa nomes nos compêndios do sistema, suplementos-de-arton, origens-t20 e classes-extras-t20 (adicionando habilidades fixas de nível de Cruzado, Sentinela, Comandante, Miragem, Capanga e Místico)",
        "Extrai melhorias, encantos e materiais direto do nome dos itens, armas, armaduras e escudos e aplica pela API do t20-hayd-itens (ou fallback via classes-extras-t20)",
        "Expõe API em game.modules.get('importador-fichas-t20').api (importarFicha, lerFicha, planImport, applyImport)"
      ],
      manual: [
        "Conferência final da ficha após importação (o sistema recalcula PV, PM e Defesa)",
        "Raças com atributos de escolha livre (ex.: Humano) em planilhas sem bônus racial explícito"
      ],
      integrations: ["tormenta20", "t20-hayd-itens", "t20-hayd-loja", "classes-extras-t20", "origens-t20", "suplementos-de-arton", "t20-sidebar"]
    },
    {
      id: "reliquias-do-apocalipse",
      title: "As Relíquias do Apocalipse",
      shortTitle: "Relíquias do Apocalipse",
      version: "1.2.3",
      status: "ativo",
      category: "campanha",
      style: "reliquias",
      compat: "Foundry v13 (T20 1.5+)",
      eyebrow: "Ambientação Própria · Gudar · Energia Divina & Forja",
      summary: "Módulo completo de ambientação própria sobre o Tormenta20: Energia Divina (ED), Sanidade, Técnicas Divinas, A Forja de Gudar (+1 a +10 + 15 materiais + Runas), crítico próprio em d100, tema visual exclusivo e livro inteiro em diários.",
      manifest: "https://raw.githubusercontent.com/rpgascencion/Reliquias-do-Apocalipse/main/module.json",
      github: "https://github.com/rpgascencion/Reliquias-do-Apocalipse",
      stats: "5 compêndios · 73 documentos · 5 Active Effects",
      kpis: [
        { val: "5", label: "Compêndios", sub: "Livro, armas, forja, bênçãos e mestre" },
        { val: "73", label: "Documentos", sub: "Diários, armas, pedras, materiais e relíquias" },
        { val: "+10", label: "Forja de Gudar", sub: "15 materiais ancestrais + Runas" },
        { val: "ED", label: "Energia & Sanidade", sub: "Recursos na ficha e barras de token" }
      ],
      showcaseIcons: [],
      reliquiasArt: {
        cover: "../assets/reliquias/img/capa-livro.webp",
        map: "../assets/reliquias/img/mapa-gudar.webp"
      },
      packs: [
        { nome: "Relíquias: Livro Básico", id: "livro", docs: "7 diários", desc: "Livro completo da ambientação com regras, história, mapa de Gudar e links clicáveis para todos os itens." },
        { nome: "Relíquias: Armas e Armaduras", id: "equipamentos", docs: "10 itens · 3 efeitos", desc: "5 armas de fogo arcanas com pente, 3 armaduras e 2 escudos próprios." },
        { nome: "Relíquias: Forja e Materiais", id: "forja", docs: "35 itens", desc: "Pedras de Aprimoramento +1 a +10, Ladrilhos +1 a +10 e 15 Materiais Ancestrais." },
        { nome: "Relíquias: Bênçãos e Técnicas", id: "bencaos", docs: "13 modelos", desc: "Modelos prontos de Bênção, Marca e Técnicas Divinas (Níveis 0 a 5)." },
        { nome: "Relíquias: Itens do Mestre", id: "reliquias", docs: "8 itens · 2 efeitos", desc: "Relíquias, Runas e magias exclusivas reservadas ao Mestre." }
      ],
      automated: [
        "Energia Divina (ED) e Sanidade calculados e expostos em system.resources.ed e system.resources.sanidade (compatíveis com barras de token)",
        "Técnicas Divinas ativas descontam ED (bloqueiam sem saldo) e passivas reservam ED do máximo; descanso recupera ED automaticamente",
        "A Forja de Gudar (+1 a +10) integrada tanto na aba nativa enhancements quanto na aba hayd-itens: consome pedra/ladrilho e Midares, escala passos/Defesa, aplica materiais ancestrais (+1/+4/+7/+10) e slot de Runa",
        "Crítico do livro: no 20 natural rola d100 de confirmação (≤ 25) e oferece botão de dano multiplicado pelo atributo de ataque",
        "Distribuidor de atributos do livro (inicia em 1, 6 pontos, faixa –3 a +3) + tema escuro obsidiana/roxo integrado ao t20-sidebar e ao t20-hayd-ui (.t20a-dm)"
      ],
      manual: [
        "Efeitos situacionais de cena (Mirar, Coronha, Pente Estendido, Infusão Elemental, Injeção Alquímica, recarga de armas de fogo e efeitos +10 de materiais)"
      ],
      integrations: ["tormenta20", "t20-sidebar", "t20-hayd-itens", "t20-hayd-ui"]
    },
    {
      id: "agrupador-t20",
      title: "Agrupador de Magias e Poderes (T20)",
      shortTitle: "Agrupador (T20)",
      version: "1.0.2",
      status: "ativo",
      category: "ui",
      style: "t20",
      compat: "Foundry v11 – v14",
      eyebrow: "Organização na Ficha · Drag-and-Drop · Contraste Automático",
      summary: "Módulo unificado que organiza Magias (mantendo círculos internos) e Poderes em pastas customizáveis com cor e arrastar-e-soltar direto na ficha do personagem.",
      manifest: "https://raw.githubusercontent.com/rpgascencion/agrupador-t20/main/module.json",
      github: "https://github.com/rpgascencion/agrupador-t20",
      stats: "Drag-and-drop · Cores customizáveis · Contraste automático",
      kpis: [
        { val: "2 em 1", label: "Magias e Poderes", sub: "Unifica os dois agrupadores antigos" },
        { val: "100%", label: "Flags preservadas", sub: "Não perde pastas já criadas" },
        { val: "v11–14", label: "Compatibilidade", sub: "Sem _templateCache global" },
        { val: "Auto", label: "Contraste UI", sub: "Compatível com t20-hayd-ui escuro" }
      ],
      showcaseIcons: [],
      packs: [],
      automated: [
        "Unifica agrupador-magias-t20 e modulo-agrupamento-poderes sem colisão de classes",
        "Preserva 100% das pastas já criadas nas fichas existentes (flags legadas em agrupador-magias-t20 e tormenta20)",
        "Contraste automático no tema escuro t20-hayd-ui via cascata CSS (--t20a-text-* → --t20dm-text-* → --color-text-dark-*)",
        "Override seguro de templates compatível com Foundry v13/v14 (sem dependência de _templateCache global)"
      ],
      manual: [
        "Organização e nomeação das pastas é livre por personagem na própria ficha"
      ],
      integrations: ["tormenta20", "t20-hayd-ui"]
    },
    {
      id: "passo-critico-t20",
      title: "Passo no Crítico (T20)",
      shortTitle: "Passo no Crítico",
      version: "1.0.2",
      status: "ativo",
      category: "automacao",
      style: "t20",
      compat: "Foundry v12 – v14 (requer lib-wrapper)",
      eyebrow: "Combate · Escala Oficial de Passos de Dano",
      summary: "Aumenta automaticamente o passo de dano de armas configuradas (ex.: Espada de Obsidiana) em 1 ou mais passos ANTES da multiplicação de crítico.",
      manifest: "https://raw.githubusercontent.com/rpgascencion/passo-critico-t20/main/module.json",
      github: "https://github.com/rpgascencion/passo-critico-t20",
      stats: "100% automático no acerto crítico",
      kpis: [
        { val: "+Passo", label: "Antes do Crítico", sub: "Escala o dado antes de multiplicar" },
        { val: "libWrapper", label: "Hook seguro", sub: "Sem conflito com outros módulos" },
        { val: "v12–14", label: "Foundry VTT", sub: "Corrigido para documentClass v13+" },
        { val: "0", label: "Cliques extras", sub: "Dispara direto na rolagem de dano" }
      ],
      showcaseIcons: [],
      packs: [],
      automated: [
        "Intercepta CONFIG.Item.documentClass.prototype.rollDamage via libWrapper (corrigido para Foundry v13+)",
        "Detecta crítico automaticamente e sobe o dado na tabela oficial de passos de dano de Tormenta20 antes da multiplicação"
      ],
      manual: [
        "Configurar quais armas recebem a regra nas configurações do módulo"
      ],
      integrations: ["tormenta20", "lib-wrapper"]
    },
    {
      id: "tokens-dinamicos-t20",
      title: "Tokens Dinâmicos (T20)",
      shortTitle: "Tokens Dinâmicos",
      version: "1.2.0",
      status: "ativo",
      category: "ui",
      style: "t20",
      compat: "Foundry v12 – v14",
      eyebrow: "Troca Rápida · Triggers (Efeito, Item e PV) · Tokenizer 1 & 2 · T20 HUD",
      summary: "Adiciona botão 'Tokens' no cabeçalho da ficha, no Token HUD e no T20 - HUD de Ações para trocar presets de token, retrato, dimensões da grade e anel dinâmico, com seletor visual pesquisável, triggers por Efeito Ativo, Item Equipado e Vida (PV % ou fixo) e suporte a Tokenizer 1 & 2.",
      manifest: "https://raw.githubusercontent.com/rpgascencion/tokens-dinamicos-t20/main/module.json",
      github: "https://github.com/rpgascencion/tokens-dinamicos-t20",
      stats: "Presets 1-clique · Triggers Efeito/Item/PV · Tokenizer 1 & 2 · t20-acoes-hud",
      kpis: [
        { val: "1 clique", label: "Ficha / HUD", sub: "Cabeçalho, Token HUD e t20-acoes-hud" },
        { val: "3 tipos", label: "Triggers Automáticos", sub: "Efeito Ativo, Item Equipado e Vida (PV)" },
        { val: "% ou PV", label: "Fases de Boss", sub: "Funciona até em tokens não-vinculados" },
        { val: "Tk 1 & 2", label: "Integração Nativa", sub: "Preserva camadas e Anel Dinâmico" }
      ],
      showcaseIcons: [],
      packs: [],
      automated: [
        "Botão rápido 'Tokens' no cabeçalho da ficha (Ficha Hayd, ficha padrão T20 e AppV2 na v14), no Token HUD e no cabeçalho do T20 - HUD de Ações (t20-acoes-hud, layouts compacto e largo)",
        "Troca token na cena + protótipo, com opções por preset para trocar retrato (avatar), Dimensões (Espaços da Grade), escala visual e Anel Dinâmico — preservando sempre alterações manuais de tamanho/escala",
        "Triggers automáticos por Efeito Ativo/Condição, Item Equipado e Vida/PV (% ou PV fixos, ideal para fases de boss inclusive em tokens não-vinculados) com seletor visual pesquisável, combinação E/OU, negação, prioridade e reversão automática",
        "Integração direta com Tokenizer 2 (openEditorStandalone preservando layerStack e ring) e Tokenizer clássico (Tokenizer.launch), além de FilePicker nativo"
      ],
      manual: [
        "Configurar os presets de imagem e os triggers por personagem ou ameaça no gerenciador"
      ],
      integrations: ["tormenta20", "t20-hayd-ui", "t20-acoes-hud", "tokenizer-2", "vtta-tokenizer"]
    },
    {
      id: "t20-sidebar",
      title: "T20 Sidebar",
      shortTitle: "T20 Sidebar",
      version: "2.1.3",
      status: "ativo",
      category: "ui",
      style: "t20",
      compat: "Foundry v13 – v14",
      eyebrow: "Identidade Visual Livro Básico · Claro & Escuro",
      summary: "Estiliza todas as abas da barra lateral do Foundry com a identidade visual do Livro Básico de Tormenta20, com modo claro e escuro individual por jogador.",
      manifest: "https://raw.githubusercontent.com/rpgascencion/t20-sidebar/main/module.json",
      github: "https://github.com/rpgascencion/t20-sidebar",
      stats: "Modo claro/escuro por jogador · Kit visual compartilhado",
      kpis: [
        { val: "2", label: "Temas nativos", sub: "Pergaminho (claro) e Rubro Escuro" },
        { val: "6", label: "Fontes oficiais", sub: "Tormenta20, Iowan e Source Sans" },
        { val: "Todas", label: "Abas estilizadas", sub: "Inclusive abas de módulos novos" },
        { val: "Hook", label: "Extensível", sub: "Dispara t20-sidebar.tabStyled" }
      ],
      showcaseIcons: [],
      packs: [],
      automated: [
        "Aplica automaticamente a classe .t20-tab em todas as abas (inclusive abas de novos módulos) e dispara o hook t20-sidebar.tabStyled",
        "Fornece o kit de fontes (Tormenta20, Iowan Old Style, Source Sans Pro) e texturas (papel, faixas, botões) reutilizado por origens-t20, importador-fichas-t20 e Relíquias do Apocalipse"
      ],
      manual: [
        "Escolha entre modo claro e escuro nas configurações de cliente de cada jogador"
      ],
      integrations: ["reliquias-do-apocalipse", "importador-fichas-t20", "origens-t20"]
    },
    {
      id: "jornadas-heroicas-t20",
      title: "Jornadas Heroicas (T20) — Coleção Unificada",
      shortTitle: "Jornadas Heroicas (T20)",
      version: "1.0.0",
      status: "ativo",
      category: "campanha",
      style: "t20",
      compat: "Foundry v13 – v14 (T20 1.5+)",
      eyebrow: "3 Campanhas Completas (Nv. 1–20) · Estrutura Limpa em 3 Pastas · Importador 1-Clique",
      summary: "Módulo unificado que reúne Coração de Rubi (JdA), Duelo de Dragões (#01–#20) e A Libertação de Valkaria (Edição 2025) em uma estrutura limpa de 3 pastas nos compêndios: Importar Aventuras (32 Aventuras 1-clique que criam automaticamente as pastas de Criaturas, Mapas, Diários e Itens no mundo — sem poluir os compêndios com atores soltos), Itens, Armas e Recompensas (138 documentos) e Distinções, Raças e Origens (48 documentos) — 100% local em .webp.",
      manifest: "https://raw.githubusercontent.com/rpgascencion/jornadas-heroicas-t20/main/module.json",
      github: "https://github.com/rpgascencion/jornadas-heroicas-t20",
      stats: "3 pastas · 5 compêndios · 32 Aventuras (Importar) · 186 Itens/Distinções · 369 Atores · 162 Mapas",
      kpis: [
        { val: "32", label: "Aventuras (Importar)", sub: "Coração de Rubi (6) · Duelo de Dragões (20) · Libertação de Valkaria (6)" },
        { val: "138", label: "Itens & Recompensas", sub: "Pasta exclusiva com armas, artefatos, Rhond, alquímicos e Panteão Clássico" },
        { val: "48", label: "Distinções, Raças & Origens", sub: "Cavaleiro Cerúleo, Andarilho, Cavaleiro Libertador, Naidora e 23 Escolhidos" },
        { val: "369", label: "Criaturas sob Demanda", sub: "Importadas em pastas próprias ao clicar em 'Importar Aventura' (+ 162 mapas)" }
      ],
      showcaseIcons: [],
      packs: [
        { nome: "Importar Aventuras — Coração de Rubi", id: "jh-coracao-de-rubi-aventuras", docs: "6 Aventuras nativas (86 atores · 76 mapas · 7 diários)", desc: "Pasta Importar Aventuras: clique em 'Importar Aventura' (Aventuras 1 a 6) para criar automaticamente no mundo as pastas organizadas de Criaturas/Perigos, Mapas VTT, Handouts e Itens." },
        { nome: "Importar Aventuras — Duelo de Dragões", id: "jh-duelo-de-dragoes-aventuras", docs: "20 Aventuras nativas (185 atores · 65 mapas · 24 diários)", desc: "Pasta Importar Aventuras: todas as 20 edições (#01 a #20) com capas oficiais, 15 Perigos Complexos, 6 Dragões-Reis, 65 mapas táticos e 29 handouts oficiais." },
        { nome: "Importar Aventuras — Libertação de Valkaria", id: "jh-libertacao-de-valkaria-aventuras", docs: "6 Aventuras nativas (98 atores · 21 mapas · 24 diários)", desc: "Pasta Importar Aventuras: Ato 0 (Prólogo & Candeh'ssa com 29 NPCs) + Atos 1–5 (20 Masmorras Divinas, 2 Perigos Complexos, Avatar de Valkaria ND S e 21 mapas limpos sem numeração de mestre)." },
        { nome: "Itens, Armas e Recompensas", id: "jh-itens", docs: "138 itens em pastas por campanha", desc: "Pasta dedicada de Itens: armas, armaduras, acessórios, artefatos (Coração de Rubi, Parvathar, Espada Enigma, Cetro do Poder Usurpado, O Desbravador em 6 formas, Lágrima de Valkaria, Ovo da Fênix), 28 propriedades de Rhond, alquímicos, culinária, parceiros e 13 poderes do Panteão Clássico." },
        { nome: "Distinções, Raças e Origens", id: "jh-distincoes", docs: "48 itens em 5 pastas dedicadas", desc: "Pasta dedicada para fichas de jogador: Distinção Cavaleiro Cerúleo, Raça Naidora, Distinção Andarilho do Horizonte, Distinção Cavaleiro Libertador e Origem Criação dos Deuses + todos os 23 poderes Escolhido dos Deuses." }
      ],
      automated: [
        "Estrutura ultra limpa nos compêndios: apenas 3 pastas (Importar Aventuras, Itens/Recompensas e Distinções/Raças/Origens) — sem compêndio solto de criaturas",
        "Ao clicar em 'Importar Aventura' em qualquer uma das 32 aventuras, as pastas de Criaturas/Ameaças/Perigos, Mapas/Cenas, Diários e Itens são criadas organizadas diretamente no Mundo",
        "100% dos assets locais em .webp (2.441 caminhos verificados, 0 URLs externas, 0 arquivos quebrados) com tokens oficiais nas molduras T20 (1q, 2q, 3q, 6q e pj)",
        "Compatível com Foundry VTT v13 e v14 (scripts/compat-v14.mjs) e aviso automático de conflito se algum módulo avulso antigo estiver ativo"
      ],
      manual: [
        "Desative os módulos avulsos antigos (coracao-de-rubi-t20, duelo-de-dragoes-t20 e libertacao-de-valkaria-t20) ao migrar para este módulo unificado",
        "Guerra Artoniana não está incluída por ausência de pacote oficial de assets VTT"
      ],
      integrations: ["tormenta20"]
    },
    {
      id: "coracao-de-rubi-t20",
      title: "Jornada Heroica: Coração de Rubi (T20)",
      shortTitle: "Coração de Rubi",
      version: "1.2.0",
      status: "legado",
      category: "campanha",
      style: "t20",
      compat: "Foundry v13 – v14 (T20 1.5+)",
      eyebrow: "Jornada Heroica Completa · Assets Oficiais Jambô/T20 · Importador 1-Clique",
      summary: "Adaptação completa da Jornada Heroica: Coração de Rubi (2ª Edição — Jogo do Ano) para Foundry VTT: 6 Aventuras nativas com botão 'Importar Aventura' e capas oficiais do livro, 86 atores (79 ameaças/NPCs + 7 Perigos Complexos) com 50 tokens oficiais Jambô/T20 e molduras oficiais por tamanho, 81 itens/armas/artefatos/poderes (incluindo as 28 propriedades das Armas de Rhond), 76 mapas (5 oficiais do livro + 71 mapas táticos VTT) e 7 diários com 12 handouts oficiais — 100% local em .webp.",
      manifest: "https://raw.githubusercontent.com/rpgascencion/coracao-de-rubi-t20/main/module.json",
      github: "https://github.com/rpgascencion/coracao-de-rubi-t20",
      stats: "5 compêndios · 6 Aventuras (Importar) · 256 documentos · 76 mapas",
      kpis: [
        { val: "6", label: "Aventuras (Importar)", sub: "Capas oficiais do livro + 'Importar Aventura' em 1 clique" },
        { val: "86", label: "Ameaças & Perigos", sub: "79 criaturas (50 tokens oficiais Jambô/T20) + 7 Perigos" },
        { val: "76", label: "Mapas & Cenas", sub: "5 mapas oficiais do livro + 71 mapas táticos VTT" },
        { val: "81", label: "Itens & 7 Diários", sub: "12 handouts oficiais + artefatos e 28 prop. Rhond" }
      ],
      showcaseIcons: [],
      packs: [
        { nome: "Coração de Rubi — Aventuras (Importar)", id: "coracao-de-rubi-aventuras", docs: "6 Aventuras nativas (type: Adventure)", desc: "Igual aos módulos oficiais de campanha: abra a Aventura 1 a 6 com capa oficial do livro e resumo, e clique em 'Importar Aventura' para trazer automaticamente atores, perigos, itens, mapas e diários de handouts já separados em pastas." },
        { nome: "Coração de Rubi — Ameaças e Perigos", id: "coracao-de-rubi-ameacas", docs: "86 atores em 7 pastas", desc: "Aventuras 1 a 6 completas (incluindo Mamãe Glop, Mago Matador, Três Espectros Invisíveis, ARQUEMIS-B, Príncipe Conrad Kor Kovith, Reator de Tormenta, os 4 Cardeais de Aharadak, Ezequias Heldret e Rhond) com 50 tokens oficiais Jambô/T20 + todos os 7 Perigos Complexos." },
        { nome: "Coração de Rubi — Itens, Armas e Poderes", id: "coracao-de-rubi-itens", docs: "81 itens em 7 pastas", desc: "13 armas (Arsenal de Rhond, Espada da Tormenta, Adaga do Último Suspiro, Bacamarte), 8 armaduras/acessórios, 2 artefatos (Parvathar e Coração de Rubi), 11 alquímicos/consumíveis, 9 tesouros, 10 poderes/parceiros (Mahou-Jutsu, Reynard, Masaru) e as 28 Propriedades das Armas de Rhond." },
        { nome: "Coração de Rubi — Mapas e Cenas", id: "coracao-de-rubi-cenas", docs: "76 cenas em 6 pastas", desc: "5 mapas oficiais do livro (Mapa Oficial de Yuvalin + 4 andares oficiais das Minas Heldret) + 71 mapas táticos VTT das Aventuras 1 a 6 (Bac Arat, Vectora, Sckharshantallas, Uivantes, Batalha ARQUEMIS-B, Arena Rhond, Ahar'kadhan e Ritual da Essência) com grade métrica 1,5m." },
        { nome: "Coração de Rubi — Diários e Handouts", id: "coracao-de-rubi-diarios", docs: "7 diários · 12 handouts oficiais", desc: "Diários ilustrados organizados por aventura contendo 12 handouts oficiais extraídos do livro Coração de Rubi (Yuvalin, Mural de Aventuras, Laboratório de Tallaka, Cassino de Rà, Uivantes, ARQUEMIS-B, Conrad, Cardeais da Tormenta e Ahar'kadhan)." }
      ],
      automated: [
        "Compêndio nativo de Aventuras (type: Adventure) com 6 capas oficiais do livro e botão 'Importar Aventura' em 1 clique para cada aventura, criando automaticamente pastas organizadas de Atores, Itens, Cenas e Diários no mundo",
        "100% das 79 ameaças e NPCs das Aventuras 1 a 6 com ataques e habilidades roláveis embutidos, perícias e Defesas calibradas pela 2ª Edição (Jogo do Ano)",
        "Todos os 7 Perigos Complexos como atores nativos (type: hazard) com objetivo, efeitos e ações completas (Fuga dos Papa-Dim, Burocracia Arcana, Jogo de Influências, Desmoronamento, Perseguição Celeste, O Código Lefeu e O Ritual da Essência)",
        "50 tokens atualizados para artes oficiais Jambô/Tormenta20 (artes do livro Coração de Rubi, tokens pop-out nativos de Revista T20 Extras e pacote oficial T20 com molduras oficiais por tamanho 1q/2q/3q/6q/PJ) — zero emblemas genéricos em criaturas e zero links externos",
        "81 itens com efeitos ativos (Mahou-Jutsu, Armadura Rubra, Manopla dos Anões, Couraça Cáustica, Pomada Protetora, Lançador Alquímico, Parceiros e Propriedades das Armas de Rhond) com compatibilidade automática v13/v14 via compat-v14.mjs",
        "76 mapas locais em .webp (5 mapas oficiais do livro + 71 mapas táticos VTT) com grade métrica pré-configurada + 7 diários com 12 handouts oficiais do livro"
      ],
      manual: [
        "Personalização das melhorias/encantos escolhidos pelos jogadores nas Armas de Rhond e Armaduras Rubras",
        "Paredes de iluminação dinâmica e posicionamento de tokens nas cenas ficam livres para ajuste do mestre"
      ],
      integrations: ["tormenta20"]
    },
    {
      id: "duelo-de-dragoes-t20",
      title: "Revista Tormenta20: Duelo de Dragões (T20)",
      shortTitle: "Duelo de Dragões",
      version: "1.2.0",
      status: "legado",
      category: "campanha",
      style: "t20",
      compat: "Foundry v13 – v14 (T20 1.5+)",
      eyebrow: "Campanha Completa #01 a #20 · Assets Oficiais da Revista · Importador 1-Clique",
      summary: "Adaptação completa da campanha Duelo de Dragões (Revista Tormenta20 #01 a #20, do 1º ao 20º nível) para Foundry VTT: 20 Aventuras nativas com botão 'Importar Aventura' e capas oficiais, 185 atores (170 ameaças/NPCs incluindo os 6 Dragões-Reis, Edauros e Uriel + 15 Perigos Complexos) com 129 tokens oficiais da Jambô, 41 itens/opções de jogador (raça Naidora, distinção Cavaleiro Cerúleo, Espada Enigma, Cetro do Poder Usurpado, armas, artefatos, pratos, venenos, materiais e poderes), 65 mapas táticos e 24 diários com 29 handouts oficiais — 100% local em .webp.",
      manifest: "https://raw.githubusercontent.com/rpgascencion/duelo-de-dragoes-t20/main/module.json",
      github: "https://github.com/rpgascencion/duelo-de-dragoes-t20",
      stats: "5 compêndios · 20 Aventuras (Importar) · 335 documentos · 65 mapas",
      kpis: [
        { val: "20", label: "Aventuras (Importar)", sub: "Edições #01–#20 com 'Importar Aventura' em 1 clique" },
        { val: "185", label: "Ameaças & Perigos", sub: "170 criaturas (129 tokens oficiais Jambô) + 15 Perigos" },
        { val: "65", label: "Mapas Táticos", sub: "56 oficiais da revista (#01–#19) + 7 com paredes/luz + 2 (#20)" },
        { val: "41", label: "Itens, Raça & Distinção", sub: "Naidora, Cavaleiro Cerúleo, artefatos + 24 diários (29 handouts)" }
      ],
      showcaseIcons: [
        ["cavaleiro-ceruleo", "Cavaleiro Cerúleo"],
        ["naidora", "Naidora"],
        ["espada-enigma", "Espada Enigma"],
        ["cetro-usurpado", "Cetro do Poder Usurpado"]
      ],
      packs: [
        { nome: "Duelo de Dragões — Aventuras (Importar)", id: "duelo-de-dragoes-aventuras", docs: "20 Aventuras nativas (type: Adventure)", desc: "Todas as 20 edições (Inverno Inesperado #01 até Duelo de Dragões #20) com capas oficiais, resumo, pastas organizadas e botão nativo 'Importar Aventura' de 1 clique." },
        { nome: "Duelo de Dragões — Ameaças e Perigos", id: "duelo-de-dragoes-ameacas", docs: "185 atores em 21 pastas", desc: "Todas as ameaças e NPCs de #01 a #20 (incluindo Uriel #07, Trishantyr, Stridnix, Khirollandra, Mojo'sarindi, Ullgrivizztan, Lyuba, Edauros e todos os 6 Dragões-Reis: Sckhar, Benthos, Hydora, Mzzileyn, Zadbblein e Beluhga) com 129 tokens oficiais da Jambô + todos os 15 Perigos Complexos." },
        { nome: "Duelo de Dragões — Itens, Armas e Poderes", id: "duelo-de-dragoes-itens", docs: "41 itens em 6 pastas", desc: "Raça Naidora (type: race com grants automáticos), Distinção Cavaleiro Cerúleo (6 poderes com rolltags), Espada Enigma (formas Escudo/Lua/Pilar), Cetro do Poder Usurpado (Raio Arcano + sinergias dracônicas), Lança do Guerreiro Dragão, Pistola-Punhal, Katar, Arpão, Casaco Braseiro, Coroa das Serpes, Pentalépide, Hexalépide, Culinária, Venenos, Soro Supremo, Vidro Selentino, Quitina Razza, Melhorias Guarda/Tesoura, Método Zaratt e Parceiros." },
        { nome: "Duelo de Dragões — Mapas e Cenas", id: "duelo-de-dragoes-cenas", docs: "65 cenas em 20 pastas", desc: "Todos os 56 mapas táticos oficiais da Jambô (#01 a #19, versões limpas sem grid + versão Mestre do Covil dos Cultistas) + 7 cenas extras com paredes e iluminação pré-configuradas + 2 mapas épicos da Edição #20, todos em .webp com grade métrica 1,5m." },
        { nome: "Duelo de Dragões — Diários e Handouts", id: "duelo-de-dragoes-diarios", docs: "24 diários em 2 pastas", desc: "Guia geral dos 4 Patamares, notas de aventura importadas (#01 e #02) e 29 handouts oficiais ilustrados em .webp: 4 Cartas no Alojamento, Jogo da Concha, Terra dos Pequenos, Carta da Cerise, Aparelho de Mana, Vista de Villent, Brasão Cerúleo, Castelo Monteclaro, Pentalépide, Carta para o Barão, 6 Correspondências de Edauros, Dia do Tributo, Montanha da Tempestade e Hexalépide Draco-Real." }
      ],
      automated: [
        "Compêndio nativo de Aventuras (type: Adventure) com botão 'Importar Aventura' em 1 clique para cada uma das 20 edições (#01 a #20), trazendo pastas organizadas de Atores, Itens, Cenas e Diários",
        "100% das ameaças e NPCs de #01 a #20 (incluindo todas as edições #11 a #20 inéditas no Foundry, os 6 Dragões-Reis, Edauros e Uriel #07) com ataques e habilidades roláveis embutidos",
        "Todos os 15 Perigos Complexos como atores nativos (type: hazard): Jornada pelos Esgotos, Fuga da Torre, Obter Recursos, Avalanche Menor, Ermos Gelados, Céus Hostis, Deslizamento, Tempestade Fluvial, Tyros, Thenarallan, Incêndio, Museu de Durtras, Presentes para Sckhar, Jornada Subaquática e Vagalhão Kobold",
        "163 tokens locais (.webp): 129 tokens oficiais da Jambô Editora (já com molduras oficiais T20 por tamanho e efeito pop-out) + 19 tokens com moldura oficial T20 + 15 emblemas de Perigos Complexos — zero links externos",
        "41 itens/opções de jogador exclusivos com Active Effects: Raça Naidora (grants automáticos), Distinção Cavaleiro Cerúleo (rolltag @CavaleiroCeruleo), Espada Enigma, Cetro do Poder Usurpado, Casaco Braseiro, Lança do Guerreiro Dragão, Pentalépide, Hexalépide, Coroa das Serpes, Culinária, Venenos e Parceiros + compatibilidade v13/v14 via compat-v14.mjs",
        "65 mapas táticos locais em .webp (56 mapas oficiais da Jambô #01–#19 + 7 cenas com paredes e iluminação do Foundry já escaladas + 2 da #20) + 24 diários com 29 handouts oficiais"
      ],
      manual: [
        "Escolha de presentes no Dia do Tributo (#16) e aliança entre Stridnix ou Khirollandra conduzidas narrativamente pelo mestre",
        "Posicionamento inicial de tokens nas cenas táticas livre para ajuste conforme o ritmo da mesa"
      ],
      integrations: ["tormenta20"]
    },
    {
      id: "libertacao-de-valkaria-t20",
      title: "Jornada Heroica: A Libertação de Valkaria (T20)",
      shortTitle: "Libertação de Valkaria",
      version: "1.0.1",
      status: "legado",
      category: "campanha",
      style: "t20",
      compat: "Foundry v13 – v14 (T20 1.5+)",
      eyebrow: "Jornada Heroica Completa (Nv. 1–20) · 20 Masmorras Divinas · Importador 1-Clique",
      summary: "Adaptação completa da Jornada Heroica: A Libertação de Valkaria (Edição 2025, Níveis 1 a 20) para Foundry VTT: 6 Aventuras nativas (Ato 0 Prólogo & Candeh'ssa + Atos 1–5 com os 20 Desafios Divinos), 98 atores (67 ameaças e guardiões até o Avatar de Valkaria ND S + 20 Réplicas de Guardião, 29 NPCs de Candeh'ssa com sistema de Afinidade e 2 Perigos Complexos: Procurar Covil ND 1 e Oficina Mágica ND 12) com tokens oficiais em molduras T20, 64 itens/poderes (O Desbravador em 6 formas, Lágrima de Valkaria, Ovo da Fênix, Pássaro de Fogo, Distinções Andarilho do Horizonte e Cavaleiro Libertador, Origem Criação dos Deuses + 23 Escolhido dos Deuses e 13 poderes do Panteão Clássico), 21 mapas limpos sem numeração de mestre (10 mapas VTT coloridos + 10 mapas oficiais editados + Candeh'ssa) e 24 diários completos.",
      manifest: "https://raw.githubusercontent.com/rpgascencion/libertacao-de-valkaria-t20/main/module.json",
      github: "https://github.com/rpgascencion/libertacao-de-valkaria-t20",
      stats: "5 compêndios · 6 Aventuras (Importar) · 213 documentos · 21 mapas limpos",
      kpis: [
        { val: "6", label: "Aventuras (Importar)", sub: "Ato 0 (Prólogo & Candeh'ssa) + Atos 1–5 em 1 clique" },
        { val: "98", label: "Ameaças, NPCs & Perigos", sub: "67 criaturas/guardiões + 29 NPCs Candeh'ssa + 2 Perigos" },
        { val: "21", label: "Mapas Limpos", sub: "10 VTT coloridos (1–10) + 10 oficiais sem numeração (11–20) + Candeh'ssa" },
        { val: "64", label: "Itens & 24 Diários", sub: "2 Distinções, 23 Escolhidos, Panteão Clássico & 34 Active Effects" }
      ],
      showcaseIcons: [],
      packs: [
        { nome: "Libertação de Valkaria — Aventuras (Importar)", id: "libertacao-valkaria-aventuras", docs: "6 Aventuras nativas (type: Adventure)", desc: "Ato 0 (Prólogo & Candeh'ssa) e Atos 1 a 5 (Desafios 1–20 + Recompensas) com capas oficiais, pastas organizadas e botão nativo 'Importar Aventura' de 1 clique." },
        { nome: "Libertação de Valkaria — Ameaças e NPCs", id: "libertacao-valkaria-ameacas", docs: "98 atores em 22 pastas", desc: "Todas as 67 ameaças e guardiões dos 20 Desafios (ND 1/4 a ND S Avatar de Valkaria + 20 Réplicas de Guardião, 496 ataques/habilidades roláveis), os 29 NPCs de Interesse de Candeh'ssa e os 2 Perigos Complexos (Procurar Covil ND 1 e Oficina Mágica ND 12) com tokens oficiais em molduras T20." },
        { nome: "Libertação de Valkaria — Itens, Distinções e Poderes", id: "libertacao-valkaria-itens", docs: "64 itens em 6 pastas", desc: "O Desbravador (6 formas roláveis), Lágrima de Valkaria, O Ovo da Fênix, Pássaro de Fogo, Flâmula do Libertador, A Torre dos Libertadores, Distinções Andarilho do Horizonte e Cavaleiro Libertador, Origem Criação dos Deuses + 23 poderes Escolhido dos Deuses e 13 poderes concedidos do Panteão Clássico (Glórienn, Keenn, Ragnar e Tauron), com 34 Active Effects." },
        { nome: "Libertação de Valkaria — Mapas das 20 Masmorras", id: "libertacao-valkaria-cenas", docs: "21 cenas em 6 pastas", desc: "Candeh'ssa + todas as 20 Masmorras Divinas em .webp com grade métrica 1,5m: Desafios 1–10 em mapas VTT coloridos e Desafios 11–20 editados a partir dos mapas oficiais sem numeração de mestre (spreads duplos integrados para Lin-Wu, Wynna, Nimb e Khalmyr)." },
        { nome: "Libertação de Valkaria — Diários e Guias", id: "libertacao-valkaria-diarios", docs: "24 diários organizados", desc: "Guia da Campanha & Panteão Clássico, Prólogo, Candeh'ssa (locais, interlúdio e 29 NPCs), guias completos dos 20 Desafios Divinos (Agrado aos Deuses, Efeito Ambiental, salas e enigmas) e Epílogo/Recompensas." }
      ],
      automated: [
        "Importador nativo de Aventuras (type: Adventure) dividido em 6 Atos (Prólogo & Candeh'ssa + Desafios 1–20) trazendo Atores, Itens, Cenas e Diários já organizados em pastas",
        "Todas as 67 ameaças oficiais (496 ataques, poderes e magias roláveis embutidos), os 29 NPCs de Candeh'ssa com benefícios de Afinidade e os 2 Perigos Complexos (Procurar Covil ND 1 e Oficina Mágica ND 12)",
        "Tokens locais em .webp nas molduras oficiais T20 (1q, 2q, 3q, 6q e pj) usando artes oficiais do livro e pacote oficial da Jambô — zero URLs externas",
        "21 cenas calibradas em .webp: 10 mapas VTT coloridos (Desafios 1–10) + 10 mapas oficiais do livro editados sem círculos de numeração de mestre (Desafios 11–20) + Candeh'ssa",
        "64 documentos de jogador e recompensas com 34 Active Effects: O Desbravador (6 formas), Andarilho do Horizonte, Cavaleiro Libertador, Criação dos Deuses, 23 Escolhido dos Deuses e 13 poderes do Panteão Clássico + compat-v14.mjs"
      ],
      manual: [
        "Controle narrativo de pontos de Afinidade (PA) e Últimas Demandas dos 29 NPCs de Candeh'ssa entre as masmorras",
        "Escolha das 20 variações de Réplica de Guardião no Desafio de Valkaria conforme a composição do grupo"
      ],
      integrations: ["tormenta20"]
    },
    {
      id: "condicoes-automaticas-t20",
      title: "Condições Automáticas (T20)",
      shortTitle: "Condições Automáticas",
      version: "1.1.1",
      status: "legado",
      category: "automacao",
      style: "t20",
      compat: "Foundry v12 – v14 (absorvido pelo classes-extras-t20)",
      eyebrow: "Módulo Legado · Embutido no Classes e Extras",
      summary: "Módulo avulso original do botão 'Aplicar Condição' no chat com duração em rodadas e dano automático por turno. Hoje já está embutido dentro do classes-extras-t20.",
      manifest: "https://raw.githubusercontent.com/rpgascencion/condicoes-automaticas-t20/main/module.json",
      github: "https://github.com/rpgascencion/condicoes-automaticas-t20",
      stats: "Substituído pelo classes-extras-t20 (use só se quiser avulso)",
      kpis: [
        { val: "Legado", label: "Status", sub: "Absorvido pelo classes-extras-t20" },
        { val: "Chat", label: "Botão rápido", sub: "Aplica condições no alvo direto do card" },
        { val: "Turno", label: "Dano contínuo", sub: "Rola dano e teste de resistência" },
        { val: "28+", label: "Condições HUD", sub: "Lê condições extras em statusEffects" }
      ],
      showcaseIcons: [],
      packs: [],
      automated: [
        "Botão 'Aplicar Condição' no chat (ao lado do dano) com duração em rodadas/cena/manual",
        "Dano contínuo automático no início do turno do alvo com diálogo de teste de resistência padrão (ex.: Sangrando Fort CD 15)",
        "Lê também as 28 condições extras registradas em CONFIG.statusEffects"
      ],
      manual: [
        "Desative este módulo se já estiver usando o classes-extras-t20 no mesmo mundo para não duplicar botões"
      ],
      integrations: ["tormenta20"]
    }
  ],

  catalogo: [
    { nome: "Místico", icon: "mistico", tipo: "classe", fonte: "Dragão Brasil #233 (p. 22–32)", modulo: "classes-extras-t20", detalhe: "16+4 PV, 4 PM + Sab, 10 habilidades (Afinidade Elemental com RD escalável em 6 elementos, Combate Elemental +1d6/PM + ataque +2×círculo, Sexto Sentido min(@sab,@nvl.mistico), Afinidade Concentrada +2 CD/+1d, Comunhão Suprema), 33 poderes, 13 Ditames e 18 ordens de Guias Elementais." },
    { nome: "Capanga", icon: "capanga", tipo: "classe", fonte: "Dragão Brasil #223 (p. 63–65)", modulo: "classes-extras-t20", detalhe: "Variante do Ladino (12+3 PV, 4 PM): Ataque Furtivo Brutal ((floor((@nvl.capanga+1)/2))d8), Rápido e Rasteiro (+2/+4/+6 Defesa/Iniciativa/dano), Cara Feia (+5), Flanquear Aprimorado (+2) e Debulhar Inimigos (5 PM)." },
    { nome: "Cruzado", icon: "cruzado", tipo: "classe", fonte: "Dragão Brasil #223 (p. 65–67)", modulo: "classes-extras-t20", detalhe: "16+4 PV, 5 PM + Sab, conjuração Sabedoria, perícias e habilidades de classe marcadas com nível para o importador." },
    { nome: "Miragem", icon: "miragem", tipo: "classe", fonte: "Dragão Brasil #211 (p. 49–51) / #231 (p. 13–14)", modulo: "classes-extras-t20", detalhe: "Variante do Caçador revisada na DB #231 (3 PM/nível): Dança da Areia (1 PM com armas, dado escala a cada 4 níveis), Cortina de Poeira (+3 PM camuflagem leve), Passo do Deserto, Mestre do Deserto (2 PM RD 20 / 2 PM ataque extra) e 5 poderes de caçador." },
    { nome: "Sentinela", icon: "sentinela", tipo: "classe", fonte: "Dragão Brasil #222 (p. 60–61)", modulo: "classes-extras-t20", detalhe: "12+4 PV, 5 PM + Int, conjuração Inteligência, Gladiomancia (Defesa/Luta/dano com Int + Mago de Combate) e Ataque Extra (2 PM)." },
    { nome: "Comandante", icon: "comandante", tipo: "classe", fonte: "Dragão Brasil #222 (p. 57–60)", modulo: "classes-extras-t20", detalhe: "Autoconfiança (Car na Defesa), Coordenar (rolagem por patamar), Presença de Liderança (+2 Intimidação / +2 Carisma na cena) e 10 Direcionamentos." },

    { nome: "Campeão das Guildas", icon: "campeao-das-guildas", tipo: "distincao", fonte: "Dragão Brasil #215 (p. 77–81)", modulo: "classes-extras-t20", detalhe: "rolltag @CampeaoDasGuildas · Marca Insígnia das Guildas (+2 Dip/Intu/Inti) + Dádiva das Guildas (todas as 8 guildas de Doherimm com efeitos ativos), Mestre das Artes e Grão-Mestre por Aclamação." },
    { nome: "Centurião", icon: "centuriao", tipo: "distincao", fonte: "Dragão Brasil #215 (p. 82–84)", modulo: "classes-extras-t20", detalhe: "rolltag @Centuriao · Marca Escudo em Formação (+2 Defesa) + Comandos Tapistanos (escala Comandar e aplica em dano), É Proibido Morrer (2 PM Guerra/Inti), Falange Intrespassável, Liderar pelo Exemplo e Formação Inquebrável." },
    { nome: "Explorador Destemido", icon: "explorador-destemido", tipo: "distincao", fonte: "Dragão Brasil #215 (p. 85–88)", modulo: "classes-extras-t20", detalhe: "rolltag @ExploradorDestemido · Marca Sobrevivência Garantida (+@ExploradorDestemido em Sobrevivência) + À Prova de Tudo, Sai da Frente!, Amigo de Todos, Sempre Atento e Queixo de Pedra." },
    { nome: "Andarilho do Ocaso", icon: "andarilho-do-ocaso", tipo: "distincao", fonte: "Dragão Brasil #232 (p. 32–33)", modulo: "classes-extras-t20", detalhe: "rolltag @AndarilhoDoOcaso · Marca Transformação Indolor (–1 PM) + Licantropo Verdadeiro (ataque/Perc/Sobr/Def escalável), Caçador Noturno, Noite Imortal (PV temp 10×poderes), Presas de Sombras (+1d6/+1d8/+1d10 trevas) e Sentidos do Predador." },
    { nome: "Gêmeo do Trovão", icon: "gemeo-do-trovao", tipo: "distincao", fonte: "Dragão Brasil #233 (p. 34–37)", modulo: "classes-extras-t20", detalhe: "rolltag @GemeoDoTrovao · Marca Comunhão Elétrica (RD eletricidade 10+5×poderes, vuln. ácido, troca atributo CD) + Dínamo Vivo (raios/cargas), Atração e Repulsão, Escudo Cintilante, Salto Trovejante e Super Choque (d12/ignora RD)." },
    { nome: "Retalhador Panzajiri", icon: "retalhador-panzajiri", tipo: "distincao", fonte: "Dragão Brasil #233 (p. 38–40)", modulo: "classes-extras-t20", detalhe: "rolltag @RetalhadorPanzajiri · Marca Instinto Assassino (+2+floor/2 Furtividade e dano corte) + Talho Tenebroso (danoMultiplicavel 1d8/1d10/1d12 trevas), Ardil da Lâmina, Cortar Almas, Mortalha Afiada e Passo Instantâneo (+3m, +2 Acrobacia)." },
    { nome: "Senhor das Chamas", icon: "senhor-das-chamas", tipo: "distincao", fonte: "Dragão Brasil #233 (p. 41–43)", modulo: "classes-extras-t20", detalhe: "rolltag @SenhorDasChamas · Marca Abraço da Chama (RD fogo 10+5×poderes, vuln. frio, troca atributo CD) + Labaredas (flamejante escalável, Bola de Fogo CD Con + passos, rajada), Contos nas Cinzas (–1 PM), Em Chamas (voo/aura), Moldar Fogo (–1 PM) e Obliterar (+1d/PM)." },
    { nome: "Cavaleiro Cerúleo", icon: "cavaleiro-ceruleo", tipo: "distincao", fonte: "Revista T20 #6 — Duelo de Dragões (p. 16–17)", modulo: "duelo-de-dragoes-t20", detalhe: "rolltag @CavaleiroCeruleo · Marca Voar é Viver (Voo 12m ou +6m) + Investida Cerúlea (+1d8/+1d10/+1d12), Acrobacia Aérea (pda=false em Acrobacia, +Defesa armadura pesada), Criar o Firmamento, Nuvem de Aço (rolagem Acrobacia –5 acumulável) e Proteger Sempre (aliados +2 Def/Ref + troca com RD/resistências)." },

    { nome: "7 Raças Variantes (DB #224 e #231)", icon: "racas-variantes", tipo: "raca", fonte: "Dragão Brasil #224 (p. 58–63) e #231 (p. 29)", modulo: "classes-extras-t20", detalhe: "Itens type: race com atributos e grants automáticos: Anão da Superfície, Elfo-do-Gelo Ω (RD frio 10), Elfo-Sombrio Ω, Feérico (+ todas as 9 Bênçãos das Fadas), Medusa Dracônica (RD 5 + +1d12 elemental), Teju Ω e Sahiri (Dahllan de Halak-Tûr)." },
    { nome: "Naidora", icon: "naidora", tipo: "raca", fonte: "Revista T20 #6 — Duelo de Dragões (p. 15–16)", modulo: "duelo-de-dragoes-t20", detalhe: "Item type: race completo (Des +2, Car +1, Con –1) com grants automáticos de Alma das Nuvens (+2 vs encantamento), Asas Emplumadas (1 PM → Voo 12m, +2 Def/Ref) e Sentidos Élficos (penumbra, +2 Mist/Perc)." },
    { nome: "Qareen Ubaneri (Variante)", icon: "mistico", tipo: "raca", fonte: "Dragão Brasil #233 (p. 17)", modulo: "classes-extras-t20", detalhe: "Sab +1, +1 em dois atributos + 6 habilidades Linhagem Kipane (Água, Ar, Fogo, Luz, Terra, Trevas) com perícias, dano psíquico d*1, manobras e resistência a veneno." },

    { nome: "38 Poderes Gerais de Combate (Poderes e Combos)", icon: "poderes-combate-db", tipo: "item", fonte: "Dragão Brasil #227 (p. 57–63)", modulo: "classes-extras-t20", detalhe: "Ataque com Escudo II, Ataque Poderoso II, Costas Largas II (+15 espaços), Defesa Desarmada I–III, Esquiva II (+3 Def/Ref) e III, Flechada de Impacto/Manobra/Precisa Distante I–III, Golpe Aéreo I–III, Golpe Poderoso Explosivo I–II, Retomar Fôlego, Torrente de Flechas I–III e mais." },
    { nome: "Licantropia Artoniana (Personagens Licantropos)", icon: "licantropia", tipo: "item", fonte: "Dragão Brasil #232 (p. 13–17)", modulo: "classes-extras-t20", detalhe: "Controlar Licantropia (Poder de Destino com efeitos toggle para Forma Híbrida e Forma de Fera de Lobo, Onça, Rato, Selako e Texugo), Maldição da Licantropia (Sentidos Aguçados, Empatia, Aversão a Mitral) + armas naturais Mordida e Garras." },
    { nome: "As 10 Lâminas de Sir Duncan + Arsenal da Alvorada", icon: "laminas-sir-duncan", tipo: "item", fonte: "Dragão Brasil #221 (p. 53) e #222 (p. 78–85)", modulo: "classes-extras-t20", detalhe: "10 espadas artefatos (Gládio da Alvorada, Lâmina dos Ossos, Rapieira do Destino, Delírio Escarlate, Perdição das Brumas, Língua do Trovão, Vingança Rubra, Alfange dos Milagres, Equilíbrio, Brilhante Feérica) + 3 armas caça-vampiros (Corrente Zarihr, Lâmina de Hallias, Revérbero Carmesim)." },
    { nome: "Divinas Organizações (20 recompensas) & Bússola da Sina", icon: "divinas-organizacoes", tipo: "item", fonte: "Dragão Brasil #217 (p. 81) e #228 (p. 12–31)", modulo: "classes-extras-t20", detalhe: "Bússola da Sina + todas as 20 mecânicas das Divinas Organizações: Arco dos Arautos, Arma Silente, Máscara do Sol Dourado, Âncora Naufragista, Cítola da Paz, Rosário da Vida, Alma de Dragão, Bomba de Tinta, magia Memorizar Conhecimento, Percepção de Masmorra, Certificado de Conclusão, Previdência da Vigília e parceiros Allihennali, Guaxininjas e Reabilitador." },
    { nome: "Origens Regionais de Halak-Tûr (3) & Canção da Pedra", icon: "halak-tur", tipo: "origem", fonte: "Dragão Brasil #231 (p. 12 e 17)", modulo: "classes-extras-t20", detalhe: "Criança do Crepúsculo, Nascido nas Estepes (+2 Cav/Von/dano), Nômade Ferani (+2 Fort/Furt/dano vs desprevenidos) e Poder Concedido Canção da Pedra (Allihanna/Megalokk, druidas)." },
    { nome: "Zipana", icon: "zipana", tipo: "item", fonte: "Dragão Brasil #233 (p. 21)", modulo: "classes-extras-t20", detalhe: "Arma Marcial Leve (T$ 500, 1d4 corte, 19/x2) com 6 efeitos de uso (1 PM) e 6 efeitos de cena para Borir Zipana → 1d8 do elemento escolhido." },
    { nome: "Espada Enigma", icon: "espada-enigma", tipo: "item", fonte: "Revista T20 #6 (p. 23)", modulo: "duelo-de-dragoes-t20", detalhe: "Arma Exótica Híbrida (T$ 750, 1d6 corte, 19/x2, ágil/alongada/desbalanceada) com efeitos para Forma Escudo (+1 Def), Forma Lua (arremesso/Pontaria) e Forma Pilar (adaptável 1d8 perfuração)." },
    { nome: "Cetro do Poder Usurpado", icon: "cetro-usurpado", tipo: "item", fonte: "Revista T20 #6 (p. 24)", modulo: "duelo-de-dragoes-t20", detalhe: "Acessório menor (T$ 9.000) com Raio Arcano embutido ((max(1,@circulo))d8 essência) + efeitos para +1 passo, Kallyanach, Feiticeiro Dracônico (+2 CD) e Devoto de Kallyadranoch (Raio Elemental)." },
    { nome: "Controlar Ar & Memorizar Conhecimento", icon: "", tipo: "item", fonte: "Dragão Brasil #228 (p. 24) e #233 (p. 33)", modulo: "classes-extras-t20", detalhe: "Controlar Ar (Divina 2, Transmutação, DB #233) + Memorizar Conhecimento (Universal 2, Adivinhação, +5/+10 em informações de cenas gravadas, DB #228)." },
    { nome: "Armas de Fogo Arcanas, Armaduras e Forja", icon: "", tipo: "item", fonte: "As Relíquias do Apocalipse", modulo: "reliquias-do-apocalipse", detalhe: "5 armas de fogo arcanas com pente, 3 armaduras + 2 escudos, Pedras/Ladrilhos +1 a +10, 15 materiais ancestrais escaláveis e Runas." },
    { nome: "Coração de Rubi — Armas, Artefatos, Itens e Poderes (81)", icon: "", tipo: "item", fonte: "Jornada Heroica: Coração de Rubi (JdA)", modulo: "coracao-de-rubi-t20", detalhe: "Parvathar, Coração de Rubi (Lança de Aharadak), Espada da Tormenta, Arsenal de Rhond (6 armas lendárias), Armadura Rubra, Mahou-Jutsu, Itens de Salistick, Itens do Leilão de Bac Arat, Parceiros e todas as 28 Propriedades Específicas das Armas de Rhond." },
    { nome: "Coração de Rubi — 6 Aventuras, 86 Atores, 76 Mapas e 7 Diários", icon: "", tipo: "sistema", fonte: "Jornada Heroica: Coração de Rubi (JdA)", modulo: "coracao-de-rubi-t20", detalhe: "Aventuras 1 a 6 completas com capas oficiais do livro e importação 1-clique, 79 ameaças/NPCs (50 tokens oficiais Jambô/T20 com molduras oficiais), 7 Perigos Complexos (type: hazard), 76 mapas (5 oficiais do livro + 71 mapas táticos VTT) e 7 diários com 12 handouts oficiais." },
    { nome: "Duelo de Dragões — Armas, Artefatos, Raça, Distinção e Poderes (41)", icon: "", tipo: "item", fonte: "Revista Tormenta20 #01–#20", modulo: "duelo-de-dragoes-t20", detalhe: "Raça Naidora, Distinção Cavaleiro Cerúleo, Espada Enigma, Lança do Guerreiro Dragão, Pistola-Punhal, Katar, Arpão, Casaco Braseiro, Cetro do Poder Usurpado, Coroa das Serpes, Pentalépide de Kryzzaorin, Hexalépide Draco-Real, Culinária dos Pequenos e Sckharjagar, Veneno Batráquio, Peçonha Flamejante, Soro Supremo, Vidro Selentino, Quitina Razza, Melhorias Guarda/Tesoura, Método Zaratt e Parceiros." },
    { nome: "Duelo de Dragões — 20 Aventuras, 185 Atores, 65 Mapas e 24 Diários", icon: "", tipo: "sistema", fonte: "Revista Tormenta20 #01–#20", modulo: "duelo-de-dragoes-t20", detalhe: "Campanha completa do 1º ao 20º nível com importação 1-clique (20 Aventuras), 170 ameaças/NPCs (129 tokens oficiais da Jambô, 6 Dragões-Reis, Edauros, Uriel), 15 Perigos Complexos (type: hazard), 65 mapas (56 oficiais da revista #01–#19 + 7 com paredes/luz + 2 da #20) e 24 diários com 29 handouts oficiais." },

    { nome: "Origens do Livro Básico (35)", icon: "", tipo: "origem", fonte: "Tormenta20 JdA (p. 85–95)", modulo: "origens-t20", detalhe: "Caixa interativa de escolha de 2 benefícios (perícias, ofícios, poderes gerais/combate/Tormenta) + fluxo especial para Amnésico." },
    { nome: "Origens Especiais — Heróis de Arton (30)", icon: "", tipo: "origem", fonte: "Heróis de Arton (p. 46–53)", modulo: "origens-t20", detalhe: "Adição automática do poder único + diálogos dedicados para escolhas extras (atributo, poder, magia, habilidade de outra classe)." },
    { nome: "Origens Regionais — Atlas de Arton (66)", icon: "", tipo: "origem", fonte: "Atlas de Arton (p. 470–479)", modulo: "origens-t20", detalhe: "Adição automática do poder único (incluindo Desertor da Supremacia embutido no módulo) + escolhas de Ofício/Carisma." },
    { nome: "Origens Regionais de Ubani (4)", icon: "", tipo: "origem", fonte: "Dragão Brasil #233 (p. 20–21)", modulo: "origens-t20", detalhe: "Ajudante Nato (caixa de perícia treinada + +10 ajudar), Bori Enredado (+3 PM, +2 Mist, +1 CD), Celebrante da Vida (Dipl/Reli + +5 ubaneris) e Verdugo da Morte (Reli, proficiências, 1 PM +1d corte)." },

    { nome: "Melhorias, Materiais, Encantos e Maldições", icon: "", tipo: "sistema", fonte: "DB / Heróis / Ameaças / Wiki", modulo: "classes-extras-t20", detalhe: "33+ melhorias, 13 materiais, 26 encantos de arma e 31 maldições automatizados no sistema e injetados no t20-hayd-itens (chaves cx-*), visíveis também na T20 Hayd Loja e no Importador." },
    { nome: "28 Condições Extras (DB) + Aplicador no Chat", icon: "", tipo: "sistema", fonte: "Wiki Tormenta Collab / DB", modulo: "classes-extras-t20", detalhe: "Botão 'Aplicar Condição' no chat, contagem de rodadas, dano por turno com teste de resistência, 28 novas condições no HUD (v13 e v14) e enricher @STATUS[id]." },
    { nome: "25 Defeitos / Complicações de Idade", icon: "", tipo: "sistema", fonte: "Heróis de Arton (p. 291) + Gerais", modulo: "classes-extras-t20", detalhe: "19 complicações de idade + 6 defeitos gerais com efeitos automáticos de perícias, PV/PM, deslocamento, Carisma e efeitos de uso (Tosse, Paladar Infantil)." },
    { nome: "Passo de Dano no Crítico", icon: "", tipo: "sistema", fonte: "Regra de arma / homebrew", modulo: "passo-critico-t20", detalhe: "Wrapper global em CONFIG.Item.documentClass.prototype.rollDamage que aumenta o passo do dado antes da multiplicação de crítico." },
    { nome: "Troca de Tokens & Triggers Automáticos", icon: "", tipo: "sistema", fonte: "Ferramenta QoL (T20)", modulo: "tokens-dinamicos-t20", detalhe: "Botão rápido no cabeçalho da ficha e no Token HUD para alternar presets (token, retrato, escala e anel dinâmico), com triggers por Efeito Ativo e Item Equipado e ponte nativa para Tokenizer 1 & 2." },
    { nome: "Energia Divina, Sanidade e Forja de Gudar", icon: "", tipo: "sistema", fonte: "As Relíquias do Apocalipse", modulo: "reliquias-do-apocalipse", detalhe: "Recursos automáticos na ficha e token, controle de ED em Técnicas ativas/passivas, aprimoramento +1 a +10 na aba Forja e crítico d100." }
  ],

  intInternas: [
    { from: "importador-fichas-t20", to: "classes-extras-t20", mods: ["importador-fichas-t20", "classes-extras-t20"], desc: "Lê melhorias/encantos via API (criarEfeitosMelhorias, chavePorNome) e adiciona automaticamente habilidades fixas de classe (Cruzado, Sentinela, Comandante, Miragem, Capanga e Místico) usando flags de classe/nível." },
    { from: "importador-fichas-t20", to: "origens-t20", mods: ["importador-fichas-t20", "origens-t20"], desc: "Reconhece as origens importadas da ficha e adiciona o poder único correspondente automaticamente." },
    { from: "origens-t20 & importador-fichas-t20", to: "t20-sidebar", mods: ["origens-t20", "importador-fichas-t20", "t20-sidebar"], desc: "Reutilizam as fontes (Tormenta20, Iowan, Source Sans) e texturas (papel, faixa, botões) direto da pasta do t20-sidebar." },
    { from: "reliquias-do-apocalipse", to: "t20-sidebar", mods: ["reliquias-do-apocalipse", "t20-sidebar"], desc: "Estiliza a barra lateral com a paleta escura/roxa e a fonte oficial do livro quando o t20-sidebar está ativo." }
  ],

  intExternas: [
    { from: "classes-extras-t20", to: "t20-hayd-itens → t20-hayd-loja", mods: ["classes-extras-t20"], desc: "ponte-itens.mjs injeta melhorias, encantos, materiais e as 31 maldições (chaves cx-*) no catálogo do Hayd Itens; a Hayd Loja e o Importador passam a enxergar tudo sem configuração extra." },
    { from: "importador-fichas-t20", to: "t20-hayd-itens", mods: ["importador-fichas-t20"], desc: "Quando ativo, aplica melhorias/encantos/materiais direto pela API do t20-hayd-itens (flags, efeitos e preço compatíveis com a T20 Hayd Loja)." },
    { from: "reliquias-do-apocalipse", to: "t20-hayd-itens & t20-hayd-ui", mods: ["reliquias-do-apocalipse"], desc: "forja.mjs funciona tanto na aba nativa enhancements quanto na aba hayd-itens; reliquias.css sincroniza acentos no modo escuro .t20a-dm." },
    { from: "agrupador-t20", to: "t20-hayd-ui", mods: ["agrupador-t20"], desc: "Usa cascata CSS (--t20a-text-* → --t20dm-text-* → --color-text-dark-*) para contraste perfeito no tema escuro e no tema padrão." },
    { from: "origens-t20 & importador-fichas-t20", to: "suplementos-de-arton", mods: ["origens-t20", "importador-fichas-t20"], desc: "Buscam poderes de origem (Heróis/Atlas), poderes de classe, magias e equipamentos nos 7 compêndios do Suplementos de Arton." },
    { from: "passo-critico-t20", to: "lib-wrapper", mods: ["passo-critico-t20"], desc: "Dependência obrigatória para envolver CONFIG.Item.documentClass.prototype.rollDamage com segurança na v13/v14." },
    { from: "tokens-dinamicos-t20", to: "tokenizer-2, vtta-tokenizer & t20-hayd-ui", mods: ["tokens-dinamicos-t20"], desc: "Integra Tokenizer 2 (openEditorStandalone preservando layerStack e Dynamic Ring) e Tokenizer clássico (Tokenizer.launch) direto em cada preset, com botão no cabeçalho da Ficha Hayd e contraste adaptativo." }
  ]
};
