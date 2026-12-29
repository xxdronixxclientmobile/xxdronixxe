(() => {
  "use strict";

  const ADM_MAIL = "rodnrodn477@gmail.com";
  const ADM_DEVICE_ID = "F4BD45B8FF3003DB";

  const PAYPAL_ID_LEN = 17;
  const GIFTCARD_CODE_LEN = 16;
  const PIX_CODE_LEN = 32;

  const I18N = {
    pt: {
      online: "Online", reconnecting: "Reconectando...", offline: "Offline",
      heroDesc: "Seja bem-vindo ao servidor. Dá uma olhada no catálogo, escolhe o que você quer comprar e fala com a gente.",
      waGroup: "Grupo WhatsApp", waChannel: "Canal Comunidade",
      showcase: "Vitrine", admPanel: "Painel ADM", newPost: "Postar Item", editPost: "Editar Item",
      setLogo: "Alterar Logo", salesCodes: "Vendas / Cupons", catalog: "Catalogo", itemOne: "item", itemMany: "itens",
      emptyCatalog: "Nenhum item disponível no momento.", support: "Suporte", account: "Conta", none: "não definida",
      yourAccount: "Sua Conta", yourGmail: "Seu Gmail (para comprar, receber vendas e confirmar pedidos)",
      save: "Salvar", clear: "Limpar", saveLogo: "Salvar Logo", panelLogo: "Logo do Painel",
      urlOrFile: "URL ou arquivo", lblPostLogo: "1. Imagem / Logo (URL ou arquivo)",
      lblPostPrice: "2. Preço", lblPostLink: "3. Link do produto", lblPostTitle: "4. Título",
      lblPostSeller: "5. Gmail do vendedor", lblMethods: "6. Formas de pagamento (escolha 1, 2 ou as 3)",
      lblPixKey: "7. Chave Pix (opcional)", lblPaypalLink: "8. Link PayPal (opcional)", publish: "Publicar",
      buy: "Comprar", yourListing: "Seu anúncio", edit: "Editar", del: "Apagar", seller: "Vendedor",
      choosePayment: "Escolher Pagamento", method: "Método", openPaypal: "Abrir PayPal",
      buyerEmail: "Seu Gmail (para receber a entrega)", back: "Voltar", submitOrder: "Registrar Pedido",
      pixSub: "Enviar comprovante ou código Pix", paypalSub: "Abrir PayPal e informar o código", giftSub: "Código em MAIÚSCULO",
      pixInfo: "Faça o Pix para a chave informada e digite o código/comprovante.",
      paypalInfo: "Abra o PayPal, faça o pagamento e digite o CÓDIGO da transação.",
      giftInfo: "Digite o código do Gift Card (letras ficam em MAIÚSCULO).",
      pixLabel: "Código / Comprovante Pix", paypalLabel: "CÓDIGO PayPal", giftLabel: "Código Gift Card",
      alnumHint: (n) => `Letras e números (${n} caracteres)`,
      upperHint: (n) => `Maiúsculas e números (${n} caracteres)`,
      errAlnum: (m) => `Use apenas letras e números no ${m}.`,
      errMin: (m, e, l) => `Erro: ${m} precisa ter ${e} caracteres (faltam ${e - l}).`,
      errMax: (m, e) => `Erro: ${m} passou do limite de ${e} caracteres.`,
      errPickMethod: "Escolha pelo menos 1 forma de pagamento.",
      noMethods: "Nenhuma forma de pagamento ativa neste item.",
      orderSent: "Pedido enviado ao vendedor.", confirmPay: "Confirmar Pagamento",
      confirmed: "Confirmado", pending: "Aguardando", openGmail: "Abrir Gmail",
      emailApp: "App E-mail", copyMsg: "Copiar Msg", noOrders: "Nenhum pedido para a sua conta.",
      ordersAdm: "Pedidos — ADM", copied: "copiado.", saved: "Salvo.", cleared: "Limpo.",
      published: "Publicado.", deleted: "Apagado.", noPerm: "Sem permissão.", cantBuyOwn: "Você não pode comprar o seu próprio item."
    },
    en: {
      online: "Online", reconnecting: "Reconnecting...", offline: "Offline",
      heroDesc: "Welcome to the server. Browse the catalog, pick what you want, and place your order.",
      waGroup: "WhatsApp Group", waChannel: "Community Channel",
      showcase: "Showcase", admPanel: "Admin Panel", newPost: "Post Item", editPost: "Edit Item",
      setLogo: "Change Logo", salesCodes: "Sales / Codes", catalog: "Catalog", itemOne: "item", itemMany: "items",
      emptyCatalog: "No items available right now.", support: "Support", account: "Account", none: "not set",
      yourAccount: "Your Account", yourGmail: "Your Gmail", save: "Save", clear: "Clear",
      saveLogo: "Save Logo", panelLogo: "Panel Logo", urlOrFile: "URL or file",
      lblPostLogo: "1. Image / Logo (URL or file)", lblPostPrice: "2. Price", lblPostLink: "3. Product link",
      lblPostTitle: "4. Title", lblPostSeller: "5. Seller Gmail", lblMethods: "6. Payment methods (pick 1, 2 or all 3)",
      lblPixKey: "7. Pix key (optional)", lblPaypalLink: "8. PayPal link (optional)", publish: "Publish",
      buy: "Buy", yourListing: "Your listing", edit: "Edit", del: "Delete", seller: "Seller",
      choosePayment: "Choose Payment", method: "Method", openPaypal: "Open PayPal",
      buyerEmail: "Your Gmail", back: "Back", submitOrder: "Submit Order",
      pixSub: "Send Pix receipt or code", paypalSub: "Open PayPal and enter code", giftSub: "UPPERCASE code",
      pixInfo: "Send Pix to the key shown and enter the code/receipt.",
      paypalInfo: "Open PayPal, pay, and enter the transaction CODE.",
      giftInfo: "Enter the Gift Card code (letters become UPPERCASE).",
      pixLabel: "Pix Code / Receipt", paypalLabel: "PayPal CODE", giftLabel: "Gift Card Code",
      alnumHint: (n) => `Letters and numbers (${n} chars)`,
      upperHint: (n) => `Uppercase and numbers (${n} chars)`,
      errAlnum: (m) => `Use letters and numbers only for ${m}.`,
      errMin: (m, e, l) => `Error: ${m} needs ${e} characters (${e - l} missing).`,
      errMax: (m, e) => `Error: ${m} exceeded ${e} characters.`,
      errPickMethod: "Select at least 1 payment method.",
      noMethods: "No payment methods enabled for this item.",
      orderSent: "Order sent to seller.", confirmPay: "Confirm Payment",
      confirmed: "Confirmed", pending: "Pending", openGmail: "Open Gmail",
      emailApp: "Email App", copyMsg: "Copy Msg", noOrders: "No orders for your account.",
      ordersAdm: "Orders — Admin", copied: "copied.", saved: "Saved.", cleared: "Cleared.",
      published: "Published.", deleted: "Deleted.", noPerm: "No permission.", cantBuyOwn: "You cannot buy your own item."
    },
    es: {
      online: "En línea", reconnecting: "Reconectando...", offline: "Sin conexión",
      heroDesc: "Bienvenido al servidor. Mira el catálogo, elige lo que quieres comprar y haz tu pedido.",
      waGroup: "Grupo WhatsApp", waChannel: "Canal Comunidad",
      showcase: "Vitrina", admPanel: "Panel ADMIN", newPost: "Publicar", editPost: "Editar",
      setLogo: "Cambiar Logo", salesCodes: "Ventas / Códigos", catalog: "Catálogo", itemOne: "artículo", itemMany: "artículos",
      emptyCatalog: "No hay artículos disponibles.", support: "Soporte", account: "Cuenta", none: "no definida",
      yourAccount: "Tu Cuenta", yourGmail: "Tu Gmail", save: "Guardar", clear: "Limpiar",
      saveLogo: "Guardar Logo", panelLogo: "Logo del Panel", urlOrFile: "URL o archivo",
      lblPostLogo: "1. Imagen / Logo (URL o archivo)", lblPostPrice: "2. Precio", lblPostLink: "3. Enlace",
      lblPostTitle: "4. Título", lblPostSeller: "5. Gmail vendedor", lblMethods: "6. Métodos de pago (1, 2 o los 3)",
      lblPixKey: "7. Clave Pix (opcional)", lblPaypalLink: "8. Enlace PayPal (opcional)", publish: "Publicar",
      buy: "Comprar", yourListing: "Tu publicación", edit: "Editar", del: "Borrar", seller: "Vendedor",
      choosePayment: "Elegir Pago", method: "Método", openPaypal: "Abrir PayPal",
      buyerEmail: "Tu Gmail", back: "Atrás", submitOrder: "Enviar Pedido",
      pixSub: "Código o comprobante Pix", paypalSub: "Abrir PayPal y poner código", giftSub: "Código en MAYÚSCULAS",
      pixInfo: "Envía Pix a la clave indicada y escribe el código.",
      paypalInfo: "Abre PayPal, paga y escribe el CÓDIGO de la transacción.",
      giftInfo: "Escribe el código de Gift Card (letras en MAYÚSCULAS).",
      pixLabel: "Código / Comprobante Pix", paypalLabel: "CÓDIGO PayPal", giftLabel: "Código Gift Card",
      alnumHint: (n) => `Letras y números (${n} caracteres)`,
      upperHint: (n) => `Mayúsculas y números (${n} caracteres)`,
      errAlnum: (m) => `Usa solo letras y números en ${m}.`,
      errMin: (m, e, l) => `Error: ${m} requiere ${e} caracteres (faltan ${e - l}).`,
      errMax: (m, e) => `Error: ${m} supera el límite de ${e} caracteres.`,
      errPickMethod: "Elige al menos 1 método de pago.",
      noMethods: "Sin métodos de pago activos.",
      orderSent: "Pedido enviado.", confirmPay: "Confirmar Pago",
      confirmed: "Confirmado", pending: "Pendiente", openGmail: "Abrir Gmail",
      emailApp: "App Correo", copyMsg: "Copiar Msg", noOrders: "Sin pedidos para tu cuenta.",
      ordersAdm: "Pedidos — ADMIN", copied: "copiado.", saved: "Guardado.", cleared: "Limpiado.",
      published: "Publicado.", deleted: "Borrado.", noPerm: "Sin permiso.", cantBuyOwn: "No puedes comprar tu propio artículo."
    }
  };

  function getLang() {
    const raw = (navigator.language || "en").toLowerCase();
    if (raw.startsWith("pt")) return "pt";
    if (raw.startsWith("es")) return "es";
    return "en";
  }
  const lang = getLang();
  const T = I18N[lang] || I18N.en;
  document.documentElement.lang = navigator.language || lang;

  const firebaseConfig = {
    apiKey: "AIzaSyBxRunJJGlafB4a2wr-m_yPpa62TUclmj4",
    authDomain: "flex-city-5b617.firebaseapp.com",
    databaseURL: "https://flex-city-5b617-default-rtdb.firebaseio.com",
    projectId: "flex-city-5b617",
    storageBucket: "flex-city-5b617.firebasestorage.app",
    messagingSenderId: "437931634513",
    appId: "1:437931634513:web:31e155ffaeb309175eed70",
    measurementId: "G-KW4FDEEJ87"
  };

  let db = null;
  try {
    firebase.initializeApp(firebaseConfig);
    db = firebase.database();
  } catch (err) {
    console.warn("Init:", err);
  }

  const $ = (id) => document.getElementById(id);
  const normMail = (v) => String(v || "").trim().toLowerCase();
  const esc = (s) => String(s || "").replace(/[&<>"']/g, (m) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[m]));

  function toast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), 2800);
  }

  function copyText(text, label) {
    const done = () => toast(`${label} ${T.copied}`);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, label));
    } else {
      fallbackCopy(text, label);
    }
  }
  function fallbackCopy(text, label) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); toast(`${label} ${T.copied}`); } catch (_) {}
    ta.remove();
  }

  function formatBRLPrice(raw) {
    const digits = String(raw || "").replace(/\D/g, "");
    if (!digits) return "";
    return (Number(digits) / 100).toLocaleString(navigator.language || "pt-BR", { style: "currency", currency: "BRL" });
  }
  $("postPrice").addEventListener("input", (e) => { e.target.value = formatBRLPrice(e.target.value); });

  function detectChromeOS() {
    try {
      if (window.Android && typeof window.Android.isChromeOS === "function" && Boolean(window.Android.isChromeOS())) return true;
    } catch (_) {}
    const ua = navigator.userAgent || "";
    const platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";
    if (/CrOS|ChromeOS/i.test(ua) || /Chrome\s*OS/i.test(platform)) return true;
    return new URLSearchParams(location.search).get("cros") === "1";
  }

  function getDeviceId() {
    try {
      if (window.Android && typeof window.Android.getDeviceId === "function") return String(window.Android.getDeviceId()).trim();
    } catch (_) {}
    const p = new URLSearchParams(location.search).get("did");
    if (p) { localStorage.setItem("xx_did", p.trim()); return p.trim(); }
    let s = localStorage.getItem("xx_did");
    if (!s) { s = "USR-" + Math.random().toString(16).slice(2, 10).toUpperCase(); localStorage.setItem("xx_did", s); }
    return s;
  }

  function getEmail() {
    try {
      if (window.Android && typeof window.Android.getUserEmail === "function") {
        const m = normMail(window.Android.getUserEmail());
        if (m) return m;
      }
    } catch (_) {}
    const p = normMail(new URLSearchParams(location.search).get("email"));
    if (p) { localStorage.setItem("xx_email", p); return p; }
    return normMail(localStorage.getItem("xx_email") || "");
  }

  const deviceId = getDeviceId();
  let activeEmail = getEmail();
  const isChromeOS = detectChromeOS();
  let isAdmin = (activeEmail === ADM_MAIL) || (deviceId === ADM_DEVICE_ID);
  let canPost = isChromeOS || isAdmin;
  const actorKey = () => activeEmail || `dev:${deviceId}`;

  const localDB = {
    getPosts: () => JSON.parse(localStorage.getItem("xx_posts") || "{}"),
    setPosts: (v) => localStorage.setItem("xx_posts", JSON.stringify(v)),
    getOrders: () => JSON.parse(localStorage.getItem("xx_orders") || "{}"),
    setOrders: (v) => localStorage.setItem("xx_orders", JSON.stringify(v)),
    getLogo: () => localStorage.getItem("xx_logo") || "",
    setLogo: (v) => localStorage.setItem("xx_logo", v)
  };

  let postsCache = {};
  let ordersCache = {};
  let activeBuyPost = null;
  let chosenMethod = "";

  function applyStaticI18N() {
    $("heroDesc").textContent = T.heroDesc;
    $("btnWhatsappGroup").textContent = T.waGroup;
    $("btnWhatsappChannel").textContent = T.waChannel;
    $("btnNewPost").textContent = T.newPost;
    $("btnSetLogo").textContent = T.setLogo;
    $("btnOpenChat2").textContent = T.salesCodes;
    $("catalogTitle").textContent = T.catalog;
    $("supportLabel").textContent = T.support;
    $("accountLabelFooter").textContent = T.account;
    $("accountModalTitle").textContent = T.yourAccount;
    $("accountEmailLabel").textContent = T.yourGmail;
    $("btnSaveAccount").textContent = T.save;
    $("btnLogoutEmail").textContent = T.clear;
    $("logoModalTitle").textContent = T.panelLogo;
    $("lblSiteLogo").textContent = T.urlOrFile;
    $("btnSaveLogo").textContent = T.saveLogo;
    $("lblPostLogo").textContent = T.lblPostLogo;
    $("lblPostPrice").textContent = T.lblPostPrice;
    $("lblPostLink").textContent = T.lblPostLink;
    $("lblPostTitle").textContent = T.lblPostTitle;
    $("lblPostSeller").textContent = T.lblPostSeller;
    $("lblMethods").textContent = T.lblMethods;
    $("lblPixKey").textContent = T.lblPixKey;
    $("lblPaypalLink").textContent = T.lblPaypalLink;
    $("btnPublishPost").textContent = T.publish;
    $("buyHeader").textContent = T.choosePayment;
    $("lblMethodPrefix").textContent = T.method;
    $("btnOpenPaypal").textContent = T.openPaypal;
    $("lblBuyerEmail").textContent = T.buyerEmail;
    $("btnBackStep1").textContent = T.back;
    $("btnSubmitOrder").textContent = T.submitOrder;
  }

  function openModal(id) { $(id).classList.add("open"); }
  function closeModal(id) { $(id).classList.remove("open"); }
  document.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => closeModal(b.dataset.close)));

  function readFile(file, cb) {
    if (!file) return;
    const r = new FileReader();
    r.onload = () => cb(r.result);
    r.readAsDataURL(file);
  }

  function isOwner(p) {
    if (!p) return false;
    if (activeEmail && normMail(p.sellerEmail) === activeEmail) return true;
    return Boolean(p.ownerKey && p.ownerKey === actorKey());
  }
  const canManage = (p) => Boolean(isAdmin || isOwner(p));

  function applyUI() {
    isAdmin = (activeEmail === ADM_MAIL) || (deviceId === ADM_DEVICE_ID);
    canPost = isChromeOS || isAdmin;
    $("activeIdentityLabel").textContent = activeEmail || T.none;
    $("roleLabel").textContent = isAdmin ? T.admPanel : T.showcase;
    $("btnNewPost").classList.toggle("hide", !canPost);
    $("btnSetLogo").classList.toggle("hide", !isAdmin);
    $("chatTitle").textContent = isAdmin ? T.ordersAdm : T.salesCodes;
    renderPosts(postsCache);
    renderOrders(ordersCache);
  }

  function setLogo(url) {
    if (url && /^https?:|^data:image\//.test(url)) {
      $("siteLogoBox").innerHTML = `<img src="${esc(url)}" alt="Logo">`;
    }
  }

  function renderPosts(data) {
    postsCache = data || {};
    const keys = Object.keys(postsCache).reverse();
    $("postCount").textContent = `${keys.length} ${keys.length === 1 ? T.itemOne : T.itemMany}`;
    const grid = $("productGrid");
    if (!keys.length) {
      grid.innerHTML = `<div class="empty-state">${esc(T.emptyCatalog)}</div>`;
      return;
    }
    grid.innerHTML = keys.map((id) => {
      const p = postsCache[id];
      const own = isOwner(p);
      const manage = canManage(p);
      const media = p.logo ? `<img src="${esc(p.logo)}" alt="${esc(p.title)}">` : `<div class="placeholder-svg">IMG</div>`;
      return `
        <article class="card">
          <div class="card-media">${media}<div class="price-tag">${esc(p.price)}</div></div>
          <div class="card-body">
            <div class="card-title">${esc(p.title)}</div>
            <div class="card-meta">${esc(T.seller)}: ${esc(p.sellerEmail || "-")}</div>
            <div class="card-actions">
              ${own ? `<button class="btn btn-ghost btn-sm" disabled>${esc(T.yourListing)}</button>` : `<button class="btn btn-primary btn-sm" onclick="window.__buy('${esc(id)}')">${esc(T.buy)}</button>`}
              ${manage ? `<div class="owner-row"><button class="btn btn-ghost btn-sm" onclick="window.__edit('${esc(id)}')">${esc(T.edit)}</button><button class="btn btn-danger btn-sm" onclick="window.__del('${esc(id)}')">${esc(T.del)}</button></div>` : ``}
            </div>
          </div>
        </article>`;
    }).join("");
  }

  function buildOrderMail(o) {
    const subject = `${o.productTitle} - XxdronixX Client Mobile`;
    const body = [
      `${o.productTitle} (${o.price})`,
      `${T.method}: ${o.method}`,
      `${T.seller}: ${o.sellerEmail}`,
      `${o.productLink}`
    ].join("\n");
    return { subject, body };
  }

  function renderOrders(data) {
    ordersCache = data || {};
    const keys = Object.keys(ordersCache).reverse().filter((k) => {
      const o = ordersCache[k];
      if (isAdmin) return true;
      return activeEmail && normMail(o.sellerEmail) === activeEmail;
    });
    const pending = keys.filter((k) => ordersCache[k].status !== "confirmado").length;
    const badge = $("orderBadge");
    badge.textContent = pending;
    badge.style.display = pending > 0 ? "flex" : "none";

    const list = $("orderList");
    if (!keys.length) { list.innerHTML = `<div class="empty-state">${esc(T.noOrders)}</div>`; return; }
    list.innerHTML = keys.map((id) => {
      const o = ordersCache[id];
      const confirmed = o.status === "confirmado";
      const { subject, body } = buildOrderMail(o);
      const mailto = `mailto:${encodeURIComponent(o.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(o.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return `
        <div class="order-item">
          <div class="row"><strong>${esc(o.productTitle)} (${esc(o.price)})</strong><span class="status-pill ${confirmed ? "st-confirmado" : "st-pendente"}">${confirmed ? esc(T.confirmed) : esc(T.pending)}</span></div>
          <div>${esc(T.seller)}: <strong>${esc(o.sellerEmail)}</strong> | <strong>${esc(o.email)}</strong></div>
          <div>${esc(T.method)}: <strong>${esc(o.method)}</strong></div>
          <div class="order-code">${esc(o.coupon)}</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn btn-primary btn-sm" onclick="window.__confirmOrder('${esc(id)}')">${esc(T.confirmPay)}</button>
            <a class="btn btn-ghost btn-sm" href="${gmailUrl}" target="_blank" rel="noopener">${esc(T.openGmail)}</a>
            <a class="btn btn-ghost btn-sm" href="${mailto}">${esc(T.emailApp)}</a>
            <button class="btn btn-ghost btn-sm" onclick="window.__copyOrderMail('${esc(id)}')">${esc(T.copyMsg)}</button>
            <button class="btn btn-danger btn-sm" onclick="window.__delOrder('${esc(id)}')">${esc(T.del)}</button>
          </div>
        </div>`;
    }).join("");
  }

  if (db) {
    db.ref(".info/connected").on("value", (snap) => {
      const online = Boolean(snap.val());
      $("connDot").classList.toggle("dot-warn", !online);
      $("connStatus").textContent = online ? T.online : T.reconnecting;
    });
    db.ref("posts").on("value", (s) => renderPosts(s.val() || {}), (err) => toast(err.message));
    db.ref("orders").on("value", (s) => renderOrders(s.val() || {}));
    db.ref("settings/logo").on("value", (s) => setLogo(s.val() || ""));
  } else {
    $("connStatus").textContent = T.offline;
    setLogo(localDB.getLogo());
    postsCache = localDB.getPosts();
    ordersCache = localDB.getOrders();
  }

  applyStaticI18N();
  applyUI();

  $("btnAccount").addEventListener("click", () => { $("accountEmailInput").value = activeEmail; openModal("modalAccount"); });
  $("formAccount").addEventListener("submit", (e) => {
    e.preventDefault();
    activeEmail = normMail($("accountEmailInput").value);
    localStorage.setItem("xx_email", activeEmail);
    applyUI(); closeModal("modalAccount"); toast(T.saved);
  });
  $("btnLogoutEmail").addEventListener("click", () => {
    activeEmail = ""; localStorage.removeItem("xx_email");
    applyUI(); closeModal("modalAccount"); toast(T.cleared);
  });

  function syncMethodInputs() {
    $("grpPixKey").classList.toggle("hide", !$("allowPix").checked);
    $("grpPaypalLink").classList.toggle("hide", !$("allowPaypal").checked);
  }
  $("allowPix").addEventListener("change", syncMethodInputs);
  $("allowPaypal").addEventListener("change", syncMethodInputs);

  $("btnNewPost").addEventListener("click", () => {
    if (!canPost) return toast(T.noPerm);
    $("modalPostTitle").textContent = T.newPost;
    $("formPost").reset(); $("postId").value = "";
    $("allowPix").checked = true;
    $("allowPaypal").checked = true;
    $("allowGiftCard").checked = true;
    syncMethodInputs();
    if (activeEmail) $("postSellerEmail").value = activeEmail;
    openModal("modalPost");
  });

  $("btnSetLogo").addEventListener("click", () => { if (isAdmin) openModal("modalLogo"); });
  $("btnOpenChat").addEventListener("click", () => openModal("modalChat"));
  $("btnOpenChat2").addEventListener("click", () => openModal("modalChat"));

  $("postLogoFile").addEventListener("change", (e) => readFile(e.target.files[0], (u) => { $("postLogo").value = u; }));
  $("siteLogoFile").addEventListener("change", (e) => readFile(e.target.files[0], (u) => { $("siteLogoUrl").value = u; }));

  $("formLogo").addEventListener("submit", (e) => {
    e.preventDefault(); if (!isAdmin) return;
    const url = $("siteLogoUrl").value.trim(); if (!url) return;
    if (db) db.ref("settings/logo").set(url).then(() => toast(T.saved)).catch((err) => toast(err.message));
    else { localDB.setLogo(url); setLogo(url); }
    closeModal("modalLogo");
  });

  $("formPost").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!canPost) return toast(T.noPerm);

    const methods = [];
    if ($("allowPix").checked) methods.push("Pix");
    if ($("allowPaypal").checked) methods.push("PayPal");
    if ($("allowGiftCard").checked) methods.push("Gift Card");
    if (!methods.length) return toast(T.errPickMethod);

    const price = formatBRLPrice($("postPrice").value);
    if (!price) return toast(T.lblPostPrice);
    const id = $("postId").value || ("p_" + Date.now());
    const existing = postsCache[id];
    if (existing && !canManage(existing)) return toast(T.noPerm);

    const sellerEmail = normMail($("postSellerEmail").value) || activeEmail || ADM_MAIL;
    const payload = {
      logo: $("postLogo").value.trim(),
      price,
      link: $("postLink").value.trim(),
      title: $("postTitle").value.trim(),
      sellerEmail,
      paymentMethods: methods,
      pixKey: methods.includes("Pix") ? $("postPixKey").value.trim() : "",
      paypalLink: methods.includes("PayPal") ? $("postPaypalLink").value.trim() : "",
      ownerKey: (existing && existing.ownerKey) || actorKey(),
      updatedAt: Date.now()
    };

    if (db) {
      db.ref("posts/" + id).set(payload)
        .then(() => toast(T.published))
        .catch((err) => toast(err.message));
    } else {
      const all = localDB.getPosts(); all[id] = payload; localDB.setPosts(all); renderPosts(all);
    }
    closeModal("modalPost");
  });

  window.__edit = (id) => {
    const p = postsCache[id]; if (!canManage(p)) return toast(T.noPerm);
    $("modalPostTitle").textContent = T.editPost; $("postId").value = id;
    $("postLogo").value = p.logo || ""; $("postPrice").value = p.price || "";
    $("postLink").value = p.link || ""; $("postTitle").value = p.title || "";
    $("postSellerEmail").value = p.sellerEmail || "";
    const list = Array.isArray(p.paymentMethods) && p.paymentMethods.length ? p.paymentMethods : ["Pix", "PayPal", "Gift Card"];
    $("allowPix").checked = list.includes("Pix");
    $("allowPaypal").checked = list.includes("PayPal");
    $("allowGiftCard").checked = list.includes("Gift Card");
    syncMethodInputs();
    $("postPixKey").value = p.pixKey || "";
    $("postPaypalLink").value = p.paypalLink || "";
    openModal("modalPost");
  };

  window.__del = (id) => {
    const p = postsCache[id]; if (!canManage(p)) return toast(T.noPerm);
    if (db) db.ref("posts/" + id).remove().then(() => toast(T.deleted)).catch((err) => toast(err.message));
    else { const all = localDB.getPosts(); delete all[id]; localDB.setPosts(all); renderPosts(all); }
  };

  window.__confirmOrder = (id) => {
    const o = ordersCache[id]; if (!o) return;
    if (!isAdmin && (!activeEmail || normMail(o.sellerEmail) !== activeEmail)) return toast(T.noPerm);
    if (db) db.ref("orders/" + id + "/status").set("confirmado").then(() => toast(T.confirmed));
    else { const all = localDB.getOrders(); if (all[id]) all[id].status = "confirmado"; localDB.setOrders(all); renderOrders(all); toast(T.confirmed); }
  };

  window.__copyOrderMail = (id) => {
    const o = ordersCache[id]; if (!o) return;
    const { subject, body } = buildOrderMail(o);
    copyText(`${subject}\n\n${body}`, "Email");
  };

  window.__delOrder = (id) => {
    const o = ordersCache[id]; if (!o) return;
    if (!isAdmin && (!activeEmail || normMail(o.sellerEmail) !== activeEmail)) return toast(T.noPerm);
    if (db) db.ref("orders/" + id).remove();
    else { const all = localDB.getOrders(); delete all[id]; localDB.setOrders(all); renderOrders(all); }
  };

  function getMethodLimit(method) {
    if (method === "Gift Card") return GIFTCARD_CODE_LEN;
    if (method === "PayPal") return PAYPAL_ID_LEN;
    return PIX_CODE_LEN;
  }

  function showCouponError(msg) {
    const el = $("couponError");
    el.textContent = msg;
    el.classList.remove("hide");
  }
  function clearCouponError() {
    const el = $("couponError");
    el.textContent = "";
    el.classList.add("hide");
  }
  function updateCouponCounter() {
    const limit = getMethodLimit(chosenMethod);
    const len = $("buyerCoupon").value.length;
    $("couponCounter").textContent = `${len} / ${limit}`;
  }

  function selectPaymentMethod(method) {
    chosenMethod = method;
    $("chosenMethodLabel").textContent = method;
    $("paypalActionRow").classList.add("hide");
    $("buyerCoupon").value = "";
    clearCouponError();

    if (method === "PayPal") {
      const pp = activeBuyPost && activeBuyPost.paypalLink ? activeBuyPost.paypalLink : "";
      if (pp && /^https?:\/\//i.test(pp)) {
        $("btnOpenPaypal").href = pp;
        $("paypalActionRow").classList.remove("hide");
      }
      $("paymentInstructionsBox").textContent = T.paypalInfo;
      $("couponLabel").textContent = T.paypalLabel;
      $("buyerCoupon").placeholder = "CÓDIGO";
      $("couponHintText").textContent = T.upperHint(PAYPAL_ID_LEN);
    } else if (method === "Gift Card") {
      $("paymentInstructionsBox").textContent = T.giftInfo;
      $("couponLabel").textContent = T.giftLabel;
      $("buyerCoupon").placeholder = "CÓDIGO";
      $("couponHintText").textContent = T.upperHint(GIFTCARD_CODE_LEN);
    } else {
      const key = activeBuyPost && activeBuyPost.pixKey ? ` (${activeBuyPost.pixKey})` : "";
      $("paymentInstructionsBox").textContent = `${T.pixInfo}${key}`;
      $("couponLabel").textContent = T.pixLabel;
      $("buyerCoupon").placeholder = "CÓDIGO";
      $("couponHintText").textContent = T.alnumHint(PIX_CODE_LEN);
    }

    updateCouponCounter();
    $("buyStep1").classList.add("hide");
    $("buyStep2").classList.remove("hide");
  }

  window.__buy = (id) => {
    const p = postsCache[id]; if (!p) return;
    if (isOwner(p)) return toast(T.cantBuyOwn);
    activeBuyPost = { id, ...p };
    $("buyProductInfo").textContent = `${p.title} — ${p.price} (${T.seller}: ${p.sellerEmail})`;

    const enabled = Array.isArray(p.paymentMethods) && p.paymentMethods.length
      ? p.paymentMethods
      : ["Pix", "PayPal", "Gift Card"];

    const container = $("buyPayMethods");
    if (!enabled.length) {
      container.innerHTML = `<div class="empty-state">${esc(T.noMethods)}</div>`;
    } else {
      container.innerHTML = enabled.map((m) => {
        const sub = m === "PayPal" ? T.paypalSub : m === "Gift Card" ? T.giftSub : T.pixSub;
        return `<button class="pay-option" type="button" data-method="${esc(m)}"><div><strong>${esc(m)}</strong><span>${esc(sub)}</span></div></button>`;
      }).join("");
      container.querySelectorAll(".pay-option").forEach((btn) => {
        btn.addEventListener("click", () => selectPaymentMethod(btn.dataset.method));
      });
    }

    $("buyStep1").classList.remove("hide");
    $("buyStep2").classList.add("hide");
    $("buyStep2").reset();
    clearCouponError();
    if (activeEmail) $("buyerEmail").value = activeEmail;
    openModal("modalBuy");
  };

  $("buyerCoupon").addEventListener("input", (e) => {
    clearCouponError();
    const limit = getMethodLimit(chosenMethod);
    const clean = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, limit);
    if (e.target.value !== clean) e.target.value = clean;
    updateCouponCounter();
  });

  $("btnBackStep1").addEventListener("click", () => { $("buyStep2").classList.add("hide"); $("buyStep1").classList.remove("hide"); });

  $("buyStep2").addEventListener("submit", (e) => {
    e.preventDefault(); if (!activeBuyPost) return;
    clearCouponError();

    const email = normMail($("buyerEmail").value);
    if (!email || !email.includes("@")) return toast(T.buyerEmail);

    const coupon = $("buyerCoupon").value.trim().toUpperCase();
    const expectedLen = getMethodLimit(chosenMethod);

    if (!/^[A-Z0-9]+$/.test(coupon)) {
      return showCouponError(T.errAlnum(chosenMethod));
    }
    if (coupon.length < expectedLen) {
      return showCouponError(T.errMin(chosenMethod, expectedLen, coupon.length));
    }
    if (coupon.length > expectedLen) {
      return showCouponError(T.errMax(chosenMethod, expectedLen));
    }

    const order = {
      productId: activeBuyPost.id, productTitle: activeBuyPost.title, productLink: activeBuyPost.link,
      price: activeBuyPost.price, sellerEmail: normMail(activeBuyPost.sellerEmail) || ADM_MAIL,
      method: chosenMethod, email, coupon,
      status: "pendente", createdAt: Date.now()
    };
    const oid = "ord_" + Date.now();
    if (db) db.ref("orders/" + oid).set(order).then(() => toast(T.orderSent)).catch((err) => toast(err.message));
    else { const all = localDB.getOrders(); all[oid] = order; localDB.setOrders(all); renderOrders(all); }
    closeModal("modalBuy");
  });
})();
