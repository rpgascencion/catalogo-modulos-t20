/**
 * T20Site & T20BugTracker
 * - Tema (Pergaminho / Rubro Escuro / Relíquias Obsidiana & Gudar)
 * - Toast, Clipboard e Lightbox de imagens
 * - Autenticação (Registro & Login) + Banco de Erros + Comentários + Upload de Imagens
 *   usando Supabase REST/Auth/Storage nativo (zero CDN externo) com fallback automático
 *   para Modo Demonstração Local quando supabase-config.js ainda estiver vazio.
 */
(function () {
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const STATUS_LABELS = {
    aberto: "Aberto",
    "em-analise": "Em análise",
    corrigido: "Corrigido",
    ignorado: "Ignorado"
  };

  const SEV_LABELS = {
    critico: "Crítico",
    medio: "Médio",
    visual: "Visual / Texto",
    sugestao: "Sugestão"
  };

  function formatDate(iso) {
    try {
      return new Date(iso).toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch {
      return "";
    }
  }

  /* ==========================================================================
     UTILITÁRIOS GLOBAIS (Tema, Toast, Clipboard, Lightbox)
     ========================================================================== */
  let toastEl = null;
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) {
      toastEl = document.getElementById("toast");
      if (!toastEl) {
        toastEl = document.createElement("div");
        toastEl.id = "toast";
        toastEl.className = "toast";
        toastEl.setAttribute("role", "status");
        toastEl.setAttribute("aria-live", "polite");
        document.body.appendChild(toastEl);
      }
    }
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast(label || "Copiado para a área de transferência!");
  }

  let lightboxDialog = null;
  function openLightbox(src, caption) {
    if (!lightboxDialog) {
      lightboxDialog = document.createElement("dialog");
      lightboxDialog.className = "t20-modal modal-lightbox";
      lightboxDialog.innerHTML = `
        <div class="lightbox-bar">
          <span id="lb-caption"></span>
          <button type="button" class="modal-close" id="lb-close">Fechar ✕</button>
        </div>
        <img id="lb-img" class="lightbox-img" alt="" />
      `;
      document.body.appendChild(lightboxDialog);
      lightboxDialog.querySelector("#lb-close").addEventListener("click", () => lightboxDialog.close());
      lightboxDialog.addEventListener("click", (e) => {
        if (e.target === lightboxDialog) lightboxDialog.close();
      });
    }
    lightboxDialog.querySelector("#lb-img").src = src;
    lightboxDialog.querySelector("#lb-caption").textContent = caption || "Visualização da imagem";
    lightboxDialog.showModal();
  }

  function initTheme(btnSelector, labelSelector) {
    const root = document.documentElement;
    const isReliquias = root.getAttribute("data-site-style") === "reliquias";
    const btn = document.querySelector(btnSelector);
    const lbl = document.querySelector(labelSelector);

    if (isReliquias) {
      const saved = localStorage.getItem("reliquias_theme");
      if (saved === "light") root.setAttribute("data-reliquias-mode", "light");
      else root.removeAttribute("data-reliquias-mode");
    } else {
      const saved = localStorage.getItem("t20_theme");
      if (saved === "dark") root.setAttribute("data-t20-theme", "dark");
      else root.removeAttribute("data-t20-theme");
    }

    function syncLabel() {
      if (!lbl) return;
      if (isReliquias) {
        const isLight = root.getAttribute("data-reliquias-mode") === "light";
        lbl.textContent = isLight ? "Modo Obsidiana & Roxo" : "Modo Pergaminho de Gudar";
      } else {
        const isDark = root.getAttribute("data-t20-theme") === "dark";
        lbl.textContent = isDark ? "Modo Pergaminho" : "Modo Rubro Escuro";
      }
    }
    syncLabel();

    if (btn) {
      btn.addEventListener("click", () => {
        if (isReliquias) {
          const isLight = root.getAttribute("data-reliquias-mode") === "light";
          if (isLight) {
            root.removeAttribute("data-reliquias-mode");
            localStorage.setItem("reliquias_theme", "dark");
          } else {
            root.setAttribute("data-reliquias-mode", "light");
            localStorage.setItem("reliquias_theme", "light");
          }
        } else {
          const isDark = root.getAttribute("data-t20-theme") === "dark";
          if (isDark) {
            root.removeAttribute("data-t20-theme");
            localStorage.setItem("t20_theme", "light");
          } else {
            root.setAttribute("data-t20-theme", "dark");
            localStorage.setItem("t20_theme", "dark");
          }
        }
        syncLabel();
      });
    }
  }

  /* ==========================================================================
     COMPRESSÃO CLIENT-SIDE DE IMAGENS (Mantém uploads rápidos e leves)
     ========================================================================== */
  function compressImage(file, maxDim, quality, asDataUrl) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Falha ao ler a imagem."));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("Arquivo não é uma imagem válida."));
        img.onload = () => {
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            const ratio = Math.min(maxDim / width, maxDim / height);
            width = Math.max(1, Math.round(width * ratio));
            height = Math.max(1, Math.round(height * ratio));
          }
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, width, height);
          const mime = "image/webp";
          if (asDataUrl) {
            let url = canvas.toDataURL(mime, quality);
            if (!url.startsWith("data:image/webp")) url = canvas.toDataURL("image/jpeg", quality);
            resolve({ dataUrl: url, ext: url.startsWith("data:image/webp") ? "webp" : "jpg" });
          } else {
            canvas.toBlob(
              (blob) => {
                if (blob) resolve({ blob, mime: blob.type || "image/webp", ext: (blob.type || "").includes("webp") ? "webp" : "jpg" });
                else resolve({ blob: file, mime: file.type || "image/png", ext: "png" });
              },
              mime,
              quality
            );
          }
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  /* ==========================================================================
     BACKEND ADAPTER: SUPABASE REST/AUTH/STORAGE + FALLBACK LOCAL DEMO
     ========================================================================== */
  const cfg = window.T20_SUPABASE_CONFIG || {};
  const SUPABASE_URL = (cfg.url || "").replace(/\/+$/, "");
  const SUPABASE_KEY = (cfg.anonKey || "").trim();
  const BUCKET = cfg.bucket || "bug-images";
  const IS_SUPABASE = Boolean(SUPABASE_URL && SUPABASE_KEY);

  const SESSION_KEY = "t20_sb_session_v1";
  const DEMO_USERS_KEY = "t20_demo_users_v1";
  const DEMO_SESSION_KEY = "t20_demo_session_v1";
  const DEMO_BUGS_KEY = "t20_demo_bugs_v1";
  const DEMO_COMMENTS_KEY = "t20_demo_comments_v1";

  let currentUser = null; // { id, email, name, isAdmin, accessToken, refreshToken, expiresAt }
  const authListeners = new Set();

  function notifyAuth() {
    authListeners.forEach((fn) => {
      try { fn(currentUser); } catch (e) { console.error(e); }
    });
  }

  function normalizeUsername(raw) {
    return String(raw || "")
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9._-]+/g, "-")
      .replace(/^[._-]+|[._-]+$/g, "");
  }

  function toInternalEmail(usernameOrEmail) {
    const raw = String(usernameOrEmail || "").trim();
    if (raw.includes("@")) return raw.toLowerCase();
    const slug = normalizeUsername(raw);
    return slug ? `${slug}.t20user@gmail.com` : "";
  }

  function isConfiguredAdmin(usernameOrEmail) {
    if (!usernameOrEmail) return false;
    const targetEmail = toInternalEmail(usernameOrEmail);
    const list = (cfg.adminUsernames || cfg.adminEmails || []).map((x) => toInternalEmail(x));
    return list.includes(targetEmail);
  }

  async function sbFetch(path, opts = {}) {
    const headers = Object.assign(
      { apikey: SUPABASE_KEY },
      opts.headers || {}
    );
    if (opts.token) {
      headers.Authorization = `Bearer ${opts.token}`;
    } else if (!headers.Authorization && SUPABASE_KEY.startsWith("eyJ")) {
      headers.Authorization = `Bearer ${SUPABASE_KEY}`;
    }
    const res = await fetch(`${SUPABASE_URL}${path}`, { ...opts, headers });
    const text = await res.text();
    let data = null;
    try { data = text ? JSON.parse(text) : null; } catch { data = text; }
    if (!res.ok) {
      const msg = (data && (data.msg || data.message || data.error_description || data.error)) || `Erro HTTP ${res.status}`;
      throw new Error(msg);
    }
    return data;
  }

  function translateAuthError(msg) {
    const m = String(msg || "").toLowerCase();
    if (m.includes("invalid login credentials")) return "Usuário ou senha incorretos.";
    if (m.includes("already registered")) return "Este nome de usuário já está em uso. Escolha outro.";
    if (m.includes("password should be at least")) return "A senha precisa ter pelo menos 6 caracteres.";
    if (m.includes("email not confirmed")) return "No painel do Supabase, desmarque 'Confirm email' em Authentication → Providers → Email para permitir login sem e-mail.";
    if (m.includes("invalid email") || m.includes("is invalid")) return "Nome de usuário inválido. Use apenas letras, números, ponto, traço ou underline.";
    return msg || "Não foi possível concluir a autenticação.";
  }

  async function checkAdminRemote(user) {
    if (!IS_SUPABASE || !user || !user.accessToken) return false;
    if (isConfiguredAdmin(user.email)) return true;
    try {
      const rows = await sbFetch(`/rest/v1/admin_users?select=email&limit=1`, { token: user.accessToken });
      return Array.isArray(rows) && rows.length > 0;
    } catch {
      return false;
    }
  }

  async function ensureFreshToken() {
    if (!IS_SUPABASE || !currentUser) return null;
    const now = Math.floor(Date.now() / 1000);
    if (currentUser.expiresAt && now < currentUser.expiresAt - 45) {
      return currentUser.accessToken;
    }
    if (!currentUser.refreshToken) return currentUser.accessToken;
    try {
      const data = await sbFetch("/auth/v1/token?grant_type=refresh_token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refresh_token: currentUser.refreshToken })
      });
      currentUser.accessToken = data.access_token;
      currentUser.refreshToken = data.refresh_token;
      currentUser.expiresAt = Math.floor(Date.now() / 1000) + (data.expires_in || 3600);
      localStorage.setItem(SESSION_KEY, JSON.stringify(currentUser));
      return currentUser.accessToken;
    } catch {
      currentUser = null;
      localStorage.removeItem(SESSION_KEY);
      notifyAuth();
      throw new Error("Sua sessão expirou. Entre novamente.");
    }
  }

  async function initSession() {
    if (IS_SUPABASE) {
      try {
        const raw = localStorage.getItem(SESSION_KEY);
        if (raw) {
          currentUser = JSON.parse(raw);
          await ensureFreshToken();
          if (currentUser) {
            currentUser.isAdmin = await checkAdminRemote(currentUser);
            localStorage.setItem(SESSION_KEY, JSON.stringify(currentUser));
          }
        }
      } catch {
        currentUser = null;
        localStorage.removeItem(SESSION_KEY);
      }
    } else {
      seedDemoData();
      try {
        const raw = localStorage.getItem(DEMO_SESSION_KEY);
        if (raw) currentUser = JSON.parse(raw);
      } catch {
        currentUser = null;
      }
    }
    notifyAuth();
  }

  function seedDemoData() {
    // Pré-cria conta de Admin local "rpgascencion" (senha demo: tormenta20) no modo demonstração
    const users = JSON.parse(localStorage.getItem(DEMO_USERS_KEY) || "[]");
    const adminEmail = toInternalEmail("rpgascencion");
    if (!users.some((u) => u.email === adminEmail)) {
      users.unshift({
        id: "local-admin-rpgascencion",
        username: "rpgascencion",
        email: adminEmail,
        name: "rpgascencion",
        password: "tormenta20",
        isAdmin: true
      });
      localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(users));
    }

    if (localStorage.getItem(DEMO_BUGS_KEY) !== null) return;
    const sample = [
      {
        id: "demo-1",
        user_id: "demo-system",
        author_name: "Exemplo da Mesa",
        module_id: "classes-extras-t20",
        foundry_version: "v13",
        severity: "medio",
        status: "aberto",
        title: "[Exemplo] Como funciona o reporte de erros com prints",
        description: "Este é um registro de exemplo do Modo Demonstração Local.\n\n1. Clique em 'Entrar' (conta admin local: usuário rpgascencion / senha tormenta20) ou crie qualquer usuário sem precisar de e-mail.\n2. Publique um erro escolhendo o módulo, gravidade e anexando até 4 prints.\n3. Quando conectar seu Supabase em assets/js/supabase-config.js, basta clicar em 'Criar Conta' com o usuário rpgascencion e escolher sua senha definitiva — ela já entra como Mestre (Admin) automaticamente.",
        images: [],
        created_at: new Date().toISOString()
      }
    ];
    localStorage.setItem(DEMO_BUGS_KEY, JSON.stringify(sample));
    localStorage.setItem(DEMO_COMMENTS_KEY, JSON.stringify([]));
  }

  async function signUp(username, password) {
    const display = String(username || "").trim();
    const slug = normalizeUsername(display);
    const internalEmail = toInternalEmail(display);
    if (slug.length < 3) throw new Error("Escolha um usuário com pelo menos 3 letras ou números.");
    if (password.length < 6) throw new Error("A senha precisa ter pelo menos 6 caracteres.");

    if (IS_SUPABASE) {
      try {
        const data = await sbFetch("/auth/v1/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: internalEmail,
            password,
            data: { display_name: display, username: slug }
          })
        });
        const sess = (data && data.session) || data;
        const userObj = (sess && sess.user) || (data && data.user);
        if (sess && sess.access_token && userObj) {
          currentUser = {
            id: userObj.id,
            email: userObj.email,
            name: (userObj.user_metadata && userObj.user_metadata.display_name) || display,
            accessToken: sess.access_token,
            refreshToken: sess.refresh_token,
            expiresAt: Math.floor(Date.now() / 1000) + (sess.expires_in || 3600),
            isAdmin: false
          };
          currentUser.isAdmin = await checkAdminRemote(currentUser);
          localStorage.setItem(SESSION_KEY, JSON.stringify(currentUser));
          notifyAuth();
          return { needsConfirmation: false };
        }
        return { needsConfirmation: true };
      } catch (err) {
        throw new Error(translateAuthError(err.message));
      }
    } else {
      const users = JSON.parse(localStorage.getItem(DEMO_USERS_KEY) || "[]");
      if (users.some((u) => u.email === internalEmail)) {
        throw new Error("Este nome de usuário já está cadastrado. Escolha outro ou faça login.");
      }
      const isAdmin = isConfiguredAdmin(internalEmail);
      const u = {
        id: "local-" + Date.now(),
        username: slug,
        email: internalEmail,
        name: display,
        password,
        isAdmin
      };
      users.push(u);
      localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(users));
      currentUser = { id: u.id, email: u.email, name: u.name, isAdmin };
      localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(currentUser));
      notifyAuth();
      return { needsConfirmation: false };
    }
  }

  async function signIn(username, password) {
    const internalEmail = toInternalEmail(username);
    if (!internalEmail) throw new Error("Informe seu nome de usuário.");
    if (IS_SUPABASE) {
      try {
        const data = await sbFetch("/auth/v1/token?grant_type=password", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: internalEmail, password })
        });
        currentUser = {
          id: data.user.id,
          email: data.user.email,
          name: (data.user.user_metadata && data.user.user_metadata.display_name) || String(username).trim(),
          accessToken: data.access_token,
          refreshToken: data.refresh_token,
          expiresAt: Math.floor(Date.now() / 1000) + (data.expires_in || 3600),
          isAdmin: false
        };
        currentUser.isAdmin = await checkAdminRemote(currentUser);
        localStorage.setItem(SESSION_KEY, JSON.stringify(currentUser));
        notifyAuth();
      } catch (err) {
        throw new Error(translateAuthError(err.message));
      }
    } else {
      const users = JSON.parse(localStorage.getItem(DEMO_USERS_KEY) || "[]");
      const found = users.find((u) => u.email === internalEmail && u.password === password);
      if (!found) throw new Error("Usuário ou senha incorretos.");
      currentUser = { id: found.id, email: found.email, name: found.name, isAdmin: Boolean(found.isAdmin) };
      localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(currentUser));
      notifyAuth();
    }
  }

  async function signOut() {
    if (IS_SUPABASE && currentUser && currentUser.accessToken) {
      try {
        await sbFetch("/auth/v1/logout", { method: "POST", token: currentUser.accessToken });
      } catch { /* ignore */ }
      localStorage.removeItem(SESSION_KEY);
    } else {
      localStorage.removeItem(DEMO_SESSION_KEY);
    }
    currentUser = null;
    notifyAuth();
    showToast("Você saiu da conta.");
  }

  async function uploadImages(files) {
    const urls = [];
    if (!files || !files.length) return urls;
    if (IS_SUPABASE) {
      const token = await ensureFreshToken();
      for (const file of files) {
        const { blob, mime, ext } = await compressImage(file, 1600, 0.85, false);
        const path = `${currentUser.id}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
        const res = await fetch(`${SUPABASE_URL}/storage/v1/object/${BUCKET}/${path}`, {
          method: "POST",
          headers: {
            apikey: SUPABASE_KEY,
            Authorization: `Bearer ${token}`,
            "Content-Type": mime,
            "x-upsert": "false"
          },
          body: blob
        });
        if (!res.ok) {
          const txt = await res.text();
          throw new Error("Erro ao enviar imagem: " + txt);
        }
        urls.push(`${SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${path}`);
      }
    } else {
      for (const file of files) {
        const { dataUrl } = await compressImage(file, 900, 0.78, true);
        urls.push(dataUrl);
      }
    }
    return urls;
  }

  async function fetchBugs(lockedModuleId) {
    if (IS_SUPABASE) {
      const filter = lockedModuleId ? `&module_id=eq.${encodeURIComponent(lockedModuleId)}` : "";
      const [bugs, comments] = await Promise.all([
        sbFetch(`/rest/v1/bug_reports?select=*${filter}&order=created_at.desc`),
        sbFetch(`/rest/v1/bug_comments?select=*&order=created_at.asc`)
      ]);
      return { bugs: bugs || [], comments: comments || [] };
    } else {
      let bugs = JSON.parse(localStorage.getItem(DEMO_BUGS_KEY) || "[]");
      const comments = JSON.parse(localStorage.getItem(DEMO_COMMENTS_KEY) || "[]");
      if (lockedModuleId) bugs = bugs.filter((b) => b.module_id === lockedModuleId);
      return { bugs, comments };
    }
  }

  async function createBug(payload, imageFiles) {
    if (!currentUser) throw new Error("Entre na sua conta para publicar um erro.");
    const imageUrls = await uploadImages(imageFiles);
    const record = {
      user_id: currentUser.id,
      author_name: currentUser.name,
      module_id: payload.module_id,
      foundry_version: payload.foundry_version,
      severity: payload.severity,
      status: "aberto",
      title: payload.title.trim(),
      description: payload.description.trim(),
      images: imageUrls
    };

    if (IS_SUPABASE) {
      const token = await ensureFreshToken();
      await sbFetch("/rest/v1/bug_reports", {
        method: "POST",
        token,
        headers: { "Content-Type": "application/json", Prefer: "return=representation" },
        body: JSON.stringify(record)
      });
    } else {
      const bugs = JSON.parse(localStorage.getItem(DEMO_BUGS_KEY) || "[]");
      bugs.unshift({ ...record, id: "local-bug-" + Date.now(), created_at: new Date().toISOString() });
      localStorage.setItem(DEMO_BUGS_KEY, JSON.stringify(bugs));
    }
  }

  async function updateBugStatus(bugId, status) {
    if (!currentUser || !currentUser.isAdmin) throw new Error("Apenas administradores podem alterar o status.");
    if (IS_SUPABASE) {
      const token = await ensureFreshToken();
      await sbFetch(`/rest/v1/bug_reports?id=eq.${encodeURIComponent(bugId)}`, {
        method: "PATCH",
        token,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });
    } else {
      const bugs = JSON.parse(localStorage.getItem(DEMO_BUGS_KEY) || "[]");
      const target = bugs.find((b) => b.id === bugId);
      if (target) target.status = status;
      localStorage.setItem(DEMO_BUGS_KEY, JSON.stringify(bugs));
    }
  }

  async function deleteBug(bugId) {
    if (!currentUser) return;
    if (IS_SUPABASE) {
      const token = await ensureFreshToken();
      await sbFetch(`/rest/v1/bug_reports?id=eq.${encodeURIComponent(bugId)}`, {
        method: "DELETE",
        token
      });
    } else {
      let bugs = JSON.parse(localStorage.getItem(DEMO_BUGS_KEY) || "[]");
      bugs = bugs.filter((b) => b.id !== bugId);
      localStorage.setItem(DEMO_BUGS_KEY, JSON.stringify(bugs));
      let comments = JSON.parse(localStorage.getItem(DEMO_COMMENTS_KEY) || "[]");
      comments = comments.filter((c) => c.bug_id !== bugId);
      localStorage.setItem(DEMO_COMMENTS_KEY, JSON.stringify(comments));
    }
  }

  async function addComment(bugId, body) {
    if (!currentUser) throw new Error("Entre na sua conta para comentar.");
    const text = body.trim();
    if (!text) return;
    const record = {
      bug_id: bugId,
      user_id: currentUser.id,
      author_name: currentUser.name,
      is_admin: Boolean(currentUser.isAdmin),
      body: text
    };
    if (IS_SUPABASE) {
      const token = await ensureFreshToken();
      await sbFetch("/rest/v1/bug_comments", {
        method: "POST",
        token,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record)
      });
    } else {
      const comments = JSON.parse(localStorage.getItem(DEMO_COMMENTS_KEY) || "[]");
      comments.push({ ...record, id: "local-c-" + Date.now(), created_at: new Date().toISOString() });
      localStorage.setItem(DEMO_COMMENTS_KEY, JSON.stringify(comments));
    }
  }

  /* ==========================================================================
     MODAL DE LOGIN & REGISTRO + BARRA DE CONTA NO HEADER
     ========================================================================== */
  let authDialog = null;
  let authMode = "login";

  function ensureAuthModal() {
    if (authDialog) return authDialog;
    authDialog = document.createElement("dialog");
    authDialog.className = "t20-modal modal-sm";
    authDialog.innerHTML = `
      <div class="modal-shell">
        <div class="modal-head">
          <div>
            <h2 id="auth-modal-title">Entrar na Conta</h2>
            <div class="modal-sub">${IS_SUPABASE ? "Login simples · sem precisar de e-mail" : "Modo Demonstração Local · sem precisar de e-mail"}</div>
          </div>
          <button type="button" class="modal-close" id="auth-close">Fechar ✕</button>
        </div>
        <div class="auth-tabs" role="tablist">
          <button type="button" class="auth-tab-btn" data-auth-tab="login" aria-selected="true">Entrar</button>
          <button type="button" class="auth-tab-btn" data-auth-tab="register" aria-selected="false">Criar Conta</button>
        </div>
        <form id="auth-form" class="modal-body" novalidate>
          <div id="auth-msg" class="form-msg hidden"></div>
          <div class="field-group">
            <label for="auth-user">Usuário (ou apelido)</label>
            <input id="auth-user" type="text" class="t20-input" placeholder="Ex.: rpgascencion ou joao_t20" autocomplete="username" required />
          </div>
          <div class="field-group">
            <label for="auth-pass">Senha (mínimo 6 caracteres)</label>
            <input id="auth-pass" type="password" class="t20-input" placeholder="••••••" autocomplete="current-password" required />
          </div>
          ${!IS_SUPABASE ? `
            <div style="font-size:12px;color:var(--text-muted);line-height:1.45;padding:7px 10px;border:1px dashed var(--border-soft);border-radius:3px;background:var(--bg-row-a);">
              <strong>Conta Admin de teste (modo local):</strong> usuário <code>rpgascencion</code> · senha <code>tormenta20</code>
            </div>` : ""}
          <button id="auth-submit" type="submit" class="btn-t20" style="width:100%;">Entrar</button>
        </form>
      </div>
    `;
    document.body.appendChild(authDialog);

    const msgEl = authDialog.querySelector("#auth-msg");
    const submitBtn = authDialog.querySelector("#auth-submit");
    const titleEl = authDialog.querySelector("#auth-modal-title");
    const passEl = authDialog.querySelector("#auth-pass");

    function setTab(mode) {
      authMode = mode;
      msgEl.classList.add("hidden");
      authDialog.querySelectorAll("[data-auth-tab]").forEach((b) =>
        b.setAttribute("aria-selected", b.dataset.authTab === mode ? "true" : "false")
      );
      if (mode === "register") {
        titleEl.textContent = "Criar Conta";
        submitBtn.textContent = "Criar Conta e Entrar";
        passEl.autocomplete = "new-password";
      } else {
        titleEl.textContent = "Entrar na Conta";
        submitBtn.textContent = "Entrar";
        passEl.autocomplete = "current-password";
      }
    }

    authDialog.querySelectorAll("[data-auth-tab]").forEach((b) =>
      b.addEventListener("click", () => setTab(b.dataset.authTab))
    );
    authDialog.querySelector("#auth-close").addEventListener("click", () => authDialog.close());
    authDialog.addEventListener("click", (e) => { if (e.target === authDialog) authDialog.close(); });

    authDialog.querySelector("#auth-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      msgEl.classList.add("hidden");
      const username = authDialog.querySelector("#auth-user").value;
      const pass = authDialog.querySelector("#auth-pass").value;

      submitBtn.disabled = true;
      const origText = submitBtn.textContent;
      submitBtn.textContent = "Aguarde...";
      try {
        if (authMode === "register") {
          const res = await signUp(username, pass);
          if (res.needsConfirmation) {
            msgEl.className = "form-msg error";
            msgEl.textContent = "Para cadastrar sem e-mail, desmarque 'Confirm email' em Authentication → Providers → Email no painel do Supabase.";
            msgEl.classList.remove("hidden");
          } else {
            showToast(currentUser && currentUser.isAdmin ? "Conta de Mestre (Admin) criada!" : "Conta criada com sucesso!");
            authDialog.close();
          }
        } else {
          await signIn(username, pass);
          showToast(currentUser && currentUser.isAdmin ? "Bem-vindo, Mestre!" : "Login efetuado!");
          authDialog.close();
        }
      } catch (err) {
        msgEl.className = "form-msg error";
        msgEl.textContent = err.message || "Erro ao autenticar.";
        msgEl.classList.remove("hidden");
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = origText;
      }
    });

    authDialog._setTab = setTab;
    return authDialog;
  }

  function openAuthModal(initialMode = "login") {
    const dlg = ensureAuthModal();
    dlg._setTab(initialMode);
    dlg.showModal();
  }

  function mountAuthBar(containerSelector) {
    const el = document.querySelector(containerSelector);
    if (!el) return;
    function render(user) {
      if (user) {
        el.innerHTML = `
          <span class="user-chip">
            <span>${esc(user.name)}</span>
            ${user.isAdmin ? `<span class="admin-tag">Mestre</span>` : ""}
          </span>
          <button type="button" class="btn-ghost-light" data-action="logout">Sair</button>
        `;
        el.querySelector('[data-action="logout"]').addEventListener("click", signOut);
      } else {
        el.innerHTML = `
          <button type="button" class="btn-ghost-light" data-action="login">Entrar</button>
          <button type="button" class="btn-ghost-light" data-action="register">Criar Conta</button>
        `;
        el.querySelector('[data-action="login"]').addEventListener("click", () => openAuthModal("login"));
        el.querySelector('[data-action="register"]').addEventListener("click", () => openAuthModal("register"));
      }
    }
    authListeners.add(render);
    render(currentUser);
  }

  /* ==========================================================================
     WIDGET COMPLETO DE REPORTAR E LISTAR ERROS
     ========================================================================== */
  function mountBugTracker(containerSelector, options = {}) {
    const container = document.querySelector(containerSelector);
    if (!container) return;

    const lockedModuleId = options.lockedModuleId || "";
    const baseHref = options.baseHref || "./";
    const onCountChange = options.onCountChange || null;
    const modules = (window.T20_DATA && window.T20_DATA.modules) || [];
    const modById = Object.fromEntries(modules.map((m) => [m.id, m]));

    let pendingFiles = [];
    let filterMod = lockedModuleId || "todos";
    let filterStatus = "todos";
    let filterQuery = "";
    let cachedBugs = [];
    let cachedComments = [];

    const modOptionsHtml = modules
      .map((m) => `<option value="${esc(m.id)}" ${m.id === lockedModuleId ? "selected" : ""}>${esc(m.title)} (v${esc(m.version)})</option>`)
      .join("");

    container.innerHTML = `
      ${!IS_SUPABASE ? `
        <div class="demo-banner">
          <div>
            <strong>Modo Demonstração Local ativo:</strong> você já pode testar Registro, Login, envio de erros com prints e comentários agora mesmo (salvo no seu navegador). Para ativar o banco compartilhado entre todos os jogadores, cole a URL e a chave <code>anon</code> do Supabase em <code>assets/js/supabase-config.js</code> e rode <code>supabase/schema.sql</code>.
          </div>
        </div>` : ""}

      <div class="bug-layout">
        <!-- Formulário de reporte -->
        <aside class="bug-form-card">
          <div class="bug-form-head">Reportar um Erro</div>
          <div id="bug-auth-gate" class="auth-gate hidden">
            <p>Entre na sua conta ou crie um cadastro rápido para publicar erros, anexar prints da ficha/console e comentar nos reportes.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
              <button type="button" class="btn-t20 btn-t20-sm" data-open-auth="login">Entrar</button>
              <button type="button" class="btn-outline" data-open-auth="register">Criar Conta</button>
            </div>
          </div>

          <form id="bug-form" class="bug-form-body hidden" novalidate>
            <div id="bug-form-msg" class="form-msg hidden"></div>

            <div class="field-group ${lockedModuleId ? "hidden" : ""}">
              <label for="bug-module">Módulo afetado</label>
              <select id="bug-module" class="t20-select">${modOptionsHtml}</select>
            </div>

            <div class="field-row-2">
              <div class="field-group">
                <label for="bug-foundry">Foundry VTT</label>
                <select id="bug-foundry" class="t20-select">
                  <option value="v13">Foundry v13</option>
                  <option value="v14">Foundry v14</option>
                  <option value="v12">Foundry v12</option>
                  <option value="Outro">Outro</option>
                </select>
              </div>
              <div class="field-group">
                <label for="bug-severity">Tipo / Gravidade</label>
                <select id="bug-severity" class="t20-select">
                  <option value="medio">Médio (regra/efeito)</option>
                  <option value="critico">Crítico (quebra ficha/erro)</option>
                  <option value="visual">Visual / Texto</option>
                  <option value="sugestao">Sugestão de melhoria</option>
                </select>
              </div>
            </div>

            <div class="field-group">
              <label for="bug-title">Título resumido do erro</label>
              <input id="bug-title" type="text" class="t20-input" maxlength="120" placeholder="Ex.: Bônus de Combate Elemental não aplica no dano" required />
            </div>

            <div class="field-group">
              <label for="bug-desc">O que aconteceu e como reproduzir</label>
              <textarea id="bug-desc" class="t20-textarea" placeholder="Explique passo a passo o que fez na ficha, o que era esperado e o que aconteceu..." required></textarea>
            </div>

            <div class="field-group">
              <label>Prints / Imagens (opcional · até 4 imagens)</label>
              <div id="bug-dropzone" class="dropzone" tabindex="0">
                <strong>Clique ou arraste prints aqui</strong>
                <span>PNG, JPG ou WebP · redimensionados automaticamente</span>
                <input id="bug-files" type="file" accept="image/png,image/jpeg,image/webp,image/gif" multiple class="hidden" />
              </div>
              <div id="bug-previews" class="preview-grid hidden"></div>
            </div>

            <button id="bug-submit" type="submit" class="btn-t20" style="width:100%;">Publicar Erro</button>
          </form>
        </aside>

        <!-- Lista de erros -->
        <div>
          <div class="controls-row">
            <input id="bug-search" type="search" class="search-input" placeholder="Buscar erro por título, descrição ou autor..." />
            <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
              ${!lockedModuleId ? `
                <select id="bug-filter-mod" class="t20-select" style="width:auto;padding:6px 10px;font-size:13px;">
                  <option value="todos">Todos os módulos</option>
                  ${modules.map((m) => `<option value="${esc(m.id)}">${esc(m.shortTitle || m.title)}</option>`).join("")}
                </select>` : ""}
              <div id="bug-filter-status" class="filter-chips">
                <button type="button" class="chip-btn" data-st="todos" aria-pressed="true">Todos</button>
                <button type="button" class="chip-btn" data-st="aberto" aria-pressed="false">Abertos</button>
                <button type="button" class="chip-btn" data-st="em-analise" aria-pressed="false">Em análise</button>
                <button type="button" class="chip-btn" data-st="corrigido" aria-pressed="false">Corrigidos</button>
              </div>
            </div>
          </div>

          <div id="bug-list" class="bug-list">
            <div class="empty-box">Carregando reportes...</div>
          </div>
        </div>
      </div>
    `;

    const gateEl = container.querySelector("#bug-auth-gate");
    const formEl = container.querySelector("#bug-form");
    const msgEl = container.querySelector("#bug-form-msg");
    const dropzone = container.querySelector("#bug-dropzone");
    const fileInput = container.querySelector("#bug-files");
    const previewsEl = container.querySelector("#bug-previews");
    const listEl = container.querySelector("#bug-list");

    container.querySelectorAll("[data-open-auth]").forEach((b) =>
      b.addEventListener("click", () => openAuthModal(b.dataset.openAuth))
    );

    function syncFormAuth(user) {
      if (user) {
        gateEl.classList.add("hidden");
        formEl.classList.remove("hidden");
      } else {
        gateEl.classList.remove("hidden");
        formEl.classList.add("hidden");
      }
      renderList();
    }
    authListeners.add(syncFormAuth);

    function renderPreviews() {
      if (!pendingFiles.length) {
        previewsEl.classList.add("hidden");
        previewsEl.innerHTML = "";
        return;
      }
      previewsEl.classList.remove("hidden");
      previewsEl.innerHTML = pendingFiles
        .map((item, idx) => `
          <div class="preview-item">
            <img src="${item.previewUrl}" alt="Prévia ${idx + 1}" />
            <button type="button" class="preview-remove" data-rm-img="${idx}" title="Remover">✕</button>
          </div>`)
        .join("");
      previewsEl.querySelectorAll("[data-rm-img]").forEach((b) =>
        b.addEventListener("click", () => {
          const i = Number(b.dataset.rmImg);
          URL.revokeObjectURL(pendingFiles[i].previewUrl);
          pendingFiles.splice(i, 1);
          renderPreviews();
        })
      );
    }

    function addFiles(fileList) {
      for (const file of Array.from(fileList || [])) {
        if (!file.type.startsWith("image/")) continue;
        if (pendingFiles.length >= 4) {
          showToast("Limite máximo de 4 imagens por reporte.");
          break;
        }
        pendingFiles.push({ file, previewUrl: URL.createObjectURL(file) });
      }
      renderPreviews();
    }

    dropzone.addEventListener("click", () => fileInput.click());
    dropzone.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fileInput.click(); }
    });
    fileInput.addEventListener("change", () => {
      addFiles(fileInput.files);
      fileInput.value = "";
    });
    dropzone.addEventListener("dragover", (e) => { e.preventDefault(); dropzone.classList.add("dragover"); });
    dropzone.addEventListener("dragleave", () => dropzone.classList.remove("dragover"));
    dropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      dropzone.classList.remove("dragover");
      addFiles(e.dataTransfer.files);
    });

    formEl.addEventListener("submit", async (e) => {
      e.preventDefault();
      msgEl.classList.add("hidden");
      const title = container.querySelector("#bug-title").value.trim();
      const description = container.querySelector("#bug-desc").value.trim();
      const module_id = lockedModuleId || container.querySelector("#bug-module").value;
      const foundry_version = container.querySelector("#bug-foundry").value;
      const severity = container.querySelector("#bug-severity").value;

      if (title.length < 4 || description.length < 8) {
        msgEl.className = "form-msg error";
        msgEl.textContent = "Preencha um título e uma descrição clara do erro.";
        msgEl.classList.remove("hidden");
        return;
      }

      const btn = container.querySelector("#bug-submit");
      btn.disabled = true;
      btn.textContent = pendingFiles.length ? "Enviando imagens e erro..." : "Publicando...";
      try {
        await createBug(
          { module_id, foundry_version, severity, title, description },
          pendingFiles.map((x) => x.file)
        );
        formEl.reset();
        if (lockedModuleId) container.querySelector("#bug-module").value = lockedModuleId;
        pendingFiles.forEach((x) => URL.revokeObjectURL(x.previewUrl));
        pendingFiles = [];
        renderPreviews();
        showToast("Erro publicado com sucesso!");
        await loadBugs();
      } catch (err) {
        msgEl.className = "form-msg error";
        msgEl.textContent = err.message || "Erro ao publicar.";
        msgEl.classList.remove("hidden");
      } finally {
        btn.disabled = false;
        btn.textContent = "Publicar Erro";
      }
    });

    // Filtros
    container.querySelector("#bug-search").addEventListener("input", (e) => {
      filterQuery = e.target.value.trim().toLowerCase();
      renderList();
    });
    const modSelect = container.querySelector("#bug-filter-mod");
    if (modSelect) {
      modSelect.addEventListener("change", (e) => {
        filterMod = e.target.value;
        renderList();
      });
    }
    container.querySelectorAll("#bug-filter-status button").forEach((b) =>
      b.addEventListener("click", () => {
        container.querySelectorAll("#bug-filter-status button").forEach((x) => x.setAttribute("aria-pressed", "false"));
        b.setAttribute("aria-pressed", "true");
        filterStatus = b.dataset.st;
        renderList();
      })
    );

    function renderList() {
      const filtered = cachedBugs.filter((b) => {
        if (filterMod !== "todos" && b.module_id !== filterMod) return false;
        if (filterStatus !== "todos" && b.status !== filterStatus) return false;
        if (filterQuery) {
          const modName = (modById[b.module_id] && modById[b.module_id].title) || b.module_id;
          const hay = [b.title, b.description, b.author_name, modName, b.foundry_version].join(" ").toLowerCase();
          if (!hay.includes(filterQuery)) return false;
        }
        return true;
      });

      if (!filtered.length) {
        listEl.innerHTML = `<div class="empty-box">Nenhum erro encontrado para esse filtro. Se encontrar algum problema nos módulos, publique no formulário ao lado!</div>`;
        return;
      }

      listEl.innerHTML = filtered
        .map((b) => {
          const mod = modById[b.module_id];
          const modLink = mod
            ? `<a class="tag-pill" href="${baseHref}modulos/${esc(mod.id)}.html">${esc(mod.shortTitle || mod.title)}</a>`
            : `<span class="tag-pill">${esc(b.module_id)}</span>`;
          const imgs = Array.isArray(b.images) ? b.images : [];
          const comments = cachedComments.filter((c) => c.bug_id === b.id);
          const canDelete = currentUser && (currentUser.id === b.user_id || currentUser.isAdmin);
          const isAdmin = currentUser && currentUser.isAdmin;

          return `
            <article class="bug-card status-${esc(b.status)}" data-bug-id="${esc(b.id)}">
              <div class="bug-card-top">
                <h3 class="bug-card-title">${esc(b.title)}</h3>
                <div class="bug-badges">
                  <span class="status-pill ${esc(b.severity)}">${esc(SEV_LABELS[b.severity] || b.severity)}</span>
                  <span class="status-pill ${esc(b.status)}">${esc(STATUS_LABELS[b.status] || b.status)}</span>
                </div>
              </div>

              <div class="bug-meta">
                ${modLink}
                <span class="tag-pill">${esc(b.foundry_version || "v13")}</span>
                <span>Por <strong>${esc(b.author_name)}</strong></span>
                <span>· ${esc(formatDate(b.created_at))}</span>
              </div>

              <p class="bug-desc">${esc(b.description)}</p>

              ${imgs.length ? `
                <div class="bug-images">
                  ${imgs.map((u, idx) => `<img class="bug-img-thumb" src="${esc(u)}" alt="Print ${idx + 1} de ${esc(b.title)}" data-zoom-src="${esc(u)}" data-zoom-cap="${esc(b.title)} — Print ${idx + 1}" loading="lazy" />`).join("")}
                </div>` : ""}

              <div class="bug-actions-row">
                <span style="font-size:12px;color:var(--text-muted);">${comments.length} ${comments.length === 1 ? "comentário" : "comentários"}</span>
                <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                  ${isAdmin ? `
                    <select class="t20-select" data-change-status="${esc(b.id)}" style="width:auto;padding:4px 8px;font-size:12px;">
                      ${Object.entries(STATUS_LABELS).map(([k, v]) => `<option value="${k}" ${k === b.status ? "selected" : ""}>${v}</option>`).join("")}
                    </select>` : ""}
                  ${canDelete ? `<button type="button" class="btn-outline" data-delete-bug="${esc(b.id)}" style="padding:4px 9px;font-size:12px;">Excluir</button>` : ""}
                </div>
              </div>

              <div class="bug-comments">
                ${comments.map((c) => `
                  <div class="comment-item">
                    <div class="comment-head">
                      <span><strong>${esc(c.author_name)}</strong> ${c.is_admin ? `<span class="admin-tag">Mestre</span>` : ""}</span>
                      <span>${esc(formatDate(c.created_at))}</span>
                    </div>
                    <div>${esc(c.body)}</div>
                  </div>`).join("")}

                ${currentUser ? `
                  <form class="comment-form" data-comment-form="${esc(b.id)}">
                    <input type="text" class="t20-input" placeholder="Adicionar comentário ou atualização..." required style="padding:6px 10px;font-size:13px;" />
                    <button type="submit" class="btn-outline" style="padding:6px 12px;font-size:12.5px;">Enviar</button>
                  </form>` : `
                  <div style="font-size:12px;color:var(--text-muted);">
                    <button type="button" class="modal-link" data-inline-login style="background:none;border:none;padding:0;cursor:pointer;">Entre na sua conta</button> para comentar neste erro.
                  </div>`}
              </div>
            </article>`;
        })
        .join("");

      listEl.querySelectorAll("[data-zoom-src]").forEach((img) =>
        img.addEventListener("click", () => openLightbox(img.dataset.zoomSrc, img.dataset.zoomCap))
      );
      listEl.querySelectorAll("[data-inline-login]").forEach((btn) =>
        btn.addEventListener("click", () => openAuthModal("login"))
      );
      listEl.querySelectorAll("[data-change-status]").forEach((sel) =>
        sel.addEventListener("change", async () => {
          try {
            await updateBugStatus(sel.dataset.changeStatus, sel.value);
            showToast(`Status atualizado para "${STATUS_LABELS[sel.value]}".`);
            await loadBugs();
          } catch (err) {
            showToast(err.message);
          }
        })
      );
      listEl.querySelectorAll("[data-delete-bug]").forEach((btn) =>
        btn.addEventListener("click", async () => {
          if (!confirm("Deseja realmente excluir este reporte de erro?")) return;
          try {
            await deleteBug(btn.dataset.deleteBug);
            showToast("Reporte excluído.");
            await loadBugs();
          } catch (err) {
            showToast(err.message);
          }
        })
      );
      listEl.querySelectorAll("[data-comment-form]").forEach((f) =>
        f.addEventListener("submit", async (e) => {
          e.preventDefault();
          const input = f.querySelector("input");
          const val = input.value.trim();
          if (!val) return;
          input.disabled = true;
          try {
            await addComment(f.dataset.commentForm, val);
            input.value = "";
            await loadBugs();
          } catch (err) {
            showToast(err.message);
          } finally {
            input.disabled = false;
          }
        })
      );
    }

    async function loadBugs() {
      try {
        const res = await fetchBugs(lockedModuleId);
        cachedBugs = res.bugs;
        cachedComments = res.comments;
        if (onCountChange) {
          const openCount = cachedBugs.filter((b) => b.status === "aberto" || b.status === "em-analise").length;
          onCountChange(openCount, cachedBugs.length);
        }
        renderList();
      } catch (err) {
        listEl.innerHTML = `<div class="empty-box">Não foi possível carregar os erros: ${esc(err.message)}</div>`;
      }
    }

    // Permitir pré-selecionar módulo externamente (ex.: vindo de link ?modulo=...)
    function preselectModule(modId) {
      if (!modId || lockedModuleId) return;
      const formSel = container.querySelector("#bug-module");
      if (formSel && modById[modId]) formSel.value = modId;
      if (modSelect && modById[modId]) {
        modSelect.value = modId;
        filterMod = modId;
        renderList();
      }
    }

    syncFormAuth(currentUser);
    loadBugs();

    return { reload: loadBugs, preselectModule };
  }

  window.T20Site = {
    esc,
    showToast,
    copyText,
    openLightbox,
    initTheme
  };

  window.T20BugTracker = {
    initSession,
    openAuthModal,
    mountAuthBar,
    mountBugTracker,
    isSupabase: IS_SUPABASE
  };
})();
