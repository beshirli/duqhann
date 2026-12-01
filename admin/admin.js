/* =========================================================
   duqhann — yönetim paneli
   Bölümler: Özet · Siparişler (tahsilat ve kargo dahil) · Ürünler · Müşteriler
   Veriler Supabase'de; ?demo adresiyle açılırsa yalnızca bu tarayıcıda duran deneme verisiyle çalışır.
   Bütün veriler açılışta belleğe alınır (küçük bir dükkân için hızlı ve basit); her değişiklikten sonra yerel kopya güncellenir.
   ========================================================= */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const CFG = window.DQ_CONFIG || {};
  const DEMO = new URLSearchParams(location.search).has("demo") || !CFG.supabaseUrl || !window.supabase;
  const SITE = "../";                                   // sitenin kökü (ürün fotoğraflarının göreli yolları için)

  // ---------- biçimler ----------
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const num = (v) => { const n = parseFloat(String(v ?? "").replace(/\./g, "").replace(",", ".")); return isFinite(n) ? n : 0; };
  const tl = (n) => Math.round(+n || 0).toLocaleString("tr-TR") + " TL";
  const day = (d) => (d ? new Date(d).toLocaleDateString("tr-TR", { day: "numeric", month: "short" }) : "");
  const dayLong = (d) => (d ? new Date(d).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" }) : "");
  const today = () => new Date().toISOString().slice(0, 10);
  const img = (u) => (!u ? "" : /^(https?:|data:|blob:)/.test(u) ? u : SITE + u.replace(/^\.?\//, ""));
  const pad3 = (n) => String(n || 0).padStart(3, "0");

  const STATUS = { new: "Yeni", preparing: "Hazırlanıyor", shipped: "Kargoda", delivered: "Teslim edildi", cancelled: "İptal", returned: "İade" };
  const FLOW = ["new", "preparing", "shipped", "delivered"];
  const PAY = { paid: "Ödendi", partial: "Kısmi ödendi", unpaid: "Ödeme bekliyor" };
  const METHOD = { havale: "Havale / EFT", shopier: "Shopier", kart: "Kart", kapida: "Kapıda", nakit: "Nakit", diger: "Diğer" };
  const CHANNEL = { instagram: "Instagram", shopier: "Shopier", whatsapp: "WhatsApp", site: "Site", elden: "Elden", diger: "Diğer" };
  const PSTAT = { active: "Satışta", sold: "Satıldı", hidden: "Gizli" };
  const CARRIERS = ["Yurtiçi Kargo", "Aras Kargo", "MNG Kargo", "PTT Kargo", "Sürat Kargo", "HepsiJet", "Kolay Gelsin", "Trendyol Express", "Diğer"];

  const ICON = {
    home: '<svg viewBox="0 0 24 24"><path d="M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5h-5v5H5a1 1 0 0 1-1-1z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    orders: '<svg viewBox="0 0 24 24"><path d="M6 3.5h12v17l-3-2-3 2-3-2-3 2z M9 8h6M9 11.5h6M9 15h4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></svg>',
    products: '<svg viewBox="0 0 24 24"><path d="M8 4h8l4 4-3 2v10H7V10L4 8z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    customers: '<svg viewBox="0 0 24 24"><circle cx="9" cy="9" r="3.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3.5 19c.6-3 2.8-4.6 5.5-4.6s4.9 1.6 5.5 4.6M15.5 6.2a3 3 0 0 1 0 5.6M17.5 14.8c1.6.6 2.7 2 3 4.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    more: '<svg viewBox="0 0 24 24"><circle cx="6" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="18" cy="12" r="1.6" fill="currentColor"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="m20 20-4.5-4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    site: '<svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-8 8M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    moon: '<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    out: '<svg viewBox="0 0 24 24"><path d="M10 5H5v14h5M14 8l4 4-4 4M18 12H9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    phone: '<svg viewBox="0 0 24 24"><path d="M6.5 4h3l1.5 4-2 1.3a10 10 0 0 0 5.7 5.7L16 13l4 1.5v3a2 2 0 0 1-2 2A15 15 0 0 1 4.5 6a2 2 0 0 1 2-2z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    chat: '<svg viewBox="0 0 24 24"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4 4v-4A2 2 0 0 1 4 14z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    copy: '<svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    truck: '<svg viewBox="0 0 24 24"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="7" cy="17.5" r="1.8" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="17" cy="17.5" r="1.8" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    camera: '<svg viewBox="0 0 24 24"><path d="M4 8h3l2-2.5h6L17 8h3v11H4z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="12" cy="13.5" r="3.5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  };

  // =========================================================
  // Veri katmanı: Supabase ya da deneme (bu tarayıcıda)
  // =========================================================
  const TABLES = ["categories", "products", "customers", "orders", "order_items", "payments", "shipments"];
  const db = Object.fromEntries(TABLES.map((t) => [t, []]));

  // fotoğrafı küçült (uzun kenar en çok `max` piksel, JPEG)
  async function shrink(file, max, q = 0.85) {
    const bmp = await createImageBitmap(file);
    const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas"); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
    c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
    return new Promise((res) => c.toBlob(res, "image/jpeg", q));
  }

  const api = DEMO ? demoApi() : supaApi();

  function supaApi() {
    const sb = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseKey, { auth: { persistSession: true, autoRefreshToken: true } });
    const ok = ({ data, error }) => { if (error) throw new Error(error.message); return data; };
    return {
      mode: "supabase",
      async user() { const { data } = await sb.auth.getSession(); return data.session ? data.session.user : null; },
      async signIn(email, password) { ok(await sb.auth.signInWithPassword({ email, password })); },
      async signOut() { await sb.auth.signOut(); },
      async isAdmin() { return ok(await sb.rpc("is_admin")) === true; },
      async loadAll() {
        const res = await Promise.all(TABLES.map((t) => sb.from(t).select("*").limit(5000)));
        res.forEach((r, i) => { db[TABLES[i]] = ok(r) || []; });
      },
      async insert(t, row) { return ok(await sb.from(t).insert(row).select().single()); },
      async insertMany(t, rows) { return rows.length ? ok(await sb.from(t).insert(rows).select()) : []; },
      async update(t, id, patch) { return ok(await sb.from(t).update(patch).eq("id", id).select().single()); },
      async remove(t, id) { ok(await sb.from(t).delete().eq("id", id)); },
      async upload(file) {
        const blob = await shrink(file, 1400);
        const path = `${new Date().toISOString().slice(0, 7)}/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.jpg`;
        ok(await sb.storage.from("urunler").upload(path, blob, { contentType: "image/jpeg", upsert: false }));
        return sb.storage.from("urunler").getPublicUrl(path).data.publicUrl;
      },
    };
  }

  function demoApi() {
    const KEY = "dq.admin.demo";
    const uid = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()));
    const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch { toast("Tarayıcı depolaması dolu; deneme verisi kaydedilemedi."); } };
    return {
      mode: "demo",
      async user() { return { email: "deneme" }; },
      async signIn() {}, async signOut() { localStorage.removeItem(KEY); },
      async isAdmin() { return true; },
      async loadAll() {
        let saved = null; try { saved = JSON.parse(localStorage.getItem(KEY)); } catch {}
        if (saved && saved.products && saved.products.length) { TABLES.forEach((t) => (db[t] = saved[t] || [])); return; }
        // deneme verisi: sitedeki ürünler
        // products.js değişkenleri "const" olduğu için window üzerinde değil, adlarıyla erişilir
        const CATS = typeof CATEGORIES !== "undefined" ? CATEGORIES : [], PRODS = typeof PRODUCTS !== "undefined" ? PRODUCTS : [];
        db.categories = CATS.map((c, i) => ({ id: c.id, name_tr: c.tr, name_en: c.en, description_tr: c.dtr || null, description_en: c.den || null, color: c.color, ink: c.ink, sort: i }));
        db.products = PRODS.map((p, i) => ({ id: p.id, no: +p.no, title_tr: p.tr, title_en: p.en, description_tr: "", category_id: p.cat, price: p.price, stock: p.soldOut ? 0 : 1, status: p.soldOut ? "sold" : "active", image_url: p.tex, images: [], shopier_url: p.shopier, sort: i, created_at: new Date().toISOString() }));
        save();
      },
      async insert(t, row) {
        const r = { id: uid(), created_at: new Date().toISOString(), ...row };
        if (t === "orders" && !r.code) r.code = "D-" + String(db.orders.length + 1).padStart(4, "0");
        if (t === "products" && !row.id) r.id = String(Date.now());
        db[t].push(r); save(); return r;
      },
      async insertMany(t, rows) { const out = []; for (const r of rows) out.push(await this.insert(t, r)); return out; },
      async update(t, id, patch) { const r = db[t].find((x) => x.id === id); Object.assign(r, patch, { updated_at: new Date().toISOString() }); save(); return r; },
      async remove(t, id) { db[t] = db[t].filter((x) => x.id !== id); save(); },
      async upload(file) {
        const blob = await shrink(file, 700, 0.8);
        return new Promise((res) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.readAsDataURL(blob); });
      },
    };
  }

  // yerel kopyayı da güncelleyen yazma işlemleri
  const put = async (t, row) => { const r = await api.insert(t, row); if (!DEMO) db[t].push(r); return r; };
  const putMany = async (t, rows) => { const rs = await api.insertMany(t, rows); if (!DEMO) db[t].push(...rs); return rs; };
  const patch = async (t, id, p) => { const r = await api.update(t, id, p); if (!DEMO) { const i = db[t].findIndex((x) => x.id === id); if (i >= 0) db[t][i] = r; } return r; };
  const drop = async (t, id) => { await api.remove(t, id); if (!DEMO) db[t] = db[t].filter((x) => x.id !== id); };

  // ---------- türetilmiş bilgiler ----------
  const byId = (t, id) => db[t].find((x) => x.id === id);
  const itemsOf = (o) => db.order_items.filter((x) => x.order_id === o.id);
  const paysOf = (o) => db.payments.filter((x) => x.order_id === o.id).sort((a, b) => (a.paid_at < b.paid_at ? -1 : 1));
  const shipOf = (o) => db.shipments.filter((x) => x.order_id === o.id).sort((a, b) => (a.created_at < b.created_at ? 1 : -1))[0];
  const paidOf = (o) => paysOf(o).reduce((a, p) => a + +p.amount, 0);
  const dueOf = (o) => Math.max(0, +o.total - paidOf(o));
  const payState = (o) => { const p = paidOf(o); return p >= +o.total - 0.5 && +o.total > 0 ? "paid" : p > 0 ? "partial" : "unpaid"; };
  const live = (o) => o.status !== "cancelled" && o.status !== "returned";
  const custOf = (o) => (o.customer_id ? byId("customers", o.customer_id) : null);
  const ordersOf = (c) => db.orders.filter((o) => o.customer_id === c.id).sort((a, b) => (a.created_at < b.created_at ? 1 : -1));
  const catName = (id) => (db.categories.find((c) => c.id === id) || {}).name_tr || "—";
  const productsSorted = () => db.products.slice().sort((a, b) => (+a.no || 0) - (+b.no || 0));
  const ordersSorted = () => db.orders.slice().sort((a, b) => (a.created_at < b.created_at ? 1 : -1));

  // ---------- küçük yardımcılar ----------
  let toastT = 0;
  function toast(msg) {
    let t = $(".toast"); if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => (t.hidden = true), 2600);
  }
  async function busy(btn, fn) {
    const old = btn && btn.innerHTML; if (btn) { btn.disabled = true; btn.textContent = "Kaydediliyor…"; }
    try { return await fn(); } catch (e) { console.error(e); toast("Bir sorun oldu: " + (e.message || e)); throw e; }
    finally { if (btn) { btn.disabled = false; btn.innerHTML = old; } }
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); } catch {
      const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch {} ta.remove();
    }
    toast("Kopyalandı");
  }
  const phoneDigits = (p) => { let d = String(p || "").replace(/\D/g, ""); if (d.startsWith("0")) d = "9" + d; else if (d.length === 10) d = "90" + d; return d; };
  const igHandle = (s) => String(s || "").trim().replace(/^@/, "").replace(/^https?:\/\/(www\.)?instagram\.com\//, "").replace(/\/.*$/, "");
  const statusBadge = (s) => `<span class="badge b-${s}">${STATUS[s] || s}</span>`;
  const payBadge = (o) => (live(o) ? `<span class="badge b-${payState(o)}">${PAY[payState(o)]}</span>` : "");
  const seg = (name, opts, val) => `<div class="seg" data-seg="${name}">${Object.entries(opts).map(([k, v]) => `<button type="button" data-v="${k}" aria-pressed="${k === val}">${v}</button>`).join("")}</div>`;
  const segVal = (root, name) => { const b = root.querySelector(`[data-seg="${name}"] [aria-pressed="true"]`); return b ? b.dataset.v : null; };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-seg] button"); if (!b) return;
    b.parentElement.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    b.parentElement.dispatchEvent(new CustomEvent("segchange", { bubbles: true, detail: b.dataset.v }));
  });

  // ---------- tema (sitedeki seçimle ortak) ----------
  const getTheme = () => { try { return JSON.parse(localStorage.getItem("dq.theme")) === "dark" ? "dark" : "light"; } catch { return "light"; } };
  const applyTheme = (t) => { if (t === "dark") document.documentElement.dataset.theme = "dark"; else delete document.documentElement.dataset.theme; };
  const toggleTheme = () => { const t = getTheme() === "dark" ? "light" : "dark"; try { localStorage.setItem("dq.theme", JSON.stringify(t)); } catch {} applyTheme(t); };
  applyTheme(getTheme());

  // =========================================================
  // Giriş
  // =========================================================
  const root = $("#app");
  function showLogin(msg) {
    root.innerHTML = `
      <div class="login"><form class="login-card" id="loginForm">
        <img class="seal" src="../assets/logo-seal-160.png" alt="" />
        <h1>duqhann</h1><p>Yönetim paneli</p>
        <label class="field"><span>E-posta</span><input class="input" type="email" name="email" autocomplete="username" required /></label>
        <label class="field"><span>Şifre</span><input class="input" type="password" name="password" autocomplete="current-password" required /></label>
        <button class="btn primary wide" type="submit">Giriş yap</button>
        <p class="login-err" id="loginErr">${esc(msg || "")}</p>
      </form></div>`;
    $("#loginForm").onsubmit = async (e) => {
      e.preventDefault();
      const f = new FormData(e.target), btn = e.target.querySelector("button");
      btn.disabled = true; btn.textContent = "Giriş yapılıyor…"; $("#loginErr").textContent = "";
      try { await api.signIn(f.get("email").trim(), f.get("password")); await start(); }
      catch (err) { $("#loginErr").textContent = /invalid/i.test(err.message) ? "E-posta ya da şifre hatalı." : "Giriş yapılamadı: " + err.message; btn.disabled = false; btn.textContent = "Giriş yap"; }
    };
  }

  let me = null;
  async function start() {
    root.innerHTML = `<div class="loading">Yükleniyor…</div>`;
    me = await api.user();
    if (!me) return showLogin();
    if (!(await api.isAdmin())) { await api.signOut(); return showLogin("Bu hesabın panele erişim izni yok."); }
    await api.loadAll();
    shell();
    route();
  }

  // =========================================================
  // Çerçeve: yan menü (bilgisayar) ve alt sekmeler (telefon)
  // =========================================================
  const NAV = [["ozet", "Özet", "home"], ["siparisler", "Siparişler", "orders"], ["urunler", "Ürünler", "products"], ["musteriler", "Müşteriler", "customers"]];
  function shell() {
    const items = NAV.map(([k, l, i]) => `<a class="nav-item" href="#/${k}" data-nav="${k}">${ICON[i]}<span>${l}</span><span class="count" data-count="${k}" hidden></span></a>`).join("");
    root.innerHTML = `
      <div class="app">
        <aside class="side" aria-label="Panel menüsü">
          <a class="brand" href="#/ozet"><img src="../assets/logo-seal-160.png" alt="" /><span><b>duqhann</b><small>Yönetim</small></span></a>
          <nav>${items}</nav>
          <div class="side-foot">
            <a class="nav-item" href="../" target="_blank" rel="noopener">${ICON.site}<span>Siteyi aç</span></a>
            <button class="nav-item" type="button" data-act="theme">${ICON.moon}<span>Gece modu</span></button>
            <button class="nav-item" type="button" data-act="out">${ICON.out}<span>${DEMO ? "Deneme verisini sıfırla" : "Çıkış yap"}</span></button>
            <div class="who">${esc(DEMO ? "Deneme modu" : me.email)}</div>
          </div>
        </aside>
        <main class="main" id="main"></main>
        <nav class="tabs" aria-label="Panel menüsü">${items}<a class="nav-item" href="#/daha" data-nav="daha">${ICON.more}<span>Daha</span></a></nav>
      </div>`;
    root.addEventListener("click", async (e) => {
      const a = e.target.closest("[data-act]"); if (!a) return;
      if (a.dataset.act === "theme") toggleTheme();
      if (a.dataset.act === "out") {
        if (DEMO && !confirm("Deneme verisi silinip baştan başlansın mı?")) return;
        await api.signOut(); DEMO ? location.reload() : showLogin();
      }
    });
    updateCounts();
  }
  function updateCounts() {
    const todo = db.orders.filter((o) => o.status === "new" || o.status === "preparing").length;
    document.querySelectorAll('[data-count="siparisler"]').forEach((el) => { el.textContent = todo; el.hidden = !todo; });
  }

  // =========================================================
  // Yönlendirme: #/bölüm/kayıt
  // =========================================================
  let current = "";
  function route() {
    const [sec = "ozet", id = ""] = location.hash.replace(/^#\/?/, "").split("/");
    document.querySelectorAll("[data-nav]").forEach((a) => (a.dataset.nav === sec ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
    if (sec !== current) { current = sec; (PAGES[sec] || PAGES.ozet)(); window.scrollTo(0, 0); }
    closeSheet(true);
    if (id) {
      if (sec === "siparisler") id === "yeni" ? orderForm() : orderSheet(id);
      if (sec === "urunler") id === "kategoriler" ? categorySheet() : productSheet(id === "yeni" ? null : id);
      if (sec === "musteriler") id === "yeni" ? customerSheet(null) : customerSheet(id);
    }
  }
  addEventListener("hashchange", () => { if (me) route(); });
  const go = (h) => { if (location.hash === h) route(); else location.hash = h; };
  const refresh = () => { const s = current; current = ""; updateCounts(); const keep = location.hash; (PAGES[s] || PAGES.ozet)(); current = s; return keep; };

  function head(title, action) {
    return `<div class="page-head"><h1>${title}</h1><span class="spacer"></span>${action || ""}</div>` +
      (DEMO ? `<p class="demo-note">Deneme modu: veriler yalnızca bu tarayıcıda duruyor; siteye yansımaz.</p>` : "");
  }
  const newBtn = (href, label) => `<a class="btn primary" href="${href}">${ICON.plus}<span>${label}</span></a>`;

  // =========================================================
  // Özet
  // =========================================================
  const PAGES = {};
  PAGES.ozet = () => {
    const now = new Date(), m0 = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
    const monthOrders = db.orders.filter((o) => live(o) && o.created_at >= m0);
    const sales = monthOrders.reduce((a, o) => a + +o.total, 0);
    const collected = db.payments.filter((p) => p.paid_at >= m0.slice(0, 10)).reduce((a, p) => a + +p.amount, 0);
    const dueOrders = db.orders.filter((o) => live(o) && dueOf(o) > 0);
    const due = dueOrders.reduce((a, o) => a + dueOf(o), 0);
    const active = db.products.filter((p) => p.status === "active").length, sold = db.products.filter((p) => p.status === "sold").length;
    const monthName = now.toLocaleDateString("tr-TR", { month: "long" });

    // yapılacaklar: hazırlanacak, kargoya verilecek, tahsilat bekleyen
    const todo = [];
    for (const o of ordersSorted()) {
      if (!live(o)) continue;
      const c = custOf(o), who = c ? c.name : o.ship_name || "Müşteri";
      if (o.status === "new") todo.push({ o, color: "var(--info)", t: `${who} · hazırlanmayı bekliyor`, s: `${o.code} · ${day(o.created_at)}` });
      else if (o.status === "preparing") todo.push({ o, color: "var(--warn)", t: `${who} · kargoya verilecek`, s: `${o.code} · ${day(o.created_at)}` });
      if (dueOf(o) > 0) todo.push({ o, color: "var(--bad)", t: `${who} · ${tl(dueOf(o))} tahsil edilecek`, s: `${o.code} · ${PAY[payState(o)]}` });
    }
    const recent = ordersSorted().slice(0, 6);
    $("#main").innerHTML = head("Özet", newBtn("#/siparisler/yeni", "Yeni sipariş")) + `
      <div class="stats">
        <div class="stat"><span class="eyebrow">${esc(monthName)} satışı</span><b>${tl(sales)}</b><small>${monthOrders.length} sipariş</small></div>
        <div class="stat"><span class="eyebrow">${esc(monthName)} tahsilatı</span><b>${tl(collected)}</b><small>alınan ödemeler</small></div>
        <div class="stat"><span class="eyebrow">Bekleyen tahsilat</span><b>${tl(due)}</b><small>${dueOrders.length} siparişte</small></div>
        <div class="stat"><span class="eyebrow">Satıştaki ürün</span><b>${active}</b><small>${sold} parça satıldı</small></div>
      </div>
      <div class="grid2">
        <section class="card"><h2>Yapılacaklar<span class="spacer"></span><span class="faint mono">${todo.length}</span></h2>
          ${todo.length ? `<ul class="todo">${todo.slice(0, 12).map((x) => `<li><a href="#/siparisler/${x.o.id}"><span class="dot" style="background:${x.color}"></span><span class="t"><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span></a></li>`).join("")}</ul>`
            : `<div class="empty"><b>Her şey yolunda</b>Bekleyen bir iş yok.</div>`}
        </section>
        <section class="card"><h2>Son siparişler<span class="spacer"></span><a class="btn small ghost" href="#/siparisler">Tümü →</a></h2>
          ${recent.length ? `<ul class="todo">${recent.map((o) => { const c = custOf(o); return `<li><a href="#/siparisler/${o.id}"><span class="t"><b>${esc(c ? c.name : o.ship_name || "—")}</b><small>${esc(o.code)} · ${day(o.created_at)} · ${tl(o.total)}</small></span>${statusBadge(o.status)}</a></li>`; }).join("")}</ul>`
            : `<div class="empty"><b>Henüz sipariş yok</b>Instagram, Shopier ya da elden gelen siparişleri buraya kaydedin.<br><br>${newBtn("#/siparisler/yeni", "İlk siparişi kaydet")}</div>`}
        </section>
      </div>`;
  };

  // =========================================================
  // Siparişler
  // =========================================================
  const oFilter = { q: "", st: "all" };
  PAGES.siparisler = () => {
    const cnt = (f) => db.orders.filter(f).length;
    const chips = [["all", "Tümü", cnt(() => true)], ["new", "Yeni", cnt((o) => o.status === "new")], ["preparing", "Hazırlanıyor", cnt((o) => o.status === "preparing")],
      ["shipped", "Kargoda", cnt((o) => o.status === "shipped")], ["due", "Ödeme bekleyen", cnt((o) => live(o) && dueOf(o) > 0)], ["delivered", "Teslim edildi", cnt((o) => o.status === "delivered")], ["cancelled", "İptal / iade", cnt((o) => !live(o))]];
    $("#main").innerHTML = head("Siparişler", newBtn("#/siparisler/yeni", "Yeni sipariş")) + `
      <div class="toolbar">
        <label class="search">${ICON.search}<input class="input" type="search" id="oq" placeholder="Sipariş no, müşteri ya da telefon ara" value="${esc(oFilter.q)}" /></label>
        <div class="chips">${chips.map(([k, l, n]) => `<button class="chip" type="button" data-st="${k}" aria-pressed="${oFilter.st === k}">${l}<b>${n}</b></button>`).join("")}</div>
      </div>
      <div id="olist"></div>`;
    const draw = () => {
      const q = oFilter.q.toLocaleLowerCase("tr");
      const rows = ordersSorted().filter((o) => {
        const s = oFilter.st;
        if (s === "due" ? !(live(o) && dueOf(o) > 0) : s === "cancelled" ? live(o) : s !== "all" && o.status !== s) return false;
        if (!q) return true;
        const c = custOf(o) || {};
        return [o.code, c.name, c.phone, c.instagram, o.ship_name, o.ship_phone, o.ship_city].join(" ").toLocaleLowerCase("tr").includes(q);
      });
      $("#olist").innerHTML = rows.length ? `<div class="list">
        <div class="list-row head"><span>Sipariş</span><span>Müşteri</span><span class="hide-m">Kanal</span><span class="r">Tutar</span><span>Ödeme</span><span>Durum</span></div>
        ${rows.map((o) => { const c = custOf(o); return `<a class="list-row" href="#/siparisler/${o.id}">
          <span><b class="mono">${esc(o.code)}</b><span class="sub">${day(o.created_at)}</span></span>
          <span class="r-m"><b>${esc(c ? c.name : o.ship_name || "—")}</b><span class="sub">${esc(o.ship_city || (c && c.city) || "")}</span></span>
          <span class="hide-m muted">${CHANNEL[o.channel] || ""}</span>
          <span class="r mono">${tl(o.total)}</span>
          <span>${payBadge(o)}</span><span class="r-m">${statusBadge(o.status)}</span></a>`; }).join("")}</div>`
        : `<div class="card empty"><b>${db.orders.length ? "Eşleşen sipariş yok" : "Henüz sipariş yok"}</b>${db.orders.length ? "Aramayı ya da filtreyi değiştirin." : "Instagram, Shopier ya da elden gelen siparişleri buraya kaydedin."}</div>`;
    };
    $("#oq").oninput = (e) => { oFilter.q = e.target.value; draw(); };
    $("#main").querySelector(".chips").onclick = (e) => { const b = e.target.closest("[data-st]"); if (!b) return; oFilter.st = b.dataset.st; $("#main").querySelectorAll("[data-st]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); draw(); };
    draw();
  };

  // ---------- yan panel ----------
  function openSheet(title, body, foot, onClose) {
    closeSheet(true);
    const wrap = document.createElement("div");
    wrap.id = "sheetWrap";
    wrap.innerHTML = `<div class="scrim" data-close></div><section class="sheet" role="dialog" aria-modal="true" aria-label="${esc(title)}">
      <div class="sheet-head"><h2>${title}</h2><button class="icon-btn" type="button" data-close aria-label="Kapat">${ICON.close}</button></div>
      <div class="sheet-body">${body}</div>${foot ? `<div class="sheet-foot">${foot}</div>` : ""}</section>`;
    document.body.appendChild(wrap);
    document.body.style.overflow = "hidden";
    wrap.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) { onClose && onClose(); backToList(); } });
    setTimeout(() => { const f = wrap.querySelector(".sheet-body input:not([type=hidden]):not([type=file]), .sheet-body textarea"); if (f && !f.value && matchMedia("(hover: hover)").matches) f.focus(); }, 60);
    return wrap.querySelector(".sheet");
  }
  function closeSheet(silent) { const w = $("#sheetWrap"); if (w) w.remove(); document.body.style.overflow = ""; }
  const backToList = () => { const sec = location.hash.replace(/^#\/?/, "").split("/")[0] || "ozet"; go("#/" + sec); };
  addEventListener("keydown", (e) => { if (e.key === "Escape" && $("#sheetWrap")) backToList(); });

  // ---------- sipariş ayrıntısı ----------
  function orderSheet(id) {
    const o = byId("orders", id);
    if (!o) { toast("Sipariş bulunamadı"); return backToList(); }
    const c = custOf(o), items = itemsOf(o), pays = paysOf(o), sh = shipOf(o), paid = paidOf(o), due = dueOf(o);
    const stepIdx = FLOW.indexOf(o.status);
    const steps = FLOW.map((s, i) => `<button type="button" class="step ${!live(o) ? "" : i < stepIdx ? "done" : i === stepIdx ? "now" : ""}" data-status="${s}"><i>${i < stepIdx && live(o) ? "✓" : i + 1}</i>${STATUS[s]}</button>`).join("");
    const name = c ? c.name : o.ship_name || "";
    const phone = o.ship_phone || (c && c.phone) || "";
    const ig = c && c.instagram ? igHandle(c.instagram) : "";
    const shipMsg = sh ? `Merhaba ${name.split(" ")[0] || ""}, ${o.code} numaralı duqhann siparişiniz ${sh.carrier} ile yola çıktı.${sh.tracking_no ? " Takip numarası: " + sh.tracking_no : ""} Güzel günlerde kullanın!` : "";
    const sheet = openSheet(`${esc(o.code)}`, `
      <p class="muted" style="margin:-6px 0 14px">${dayLong(o.created_at)} · ${CHANNEL[o.channel] || ""} ${!live(o) ? " · " + statusBadge(o.status) : ""}</p>

      <div class="sec"><div class="eyebrow">Durum</div><div class="steps">${steps}</div></div>

      <div class="sec"><div class="eyebrow">Ürünler</div><div class="box">
        <ul class="lines">${items.map((it) => { const p = it.product_id && byId("products", it.product_id); return `<li>${p && p.image_url ? `<img src="${esc(img(p.image_url))}" alt="" />` : `<img alt="" />`}<span class="t"><b>${esc(it.title)}</b><small>${p ? "No. " + pad3(p.no) : ""}${it.qty > 1 ? " · " + it.qty + " adet" : ""}</small></span><span class="amt">${tl(it.price * it.qty)}</span></li>`; }).join("") || `<li class="muted">Ürün eklenmemiş</li>`}</ul>
        <div class="sum"><span>Ara toplam</span><span class="mono">${tl(o.subtotal)}</span>
          ${+o.shipping_fee ? `<span>Kargo</span><span class="mono">${tl(o.shipping_fee)}</span>` : ""}
          ${+o.discount ? `<span>İndirim</span><span class="mono">−${tl(o.discount)}</span>` : ""}
          <span class="total">Toplam</span><span class="mono total">${tl(o.total)}</span></div>
      </div></div>

      <div class="sec"><div class="eyebrow">Tahsilat<span class="spacer"></span>${payBadge(o)}</div><div class="box">
        <div class="sum" style="margin:0;padding:0;border:0"><span>Alınan</span><span class="mono">${tl(paid)}</span><span>Kalan</span><span class="mono ${due > 0 ? "total" : ""}">${tl(due)}</span></div>
        ${pays.length ? `<ul class="lines" style="margin-top:8px">${pays.map((p) => `<li><span class="t"><b>${tl(p.amount)}</b><small>${METHOD[p.method] || p.method} · ${day(p.paid_at)}${p.note ? " · " + esc(p.note) : ""}</small></span><button class="btn small ghost" type="button" data-delpay="${p.id}">Sil</button></li>`).join("")}</ul>` : ""}
        <form id="payForm" style="margin-top:12px" ${due > 0 ? "" : "hidden"}>
          <div class="row"><label class="field"><span>Tutar (TL)</span><input class="input" name="amount" inputmode="decimal" value="${Math.round(due) || ""}" required /></label>
            <label class="field"><span>Tarih</span><input class="input" type="date" name="paid_at" value="${today()}" /></label></div>
          <div class="field"><span>Ödeme şekli</span>${seg("method", METHOD, o.channel === "shopier" ? "shopier" : "havale")}</div>
          <button class="btn primary" type="submit">Ödemeyi kaydet</button>
        </form>
        ${due > 0 ? "" : `<button class="btn small" type="button" id="showPay" style="margin-top:10px">${ICON.plus} Ödeme ekle</button>`}
      </div></div>

      <div class="sec"><div class="eyebrow">Kargo</div><div class="box">
        ${sh ? `<dl class="kv"><dt>Firma</dt><dd>${esc(sh.carrier)}</dd><dt>Takip no</dt><dd class="mono">${esc(sh.tracking_no || "—")}</dd><dt>Gönderildi</dt><dd>${dayLong(sh.shipped_at)}</dd>${sh.delivered_at ? `<dt>Teslim</dt><dd>${dayLong(sh.delivered_at)}</dd>` : ""}</dl>
          <div class="contact-actions">
            ${sh.tracking_no ? `<button class="btn small" type="button" data-copy="${esc(sh.tracking_no)}">${ICON.copy} Takip no</button>` : ""}
            <button class="btn small" type="button" data-copy="${esc(shipMsg)}">${ICON.chat} Müşteriye mesajı kopyala</button>
            ${o.status === "shipped" ? `<button class="btn small primary" type="button" data-status="delivered">Teslim edildi</button>` : ""}
          </div>` : ""}
        <form id="shipForm" ${sh ? "hidden" : ""}>
          <div class="row"><label class="field"><span>Kargo firması</span><select class="input" name="carrier">${CARRIERS.map((k) => `<option>${k}</option>`).join("")}</select></label>
            <label class="field"><span>Gönderim tarihi</span><input class="input" type="date" name="shipped_at" value="${today()}" /></label></div>
          <label class="field"><span>Takip numarası</span><input class="input" name="tracking_no" inputmode="text" autocomplete="off" /></label>
          <button class="btn primary" type="submit">${ICON.truck} Kargoya verildi olarak kaydet</button>
        </form>
        ${sh ? `<button class="btn small ghost" type="button" id="editShip" style="margin-top:8px">Kargo bilgisini değiştir</button>` : ""}
      </div></div>

      <div class="sec"><div class="eyebrow">Müşteri ve teslimat${c ? `<span class="spacer"></span><a class="btn small ghost" href="#/musteriler/${c.id}">Müşteri kartı →</a>` : ""}</div><div class="box">
        <dl class="kv"><dt>Ad</dt><dd>${esc(name || "—")}</dd>${phone ? `<dt>Telefon</dt><dd>${esc(phone)}</dd>` : ""}${ig ? `<dt>Instagram</dt><dd>@${esc(ig)}</dd>` : ""}
          ${o.ship_city ? `<dt>Şehir</dt><dd>${esc(o.ship_city)}</dd>` : ""}${o.ship_address ? `<dt>Adres</dt><dd>${esc(o.ship_address)}</dd>` : ""}</dl>
        <div class="contact-actions">
          ${phone ? `<a class="btn small" href="tel:${esc(phone)}">${ICON.phone} Ara</a><a class="btn small" href="https://wa.me/${phoneDigits(phone)}" target="_blank" rel="noopener">${ICON.chat} WhatsApp</a>` : ""}
          ${ig ? `<a class="btn small" href="https://ig.me/m/${esc(ig)}" target="_blank" rel="noopener">${ICON.chat} Instagram</a>` : ""}
          ${o.ship_address ? `<button class="btn small" type="button" data-copy="${esc([name, phone, o.ship_address, o.ship_city].filter(Boolean).join("\n"))}">${ICON.copy} Adresi kopyala</button>` : ""}
        </div>
      </div></div>

      <div class="sec"><div class="eyebrow">Not</div><textarea class="input" id="oNote" placeholder="Bu siparişe özel bir not">${esc(o.note || "")}</textarea></div>`,
      `${live(o) ? `<button class="btn danger" type="button" id="cancelO">Siparişi iptal et</button>` : `<button class="btn" type="button" id="reopenO">Siparişi geri aç</button>`}<span class="spacer"></span><button class="btn ghost" type="button" id="delO">Sil</button>`);

    const reopen = () => { orderSheet(id); };
    sheet.addEventListener("click", async (e) => {
      const st = e.target.closest("[data-status]");
      if (st && live(o)) {
        const s = st.dataset.status;
        if (s === "shipped" && !shipOf(o)) { sheet.querySelector("#shipForm").hidden = false; sheet.querySelector("#shipForm [name=tracking_no]").focus(); return toast("Önce kargo bilgisini girin"); }
        const p = { status: s };
        await busy(null, async () => {
          await patch("orders", o.id, p);
          if (s === "delivered" && shipOf(o) && !shipOf(o).delivered_at) await patch("shipments", shipOf(o).id, { delivered_at: today() });
        });
        toast(STATUS[s]); refresh(); reopen(); return;
      }
      const cp = e.target.closest("[data-copy]"); if (cp) return copy(cp.dataset.copy);
      const dp = e.target.closest("[data-delpay]");
      if (dp && confirm("Bu ödeme kaydı silinsin mi?")) { await busy(null, () => drop("payments", dp.dataset.delpay)); refresh(); reopen(); return; }
      if (e.target.closest("#showPay")) { sheet.querySelector("#payForm").hidden = false; e.target.closest("#showPay").hidden = true; sheet.querySelector("#payForm [name=amount]").focus(); }
      if (e.target.closest("#editShip")) { const f = sheet.querySelector("#shipForm"); f.hidden = false; f.carrier.value = shipOf(o).carrier; f.tracking_no.value = shipOf(o).tracking_no || ""; f.shipped_at.value = shipOf(o).shipped_at || today(); f.dataset.edit = shipOf(o).id; }
    });
    sheet.querySelector("#payForm").onsubmit = async (e) => {
      e.preventDefault(); const f = e.target;
      const amount = num(f.amount.value); if (!(amount > 0)) return toast("Tutarı girin");
      await busy(f.querySelector("button[type=submit]"), () => put("payments", { order_id: o.id, amount, method: segVal(f, "method") || "havale", paid_at: f.paid_at.value || today() }));
      toast("Ödeme kaydedildi"); refresh(); reopen();
    };
    sheet.querySelector("#shipForm").onsubmit = async (e) => {
      e.preventDefault(); const f = e.target;
      const row = { carrier: f.carrier.value, tracking_no: f.tracking_no.value.trim() || null, shipped_at: f.shipped_at.value || today() };
      await busy(f.querySelector("button[type=submit]"), async () => {
        if (f.dataset.edit) await patch("shipments", f.dataset.edit, row);
        else await put("shipments", { order_id: o.id, ...row });
        if (o.status === "new" || o.status === "preparing") await patch("orders", o.id, { status: "shipped" });
      });
      toast("Kargo bilgisi kaydedildi"); refresh(); reopen();
    };
    const note = sheet.querySelector("#oNote");
    note.onchange = async () => { await busy(null, () => patch("orders", o.id, { note: note.value.trim() || null })); toast("Not kaydedildi"); };
    const cancel = sheet.querySelector("#cancelO");
    if (cancel) cancel.onclick = async () => {
      if (!confirm(`${o.code} iptal edilsin mi?`)) return;
      const back = items.some((it) => it.product_id) && confirm("Bu siparişteki ürünler yeniden satışa çıksın mı? (Sitede tekrar görünür)");
      await busy(cancel, async () => {
        await patch("orders", o.id, { status: "cancelled" });
        if (back) for (const it of items) { const p = it.product_id && byId("products", it.product_id); if (p) await patch("products", p.id, { status: "active", stock: Math.max(1, +p.stock + it.qty) }); }
      });
      toast("Sipariş iptal edildi"); refresh(); reopen();
    };
    const reopenBtn = sheet.querySelector("#reopenO");
    if (reopenBtn) reopenBtn.onclick = async () => { await busy(reopenBtn, () => patch("orders", o.id, { status: "new" })); refresh(); reopen(); };
    sheet.querySelector("#delO").onclick = async () => {
      if (!confirm(`${o.code} tamamen silinsin mi? Ödeme ve kargo kayıtları da silinir. Bu geri alınamaz.`)) return;
      await busy(null, async () => { await drop("orders", o.id); db.order_items = db.order_items.filter((x) => x.order_id !== o.id); db.payments = db.payments.filter((x) => x.order_id !== o.id); db.shipments = db.shipments.filter((x) => x.order_id !== o.id); });
      toast("Sipariş silindi"); refresh(); backToList();
    };
  }

  // ---------- yeni sipariş ----------
  function orderForm(preCustomer) {
    const cart = [];                                     // { product_id, title, price, qty, image }
    let cust = preCustomer ? byId("customers", preCustomer) : null;
    const sheet = openSheet("Yeni sipariş", `
      <form id="of" autocomplete="off">
        <div class="sec"><div class="eyebrow">Müşteri</div>
          <div id="custPick">
            <label class="search" style="max-width:none">${ICON.search}<input class="input" id="custQ" placeholder="Kayıtlı müşteri ara ya da yeni müşteri adını yazın" /></label>
            <div class="picker" id="custList" hidden></div>
          </div>
          <div class="box" id="custChosen" hidden></div>
          <div id="custNew" hidden>
            <div class="row"><label class="field"><span>Ad soyad *</span><input class="input" name="c_name" /></label>
              <label class="field"><span>Telefon</span><input class="input" name="c_phone" inputmode="tel" /></label></div>
            <div class="row"><label class="field"><span>Instagram</span><input class="input" name="c_instagram" placeholder="@kullaniciadi" /></label>
              <label class="field"><span>Şehir</span><input class="input" name="c_city" /></label></div>
          </div>
          <label class="field"><span>Teslimat adresi</span><textarea class="input" name="ship_address" placeholder="Mahalle, sokak, no, ilçe"></textarea></label>
        </div>

        <div class="sec"><div class="eyebrow">Sipariş nereden geldi?</div>${seg("channel", CHANNEL, "instagram")}</div>

        <div class="sec"><div class="eyebrow">Ürünler</div>
          <div class="box"><ul class="lines" id="cartLines"></ul>
            <label class="search" style="max-width:none;margin-top:8px">${ICON.search}<input class="input" id="pq" placeholder="Ürün ekle: ad ya da ürün no" /></label>
            <div class="picker" id="pList" hidden></div>
          </div>
        </div>

        <div class="sec"><div class="row3">
          <label class="field"><span>Kargo ücreti (TL)</span><input class="input" name="shipping_fee" inputmode="decimal" value="0" /></label>
          <label class="field"><span>İndirim (TL)</span><input class="input" name="discount" inputmode="decimal" value="0" /></label>
          <div class="field"><span>Toplam</span><div class="input mono" id="oTotal" style="display:flex;align-items:center;font-weight:700">0 TL</div></div>
        </div></div>

        <div class="sec"><div class="eyebrow">Ödeme</div>${seg("paid", { no: "Henüz ödenmedi", yes: "Ödendi" }, "no")}
          <div id="paidHow" hidden style="margin-top:10px">${seg("method", METHOD, "havale")}</div>
        </div>
        <label class="field"><span>Not</span><textarea class="input" name="note" placeholder="İsteğe bağlı"></textarea></label>
      </form>`,
      `<a class="btn ghost" href="#/siparisler">Vazgeç</a><span class="spacer"></span><button class="btn primary" type="button" id="saveO">Siparişi kaydet</button>`);
    const f = sheet.querySelector("#of");

    // müşteri seçimi
    const custQ = sheet.querySelector("#custQ"), custList = sheet.querySelector("#custList");
    const showCust = () => {
      const chosen = sheet.querySelector("#custChosen");
      sheet.querySelector("#custPick").hidden = !!cust; chosen.hidden = !cust;
      if (cust) {
        chosen.innerHTML = `<dl class="kv"><dt>Müşteri</dt><dd><b>${esc(cust.name)}</b></dd>${cust.phone ? `<dt>Telefon</dt><dd>${esc(cust.phone)}</dd>` : ""}${cust.city ? `<dt>Şehir</dt><dd>${esc(cust.city)}</dd>` : ""}</dl><button class="btn small ghost" type="button" id="custChange" style="margin-top:6px">Değiştir</button>`;
        chosen.querySelector("#custChange").onclick = () => { cust = null; sheet.querySelector("#custNew").hidden = true; showCust(); custQ.value = ""; custQ.focus(); };
        if (!f.ship_address.value && cust.address) f.ship_address.value = cust.address;
      }
    };
    custQ.oninput = () => {
      const q = custQ.value.trim().toLocaleLowerCase("tr");
      const hits = q ? db.customers.filter((c) => [c.name, c.phone, c.instagram].join(" ").toLocaleLowerCase("tr").includes(q)).slice(0, 8) : [];
      custList.hidden = !q;
      custList.innerHTML = hits.map((c) => `<button type="button" data-cid="${c.id}"><span class="t"><b>${esc(c.name)}</b><small>${esc([c.phone, c.instagram && "@" + igHandle(c.instagram), c.city].filter(Boolean).join(" · "))}</small></span></button>`).join("") +
        `<button type="button" data-cnew><span class="t"><b>+ Yeni müşteri: ${esc(custQ.value.trim())}</b><small>Bilgilerini aşağıya girin</small></span></button>`;
    };
    custList.onclick = (e) => {
      const b = e.target.closest("button"); if (!b) return;
      custList.hidden = true;
      if (b.dataset.cid) { cust = byId("customers", b.dataset.cid); showCust(); }
      else { sheet.querySelector("#custNew").hidden = false; sheet.querySelector("#custPick").hidden = true; f.c_name.value = custQ.value.trim(); f.c_phone.focus(); }
    };
    showCust();

    // ürünler
    const pq = sheet.querySelector("#pq"), pList = sheet.querySelector("#pList");
    const total = () => {
      const sub = cart.reduce((a, x) => a + x.price * x.qty, 0);
      const t = Math.max(0, sub + num(f.shipping_fee.value) - num(f.discount.value));
      sheet.querySelector("#oTotal").textContent = tl(t);
      return { sub, t };
    };
    const drawCart = () => {
      sheet.querySelector("#cartLines").innerHTML = cart.map((x, i) => `<li>${x.image ? `<img src="${esc(img(x.image))}" alt="" />` : `<img alt="" />`}<span class="t"><b>${esc(x.title)}</b><small>${x.no ? "No. " + pad3(x.no) : ""}</small></span>
        <input class="input mono" style="width:110px;min-height:36px;text-align:right" inputmode="decimal" data-price="${i}" value="${x.price}" aria-label="Fiyat" />
        <button class="icon-btn" type="button" data-rm="${i}" aria-label="Çıkar">${ICON.close}</button></li>`).join("") || `<li class="muted">Henüz ürün eklenmedi</li>`;
      total();
    };
    pq.oninput = () => {
      const q = pq.value.trim().toLocaleLowerCase("tr");
      const hits = q ? productsSorted().filter((p) => p.status === "active" && !cart.some((x) => x.product_id === p.id) && (p.title_tr + " " + pad3(p.no) + " " + catName(p.category_id)).toLocaleLowerCase("tr").includes(q)).slice(0, 12) : [];
      pList.hidden = !q;
      pList.innerHTML = hits.map((p) => `<button type="button" data-pid="${p.id}"><img src="${esc(img(p.image_url))}" alt="" /><span class="t"><b>${esc(p.title_tr)}</b><small>No. ${pad3(p.no)} · ${esc(catName(p.category_id))}</small></span><span class="mono">${tl(p.price)}</span></button>`).join("")
        || `<button type="button" data-free><span class="t"><b>+ Listede olmayan ürün: ${esc(pq.value.trim())}</b><small>Adıyla ve elle gireceğiniz fiyatla eklenir</small></span></button>`;
    };
    pList.onclick = (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.pid) { const p = byId("products", b.dataset.pid); cart.push({ product_id: p.id, title: p.title_tr, price: +p.price, qty: 1, image: p.image_url, no: p.no }); }
      else cart.push({ product_id: null, title: pq.value.trim(), price: 0, qty: 1 });
      pq.value = ""; pList.hidden = true; drawCart(); pq.focus();
    };
    sheet.querySelector("#cartLines").addEventListener("click", (e) => { const b = e.target.closest("[data-rm]"); if (b) { cart.splice(+b.dataset.rm, 1); drawCart(); } });
    sheet.querySelector("#cartLines").addEventListener("input", (e) => { const i = e.target.dataset.price; if (i != null) { cart[+i].price = num(e.target.value); total(); } });
    f.shipping_fee.oninput = f.discount.oninput = total;
    sheet.addEventListener("segchange", (e) => { if (e.target.dataset.seg === "paid") sheet.querySelector("#paidHow").hidden = e.detail !== "yes"; });
    drawCart();

    sheet.querySelector("#saveO").onclick = async (ev) => {
      if (!cust && !f.c_name.value.trim()) { toast("Müşteriyi seçin ya da adını girin"); return custQ.focus(); }
      if (!cart.length) { toast("En az bir ürün ekleyin"); return pq.focus(); }
      const { sub, t } = total();
      const channel = segVal(sheet, "channel") || "instagram";
      let saved;
      await busy(ev.currentTarget, async () => {
        if (!cust) cust = await put("customers", { name: f.c_name.value.trim(), phone: f.c_phone.value.trim() || null, instagram: f.c_instagram.value.trim() || null, city: f.c_city.value.trim() || null, address: f.ship_address.value.trim() || null });
        else if (!cust.address && f.ship_address.value.trim()) await patch("customers", cust.id, { address: f.ship_address.value.trim() });
        saved = await put("orders", {
          customer_id: cust.id, channel, status: "new",
          ship_name: cust.name, ship_phone: cust.phone || null, ship_city: cust.city || null, ship_address: f.ship_address.value.trim() || null,
          subtotal: sub, shipping_fee: num(f.shipping_fee.value), discount: num(f.discount.value), total: t, note: f.note.value.trim() || null,
        });
        await putMany("order_items", cart.map((x) => ({ order_id: saved.id, product_id: x.product_id, title: x.title, price: x.price, qty: x.qty })));
        if (segVal(sheet, "paid") === "yes") await put("payments", { order_id: saved.id, amount: t, method: segVal(sheet, "method") || "havale", paid_at: today() });
        // tek parça ürünler satıldı olarak işaretlenir (sitede "satıldı" görünür)
        for (const x of cart) { const p = x.product_id && byId("products", x.product_id); if (p) { const stock = Math.max(0, (+p.stock || 1) - x.qty); await patch("products", p.id, { stock, status: stock ? p.status : "sold" }); } }
      });
      toast(`${saved.code} kaydedildi`); updateCounts(); go("#/siparisler/" + saved.id);
    };
  }

  // =========================================================
  // Ürünler
  // =========================================================
  const pFilter = { q: "", st: "active", cat: "" };
  PAGES.urunler = () => {
    const cnt = (s) => db.products.filter((p) => s === "all" || p.status === s).length;
    $("#main").innerHTML = head("Ürünler", `<a class="btn" href="#/urunler/kategoriler">Kategoriler</a>` + newBtn("#/urunler/yeni", "Yeni ürün")) + `
      <div class="toolbar">
        <label class="search">${ICON.search}<input class="input" type="search" id="pq" placeholder="Ürün adı ya da ürün no ara" value="${esc(pFilter.q)}" /></label>
        <select class="input" id="pcat" style="width:auto;border-radius:99px;background:var(--card)"><option value="">Bütün kategoriler</option>${db.categories.slice().sort((a, b) => a.sort - b.sort).map((c) => `<option value="${c.id}" ${pFilter.cat === c.id ? "selected" : ""}>${esc(c.name_tr)}</option>`).join("")}</select>
        <div class="chips">${[["active", "Satışta"], ["sold", "Satıldı"], ["hidden", "Gizli"], ["all", "Tümü"]].map(([k, l]) => `<button class="chip" type="button" data-st="${k}" aria-pressed="${pFilter.st === k}">${l}<b>${cnt(k)}</b></button>`).join("")}</div>
      </div>
      <div id="plist"></div>`;
    const draw = () => {
      const q = pFilter.q.toLocaleLowerCase("tr");
      const rows = productsSorted().filter((p) => (pFilter.st === "all" || p.status === pFilter.st) && (!pFilter.cat || p.category_id === pFilter.cat) &&
        (!q || (p.title_tr + " " + (p.title_en || "") + " " + pad3(p.no)).toLocaleLowerCase("tr").includes(q)));
      $("#plist").innerHTML = rows.length ? `<div class="pgrid">${rows.map((p) => `<a class="pcard" href="#/urunler/${p.id}">
          <span class="ph">${p.image_url ? `<img src="${esc(img(p.image_url))}" alt="" loading="lazy" />` : ""}${p.status !== "active" ? `<span class="badge b-${p.status}">${PSTAT[p.status]}</span>` : ""}</span>
          <span class="meta"><b>${esc(p.title_tr)}</b><span class="line"><span>No. ${pad3(p.no)} · ${esc(catName(p.category_id))}</span></span><span class="line"><span class="price">${tl(p.price)}</span></span></span></a>`).join("")}</div>`
        : `<div class="card empty"><b>Ürün bulunamadı</b>Aramayı ya da filtreyi değiştirin.</div>`;
    };
    $("#pq").oninput = (e) => { pFilter.q = e.target.value; draw(); };
    $("#pcat").onchange = (e) => { pFilter.cat = e.target.value; draw(); };
    $("#main").querySelector(".chips").onclick = (e) => { const b = e.target.closest("[data-st]"); if (!b) return; pFilter.st = b.dataset.st; $("#main").querySelectorAll("[data-st]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); draw(); };
    draw();
  };

  function productSheet(id) {
    const p = id ? byId("products", id) : null;
    if (id && !p) { toast("Ürün bulunamadı"); return backToList(); }
    const cats = db.categories.slice().sort((a, b) => a.sort - b.sort);
    const nextNo = db.products.reduce((a, x) => Math.max(a, +x.no || 0), 0) + 1;
    let main = p ? p.image_url : "", extra = p ? (p.images || []).slice() : [];
    const sheet = openSheet(p ? `No. ${pad3(p.no)}` : "Yeni ürün", `
      <form id="pf" autocomplete="off">
        <div class="sec"><div class="eyebrow">Fotoğraflar</div>
          <div class="photo-drop"><div class="ph" id="mainPh">Ana fotoğraf</div>
            <div><label class="btn">${ICON.camera} Fotoğraf seç<input type="file" accept="image/*" id="mainFile" hidden /></label>
              <p class="muted" style="font-size:12px;margin:8px 0 0">Dik (3:4) fotoğraf en iyi sonucu verir. Büyük fotoğraflar otomatik küçültülür.</p>
              <label class="btn small" style="margin-top:10px">${ICON.plus} Ek fotoğraf<input type="file" accept="image/*" id="extraFile" multiple hidden /></label>
              <div class="thumbs" id="thumbs"></div></div></div>
        </div>
        <label class="field"><span>Ürün adı *</span><input class="input" name="title_tr" value="${esc(p ? p.title_tr : "")}" required /></label>
        <label class="field"><span>İngilizce adı</span><input class="input" name="title_en" value="${esc(p ? p.title_en || "" : "")}" placeholder="Sitenin İngilizce görünümünde" /></label>
        <div class="row">
          <label class="field"><span>Kategori *</span><select class="input" name="category_id">${cats.map((c) => `<option value="${c.id}" ${(p ? p.category_id : pFilter.cat || cats[0].id) === c.id ? "selected" : ""}>${esc(c.name_tr)}</option>`).join("")}</select></label>
          <label class="field"><span>Fiyat (TL) *</span><input class="input" name="price" inputmode="decimal" value="${p ? Math.round(p.price) : ""}" required /></label>
        </div>
        <div class="field"><span>Durum</span>${seg("status", PSTAT, p ? p.status : "active")}<small>Satıldı: sitede kırmızı noktayla görünür · Gizli: sitede görünmez</small></div>
        <label class="field"><span>Açıklama</span><textarea class="input" name="description_tr" placeholder="Kumaş, ölçü, bakım…">${esc(p ? p.description_tr || "" : "")}</textarea></label>
        <div class="row">
          <label class="field"><span>Ürün no</span><input class="input" name="no" inputmode="numeric" value="${p ? p.no : nextNo}" /></label>
          <label class="field"><span>Shopier bağlantısı</span><input class="input" name="shopier_url" value="${esc(p ? p.shopier_url || "" : "")}" placeholder="https://www.shopier.com/duqhann/…" /></label>
        </div>
      </form>`,
      `${p ? `<button class="btn ghost danger" type="button" id="delP">Sil</button>` : `<a class="btn ghost" href="#/urunler">Vazgeç</a>`}<span class="spacer"></span><button class="btn primary" type="button" id="saveP">Kaydet</button>`);
    const f = sheet.querySelector("#pf");
    const drawPhotos = () => {
      const ph = sheet.querySelector("#mainPh");
      ph.style.backgroundImage = main ? `url("${img(main)}")` : ""; ph.textContent = main ? "" : "Ana fotoğraf";
      sheet.querySelector("#thumbs").innerHTML = extra.map((u, i) => `<span class="t" style="background-image:url('${esc(img(u))}')"><button type="button" data-rmimg="${i}" aria-label="Kaldır">×</button></span>`).join("");
    };
    const upload = async (files, btnLabel) => {
      const urls = [];
      toast("Fotoğraf yükleniyor…");
      for (const file of files) urls.push(await api.upload(file));
      return urls;
    };
    sheet.querySelector("#mainFile").onchange = async (e) => { if (!e.target.files[0]) return; try { [main] = await upload([e.target.files[0]]); drawPhotos(); toast("Fotoğraf yüklendi"); } catch (err) { toast("Fotoğraf yüklenemedi: " + err.message); } e.target.value = ""; };
    sheet.querySelector("#extraFile").onchange = async (e) => { if (!e.target.files.length) return; try { extra.push(...(await upload([...e.target.files]))); drawPhotos(); toast("Fotoğraflar yüklendi"); } catch (err) { toast("Fotoğraf yüklenemedi: " + err.message); } e.target.value = ""; };
    sheet.querySelector("#thumbs").onclick = (e) => { const b = e.target.closest("[data-rmimg]"); if (b) { extra.splice(+b.dataset.rmimg, 1); drawPhotos(); } };
    drawPhotos();

    sheet.querySelector("#saveP").onclick = async (ev) => {
      const title = f.title_tr.value.trim(), price = num(f.price.value);
      if (!title) { toast("Ürün adını girin"); return f.title_tr.focus(); }
      if (!(price > 0)) { toast("Fiyatı girin"); return f.price.focus(); }
      const status = segVal(sheet, "status") || "active";
      const row = {
        title_tr: title, title_en: f.title_en.value.trim() || null, description_tr: f.description_tr.value.trim() || null,
        category_id: f.category_id.value, price, status, stock: status === "active" ? Math.max(1, p ? +p.stock || 1 : 1) : 0,
        no: parseInt(f.no.value, 10) || nextNo, shopier_url: f.shopier_url.value.trim() || null, image_url: main || null, images: extra,
      };
      let saved;
      await busy(ev.currentTarget, async () => {
        if (p) saved = await patch("products", p.id, row);
        else saved = await put("products", { ...row, sort: db.products.reduce((a, x) => Math.max(a, +x.sort || 0), 0) + 1 });
      });
      toast(p ? "Ürün güncellendi" : "Ürün eklendi — sitede görünüyor"); refresh(); go("#/urunler");
    };
    const del = sheet.querySelector("#delP");
    if (del) del.onclick = async () => {
      const used = db.order_items.some((x) => x.product_id === p.id);
      if (!confirm(used ? "Bu ürün geçmiş siparişlerde var. Silmek yerine “Gizli” yapmanızı öneririz. Yine de silinsin mi?" : `“${p.title_tr}” silinsin mi? Bu geri alınamaz.`)) return;
      await busy(del, () => drop("products", p.id)); toast("Ürün silindi"); refresh(); go("#/urunler");
    };
  }

  // ---------- kategoriler ----------
  // el baskı boyalarından önerilen renkler (renk yalnızca sitedeki kategori panosunda kullanılır)
  const SWATCH = ["#3E3A72", "#A6485C", "#BE8A2F", "#8C76B3", "#6B7A4A", "#6B2D5B", "#9A5B3B", "#2F5D62", "#B5653A", "#5C2B52", "#7A6A3A", "#44546A"];
  const slug = (s) => s.toLocaleLowerCase("tr").replace(/[çğıöşü]/g, (c) => ({ ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u" })[c]).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 30) || "kategori";
  const darker = (hex) => { const n = parseInt(hex.slice(1), 16), k = 0.8; const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v * k).toString(16).padStart(2, "0")); return "#" + c.join(""); };
  function categorySheet(editId) {
    const cats = db.categories.slice().sort((a, b) => a.sort - b.sort);
    const count = (id) => db.products.filter((p) => p.category_id === id).length;
    const ed = editId ? byId("categories", editId) : null;
    const color = ed ? ed.color : SWATCH.find((c) => !cats.some((x) => x.color.toLowerCase() === c.toLowerCase())) || SWATCH[0];
    const sheet = openSheet("Kategoriler", `
      <p class="muted" style="margin:-4px 0 14px">Sitedeki kategoriler bu sırayla görünür. Ürünü olmayan kategori, ilk ürünü eklenene kadar sitede gizli kalır.</p>
      <div class="box" style="padding:4px 14px"><ul class="lines">${cats.map((c, i) => `<li>
        <span style="width:14px;height:42px;border-radius:4px;background:${esc(c.color)};flex:none"></span>
        <span class="t"><b>${esc(c.name_tr)}</b><small>${count(c.id)} ürün${c.description_tr ? " · " + esc(c.description_tr) : ""}</small></span>
        <button class="icon-btn" type="button" data-up="${i}" aria-label="Yukarı taşı" ${i ? "" : "disabled"}>↑</button>
        <button class="icon-btn" type="button" data-down="${i}" aria-label="Aşağı taşı" ${i < cats.length - 1 ? "" : "disabled"}>↓</button>
        <button class="btn small" type="button" data-edit="${c.id}">Düzenle</button></li>`).join("")}</ul></div>
      <form id="kf" class="sec" style="margin-top:20px" autocomplete="off">
        <div class="eyebrow">${ed ? "Kategoriyi düzenle" : "Yeni kategori"}</div>
        <div class="row"><label class="field"><span>Ad *</span><input class="input" name="name_tr" value="${esc(ed ? ed.name_tr : "")}" placeholder="Örn. Yastık kılıfı" /></label>
          <label class="field"><span>İngilizce adı</span><input class="input" name="name_en" value="${esc(ed ? ed.name_en || "" : "")}" placeholder="Örn. Cushion covers" /></label></div>
        <label class="field"><span>Kısa açıklama</span><textarea class="input" name="description_tr" placeholder="Vitrindeki kategori tabelasında görünür. Örn. El baskı yastık kılıfları.">${esc(ed ? ed.description_tr || "" : "")}</textarea></label>
        <label class="field"><span>İngilizce açıklama</span><textarea class="input" name="description_en" placeholder="Sitenin İngilizce görünümünde">${esc(ed ? ed.description_en || "" : "")}</textarea></label>
        <div class="field"><span>Renk</span><small>Yalnızca sitedeki kategori panosunun ve tabelasının üst şeridinde görünür.</small>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:4px">${SWATCH.map((c) => `<button type="button" data-color="${c}" aria-label="${c}" style="width:30px;height:30px;border-radius:50%;background:${c};border:2px solid ${c.toLowerCase() === color.toLowerCase() ? "var(--ink)" : "transparent"};outline:2px solid var(--card)"></button>`).join("")}
            <input type="color" name="color" value="${esc(color)}" aria-label="Başka bir renk" style="width:38px;height:32px;border:0;background:none;padding:0" /></div></div>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <button class="btn primary" type="submit">${ed ? "Değişiklikleri kaydet" : `${ICON.plus} Kategoriyi ekle`}</button>
          ${ed ? `<button class="btn ghost" type="button" id="kCancel">Vazgeç</button><span style="flex:1"></span><button class="btn danger" type="button" id="kDel">Kategoriyi sil</button>` : ""}
        </div>
      </form>`);
    const f = sheet.querySelector("#kf");
    sheet.addEventListener("click", async (e) => {
      const sw = e.target.closest("[data-color]");
      if (sw) { f.color.value = sw.dataset.color; sheet.querySelectorAll("[data-color]").forEach((b) => (b.style.borderColor = b === sw ? "var(--ink)" : "transparent")); return; }
      const edB = e.target.closest("[data-edit]"); if (edB) return categorySheet(edB.dataset.edit);
      const up = e.target.closest("[data-up]"), dn = e.target.closest("[data-down]");
      if (up || dn) {
        const i = +(up || dn).dataset[up ? "up" : "down"], j = up ? i - 1 : i + 1;
        const order = cats.slice(); [order[i], order[j]] = [order[j], order[i]];
        await busy(null, async () => { for (let k = 0; k < order.length; k++) if (order[k].sort !== k) await patch("categories", order[k].id, { sort: k }); });
        return categorySheet(editId);
      }
    });
    f.onsubmit = async (e) => {
      e.preventDefault();
      const name = f.name_tr.value.trim(); if (!name) { toast("Kategori adını girin"); return f.name_tr.focus(); }
      const c = f.color.value || SWATCH[0];
      const row = { name_tr: name, name_en: f.name_en.value.trim() || name, description_tr: f.description_tr.value.trim() || null, description_en: f.description_en.value.trim() || null, color: c, ink: darker(c) };
      await busy(f.querySelector("button[type=submit]"), async () => {
        if (ed) await patch("categories", ed.id, row);
        else {
          let id = slug(name), k = 2; while (byId("categories", id)) id = slug(name) + "-" + k++;
          await put("categories", { id, ...row, sort: cats.reduce((a, x) => Math.max(a, +x.sort || 0), -1) + 1 });
        }
      });
      toast(ed ? "Kategori güncellendi" : `“${name}” eklendi — ürün eklerken seçebilirsiniz`); refresh(); categorySheet();
    };
    const cancel = sheet.querySelector("#kCancel"); if (cancel) cancel.onclick = () => categorySheet();
    const del = sheet.querySelector("#kDel");
    if (del) del.onclick = async () => {
      const n = count(ed.id);
      if (n) return toast(`Bu kategoride ${n} ürün var. Önce ürünleri başka bir kategoriye taşıyın.`);
      if (!confirm(`“${ed.name_tr}” kategorisi silinsin mi?`)) return;
      await busy(del, () => drop("categories", ed.id)); toast("Kategori silindi"); refresh(); categorySheet();
    };
  }

  // =========================================================
  // Müşteriler
  // =========================================================
  const cFilter = { q: "" };
  PAGES.musteriler = () => {
    $("#main").innerHTML = head("Müşteriler", newBtn("#/musteriler/yeni", "Yeni müşteri")) + `
      <div class="toolbar"><label class="search">${ICON.search}<input class="input" type="search" id="cq" placeholder="Ad, telefon ya da Instagram ara" value="${esc(cFilter.q)}" /></label></div>
      <div id="clist"></div>`;
    const draw = () => {
      const q = cFilter.q.toLocaleLowerCase("tr");
      const rows = db.customers.filter((c) => !q || [c.name, c.phone, c.instagram, c.city, c.email].join(" ").toLocaleLowerCase("tr").includes(q))
        .map((c) => { const os = ordersOf(c).filter(live); return { c, n: os.length, spent: os.reduce((a, o) => a + +o.total, 0), last: os[0] && os[0].created_at }; })
        .sort((a, b) => (b.last || "").localeCompare(a.last || "") || a.c.name.localeCompare(b.c.name, "tr"));
      $("#clist").innerHTML = rows.length ? `<div class="list">
        <div class="list-row cust-row head"><span>Müşteri</span><span class="hide-m">Şehir</span><span class="r hide-m">Sipariş</span><span class="r">Toplam</span></div>
        ${rows.map(({ c, n, spent }) => `<a class="list-row cust-row" href="#/musteriler/${c.id}"><span><b>${esc(c.name)}</b><span class="sub">${esc([c.phone, c.instagram && "@" + igHandle(c.instagram)].filter(Boolean).join(" · "))}</span></span>
          <span class="hide-m muted">${esc(c.city || "")}</span><span class="r hide-m mono">${n}</span><span class="r mono">${tl(spent)}</span></a>`).join("")}</div>`
        : `<div class="card empty"><b>${db.customers.length ? "Eşleşen müşteri yok" : "Henüz müşteri yok"}</b>${db.customers.length ? "" : "Sipariş kaydederken müşteriler de otomatik eklenir."}</div>`;
    };
    $("#cq").oninput = (e) => { cFilter.q = e.target.value; draw(); };
    draw();
  };

  function customerSheet(id) {
    const c = id ? byId("customers", id) : null;
    if (id && !c) { toast("Müşteri bulunamadı"); return backToList(); }
    const os = c ? ordersOf(c) : [];
    const ig = c && c.instagram ? igHandle(c.instagram) : "";
    const sheet = openSheet(c ? esc(c.name) : "Yeni müşteri", `
      ${c ? `<div class="contact-actions" style="margin:-4px 0 16px">
        ${c.phone ? `<a class="btn small" href="tel:${esc(c.phone)}">${ICON.phone} Ara</a><a class="btn small" href="https://wa.me/${phoneDigits(c.phone)}" target="_blank" rel="noopener">${ICON.chat} WhatsApp</a>` : ""}
        ${ig ? `<a class="btn small" href="https://ig.me/m/${esc(ig)}" target="_blank" rel="noopener">${ICON.chat} Instagram</a>` : ""}
        <button class="btn small primary" type="button" id="newOrderFor">${ICON.plus} Yeni sipariş</button></div>` : ""}
      <form id="cf" autocomplete="off">
        <label class="field"><span>Ad soyad *</span><input class="input" name="name" value="${esc(c ? c.name : "")}" required /></label>
        <div class="row"><label class="field"><span>Telefon</span><input class="input" name="phone" inputmode="tel" value="${esc(c ? c.phone || "" : "")}" /></label>
          <label class="field"><span>Instagram</span><input class="input" name="instagram" value="${esc(c ? c.instagram || "" : "")}" placeholder="@kullaniciadi" /></label></div>
        <div class="row"><label class="field"><span>E-posta</span><input class="input" type="email" name="email" value="${esc(c ? c.email || "" : "")}" /></label>
          <label class="field"><span>Şehir</span><input class="input" name="city" value="${esc(c ? c.city || "" : "")}" /></label></div>
        <label class="field"><span>Adres</span><textarea class="input" name="address">${esc(c ? c.address || "" : "")}</textarea></label>
        <label class="field"><span>Not</span><textarea class="input" name="note" placeholder="Ölçü, renk tercihi…">${esc(c ? c.note || "" : "")}</textarea></label>
      </form>
      ${c ? `<div class="sec"><div class="eyebrow">Siparişleri<span class="spacer"></span><span class="mono">${os.length}</span></div>
        ${os.length ? `<div class="box"><ul class="todo">${os.map((o) => `<li><a href="#/siparisler/${o.id}"><span class="t"><b class="mono">${esc(o.code)}</b><small>${day(o.created_at)} · ${tl(o.total)}</small></span>${payBadge(o)} ${statusBadge(o.status)}</a></li>`).join("")}</ul></div>` : `<p class="muted">Henüz siparişi yok.</p>`}</div>` : ""}`,
      `${c ? `<button class="btn ghost danger" type="button" id="delC">Sil</button>` : `<a class="btn ghost" href="#/musteriler">Vazgeç</a>`}<span class="spacer"></span><button class="btn primary" type="button" id="saveC">Kaydet</button>`);
    const f = sheet.querySelector("#cf");
    sheet.querySelector("#saveC").onclick = async (ev) => {
      if (!f.name.value.trim()) { toast("Adı girin"); return f.name.focus(); }
      const row = Object.fromEntries(["name", "phone", "instagram", "email", "city", "address", "note"].map((k) => [k, f[k].value.trim() || null]));
      await busy(ev.currentTarget, () => (c ? patch("customers", c.id, row) : put("customers", row)));
      toast("Müşteri kaydedildi"); refresh(); go("#/musteriler");
    };
    const no = sheet.querySelector("#newOrderFor");
    if (no) no.onclick = () => { history.replaceState(null, "", "#/siparisler/yeni"); current = ""; PAGES.siparisler(); current = "siparisler"; document.querySelectorAll("[data-nav]").forEach((a) => (a.dataset.nav === "siparisler" ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"))); orderForm(c.id); };
    const del = sheet.querySelector("#delC");
    if (del) del.onclick = async () => {
      if (!confirm(os.length ? `${c.name} silinsin mi? Siparişleri silinmez, yalnızca müşteri bağlantısı kalkar.` : `${c.name} silinsin mi?`)) return;
      await busy(del, () => drop("customers", c.id)); db.orders.forEach((o) => { if (o.customer_id === c.id) o.customer_id = null; });
      toast("Müşteri silindi"); refresh(); go("#/musteriler");
    };
  }

  // =========================================================
  // Daha (telefonda): site, tema, çıkış
  // =========================================================
  PAGES.daha = () => {
    $("#main").innerHTML = head("Daha") + `<div class="card"><ul class="todo">
      <li><a href="../" target="_blank" rel="noopener"><span class="t"><b>Siteyi aç</b><small>beshirli.github.io/duqhann</small></span>${ICON.site}</a></li>
      <li><a href="#" data-act="theme"><span class="t"><b>Gece modu</b><small>Açık / koyu görünüm</small></span>${ICON.moon}</a></li>
      <li><a href="#" data-act="out"><span class="t"><b>${DEMO ? "Deneme verisini sıfırla" : "Çıkış yap"}</b><small>${esc(DEMO ? "Deneme modu" : me.email)}</small></span>${ICON.out}</a></li>
    </ul></div>`;
    $("#main").querySelectorAll("[data-act]").forEach((a) => a.addEventListener("click", (e) => e.preventDefault()));
  };

  start().catch((e) => { console.error(e); root.innerHTML = `<div class="login"><div class="login-card"><h1>Bir sorun oldu</h1><p>${esc(e.message || e)}</p><button class="btn primary wide" onclick="location.reload()">Yeniden dene</button></div></div>`; });
})();
