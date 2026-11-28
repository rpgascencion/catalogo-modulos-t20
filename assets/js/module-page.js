/**
 * Renderizador compartilhado das 8 páginas dedicadas de módulo (modulos/<id>.html).
 * Aplica automaticamente o estilo visual próprio de "As Relíquias do Apocalipse"
 * quando o módulo é reliquias-do-apocalipse.
 */
(function () {
  const { esc, copyText, openLightbox, initTheme } = window.T20Site;
  const data = window.T20_DATA;

  const TIPO_LABEL = {
    classe: "Classe",
    distincao: "Distinção",
    raca: "Raça",
    item: "Item / Magia",
    origem: "Origens",
    sistema: "Sistema / Regra"
  };
  const TIPO_SEAL = { classe: "C", distincao: "D", raca: "R", item: "I", origem: "O", sistema: "S" };

  window.renderModulePage = async function renderModulePage(moduleId) {
    const idx = data.modules.findIndex((m) => m.id === moduleId);
    const mod = data.modules[idx];
    if (!mod) return;

    const isReliquias = mod.style === "reliquias";
    if (isReliquias) {
      document.documentElement.setAttribute("data-site-style", "reliquias");
    }

    const prevMod = data.modules[(idx - 1 + data.modules.length) % data.modules.length];
    const nextMod = data.modules[(idx + 1) % data.modules.length];
    const modCatalog = data.catalogo.filter((c) => c.modulo === mod.id);
    const relInternas = data.intInternas.filter((x) => (x.mods || []).includes(mod.id));
    const relExternas = data.intExternas.filter((x) => (x.mods || []).includes(mod.id));
    const modIds = new Set(data.modules.map((m) => m.id));

    const rootEl = document.getElementById("module-page-root");
    rootEl.innerHTML = `
      <header class="masthead">
        <div class="container">
          <div class="masthead-top-bar">
            <a class="breadcrumb-link" href="../index.html">← Voltar ao Catálogo Geral</a>
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
              <div id="auth-bar" class="auth-bar"></div>
              <button id="btn-theme" type="button" class="btn-ghost-light">
                <span id="theme-label">${isReliquias ? "Modo Pergaminho de Gudar" : "Modo Rubro Escuro"}</span>
              </button>
            </div>
          </div>

          <div class="masthead-inner">
            <div>
              <div class="masthead-eyebrow">${esc(mod.eyebrow)}</div>
              <h1>${esc(mod.title)}</h1>
              <p class="masthead-desc">${esc(mod.summary)}</p>
              <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;align-items:center;">
                <span class="mod-ver-badge">v${esc(mod.version)}</span>
                <span class="status-pill ${mod.status === "ativo" ? "ativo" : "legado"}">${mod.status === "ativo" ? "Ativo" : "Legado"}</span>
                <span style="font-size:12.5px;color:var(--t20-pergaminho);opacity:0.9;">${esc(mod.compat)}</span>
              </div>
            </div>
            <div class="masthead-actions">
              <button id="btn-copy-manifest" type="button" class="btn-t20">Copiar Manifest URL</button>
              <a class="btn-ghost-light" href="${esc(mod.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              <a class="btn-ghost-light" href="#erros-modulo">Reportar erro ↓</a>
            </div>
          </div>
        </div>
      </header>
      <div class="masthead-edge" aria-hidden="true"></div>

      <main class="container">
        <!-- KPIs do módulo -->
        <section class="kpi-grid" aria-label="Números do módulo">
          ${mod.kpis.map((k) => `
            <div class="kpi-card">
              <div class="kpi-val">${esc(k.val)}</div>
              <div class="kpi-label">${esc(k.label)}</div>
              <div class="kpi-sub">${esc(k.sub)}</div>
            </div>`).join("")}
        </section>

        ${mod.status === "legado" ? `
          <div class="t20-red-box">
            <h3>Módulo Legado — Absorvido pelo Classes e Extras</h3>
            <p>
              Todas as funções deste módulo já foram integradas dentro do <a href="./classes-extras-t20.html" style="color:var(--redbox-title);font-weight:700;">Classes e Extras (T20)</a>. Desative o <code>condicoes-automaticas-t20</code> se já usa o <code>classes-extras-t20</code> no mesmo mundo para não duplicar botões no chat.
            </p>
          </div>` : ""}

        ${mod.reliquiasArt ? `
          <section class="editorial-panel">
            <h2 class="t20-section-title">Ambientação &amp; Arte de Gudar</h2>
            <div class="reliquias-gallery">
              <img class="reliquias-cover" src="${esc(mod.reliquiasArt.cover)}" alt="Capa de As Relíquias do Apocalipse" data-zoom-src="${esc(mod.reliquiasArt.cover)}" data-zoom-cap="As Relíquias do Apocalipse — Capa do Livro Básico" />
              <div class="reliquias-map-box">
                <img class="reliquias-map" src="${esc(mod.reliquiasArt.map)}" alt="Mapa de Gudar" data-zoom-src="${esc(mod.reliquiasArt.map)}" data-zoom-cap="Mapa de Gudar — Clique fora para fechar" />
                <span style="font-size:12px;color:var(--text-muted);">Clique na capa ou no Mapa de Gudar para ampliar em tela cheia.</span>
              </div>
            </div>
          </section>` : ""}

        ${mod.showcaseIcons && mod.showcaseIcons.length ? `
          <section class="editorial-panel">
            <h2 class="t20-section-title">Galeria de Emblemas do Módulo</h2>
            <div class="art-showcase-grid">
              ${mod.showcaseIcons.map(([key, label]) => `
                <div class="art-card">
                  <img src="../assets/icons/${esc(key)}.webp" alt="${esc(label)}" data-zoom-src="../assets/icons/${esc(key)}.webp" data-zoom-cap="${esc(label)}" loading="lazy" />
                  <span>${esc(label)}</span>
                </div>`).join("")}
            </div>
          </section>` : ""}

        ${mod.packs && mod.packs.length ? `
          <section class="t20-table-block" style="margin-bottom:24px;">
            <h2 class="t20-table-title">Compêndios Incluídos (${mod.packs.length})</h2>
            <div class="t20-table-bar" aria-hidden="true"></div>
            <div class="t20-table-scroll">
              <table class="t20-table">
                <thead>
                  <tr>
                    <th>Compêndio</th>
                    <th>ID do Pack</th>
                    <th>Volume</th>
                    <th>Conteúdo</th>
                  </tr>
                </thead>
                <tbody>
                  ${mod.packs.map((p) => `
                    <tr>
                      <td class="cat-title" style="white-space:nowrap;">${esc(p.nome)}</td>
                      <td class="font-mono" style="font-size:12px;white-space:nowrap;">${esc(p.id)}</td>
                      <td style="font-size:12.5px;white-space:nowrap;color:var(--text-accent);font-weight:700;">${esc(p.docs)}</td>
                      <td style="font-size:13px;line-height:1.5;">${esc(p.desc)}</td>
                    </tr>`).join("")}
                </tbody>
              </table>
            </div>
            <div class="t20-table-bar bottom" aria-hidden="true"></div>
          </section>` : ""}

        <!-- Automático vs Manual -->
        <section class="two-col-grid">
          <div class="editorial-panel">
            <h2 class="t20-section-title">O que funciona automaticamente</h2>
            <ul class="modal-list">
              ${mod.automated.map((a) => `<li><span style="color:var(--badge-ok-text);font-weight:700;">✓</span><span>${esc(a)}</span></li>`).join("")}
            </ul>
          </div>
          <div class="editorial-panel">
            <h2 class="t20-section-title">Notas e o que continua manual</h2>
            <ul class="modal-list" style="color:var(--text-muted);margin-bottom:18px;">
              ${mod.manual.map((a) => `<li><span>–</span><span>${esc(a)}</span></li>`).join("")}
            </ul>

            <h3 class="modal-h3">Instalação direta no Foundry VTT</h3>
            <p style="font-size:13px;margin:0 0 8px;color:var(--text-muted);">
              Cole a Manifest URL abaixo em <strong>Add-on Modules → Install Module</strong>:
            </p>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <code class="font-mono" style="flex:1;padding:7px 10px;border:1px solid var(--border-soft);border-radius:3px;background:var(--bg-row-a);font-size:12px;word-break:break-all;">${esc(mod.manifest)}</code>
              <button type="button" class="btn-outline" id="btn-copy-manifest-inline">Copiar</button>
            </div>
          </div>
        </section>

        ${modCatalog.length ? `
          <section class="t20-table-block" style="margin-bottom:24px;">
            <h2 class="t20-table-title">Conteúdo Automatizado neste Módulo (${modCatalog.length})</h2>
            <div class="t20-table-bar" aria-hidden="true"></div>
            <div class="t20-table-scroll">
              <table class="t20-table">
                <thead>
                  <tr>
                    <th>Nome</th>
                    <th>Categoria</th>
                    <th>Fonte</th>
                    <th>O que está automatizado</th>
                  </tr>
                </thead>
                <tbody>
                  ${modCatalog.map((c) => {
                    const visual = c.icon
                      ? `<img class="cat-icon" src="../assets/icons/${esc(c.icon)}.webp" alt="${esc(c.nome)}" loading="lazy" />`
                      : `<div class="cat-seal" aria-hidden="true">${TIPO_SEAL[c.tipo] || "T"}</div>`;
                    return `
                      <tr>
                        <td>
                          <div class="cat-name-cell">
                            ${visual}
                            <div class="cat-title">${esc(c.nome)}</div>
                          </div>
                        </td>
                        <td><span class="type-badge">${esc(TIPO_LABEL[c.tipo] || c.tipo)}</span></td>
                        <td style="font-size:12.5px;color:var(--text-muted);white-space:nowrap;">${esc(c.fonte)}</td>
                        <td style="font-size:13px;line-height:1.5;min-width:260px;">${esc(c.detalhe)}</td>
                      </tr>`;
                  }).join("")}
                </tbody>
              </table>
            </div>
            <div class="t20-table-bar bottom" aria-hidden="true"></div>
          </section>` : ""}

        <!-- Integrações deste módulo -->
        <section class="editorial-panel">
          <h2 class="t20-section-title">Integrações deste Módulo</h2>
          <div class="mod-tags" style="margin-bottom:14px;">
            ${mod.integrations.map((i) =>
              modIds.has(i)
                ? `<a class="tag-pill" href="./${esc(i)}.html">${esc(i)} →</a>`
                : `<span class="tag-pill">${esc(i)}</span>`
            ).join("")}
          </div>
          ${(relInternas.length || relExternas.length) ? `
            <ul class="int-list">
              ${[...relInternas, ...relExternas].map((x) => `
                <li class="int-item">
                  <div class="int-route">${esc(x.from)} → ${esc(x.to)}</div>
                  <p class="int-desc">${esc(x.desc)}</p>
                </li>`).join("")}
            </ul>` : `<p style="font-size:13px;color:var(--text-muted);margin:0;">Integração direta com o sistema base Tormenta20.</p>`}
        </section>

        <!-- Reportes de erro deste módulo -->
        <section id="erros-modulo" style="margin-top:26px;">
          <h2 class="t20-section-title">Erros Reportados em ${esc(mod.shortTitle || mod.title)}</h2>
          <div id="module-bug-tracker"></div>
        </section>

        <!-- Navegação entre capítulos/módulos -->
        <nav class="chapter-nav" aria-label="Navegar entre módulos">
          <a class="chapter-nav-card" href="./${esc(prevMod.id)}.html">
            <small>← Módulo anterior</small>
            <strong>${esc(prevMod.title)}</strong>
          </a>
          <a class="chapter-nav-card" href="../index.html" style="text-align:center;">
            <small>Índice Geral</small>
            <strong>Todos os 8 Módulos</strong>
          </a>
          <a class="chapter-nav-card" href="./${esc(nextMod.id)}.html" style="text-align:right;">
            <small>Próximo módulo →</small>
            <strong>${esc(nextMod.title)}</strong>
          </a>
        </nav>
      </main>

      <footer class="t20-footer container">
        <div class="t20-divider" aria-hidden="true"></div>
        <p>${isReliquias ? "As Relíquias do Apocalipse · Ambientação Própria para Tormenta20 (Foundry VTT)" : "Catálogo dos Módulos <strong>rpgascencion</strong> · Foundry VTT v13 &amp; v14 · Sistema Tormenta20 1.5+"}</p>
        <div class="legal-disclaimer">
          <strong>Aviso Legal — Conteúdo Não Oficial:</strong> Este site e os módulos aqui apresentados <strong>não são oficiais da Jambô Editora</strong>, <strong>não possuem fins lucrativos</strong> e foram criados exclusivamente para fins de <strong>estudo e aprendizado</strong>, <strong>não tendo uso nem redistribuição liberados</strong>. <strong>Tormenta20</strong> e todo o material original, regras, nomes, revistas e elementos gráficos de referência pertencem à <strong>Jambô Editora — todos os direitos reservados</strong>.
        </div>
      </footer>
    `;

    initTheme("#btn-theme", "#theme-label");
    document.getElementById("btn-copy-manifest").addEventListener("click", () =>
      copyText(mod.manifest, `Manifesto de ${mod.title} copiado!`)
    );
    document.getElementById("btn-copy-manifest-inline").addEventListener("click", () =>
      copyText(mod.manifest, `Manifesto de ${mod.title} copiado!`)
    );
    rootEl.querySelectorAll("[data-zoom-src]").forEach((img) =>
      img.addEventListener("click", () => openLightbox(img.dataset.zoomSrc, img.dataset.zoomCap))
    );

    await window.T20BugTracker.initSession();
    window.T20BugTracker.mountAuthBar("#auth-bar");
    window.T20BugTracker.mountBugTracker("#module-bug-tracker", {
      lockedModuleId: mod.id,
      baseHref: "../"
    });
  };
})();
