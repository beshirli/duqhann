/* duqhann — sergi mağaza prototipi (vanilla JS) */
(() => {
  "use strict";

  // ---------- Dil ----------
  const I18N = {
    tr: {
      "nav.exhibit": "Vitrin", "nav.shop": "Koleksiyon", "nav.story": "Hikâye",
      "mode.sergi": "Vitrin", "mode.ip": "İp", "mode.liste": "Liste",
      "sergi.walking": "Şu an baktığınız kategori", "sergi.enter": "Koleksiyonu listele",
      "sergi.hint": "Kaydır ya da sürükle, vitrinde gezin · Yakından bakmak için ürüne tıkla", "sergi.hintTouch": "Kaydırarak vitrinde gezin · Yakından bakmak için ürüne dokun", "theme.night": "Gece modu", "theme.day": "Gündüz modu",
      "menu.open": "Menüyü aç", "menu.close": "Menüyü kapat", "menu.rooms": "Kategoriler", "menu.help": "Yardım", "menu.view": "Görünüm",
      "menu.browse": "Alışveriş", "menu.browseIntro": "Ürünleri nasıl görmek istersiniz?", "menu.brand": "duqhann",
      "view.sergiD": "Yuvarlak vitrinde, tek tek", "view.ipD": "İpe asılı kumaşlar arasında", "view.listeD": "Bütün parçalar bir arada",
      "brand.storyD": "Kalıptan kumaşa, her parçanın yolu", "brand.igD": "@duqhann · yeni parçalar ve videolar", "brand.shopier": "Shopier mağazası", "brand.shopierD": "Parçaları Shopier'den de alabilirsiniz",
      "menu.helpIntro": "Sorularınız için Instagram'dan bize yazın.", "menu.nightOn": "Gece modu · açık", "menu.nightOff": "Gece modu · kapalı",
      "help.order": "Sipariş ve teslimat", "help.orderD": "Sipariş vermek, kargo ve teslimat",
      "help.return": "İade ve değişim", "help.returnD": "Bir sorun mu var? Birlikte çözelim",
      "help.piece": "Parçalar hakkında", "help.pieceD": "Ölçü, kumaş, bakım ve renk",
      "ip.all": "Tüm kategoriler", "ip.hint": "Ortadaki parçaya dokun, incele",
      "ip.lead": "El baskı kumaşlar baskıdan sonra güneşte ipe asılarak kurutulur. Biz de onları size öyle gösteriyoruz.",
      "list.hideSold": "Satılanları gizle",
      "d.shopier": "Shopier'de gör", "d.prev": "Önceki ürün", "d.next": "Sonraki ürün",
      "d.add": "Sepete ekle", "d.added": "Sepette ✓", "d.sold": "Satıldı",
      "d.text": "Tahta kalıplarla, elle basıldı. Kalıbın her inişi biraz farklı olduğundan desen ve renkte küçük farklar görürsünüz. Bu parçadan bir tane daha yok.",
      "f.no": "Ürün no", "f.salon": "Kategori", "f.origin": "Menşei", "f.originV": "Hindistan", "f.tech": "Teknik", "f.techV": "El baskı / el işi", "f.state": "Durum", "f.avail": "Satışta", "f.sold": "Satıldı",
      "cart.title": "Sepetiniz", "cart.total": "Toplam", "cart.checkout": "Shopier'de ödemeye geç", "cart.empty": "Sepetiniz henüz boş.", "cart.remove": "Çıkar",
      "cart.secure": "Ödeme, duqhann'ın Shopier mağazasında güvenle alınır.", "cart.step1": "1 · Her parçayı açıp “Sepete ekle”ye basın", "cart.step2": "2 · Shopier sepetinizden hepsini tek seferde ödeyin",
      "cart.open": "Shopier'de aç", "cart.opened": "Açıldı ✓", "cart.basket": "Shopier sepetine git →", "cart.back": "← Sepete dön",
      "cart.single": "Açılan Shopier sayfasında “Hemen al”a basarak ödemeyi tamamlayın.", "cart.dm": "ya da Instagram'dan DM ile sipariş verin",
      "cart.copy": "Listeyi kopyala", "cart.copied": "Kopyalandı ✓", "cart.msg": "Merhaba, şu parçaları sipariş etmek istiyorum:",
      "story.eyebrow": "Hikâye", "story.title": "Kusursuz değil, benzersiz.",
      "story.p1": "duqhann'daki her parça Hindistan'dan geliyor ve tahta kalıplarla elde basılıyor. Usta kalıbı boyaya batırır, kumaşa bastırır, bir sonrakine geçer. Desenler tekrar eder ama hiçbir zaman birebir aynı olmaz.",
      "story.p2": "Bu yüzden her parçayı baskısı ve dokusu görünecek şekilde, tek tek sunuyoruz. Vitrinde gezinin, beğendiğiniz kumaşa yakından bakın. Satılan parçaların yanında küçük kırmızı bir nokta göreceksiniz.",
      all: "Tümü", introEyebrow: "duqhann · Hindistan'dan el baskı", introTitle: "Kusursuz değil,<br><em>benzersiz.</em>", "cap.open": "Ürünü incele", "tip.closer": "Yakından bak", "tip.open": "İncele", "cap.room": "Kategori", "cap.enterRoom": "Koleksiyona gir", "intro.start": "Alışverişe başla", "media.film": "Film", "media.image": "Kampanya görseli", "d.dm": "DM ile sipariş", "cap.passing": "Şu an baktığınız ürün", "cap.pieces": "ürün", "ip.open": "İncele", "list.view": "İncele",
      introText: "Hindistan'dan, tahta kalıplarla elde basılmış elbiseler ve ev tekstilleri. Her biri tek; her biri el emeği.",
      introCount: (n, s) => `${n} ürün · ${s} satıldı`,
      outroEyebrow: "Kategorinin sonu", outroNext: "Sonraki kategori", sold: "Satıldı",
    },
    en: {
      "nav.exhibit": "Showcase", "nav.shop": "Collection", "nav.story": "Story",
      "mode.sergi": "Showcase", "mode.ip": "Line", "mode.liste": "List",
      "sergi.walking": "You are browsing", "sergi.enter": "View as list",
      "sergi.hint": "Scroll or drag to browse the showcase · Click a piece to look closer", "sergi.hintTouch": "Swipe to browse · Tap a piece to look closer", "theme.night": "Night mode", "theme.day": "Day mode",
      "menu.open": "Open the menu", "menu.close": "Close the menu", "menu.rooms": "Categories", "menu.help": "Help", "menu.view": "View",
      "menu.browse": "Shop", "menu.browseIntro": "How would you like to see the pieces?", "menu.brand": "duqhann",
      "view.sergiD": "Piece by piece, in the round showcase", "view.ipD": "Among cloths on the line", "view.listeD": "Every piece at a glance",
      "brand.storyD": "From block to cloth, each piece's journey", "brand.igD": "@duqhann · new pieces and films", "brand.shopier": "Shopier store", "brand.shopierD": "You can also buy the pieces on Shopier",
      "menu.helpIntro": "Write to us on Instagram with any question.", "menu.nightOn": "Night mode · on", "menu.nightOff": "Night mode · off",
      "help.order": "Orders & delivery", "help.orderD": "Ordering, shipping and delivery",
      "help.return": "Returns & exchanges", "help.returnD": "Something wrong? We'll sort it out together",
      "help.piece": "About the pieces", "help.pieceD": "Sizes, fabric, care and colour",
      "ip.all": "All categories", "ip.hint": "Tap the middle piece to view",
      "ip.lead": "After printing, block-printed fabric is hung on lines to dry in the sun. So that is how we show it to you.",
      "list.hideSold": "Hide sold pieces",
      "d.shopier": "View on Shopier", "d.prev": "Previous piece", "d.next": "Next piece",
      "d.add": "Add to cart", "d.added": "In cart ✓", "d.sold": "Sold",
      "d.text": "Printed by hand with carved wooden blocks. Every press of the block lands a little differently, so expect small variations in pattern and colour. There is only one of this piece.",
      "f.no": "Item no", "f.salon": "Category", "f.origin": "Origin", "f.originV": "India", "f.tech": "Technique", "f.techV": "Hand block print / handmade", "f.state": "Status", "f.avail": "Available", "f.sold": "Sold",
      "cart.title": "Your cart", "cart.total": "Total", "cart.checkout": "Pay on Shopier", "cart.empty": "Your cart is empty.", "cart.remove": "Remove",
      "cart.secure": "Payment is taken securely in duqhann's Shopier store.", "cart.step1": "1 · Open each piece and tap “Sepete ekle” (Add to cart)", "cart.step2": "2 · Pay for them all at once in your Shopier cart",
      "cart.open": "Open on Shopier", "cart.opened": "Opened ✓", "cart.basket": "Go to Shopier cart →", "cart.back": "← Back to cart",
      "cart.single": "On the Shopier page that opens, tap “Hemen al” (Buy now) to pay.", "cart.dm": "or order by DM on Instagram",
      "cart.copy": "Copy list", "cart.copied": "Copied ✓", "cart.msg": "Hello, I'd like to order these pieces:",
      "story.eyebrow": "Story", "story.title": "Not flawless, one of a kind.",
      "story.p1": "Every piece at duqhann comes from India and is printed by hand with carved wooden blocks. The printer dips the block in dye, presses it onto the cloth, and moves on. The pattern repeats, but never exactly.",
      "story.p2": "That is why we show every piece on its own, so you can see the print and the weave. Browse the showcase and take a closer look at the cloth you like. Sold pieces get a small red dot.",
      all: "All", introEyebrow: "duqhann · Hand block-printed in India", introTitle: "Not flawless,<br><em>one of a kind.</em>", "cap.open": "View piece", "tip.closer": "Look closer", "tip.open": "View", "cap.room": "Category", "cap.enterRoom": "Enter the collection", "intro.start": "Start shopping", "media.film": "Film", "media.image": "Campaign image", "d.dm": "Order via DM", "cap.passing": "You are looking at", "cap.pieces": "pieces", "ip.open": "View", "list.view": "View",
      introText: "Dresses and home textiles from India, printed by hand with wooden blocks. Each one is unique; each one handmade.",
      introCount: (n, s) => `${n} pieces · ${s} sold`,
      outroEyebrow: "End of the category", outroNext: "Next category", sold: "Sold",
    },
  };

  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  };

  let lang = store.get("dq.lang", (navigator.language || "tr").startsWith("tr") ? "tr" : "en");
  const t = (k) => I18N[lang][k] ?? I18N.tr[k] ?? k;
  const name = (p) => (lang === "tr" ? p.tr : p.en);
  const catName = (id) => (id === "tumu" ? t("all") : CATEGORIES.find((c) => c.id === id)[lang]);
  const fmt = (n) => n.toLocaleString("tr-TR") + " TL";
  const $ = (s) => document.querySelector(s);

  // ---------- Durum ----------
  const state = { mode: "sergi", cat: "tumu", pid: null };
  let cart = store.get("dq.cart", []);
  const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));

  // ürün sırası: yönetim panelindeki kategori sırası; her kategoride paneldeki ürün sırası, satılanlar kategorinin sonunda
  function itemsFor(cat) {
    const one = (id) => { const l = PRODUCTS.filter((p) => p.cat === id); return [...l.filter((p) => !p.soldOut), ...l.filter((p) => p.soldOut)]; };
    if (cat !== "tumu") return one(cat);
    const ids = CATEGORIES.map((c) => c.id);
    const rest = PRODUCTS.filter((p) => !ids.includes(p.cat));            // kategorisi bilinmeyen ürünler en sonda
    return [...ids.flatMap(one), ...rest.filter((p) => !p.soldOut), ...rest.filter((p) => p.soldOut)];
  }

  // ---------- Router: #/mod/salon/ürün ----------
  function parseHash() {
    const [mode, cat, pid] = location.hash.replace(/^#\/?/, "").split("/");
    state.mode = ["sergi", "ip", "liste"].includes(mode) ? mode : "sergi";
    state.cat = cat && (cat === "tumu" || CATEGORIES.some((c) => c.id === cat)) ? cat : "tumu";
    state.pid = pid && byId[pid] ? pid : null;
  }
  function go(patch, replace) {
    const s = { ...state, ...patch };
    const h = `#/${s.mode}/${s.cat}${s.pid ? "/" + s.pid : ""}`;
    if (replace) history.replaceState(null, "", h); else location.hash = h;
    if (replace) render();
  }

  let lastView = "";
  function render() {
    parseHash();
    const viewKey = state.mode + "/" + state.cat;
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("on"));
    ({ sergi: $("#viewSergi"), ip: $("#viewIp"), liste: $("#viewListe") })[state.mode].classList.add("on");
    renderSalons();
    if (viewKey !== lastView) {
      lastView = viewKey;
      if (state.mode === "sergi") Gallery.build(itemsFor(state.cat));
      if (state.mode === "ip") Line.build(itemsFor(state.cat));
      if (state.mode === "liste") renderList();
    }
    if (state.pid) openDetail(state.pid); else closeDetail(true);
  }

  function renderSalons() {
    const el = $("#salons");
    // ürünü olmayan (yeni açılmış) kategori, ilk ürünü eklenene kadar sitede görünmez
    const all = [{ id: "tumu", n: PRODUCTS.length }, ...CATEGORIES.map((c) => ({ id: c.id, n: PRODUCTS.filter((p) => p.cat === c.id).length })).filter((c) => c.n)];
    el.innerHTML = all.map((c) => `<button type="button" data-cat="${c.id}" class="${c.id === state.cat ? "on" : ""}">${catName(c.id)}<sup>${c.n}</sup></button>`).join("");
    chipOn = state.cat;
  }
  let chipOn = null;
  function markChip(id) {
    if (!id || id === chipOn) return;
    chipOn = id;
    const bar = $("#salons");
    bar.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.cat === id));
    const b = bar.querySelector(`button[data-cat="${id}"]`);
    if (b) {                                                              // düğme çubuğun dışındaysa yatay kaydır
      const l = b.offsetLeft - bar.offsetLeft, r = l + b.offsetWidth;
      if (l < bar.scrollLeft || r > bar.scrollLeft + bar.clientWidth) bar.scrollTo({ left: Math.max(0, l - 16), behavior: "smooth" });
    }
  }
  $("#salons").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) go({ cat: b.dataset.cat, pid: null }); });

  // ---------- 1) SERGİ: kavisli galeri ----------
  const Gallery = (() => {
    // ROTUNDA — yuvarlak sergi koridoru, Shutabug'daki gibi tek bir WebGL tuvalinde (three.js) çizilir.
    // Ölçüler metre cinsinden:
    //   dış duvar r=12 · iç kolon r=7.4 · kamera r=9.7 (koridorun tam ortası), göz 1.55 m · duvar yüksekliği 3.6 m
    //   kamera kendi çemberinde 0.32 rad ilerideki noktaya bakar (hafif içe dönük), dikey görüş açısı 62°
    const view = $("#viewSergi"), stage = $("#stage"), world = $("#world");
    const EYE = 1.55, WALL_H = 3.6, R_CAM = 9.7;
    // halka yarıçapları: masaüstünde dış duvar 12 m, kolon 7.4 m. Dik telefonda duvar daha kavisli (yarıçap PH.r);
    // eserler arası yine 2 m kalsın diye slot açısı G de yarıçapa göre büyür
    const G0 = 2.0 / 12;
    let R_OUT = 12, R_IN = 7.4, G = G0, worldMeshes = null;
    // dik telefonda yalnızca sağdaki dış duvar görünür; bu yüzden telefonda bütün ürünler dış duvara asılır, kolon boş kalır
    let phoneLayout = null;
    // dik telefonda Shutabug'ın telefon görünümü: kamera koridorun ortasında, bakış koridor boyunca ama dış duvara
    // yaklaşık 20° dönük — duvar sağda yakın, sola doğru kavis yaparak uzaklaşır, yan yana 3–4 eser görünür
    // r duvar yarıçapı; cam/look duvardan uzaklık (m); ahead bakılan noktanın duvar boyunca ilerisi (m); fov dikey açı; ly bakış yüksekliği
    const PH = { r: 12, cam: 2.3, look: 0, ahead: 7.1, fov: 62, ly: 1.5 };
    const KG = () => G / G0;                         // yürüme hızları slot cinsinden aynı kalsın
    function applyWorld() {
      R_OUT = phoneLayout ? PH.r : 12; R_IN = 7.4 * R_OUT / 12; G = 2.0 / R_OUT;
      if (!worldMeshes) return;
      const so = R_OUT / 12, si = R_IN / 7.4;
      for (const m of worldMeshes.out) m.scale.set(so, 1, so);
      worldMeshes.floor.scale.set(so, so, 1); worldMeshes.ceil.scale.set(so, so, 1);                 // zemin halkası yatırılmış: kendi x-y düzleminde ölçeklenir
      for (const m of worldMeshes.inn) m.scale.set(si, 1, si);
    }
    const LOOK = 0.32;                               // bakış: çemberde ne kadar ileri
    const FOV_V = 62;
    const WIN_A = -3, WIN_B = 14;                    // kamera etrafında kurulan slot penceresi
    const H_OUT = 1.45, H_IN = 1.305, Y_ART = 1.6;   // eser yükseklikleri ve merkez yüksekliği
    const FOG_NEAR = 8, FOG_FAR = 24;
    const DRIFT = 0.03 * 0.25;                       // dururken ilerleme (rad/sn)
    const COL = { bg: "#EFE5D4", floor: "#D3C0A2", base: "#D6C4A6", art: "#e2d3ba", label: "#FCF7EE", ink: "#2E2620", inkSoft: "#6B5A48", plaque: "#FBF6EC", brand: "#5C2B52", madder: "#a23a2a" };
    const FONT = { serif: '"Instrument Serif", Georgia, serif', mono: '"IBM Plex Mono", ui-monospace, monospace', sans: '"Manrope", system-ui, sans-serif' };

    let places = [], groups = [], built = "";
    let walk = { at: -0.62, target: -0.62, moved: 0 };   // açılış, halkanın başındaki logo duvarının önünde biter
    let intro = { phase: "wait", at: 0, from: 0, to: 0 };
    let ptr = { x: 0, y: 0 }, focus = null, raf = 0, lastT = 0;
    let camPos = null, camLook = null;
    let renderer = null, scene, camera, ray, innerMats = [], hitList = [], glFailed = false;

    // ---- yer listesi: her salon bir başlık panosuyla başlar; dış duvarda eserler, kolonda her iki slotta bir eser.
    // Kolon eserleri bütün halka boyunca eşit aralıklı olsun diye: kolon sayımı halka boyunca tektir, bir salonun
    // son eseri kolon sırasına denk gelirse dış duvara video konur, gerekirse halkanın başına bir logo duvarı eklenir
    // ve kalan videoların yeri, aralıkları bozmayacak biçimde aranır (ürün sayısı değişse de kendiliğinden uyar).
    function layoutPlaces(pre, withLogo) {
      const media = (typeof MEDIA !== "undefined" ? MEDIA : []).slice();
      const out = [];
      const colSlot = () => out.length % 2 === 0;
      CATEGORIES.forEach((c, ci) => {
        const pool = itemsFor(c.id).slice();
        if (!pool.length) return;
        let slot = 0;
        out.push({ col: ci, outer: { kind: "plaque", cat: c }, inner: colSlot() ? pool.shift() || null : null });
        slot++;
        while (pool.length) {
          let outer, inner = null;
          if ((pre[c.id] || []).includes(slot) && media.length) outer = { kind: "media", m: media.shift() };
          else if (colSlot() && pool.length === 1 && media.length) { outer = { kind: "media", m: media.shift() }; inner = pool.shift(); }
          else outer = { kind: "print", p: pool.shift() };
          if (inner == null) inner = colSlot() && pool.length ? pool.shift() : null;
          out.push({ col: ci, outer, inner });
          slot++;
        }
      });
      if (withLogo) out.push({ col: out.length ? out[0].col : 0, outer: { kind: "logo" }, inner: null });
      return { out, left: media.length };
    }
    function scorePlaces({ out, left }) {
      const idx = out.map((p, k) => (p.inner ? k : -1)).filter((k) => k >= 0);
      if (idx.length < 2) return { even: true, left, rooms: 0 };
      let even = (out.length - idx[idx.length - 1] + idx[0]) === 2;      // halkanın başa döndüğü yer
      for (let k = 1; k < idx.length && even; k++) even = idx[k] - idx[k - 1] === 2;
      const rooms = new Set(out.filter((p) => p.outer.kind === "media").map((p) => p.col)).size;
      return { even, left, rooms };
    }
    // Telefon (dikey dar ekran): Shutabug'ın telefon sürümündeki gibi aynı koridor ve kamera; sahne ekranın tamamını kaplar,
    // menü ve yazılar sahnenin üstünde durur
    const isPhone = () => innerWidth < 760 && innerHeight > innerWidth;
    // telefon: her salon panoyla başlar, ürünler sırayla dış duvarda; videolar farklı salonlarda 3. üründen sonra
    function layoutPhone() {
      const media = (typeof MEDIA !== "undefined" ? MEDIA : []).slice();
      const out = [];
      CATEGORIES.forEach((c, ci) => {
        const pool = itemsFor(c.id);
        if (!pool.length) return;
        out.push({ col: ci, outer: { kind: "plaque", cat: c }, inner: null });
        pool.forEach((p, k) => {
          out.push({ col: ci, outer: { kind: "print", p }, inner: null });
          if (k === 2 && pool.length > 4 && media.length) out.push({ col: ci, outer: { kind: "media", m: media.shift() }, inner: null });
        });
      });
      out.push({ col: out.length ? out[0].col : 0, outer: { kind: "logo" }, inner: null });
      return out;
    }
    function buildPlaces() {
      if (phoneLayout) return layoutPhone();
      let best = null, bestKey = -1;
      const consider = (pre, logo) => {
        const r = layoutPlaces(pre, logo), s = scorePlaces(r);
        // öncelik: tüm aralıklar eşit · bütün videolar yerleşmiş · videolar farklı salonlarda · logo duvarı gereksizse yok
        const key = (s.even ? 1e6 : 0) + (s.left === 0 ? 1e4 : -s.left * 100) + s.rooms * 10 + (logo ? 0 : 1);
        if (key > bestKey) { bestKey = key; best = r.out; }
      };
      consider({}, false); consider({}, true);
      const ids = CATEGORIES.map((c) => c.id);
      for (const logo of [false, true])
        for (let i = 0; i < ids.length; i++) for (let s1 = 2; s1 <= 9; s1++) {
          consider({ [ids[i]]: [s1] }, logo);
          for (let j = i + 1; j < ids.length; j++) for (let s2 = 2; s2 <= 9; s2++) consider({ [ids[i]]: [s1], [ids[j]]: [s2] }, logo);
        }
      return best;
    }
    const mod = (n, m) => ((n % m) + m) % m;

    // ---- dokular
    const canvas = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
    let aniso = 1;
    function texFrom(c) {
      const tx = new THREE.CanvasTexture(c);
      tx.anisotropy = aniso; tx.minFilter = THREE.LinearMipmapLinearFilter;
      return tx;
    }
    // yumuşak ışık lekesi (spot ve zemin ışığı) — merkezden kenara solan ışık
    function glowTex(stops) {
      const c = canvas(256, 256), x = c.getContext("2d");
      const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
      stops.forEach(([o, col]) => g.addColorStop(o, col));
      x.fillStyle = g; x.fillRect(0, 0, 256, 256);
      return texFrom(c);
    }
    // eserin altındaki yumuşak gölge
    function shadowTex() {
      const c = canvas(128, 128), x = c.getContext("2d");
      x.filter = "blur(14px)"; x.fillStyle = "rgba(40,30,15,.55)"; x.fillRect(30, 26, 68, 80);
      return texFrom(c);
    }
    // gündüz: kraft kâğıt; gece: Shutabug'ın gece görünümü gibi koyu zemin ve tavan, loş ışıkta açık renk duvarlar
    const SCHEMES = {
      light: { bg: "#EFE5D4", ceil: "#D9C8AC", spotRing: "#A8957A", spotCore: "#FFF8EA", print: "#5A4228", printOp: 0.13, floor: "#D3C0A2", base: "#D6C4A6", wallOut: ["#F2E8D8", "#EFE4D2", "#E6D8C0"], wallIn: ["#ECE1CE", "#E9DDC8", "#E0D1B7"] },
      dark: { bg: "#1B1714", ceil: "#2E261F", spotRing: "#120F0C", spotCore: "#FFF1D6", print: "#000000", printOp: 0.3, floor: "#2A231D", base: "#3A3129", wallOut: ["#E4D8C4", "#DED1BB", "#CFBFA4"], wallIn: ["#D9CCB6", "#D3C5AD", "#C6B598"] },
    };
    const scheme = () => SCHEMES[document.documentElement.dataset.theme === "dark" ? "dark" : "light"];
    const mats = {};
    function applyTheme() {
      if (!renderer) return;
      const c = scheme();
      renderer.setClearColor(c.bg); scene.background.set(c.bg); scene.fog.color.set(c.bg);
      mats.floor.color.set(c.floor); mats.ceil.color.set(c.ceil); mats.spotRing.color.set(c.spotRing); mats.spotCore.color.set(c.spotCore); mats.print.color.set(c.print); mats.print.opacity = c.printOp; for (const m of prints) m.material.color.set(c.print); mats.base.color.set(c.base); mats.ibase.color.set(c.base);
      for (const [m, w] of [[mats.outer, c.wallOut], [mats.inner, c.wallIn]]) { m.map.dispose(); m.map = wallTex(...w); m.needsUpdate = true; }
      loop();
    }
    const prints = [], stepBorn = new Map();
    let stepStart = Infinity;
    function footTex() {
      const c = canvas(128, 150), x = c.getContext("2d");
      x.fillStyle = "#fff";
      x.filter = "blur(2.5px)";
      x.beginPath(); x.ellipse(64, 88, 44, 52, 0, 0, Math.PI * 2); x.fill();             // taban
      x.filter = "blur(1.2px)";
      for (let i = -2; i <= 2; i++) {                                                     // tırnaklar
        x.beginPath(); x.ellipse(64 + i * 19, 30 + Math.abs(i) * 9, 10, 8, i * 0.25, 0, Math.PI * 2); x.fill();
      }
      // aşınma: rastgele açık noktalar ve ince çatlaklar (iz silik görünsün)
      x.filter = "none"; x.globalCompositeOperation = "destination-out";
      let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      for (let i = 0; i < 260; i++) { x.globalAlpha = 0.25 + rnd() * 0.45; x.beginPath(); x.arc(14 + rnd() * 100, 30 + rnd() * 112, 1 + rnd() * 3.2, 0, Math.PI * 2); x.fill(); }
      x.globalAlpha = 0.5; x.lineWidth = 1.4; x.strokeStyle = "#000";
      for (let i = 0; i < 7; i++) { x.beginPath(); let px = 30 + rnd() * 68, py = 52 + rnd() * 70; x.moveTo(px, py); for (let j = 0; j < 3; j++) { px += (rnd() - 0.5) * 26; py += (rnd() - 0.5) * 22; x.lineTo(px, py); } x.stroke(); }
      x.globalAlpha = 1; x.globalCompositeOperation = "source-over";
      return texFrom(c);
    }
    function wallTex(top, mid, bot) {
      const c = canvas(4, 256), x = c.getContext("2d");
      const g = x.createLinearGradient(0, 0, 0, 256);
      g.addColorStop(0, top); g.addColorStop(0.6, mid); g.addColorStop(1, bot);
      x.fillStyle = g; x.fillRect(0, 0, 4, 256);
      return new THREE.CanvasTexture(c);
    }

    // ürün ve görsel dokuları: aynı adresten bir kez yüklenir; çok birikince en eskisi bırakılır
    const texCache = new Map(), loader = new THREE.TextureLoader();
    function imgTex(src) {
      let e = texCache.get(src);
      if (!e) {
        const tx = loader.load(src, () => loop());
        tx.anisotropy = aniso;
        e = { tx, used: 0 }; texCache.set(src, e);
        if (texCache.size > 60) {
          const inUse = new Set(groups.flatMap((g) => [g.oSrc, g.iSrc]));
          const old = [...texCache.entries()].filter(([k]) => !inUse.has(k)).sort((a, b) => a[1].used - b[1].used);
          for (const [k, v] of old.slice(0, texCache.size - 60)) { v.tx.dispose(); texCache.delete(k); }
        }
      }
      e.used = performance.now();
      return e.tx;
    }
    // video dokuları
    const vidCache = new Map();
    function vidTex(src) {
      let e = vidCache.get(src);
      if (!e) {
        const v = document.createElement("video");
        Object.assign(v, { src, muted: true, loop: true, playsInline: true, preload: "auto", crossOrigin: "anonymous" });
        v.setAttribute("playsinline", ""); v.setAttribute("muted", "");
        const tx = new THREE.VideoTexture(v); tx.minFilter = THREE.LinearFilter; tx.generateMipmaps = false;
        e = { v, tx }; vidCache.set(src, e);
      }
      return e;
    }
    // yazılı dokular (etiket, pano, logo duvarı) — dile göre önbellekte
    const textCache = new Map();
    function cachedText(key, make) {
      let tx = textCache.get(key);
      if (!tx) { tx = make(); textCache.set(key, tx); }
      return tx;
    }
    const PXM = 500;                                         // yazılı dokularda piksel / metre
    function labelTex(title, line) {
      return cachedText("L|" + title + "|" + line, () => {
        const w = 0.6, h = 0.176, c = canvas(w * PXM, h * PXM), x = c.getContext("2d"), k = PXM / 250;
        x.fillStyle = COL.label; x.fillRect(0, 0, c.width, c.height);
        x.fillStyle = COL.ink; x.font = `600 ${9.5 * k}px ${FONT.sans}`; x.textBaseline = "top";
        fitText(x, title, 8 * k, 7 * k, c.width - 16 * k);
        x.fillStyle = "#3b2c1c"; x.font = `400 ${8 * k}px ${FONT.mono}`;
        fitText(x, line, 8 * k, 22 * k, c.width - 16 * k);
        return texFrom(c);
      });
    }
    function fitText(x, s, px0, py0, maxW) {
      let str = s;
      while (str.length > 3 && x.measureText(str).width > maxW) str = str.slice(0, -2);
      if (str !== s) str = str.replace(/\s*\S?$/, "") + "…";
      x.fillText(str, px0, py0);
    }
    const imgEl = {};
    function img(src) {
      if (!imgEl[src]) { const i = new Image(); i.onload = () => { textCache.clear(); groups.forEach((g) => (g.key = null)); loop(); }; i.src = src; imgEl[src] = i; }
      return imgEl[src].complete && imgEl[src].naturalWidth ? imgEl[src] : null;
    }
    function plaqueTex(cat) {
      const n = itemsFor(cat.id).length;
      return cachedText("P|" + lang + "|" + cat.id + "|" + n, () => {
        const w = 1.15, h = 1.44, c = canvas(w * PXM, h * PXM), x = c.getContext("2d"), k = PXM / 250;
        x.fillStyle = COL.plaque; x.fillRect(0, 0, c.width, c.height);
        x.fillStyle = cat.color; x.fillRect(0, 0, c.width, 14 * k);
        const seal = img("assets/logo-seal-160.png");
        // içerik dikey ortalanır: mühür 46 + 18, başlık satırları, düğme
        let y = c.height / 2 - 92 * k;
        if (seal) x.drawImage(seal, 30 * k, y, 46 * k, 46 * k * seal.naturalHeight / seal.naturalWidth);
        y += 64 * k;
        x.textBaseline = "top";
        x.fillStyle = cat.ink || COL.inkSoft; x.font = `400 ${10 * k}px ${FONT.mono}`;
        spaced(x, t("cap.room").toUpperCase(), 30 * k, y, 0.18 * 10 * k);
        y += 24 * k;
        x.fillStyle = COL.ink; x.font = `400 ${40 * k}px ${FONT.serif}`;
        x.fillText(cat[lang], 30 * k, y);
        y += 50 * k;
        x.fillStyle = COL.inkSoft; x.font = `400 ${10 * k}px ${FONT.mono}`;
        spaced(x, `${n} ${t("cap.pieces")}`, 30 * k, y, 0.12 * 10 * k);
        y += 36 * k;
        x.fillStyle = COL.brand;
        const wGo = spaced(x, (t("cap.enterRoom") + " →").toUpperCase(), 30 * k, y, 0.14 * 10 * k);
        x.fillRect(30 * k, y + 15 * k, wGo, 1 * k);
        return texFrom(c);
      });
    }
    function spaced(x, s, px0, py0, ls) {
      let cx = px0;
      for (const ch of s) { x.fillText(ch, cx, py0); cx += x.measureText(ch).width + ls; }
      return cx - px0 - ls;
    }
    function logoTex() {
      return cachedText("O|" + lang, () => {
        const w = 1.15, h = 1.55, c = canvas(w * PXM, h * PXM), x = c.getContext("2d"), k = PXM / 250;
        const lg = img("assets/logo-stamp-520.webp");
        const lw = c.width * 0.78;
        let lh = 0;
        if (lg) {
          lh = lw * lg.naturalHeight / lg.naturalWidth;
          // duvara basılmış mürekkep: beyaz zemin saydamlaşır (CSS'teki "multiply" karışımının karşılığı)
          const t2 = canvas(Math.round(lw), Math.round(lh)), tx = t2.getContext("2d");
          tx.drawImage(lg, 0, 0, t2.width, t2.height);
          const d = tx.getImageData(0, 0, t2.width, t2.height), p = d.data;
          for (let i = 0; i < p.length; i += 4) {
            const a0 = p[i + 3] / 255, mn = Math.min(p[i], p[i + 1], p[i + 2]) / 255;
            const a = (1 - mn) * a0;
            if (a < 0.004) { p[i + 3] = 0; continue; }
            for (let j = 0; j < 3; j++) p[i + j] = Math.max(0, Math.min(255, (p[i + j] - 255 * (1 - (1 - mn))) / (1 - mn)));
            p[i + 3] = a * 255 * 0.88;
          }
          tx.putImageData(d, 0, 0);
          x.drawImage(t2, (c.width - lw) / 2, 0);
        }
        x.fillStyle = COL.ink; x.font = `400 ${26 * k}px ${FONT.serif}`; x.textAlign = "center"; x.textBaseline = "top";
        x.fillText(t("introTitle").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(), c.width / 2, lh + 18 * k);
        return texFrom(c);
      });
    }

    // ---- sahne
    function setupGL() {
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
      } catch (e) { glFailed = true; return false; }
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
      renderer.setClearColor(scheme().bg);
      Object.assign(renderer.domElement.style, { position: "absolute", left: "0", top: "0", width: "100%", height: "100%", display: "block" });
      aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      scene = new THREE.Scene();
      scene.background = new THREE.Color(scheme().bg);
      scene.fog = new THREE.Fog(scheme().bg, FOG_NEAR, FOG_FAR);
      camera = new THREE.PerspectiveCamera(FOV_V, 1, 0.1, 60);
      ray = new THREE.Raycaster();
      const basic = (o) => new THREE.MeshBasicMaterial(o);
      // zemin
      const floor = new THREE.Mesh(new THREE.RingGeometry(7.2, 12.2, 160, 1), (mats.floor = basic({ color: scheme().floor })));
      // tavan: duvarların üstünü kapatan, duvardan ayrı tonda düz yüzey (uzakta sisle arka plana karışır)
      const ceil = new THREE.Mesh(new THREE.CircleGeometry(R_OUT + 0.2, 160), (mats.ceil = basic({ color: scheme().ceil, side: THREE.DoubleSide })));
      ceil.rotation.x = Math.PI / 2; ceil.position.y = WALL_H; scene.add(ceil);
      // tavan spotları: gömme spot (koyu halka + sıcak beyaz ışık) ve tavana vuran hafif hale
      mats.spotRing = basic({ color: scheme().spotRing });
      mats.spotCore = basic({ color: scheme().spotCore });
      // zeminde fil ayağı izleri: yürüme yolu boyunca sağlı sollu, silik (bkz. footTex, frame)
      mats.print = basic({ map: footTex(), color: scheme().print, transparent: true, opacity: scheme().printOp, depthWrite: false, side: THREE.DoubleSide });
      for (let i = 0; i < 44; i++) {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.54), mats.print.clone()); m.material.opacity = 0; m.visible = false;
        m.rotation.order = "YXZ"; m.rotation.x = -Math.PI / 2; m.renderOrder = 1; scene.add(m); prints.push(m);
      }
      mats.spotHalo = basic({ map: glowTex([[0, "rgba(255,248,232,.85)"], [0.3, "rgba(255,244,222,.35)"], [1, "rgba(255,244,222,0)"]]), transparent: true, depthWrite: false });
      floor.rotation.x = -Math.PI / 2; scene.add(floor);
      // dış duvar ve süpürgelik
      const outer = new THREE.Mesh(new THREE.CylinderGeometry(R_OUT, R_OUT, WALL_H, 160, 1, true), (mats.outer = basic({ map: wallTex(...scheme().wallOut), side: THREE.BackSide })));
      outer.position.y = WALL_H / 2; scene.add(outer);
      const base = new THREE.Mesh(new THREE.CylinderGeometry(R_OUT - 0.01, R_OUT - 0.01, 0.088, 160, 1, true), (mats.base = basic({ color: scheme().base, side: THREE.BackSide })));
      base.position.y = 0.044; scene.add(base);
      // iç kolon: kamera kolonun içindeyken (açılış) görünmez, dışarı çıktıkça belirir
      const inMat = mats.inner = basic({ map: wallTex(...scheme().wallIn), transparent: true });
      const inner = new THREE.Mesh(new THREE.CylinderGeometry(R_IN, R_IN, WALL_H, 120, 1, true), inMat);
      inner.position.y = WALL_H / 2; scene.add(inner);
      const inBaseMat = mats.ibase = basic({ color: scheme().base, transparent: true });
      const ibase = new THREE.Mesh(new THREE.CylinderGeometry(R_IN + 0.01, R_IN + 0.01, 0.088, 120, 1, true), inBaseMat);
      ibase.position.y = 0.044; scene.add(ibase);
      innerMats = [inMat, inBaseMat];
      worldMeshes = { out: [outer, base], floor, ceil, inn: [inner, ibase] };
      world.innerHTML = "";
      world.style.cssText = "position:absolute;inset:0;left:0;top:0;width:100%;height:100%;transform:none";
      world.appendChild(renderer.domElement);
      renderer.domElement.addEventListener("webglcontextlost", (e) => { e.preventDefault(); });
      return true;
    }

    const lampTexs = {};
    function makeGroup() {
      const basic = (o) => new THREE.MeshBasicMaterial(o);
      const plane = (w, h, m) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
      if (!lampTexs.lamp) {
        lampTexs.lamp = glowTex([[0, "rgba(255,246,226,.95)"], [0.62, "rgba(255,244,220,.5)"], [1, "rgba(255,244,220,0)"]]);
        lampTexs.pool = glowTex([[0, "rgba(255,240,210,.55)"], [0.7, "rgba(255,240,210,.15)"], [1, "rgba(255,240,210,0)"]]);
        lampTexs.shadow = shadowTex();
      }
      const glow = (tx, op) => basic({ map: tx, transparent: true, depthWrite: false, opacity: op });
      const side = (inner) => {
        const root = new THREE.Group();
        const lamp = plane(1, 1, glow(lampTexs.lamp, inner ? 0.75 : 1));
        lamp.position.z = 0.002; lamp.renderOrder = 1;
        const shadow = plane(1, 1, glow(lampTexs.shadow, 0.6));
        shadow.position.z = 0.004; shadow.renderOrder = 2;
        const art = plane(1, 1, basic({ color: COL.art, transparent: inner }));
        art.position.z = 0.012;
        const label = plane(0.6, 0.176, basic({ color: "#ffffff", transparent: inner }));
        label.position.z = 0.012;
        const dot = new THREE.Mesh(new THREE.CircleGeometry(0.02, 20), basic({ color: COL.madder, transparent: inner }));
        dot.position.z = 0.012;
        root.add(lamp, shadow, art, label, dot);
        scene.add(root);
        art.userData = { inner };
        hitList.push(art);
        return { root, lamp, shadow, art, label, dot };
      };
      const o = side(false), i = side(true);
      const pool = plane(1.8, 2, glow(lampTexs.pool, 1));
      pool.rotation.order = "YXZ"; pool.rotation.x = -Math.PI / 2; pool.renderOrder = 1; scene.add(pool);
      const spot = () => {
        const root = new THREE.Group();
        const halo = new THREE.Mesh(new THREE.CircleGeometry(0.42, 32), mats.spotHalo); halo.renderOrder = 1;
        const ring = new THREE.Mesh(new THREE.CircleGeometry(0.085, 28), mats.spotRing); ring.position.z = 0.004;
        const core = new THREE.Mesh(new THREE.CircleGeometry(0.058, 28), mats.spotCore); core.position.z = 0.008;
        root.add(halo, ring, core); root.rotation.x = Math.PI / 2; root.position.y = WALL_H - 0.004;   // yüzü aşağı bakar
        scene.add(root); return root;
      };
      const g = { o, i, pool, so: spot(), si: spot(), slot: null, place: null, key: null, oSrc: null, iSrc: null, vid: null };
      o.art.userData.g = g; i.art.userData.g = g;
      return g;
    }

    function build() {
      if (!renderer && !setupGL()) return;
      phoneLayout = isPhone(); applyWorld();
      places = buildPlaces();
      // yeni dil: yazılı dokular yeniden çizilir
      textCache.forEach((tx) => tx.dispose()); textCache.clear();
      if (!groups.length) for (let k = WIN_A; k <= WIN_B; k++) groups.push(makeGroup());
      groups.forEach((g) => { g.slot = null; g.key = null; });
      const sold = PRODUCTS.filter((p) => p.soldOut).length;
      $("#introOverlay").innerHTML = `<div class="eyebrow">${t("introEyebrow")}</div><h2>${t("introTitle")}</h2><p>${t("introText")}</p><div class="count">${t("introCount")(PRODUCTS.length, sold)}</div>`;
      built = lang;
      const hint = document.querySelector("#viewSergi .hint");
      if (hint) hint.textContent = isPhone() ? t("sergi.hintTouch") : t("sergi.hint");
      // yazı tipleri yüklenince panolar ve etiketler doğru yazıyla yeniden çizilir
      if (document.fonts && document.fonts.status !== "loaded") document.fonts.ready.then(() => { textCache.forEach((tx) => tx.dispose()); textCache.clear(); groups.forEach((g) => (g.key = null)); loop(); });
      fit();
      loop();
    }

    // sahne, üstteki kategori düğmelerinin altından başlar; böylece görüntünün ortası düğmelerin altında kalmaz
    let size = "";
    function fit() {
      const short = innerHeight < 520;
      const sb = isPhone() ? null : document.querySelector(short ? ".topbar" : ".subbar");
      const top = sb ? Math.round(sb.getBoundingClientRect().bottom) : 0;
      stage.style.top = top + "px";
      stage.style.perspective = "none";
      if (!renderer) return;
      const w = Math.max(1, stage.clientWidth), h = Math.max(1, stage.clientHeight || innerHeight - top);
      const k = w + "x" + h;
      // telefon dik/yatay çevrilince eser dizilişi değişir; bulunulan salonda kalınır
      if (places.length && isPhone() !== phoneLayout) {
        const cat = CATEGORIES[curCol] ? CATEGORIES[curCol].id : null;
        phoneLayout = isPhone(); applyWorld(); places = buildPlaces();
        groups.forEach((g) => { g.slot = null; g.key = null; g.place = null; });
        if (cat) { gotoRoom(cat); walk.at = walk.target; }
      }
      if (k !== size) { size = k; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
    }

    // eser boyutu (metre) — ürün fotoğrafları 3:4
    const ratioOf = (o) => o.kind === "media" ? ({ dikey: 9 / 16, portre: 4 / 5, kare: 1, yatay: 16 / 9 })[o.m.orient || "dikey"] : 3 / 4;

    // bir duvar yüzünü doldur: s = side, w×h eser, y merkez yüksekliği, map doku, lab etiket dokusu, sold
    function dress(s, { w, h, y, map, lab, sold, shadow = true, lamp = true, lampW = 1.9, lampH = 3.0, color = "#ffffff" }) {
      s.art.scale.set(w, h, 1); s.art.position.set(0, y, s.art.position.z);
      const m = s.art.material;
      if (m.map !== map) { m.map = map || null; m.needsUpdate = true; }
      m.color.set(map ? color : COL.art);
      s.lamp.visible = lamp; s.lamp.scale.set(lampW, lampH, 1); s.lamp.position.y = 1.8;
      s.shadow.visible = shadow; s.shadow.scale.set(w * 1.5, h * 1.38, 1); s.shadow.position.y = y - 0.1;
      s.label.visible = !!lab;
      if (lab) {
        const lm = s.label.material;
        if (lm.map !== lab) { lm.map = lab; lm.needsUpdate = true; }
        s.label.position.set(-w / 2 + 0.3, y - h / 2 - 0.1 - 0.088, s.label.position.z);
      }
      s.dot.visible = !!sold;
      if (sold) s.dot.position.set(w / 2 + 0.064 - 0.02, y - h / 2 + 0.02, s.dot.position.z);
    }

    function fillOuter(g, place) {
      const o = place.outer, s = g.o;
      g.vid = null; g.oSrc = null;
      s.art.userData.id = ""; s.art.userData.kind = o.kind; s.art.userData.cat = o.kind === "plaque" ? o.cat.id : null;
      if (o.kind === "plaque") {
        dress(s, { w: 1.15, h: 1.44, y: 1.55, map: plaqueTex(o.cat) });
      } else if (o.kind === "logo") {
        dress(s, { w: 1.15, h: 1.55, y: 1.62, map: logoTex(), shadow: false });
        s.art.material.transparent = true; s.art.material.needsUpdate = true;
        return;
      } else if (o.kind === "media") {
        const r = ratioOf(o), h = H_OUT, w = h * r;
        const title = (o.m.title && (o.m.title[lang] || o.m.title.tr)) || "duqhann";
        let map;
        if (o.m.type === "video") { const e = vidTex(o.m.src); map = e.tx; g.vid = e.v; }
        else { map = imgTex(o.m.src); g.oSrc = o.m.src; }
        dress(s, { w, h, y: Y_ART, map, lab: labelTex(title, `${o.m.type === "video" ? t("media.film") : t("media.image")} · duqhann`) });
      } else {
        const p = o.p, h = H_OUT, w = h * 3 / 4;
        g.oSrc = p.tex;
        s.art.userData.id = p.id;
        dress(s, { w, h, y: Y_ART, map: imgTex(p.tex), lab: labelTex(name(p), `No. ${p.no} · ${p.soldOut ? t("sold") : fmt(p.price)}`), sold: p.soldOut });
      }
      if (s.art.material.transparent) { s.art.material.transparent = false; s.art.material.needsUpdate = true; }
    }
    function fillInner(g, place) {
      const p = place.inner, s = g.i;
      s.root.visible = !!p; g.iSrc = null;
      if (!p) return;
      const r = 3 / 4, h = Math.min(H_IN, (2.5 / 12 * 14.8 - 0.7) / r), w = h * r;
      g.iSrc = p.tex;
      s.art.userData.id = p.id; s.art.userData.kind = "print";
      dress(s, { w, h, y: Y_ART, map: imgTex(p.tex), lab: labelTex(name(p), `No. ${p.no} · ${p.soldOut ? t("sold") : fmt(p.price)}`), sold: p.soldOut, lampW: 1.8, lampH: 2.8 });
    }

    function placeGroup(g, slotIdx) {
      const N = places.length, place = places[mod(slotIdx, N)], o = slotIdx * G;
      if (g.slot === slotIdx && g.key) return;
      if (g.place !== place || !g.key) { fillOuter(g, place); fillInner(g, place); g.place = place; g.key = 1; }
      g.slot = slotIdx;
      // dış duvar: duvardan 6 cm önde (düz yüzey eğri duvara kenarlarından girmesin), odaya bakar
      const so = Math.sin(o), co = Math.cos(o);
      const ro = R_OUT - 0.06;
      g.o.root.position.set(ro * so, 0, ro * co); g.o.root.rotation.y = o + Math.PI;
      g.pool.position.set((ro - 1.1) * so, 0.004, (ro - 1.1) * co); g.pool.rotation.y = o + Math.PI;
      // kolon
      const e = o + 0.04, ri = R_IN + 0.02;
      g.i.root.position.set(ri * Math.sin(e), 0, ri * Math.cos(e)); g.i.root.rotation.y = e;
      // tavan spotları: eserin 1.1 m önünde (duvardaki ışık lekesine bakar)
      g.so.position.x = (R_OUT - 1.1) * so; g.so.position.z = (R_OUT - 1.1) * co;
      g.si.visible = !!place.inner;
      g.si.position.x = (R_IN + 0.95) * Math.sin(e); g.si.position.z = (R_IN + 0.95) * Math.cos(e);
      g.wx = ro * so; g.wz = ro * co;
      g.ix = place.inner ? R_IN * Math.sin(e) : null; g.iz = place.inner ? R_IN * Math.cos(e) : null;
    }

    const smooth = (a, b, x) => { const t2 = Math.max(0, Math.min(1, (x - a) / (b - a))); return t2 * t2 * (3 - 2 * t2); };
    const lerp3 = (a, b, t2) => ({ x: a.x + (b.x - a.x) * t2, y: a.y + (b.y - a.y) * t2, z: a.z + (b.z - a.z) * t2 });

    function frame(now) {
      raf = 0;
      if (!view.classList.contains("on") || !renderer) return;
      now = now || performance.now();
      const dt = lastT ? Math.min(1 / 30, (now - lastT) / 1000) : 1 / 60; lastT = now;
      const n = walk;
      if (focus && n.moved > focus.at) focus = null;
      // açılış: önce kısa bir bekleme, sonra 5 sn'de halkanın ortasından koridora süzülerek çıkış
      if (intro.phase === "wait") {
        if (!intro.at) { intro.at = now; intro.to = n.target; intro.from = intro.to - 5; }
        n.at = intro.from;
        if (now - intro.at > (document.querySelector("#press:not(.gone)") ? 1900 : 400)) { intro.phase = "run"; intro.at = now; }
        if (n.moved > intro.at) { intro.phase = "done"; }
      } else if (intro.phase === "run") {
        const e = Math.min(1, (now - intro.at) / 5000);
        n.at = intro.from + (intro.to - intro.from) * (1 - Math.pow(1 - e, 3));
        if (e >= 1 || n.moved > intro.at) { intro.phase = "done"; n.target = n.moved > intro.at ? n.at + (n.target - intro.to) : intro.to; }
      } else {
        if (!focus && !state.pid) n.target += DRIFT * KG() * dt;
        n.at += (n.target - n.at) * Math.min(1, 2.4 * dt);
      }
      const a = n.at;
      const bob = 0.012 * Math.sin(1.4 * now / 1000);
      if (phoneLayout && PH.r !== R_OUT) { applyWorld(); groups.forEach((g) => { g.slot = null; g.key = null; }); }
      const fv = phoneLayout ? PH.fov : FOV_V;
      if (camera.fov !== fv) { camera.fov = fv; camera.updateProjectionMatrix(); }
      const rc = phoneLayout ? R_OUT - PH.cam : R_CAM, rl = phoneLayout ? R_OUT - PH.look : R_CAM;
      let pos = { x: rc * Math.sin(a), y: EYE + bob, z: rc * Math.cos(a) };
      const c = a + (phoneLayout ? PH.ahead / R_OUT : LOOK) + 0.25 * ptr.x;
      let look = { x: rl * Math.sin(c), y: (phoneLayout ? PH.ly : 1.5) + 0.25 * ptr.y, z: rl * Math.cos(c) };
      if (focus) {                                     // "yakından bak": eserin 2.2 m önüne geç
        const fd = isPhone() ? 2.5 : 2.2, fy = isPhone() ? 0.05 : 0.3;   // telefonda eser kategori düğmelerinin altında kalmasın
        look = { x: focus.x, y: focus.y - fy, z: focus.z };
        pos = { x: focus.x + focus.nx * fd, y: focus.y, z: focus.z + focus.nz * fd };
      }
      if (intro.phase !== "done") {
        const k = R_CAM / Math.sqrt(10), off = Math.atan(3);
        const sp = { x: Math.sin(a - off) * k, y: EYE, z: Math.cos(a - off) * k };
        const sl = { x: Math.sin(c - off) * k, y: look.y, z: Math.cos(c - off) * k };
        if (intro.phase === "wait" || !camPos) { camPos = sp; camLook = sl; }
        else { const e = Math.min(1, (now - intro.at) / 5000), f = Math.min(1, dt * (1 + 1.8 * e * e)); camPos = lerp3(camPos, pos, f); camLook = lerp3(camLook, look, f); }
      } else {
        if (!camPos) { camPos = pos; camLook = look; }
        const f = focus ? Math.min(1, dt * 3) : Math.min(1, dt * 20);
        camPos = lerp3(camPos, pos, f);
        camLook = lerp3(camLook, look, f);
      }
      fit();
      camera.position.set(camPos.x, camPos.y, camPos.z);
      camera.lookAt(camLook.x, camLook.y, camLook.z);
      // kolon: kamera kolonun içindeyken (açılış) görünmez, dışarı çıktıkça belirir
      const camR = Math.hypot(camPos.x, camPos.z);
      const inner = smooth(R_IN + 0.2, R_IN + 1.8, camR);
      // slot penceresi
      const y0 = Math.floor(a / G);
      groups.forEach((g, i) => placeGroup(g, y0 + WIN_A + i));
      {
        // hayali fil: kameranın ~5.5 m önünde (zemin ancak ~2.6 m ötede kadraja girer), onunla eş zamanlı yürür. Fil bir adım noktasını geçince orada iz yavaşça belirir.
        // Açılışta zemin boştur; geri gidilirse filin önünde kalan izler silinir.
        const rp = phoneLayout ? R_OUT - PH.cam : R_CAM, stepA = 0.8 / rp, k0 = Math.floor(a / stepA) - 4;
        const kEl = Math.floor((a + 5.5 / rp) / stepA);                                    // filin son bastığı adım
        if (intro.phase !== "done" || kEl < stepStart) stepStart = kEl;                    // açılış bitene kadar iz yok; geri gidilince fil de döner
        const base = mats.print.opacity;
        prints.forEach((m, i) => {
          const k = k0 + i, left = (k & 1) === 1, ang = k * stepA, r = rp + (left ? 0.26 : -0.26);
          const laid = k > stepStart && k <= kEl;
          if (laid && !stepBorn.has(k)) stepBorn.set(k, now);
          if (!laid) stepBorn.delete(k);
          const f = laid ? Math.min(1, (now - stepBorn.get(k)) / 900) : 0;
          m.visible = f > 0.01; m.material.opacity = base * f * f * (3 - 2 * f);
          if (!m.visible) return;
          m.position.set(r * Math.sin(ang), 0.006, r * Math.cos(ang));
          m.rotation.y = ang - Math.PI / 2 + (left ? 0.07 : -0.07);                         // tırnaklar yürüme yönünde
          m.scale.x = left ? -1 : 1;
        });
        if (stepBorn.size > 200) for (const k of [...stepBorn.keys()]) if (k < k0 - 20) stepBorn.delete(k);
      }
      for (const m of innerMats) m.opacity = inner;
      for (const g of groups) {
        const s = g.i;
        s.art.material.opacity = s.label.material.opacity = s.dot.material.opacity = inner;
        s.lamp.material.opacity = 0.75 * inner; s.shadow.material.opacity = 0.6 * inner;
        s.root.visible = !!g.place.inner && inner > 0.01;
      }
      // görünmeyen videoları duraklat
      const yaw = Math.atan2(-(camLook.x - camPos.x), -(camLook.z - camPos.z));
      const cy = Math.cos(yaw), sy = Math.sin(yaw);
      const tanH = Math.tan(Math.atan(Math.tan((camera.fov / 2) * Math.PI / 180) * camera.aspect) + 0.35);
      const seen = (x, z) => { const X = x - camPos.x, Z = z - camPos.z, px2 = X * cy - Z * sy, pz = X * sy + Z * cy; return pz < -0.35 && Math.abs(px2) < -pz * tanH + 1.6; };
      const playing = new Set();
      for (const g of groups) if (g.vid && seen(g.wx, g.wz)) playing.add(g.vid);
      for (const { v } of vidCache.values()) {
        if (playing.has(v)) { if (v.paused) v.play().catch(() => {}); }
        else if (!v.paused) v.pause();
      }
      renderer.render(scene, camera);
      // salon başlığı: önünden geçilen salon
      const N = places.length;
      const cur = places[mod(Math.round((a + 0.25 * KG()) / G), N)];
      if (cur && cur.col !== curCol) { curCol = cur.col; setCaption(CATEGORIES[cur.col]); queueRoomCard(cur.col); }
      const io = $("#introOverlay");
      // karşılama yazısı: inişte belirir, 4 sn sonra ya da yürümeye başlayınca kaybolur
      if (intro.phase === "done" && landAt == null) landAt = now;
      if (io) {
        let f2 = 0;
        if (landAt != null) { const tt = now - landAt; f2 = Math.min(1, tt / 600) * Math.max(0, Math.min(1, 1 - (tt - 4000) / 900)); if (walk.moved > landAt) f2 = Math.min(f2, Math.max(0, 1 - (now - walk.moved) / 400)); }
        if (ioDone) f2 = 0; else if (landAt != null && now - landAt > 700 && f2 < 0.02) ioDone = true;
        io.style.opacity = f2.toFixed(3); io.style.visibility = f2 < 0.02 ? "hidden" : "";
      }
      loop();
    }
    let curCol = -1, landAt = null, ioDone = false;

    // ---- kategori tabelası: yeni bir kategoriye geçince açılış penceresi gibi birkaç saniye görünür.
    // Hızla birkaç kategoriden geçerken her biri yanıp sönmesin diye, kategori 0.7 sn değişmeden kalınca açılır.
    let rcQueue = 0, rcHide = 0;
    const escH = (x) => String(x ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
    function queueRoomCard(ci) {
      clearTimeout(rcQueue);
      if (!ioDone) return;                                        // açılış penceresi görünürken gösterme
      rcQueue = setTimeout(() => { if (curCol === ci && view.classList.contains("on")) showRoomCard(ci); }, 700);
    }
    function showRoomCard(ci) {
      const cat = CATEGORIES[ci], el = $("#roomCard"); if (!cat || !el) return;
      const items = itemsFor(cat.id), sold = items.filter((p) => p.soldOut).length;
      const shown = CATEGORIES.filter((c) => itemsFor(c.id).length), idx = shown.indexOf(cat) + 1;
      const desc = lang === "en" ? cat.den || cat.dtr : cat.dtr;
      el.style.setProperty("--cat", cat.color);
      el.innerHTML = `<div class="eyebrow">${escH(t("cap.room"))} · ${idx} / ${shown.length}</div><h2>${escH(cat[lang])}</h2>${desc ? `<p>${escH(desc)}</p>` : ""}` +
        `<div class="rc-foot"><span class="count">${escH(t("introCount")(items.length, sold))}</span><button type="button" class="linkish rc-go">${escH(t("sergi.enter"))} →</button></div>`;
      el.querySelector(".rc-go").onclick = () => go({ mode: "liste", cat: cat.id });
      el.classList.add("on"); el.setAttribute("aria-hidden", "false");
      clearTimeout(rcHide); rcHide = setTimeout(hideRoomCard, 4800);
    }
    function hideRoomCard() { const el = $("#roomCard"); if (el) { el.classList.remove("on"); el.setAttribute("aria-hidden", "true"); } }
    function loop() { if (!raf) raf = requestAnimationFrame(frame); }

    function setCaption(cat) {
      const cap = $("#caption");
      cap.classList.add("swap");
      setTimeout(() => {
        $("#capEyebrow").textContent = t("sergi.walking");
        $("#salonTitle").textContent = cat[lang];
        $("#progBar").style.width = "100%";
        $("#capPrice").textContent = "";
        $("#enterList").textContent = t("cap.enterRoom") + " →";
        $("#enterList").onclick = () => go({ mode: "liste", cat: cat.id });
        $("#progNum").textContent = `${itemsFor(cat.id).length} ${t("cap.pieces")}`;
        cap.classList.remove("swap");
      }, 160);
      // üstteki salon çipini de işaretle (adres değişmeden)
      markChip(cat.id);
    }

    // bir salona yürü: o salonun panosunun biraz gerisine
    function gotoRoom(id) {
      if (!places.length) return;
      if (id === "tumu") return;
      const ci = CATEGORIES.findIndex((c) => c.id === id);
      const N = places.length, cur = Math.round(walk.target / G);
      let best = null;
      for (let k = cur - N; k <= cur + N; k++) { const pl = places[mod(k, N)]; if (pl.col === ci && pl.outer.kind === "plaque" && (best == null || Math.abs(k - cur) < Math.abs(best - cur))) best = k; }
      if (best != null) { walk.target = best * G - 0.3 * KG(); walk.moved = performance.now(); if (intro.phase !== "done") { intro.phase = "done"; } }
    }
    // oklar: her basışta bir önceki / sonraki ürün (salon panosu, video ve logo duvarı atlanır).
    // Telefonda ürün ekranın ortasına (bakılan noktaya), masaüstünde sağ duvarda öne gelir.
    function stepPiece(dir) {
      const N = places.length; if (!N) return;
      const off = phoneLayout ? PH.ahead / R_OUT : 0.3 * KG();
      const isPiece = (pl) => pl.outer.kind === "print" || (!phoneLayout && !!pl.inner);
      let r = Math.round((walk.target + off) / G);
      for (let i = 0; i < N; i++) { r += dir; if (isPiece(places[mod(r, N)])) break; }
      walk.target = r * G - off; walk.moved = performance.now();
      if (intro.phase !== "done") intro.phase = "done";
      loop();
    }

    // ekrandaki bir noktada hangi eser var
    const v2 = new THREE.Vector2();
    function pick(clientX, clientY) {
      if (!renderer) return null;
      const r = renderer.domElement.getBoundingClientRect();
      if (clientX < r.left || clientX > r.right || clientY < r.top || clientY > r.bottom) return null;
      v2.set(((clientX - r.left) / r.width) * 2 - 1, -(((clientY - r.top) / r.height) * 2 - 1));
      ray.setFromCamera(v2, camera);
      const vis = hitList.filter((m) => m.parent.visible && m.visible);
      const hit = ray.intersectObjects(vis, false)[0];
      return hit ? hit.object : null;
    }

    // ---- etkileşim (orijinaldeki oranlarla)
    view.addEventListener("wheel", (e) => {
      e.preventDefault();
      const d = e.deltaMode === 1 ? (e.deltaY + e.deltaX) * 16 : e.deltaY + e.deltaX;
      // yön (kullanıcı isteği): tekerlek ve parmakla kaydırma Shutabug'ın tersine çalışır
      walk.target -= 9e-4 * KG() * Math.max(-120, Math.min(120, d)); walk.moved = performance.now(); loop();
    }, { passive: false });
    let drag = null, dragged = false;
    view.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button, a")) return;
      drag = { id: e.pointerId, t: e.timeStamp, v: 0, x: e.clientX, y: e.clientY }; dragged = false;
    });
    view.addEventListener("pointermove", (e) => {
      const r = view.getBoundingClientRect();
      if (e.pointerType === "mouse") { ptr.x = ((e.clientX - r.left) / r.width) * 2 - 1; ptr.y = -(((e.clientY - r.top) / r.height) * 2 - 1); }
      if (!drag || drag.id !== e.pointerId) {
        if (e.pointerType === "mouse" && !e.buttons) { const m = pick(e.clientX, e.clientY); view.classList.toggle("over-art", !!(m && (m.userData.id || m.userData.kind === "plaque"))); }
        return;
      }
      const nx = e.clientX - drag.x, ny = e.clientY - drag.y, l = Math.abs(nx) >= Math.abs(ny) ? nx : ny;
      if (Math.abs(l) > 3) { dragged = true; view.classList.add("dragging"); walk.moved = performance.now(); }
      walk.target += 0.0022 * KG() * l;
      const dtm = Math.max(1, e.timeStamp - drag.t); drag.v = 0.6 * drag.v + (l / dtm) * 0.4;
      drag.t = e.timeStamp; drag.x = e.clientX; drag.y = e.clientY;
    });
    const endDrag = (e) => {
      if (!drag || drag.id !== e.pointerId) return;
      const d = drag; drag = null; view.classList.remove("dragging");
      if (dragged && !(e.timeStamp - d.t > 80)) { walk.target += 220 * Math.max(-3, Math.min(3, d.v)) * 0.0022 * KG(); walk.moved = performance.now(); }
    };
    view.addEventListener("pointerup", endDrag);
    view.addEventListener("pointercancel", endDrag);
    view.addEventListener("pointerleave", () => { ptr.x = 0; ptr.y = 0; view.classList.remove("over-art"); });
    view.addEventListener("click", (e) => {
      if (dragged) return;
      if (e.target.closest("button, a")) return;
      const m = pick(e.clientX, e.clientY);
      if (!m) { focus = null; return; }
      const u = m.userData, g = u.g;
      if (u.kind === "plaque" && !u.inner) return go({ mode: "liste", cat: u.cat });
      if (u.kind === "logo") return;
      // ilk dokunuş: yakından bak · ikinci dokunuş: aç
      if (focus && focus.mesh === m && focus.slot === g.slot) { if (u.id) go({ pid: u.id }); return; }
      const inner = !!u.inner, o = g.slot * G + (inner ? 0.04 : 0);
      const r = inner ? R_IN : R_OUT, nx = inner ? Math.sin(o) : -Math.sin(o), nz = inner ? Math.cos(o) : -Math.cos(o);
      focus = { mesh: m, slot: g.slot, id: u.id, x: r * Math.sin(o), y: Y_ART, z: r * Math.cos(o), nx, nz, at: performance.now() };
      walk.moved = 0;
      walk.target = walk.at;                       // yürüyüşü durdur: duvar bölümü yerinde kalsın
    });
    addEventListener("keydown", (e) => {
      if (!view.classList.contains("on") || state.pid) return;
      if (e.key === "Escape") focus = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === "ArrowUp") { walk.target += 2 * G; walk.moved = performance.now(); }
      if (e.key === "ArrowLeft") { walk.target -= 2 * G; walk.moved = performance.now(); }
    });
    $("#prevBtn").onclick = () => stepPiece(-1);
    $("#nextBtn").onclick = () => stepPiece(1);
    addEventListener("resize", () => {
      const hint = document.querySelector("#viewSergi .hint");
      if (hint) hint.textContent = isPhone() ? t("sergi.hintTouch") : t("sergi.hint");
      fit(); loop();
    });
    // sekme arka plana geçince videolar dursun
    document.addEventListener("visibilitychange", () => { if (document.hidden) for (const { v } of vidCache.values()) v.pause(); });

    return {
      build: () => { if (built !== lang || !renderer) build(); fit(); gotoRoom(state.cat); loop(); if (CATEGORIES[curCol]) setTimeout(() => markChip(CATEGORIES[curCol].id), 0); },
      loop,
      isCentered: (id) => !!(focus && focus.id === id),
      // imleç etiketi için: bu noktadaki ürün
      applyTheme,
      hitId: (x, y) => { const m = view.classList.contains("on") ? pick(x, y) : null; return m && m.userData.id ? m.userData.id : null; },
      refresh: loop,
    };
  })();

  // ---------- 2) İP: kurutma ipi ----------
  const Line = (() => {
    const view = $("#viewIp"), line = $("#line"), sheetsEl = $("#sheets"), rope = $("#rope"), path = $("#ropePath");
    let list = [], els = [], s = 0, target = 0, raf = 0, sw = 220, gap = 280, snapT = 0;

    function build(items) {
      list = items;
      $("#ipTitle").textContent = catName(state.cat);
      sheetsEl.innerHTML = list.map((p, i) => `<div class="sheet ${p.soldOut ? "sold" : ""}" data-i="${i}"><span class="pin l"></span><span class="pin r"></span><div class="cloth" style="animation-delay:${(-i * 0.7) % 5}s"><img data-src="${p.img}" alt="${name(p)}" draggable="false"/></div></div>`).join("");
      els = [...sheetsEl.children];
      $("#ipTotal").textContent = String(list.length).padStart(2, "0");
      s = target = 0;
      layout(); loop();
    }

    function layout() {
      const w = line.clientWidth, h = line.clientHeight;
      sw = Math.round(Math.max(130, Math.min(w * 0.2, h * 0.62, 300)));
      gap = sw + Math.max(36, sw * 0.28);
      view.style.setProperty("--sw", sw + "px");
      rope.setAttribute("viewBox", `0 0 ${w} ${h}`);
      const sag = Math.min(70, w * 0.05);
      path.setAttribute("d", `M -60 18 Q ${w / 2} ${18 + sag * 2} ${w + 60} 18`);
      line._sag = sag; line._w = w;
    }

    const ropeY = (x) => { const w = line._w, tt = (x + 60) / (w + 120); return 18 + line._sag * 4 * tt * (1 - tt); };
    const ropeSlope = (x) => { const w = line._w; return (line._sag * 4 * (1 - 2 * ((x + 60) / (w + 120)))) / (w + 120); };

    function frame() {
      raf = 0;
      if (!view.classList.contains("on")) return;
      const d = target - s; s = Math.abs(d) < 0.3 ? target : s + d * 0.14;
      const w = line._w, cx = w / 2;
      let ci = Math.round(s / gap);
      els.forEach((el, i) => {
        const x = cx + i * gap - s;
        if (x < -sw * 1.2 || x > w + sw * 1.2) { el.style.visibility = "hidden"; return; }
        el.style.visibility = "";
        const dist = Math.min(1, Math.abs(x - cx) / (gap * 1.6));
        const sc = 1.12 - dist * 0.28;
        const ang = Math.atan(ropeSlope(x)) * (180 / Math.PI);
        el.style.transform = `translate(${x - sw / 2}px, ${ropeY(x) - 2}px) rotate(${ang}deg) scale(${sc})`;
        el.style.zIndex = 100 - Math.round(dist * 50);
        el.style.opacity = (1 - dist * 0.35).toFixed(2);
        el.classList.toggle("center", dist < 0.15);
        const img = el.querySelector("img"); if (!img.src) img.src = img.dataset.src;
      });
      ci = Math.max(0, Math.min(list.length - 1, ci));
      const p = list[ci];
      if (p) {
        $("#ipName").textContent = name(p);
        $("#ipPrice").innerHTML = p.soldOut ? `<span class="dot"></span>${t("sold")}` : fmt(p.price);
        $("#ipIdx").textContent = String(ci + 1).padStart(2, "0");
        $("#ipOpen").onclick = () => go({ pid: p.id });
        markChip(p.cat);
        $("#ipOpen").textContent = t("ip.open") + " →";
      }
      if (s !== target) loop();
    }
    function loop() { if (!raf) raf = requestAnimationFrame(frame); }
    const clampS = (v) => Math.max(0, Math.min((list.length - 1) * gap, v));
    const snap = () => { target = clampS(Math.round(target / gap) * gap); loop(); };

    view.addEventListener("wheel", (e) => {
      e.preventDefault();
      target = clampS(target + (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * 0.9);
      clearTimeout(snapT); snapT = setTimeout(snap, 160); loop();
    }, { passive: false });
    let down = null, moved = 0, lastX = 0;
    view.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button, a")) return;
      down = lastX = e.clientX; moved = 0; view.setPointerCapture(e.pointerId);
    });
    view.addEventListener("pointermove", (e) => {
      if (down == null) return;
      const dx = e.clientX - lastX; lastX = e.clientX; moved += Math.abs(dx);
      if (moved > 4) view.classList.add("dragging");
      target = clampS(target - dx * 1.3); s = target; loop();
    });
    view.addEventListener("pointerup", (e) => {
      if (down == null) return; down = null; view.classList.remove("dragging");
      if (moved <= 4) {
        const hit = document.elementFromPoint(e.clientX, e.clientY);
        const sh = hit && hit.closest(".sheet");
        if (sh) {
          const i = +sh.dataset.i;
          if (Math.round(s / gap) === i) go({ pid: list[i].id });
          else { target = i * gap; loop(); }
        }
        return;
      }
      snap();
    });
    addEventListener("keydown", (e) => {
      if (!view.classList.contains("on") || state.pid) return;
      if (e.key === "ArrowRight") { target = clampS(Math.round(target / gap + 1) * gap); loop(); }
      if (e.key === "ArrowLeft") { target = clampS(Math.round(target / gap - 1) * gap); loop(); }
    });
    $("#ipAll").onclick = () => go({ cat: "tumu" });
    addEventListener("resize", () => { if (list.length) { const i = Math.round(s / gap); layout(); s = target = i * gap; loop(); } });
    return { build, loop };
  })();

  // ---------- 3) LİSTE ----------
  let hideSold = store.get("dq.hideSold", false);
  $("#hideSold").checked = hideSold;
  $("#hideSold").onchange = (e) => { hideSold = e.target.checked; store.set("dq.hideSold", hideSold); renderList(); };
  function renderList() {
    $("#listTitle").innerHTML = `${catName(state.cat)}<span class="count">${itemsFor(state.cat).length} ${t("cap.pieces")}</span>`;
    const list = itemsFor(state.cat).filter((p) => !(hideSold && p.soldOut));
    $("#grid").innerHTML = list.map((p) => `
      <article class="card ${p.soldOut ? "sold" : ""}" data-id="${p.id}" data-cat="${p.cat}">
        <div class="ph" data-label="No. ${p.no} — ${t("list.view")} →"><img src="${p.img}" alt="${name(p)}" loading="lazy" />${p.soldOut ? `<span class="sold-tag"><span class="dot"></span>${t("sold")}</span>` : ""}</div>
        <div class="meta"><span>${name(p)}</span><span class="mono">${p.soldOut ? "—" : fmt(p.price)}</span></div>
        <div class="no">No. ${p.no}</div>
      </article>`).join("");
    requestAnimationFrame(listChip);
  }
  $("#grid").addEventListener("click", (e) => { const c = e.target.closest(".card"); if (c) go({ pid: c.dataset.id }); });
  // listede kaydırdıkça: kategori çubuğunun hemen altında görünen ilk ürünün kategorisi seçili olur
  let listRaf = 0;
  function listChip() {
    listRaf = 0;
    if (!$("#viewListe").classList.contains("on")) return;
    const sb = document.querySelector(".subbar"), top = sb ? sb.getBoundingClientRect().bottom + 8 : 0;
    const cards = $("#grid").children;
    for (const c of cards) { const r = c.getBoundingClientRect(); if (r.bottom > top + r.height * 0.35) { markChip(c.dataset.cat); break; } }
  }
  $("#viewListe").addEventListener("scroll", () => { if (!listRaf) listRaf = requestAnimationFrame(listChip); }, { passive: true });

  // ---------- Detay ----------
  function openDetail(id) {
    const p = byId[id];
    const ov = $("#detail");
    $("#dImg").src = p.img; // önce orta boy, sonra büyük
    const big = new Image(); big.onload = () => { if (state.pid === id) $("#dImg").src = p.imgL; }; big.src = p.imgL;
    $("#dImg").alt = name(p);
    $("#dNo").textContent = `No. ${p.no} · ${CATEGORIES.find((c) => c.id === p.cat)[lang]}`;
    $("#dTitle").textContent = name(p);
    $("#dPrice").innerHTML = p.soldOut ? `<span class="dot"></span>${t("sold")}` : fmt(p.price);
    $("#dText").textContent = (lang === "tr" && p.desc) ? p.desc : t("d.text");   // panelde açıklama girildiyse o gösterilir
    $("#dFacts").innerHTML = [
      [t("f.no"), p.no], [t("f.salon"), CATEGORIES.find((c) => c.id === p.cat)[lang]],
      [t("f.origin"), t("f.originV")], [t("f.tech"), t("f.techV")], [t("f.state"), p.soldOut ? t("f.sold") : t("f.avail")],
    ].map(([a, b]) => `<li><span>${a}</span><span>${b}</span></li>`).join("");
    const add = $("#dAdd");
    const inCart = cart.includes(id);
    add.disabled = p.soldOut;
    add.textContent = p.soldOut ? t("d.sold") : inCart ? t("d.added") : t("d.add");
    add.onclick = () => { if (!cart.includes(id)) { cart.push(id); saveCart(); bumpCart(); } add.textContent = t("d.added"); openCart(); };
    $("#dShopier").href = p.shopier;
    const list = itemsFor(state.cat), i = list.findIndex((x) => x.id === id);
    $("#dPrev").onclick = () => go({ pid: list[(i - 1 + list.length) % list.length].id }, true);
    $("#dNext").onclick = () => go({ pid: list[(i + 1) % list.length].id }, true);
    $(".d-media").classList.remove("zoom");
    ov.hidden = false;
  }
  function closeDetail(silent) {
    $("#detail").hidden = true;
    if (!silent && state.pid) go({ pid: null });
  }
  $(".d-media").addEventListener("click", (e) => {
    const m = e.currentTarget; m.classList.toggle("zoom");
    const r = m.getBoundingClientRect();
    m.querySelector("img").style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
  });
  $(".d-media").addEventListener("mousemove", (e) => {
    const m = e.currentTarget; if (!m.classList.contains("zoom")) return;
    const r = m.getBoundingClientRect();
    m.querySelector("img").style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
  });
  document.querySelectorAll(".overlay").forEach((ov) => ov.addEventListener("click", (e) => {
    if (e.target === ov || e.target.closest("[data-close]")) { if (ov.id === "detail") closeDetail(); else ov.hidden = true; }
  }));
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!$("#cart").hidden) return closeCart();
    if (!$("#story").hidden) return ($("#story").hidden = true);
    if (state.pid) closeDetail();
  });

  // ---------- Sepet ----------
  function saveCart() { store.set("dq.cart", cart); renderCart(); }
  function bumpCart() { const b = $("#cartBtn"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); }
  // Ödeme Shopier'de alınır. Siteden Shopier sepetine doğrudan ürün eklenemiyor (yalnızca Shopier'in kendi sayfası
  // ekleyebiliyor); bu yüzden: tek parça → parçanın Shopier sayfası ("Hemen al"); birden çok parça → her parçayı açıp
  // "Sepete ekle", sonra Shopier sepetinde tek ödeme. Her durumda Instagram DM ile sipariş de var.
  const SHOPIER_BASKET = "https://www.shopier.com/s/basket/duqhann";
  let payMode = false;
  const opened = new Set();
  function renderCart() {
    cart = cart.filter((id) => byId[id] && !byId[id].soldOut);
    if (!cart.length) payMode = false;
    $("#cartCount").textContent = cart.length;
    const ul = $("#cartItems");
    const steps = payMode ? `<li class="pay-step">${t("cart.step1")}</li>` : "";
    ul.innerHTML = cart.length
      ? steps + cart.map((id) => { const p = byId[id];
          const act = payMode
            ? `<a class="pay-open${opened.has(id) ? " done" : ""}" data-open="${id}" href="${p.shopier}" target="_blank" rel="noopener">${opened.has(id) ? t("cart.opened") : t("cart.open")}</a>`
            : `<button type="button" class="rm" data-rm="${id}">${t("cart.remove")}</button>`;
          return `<li><img src="${p.img}" alt=""/><div>${name(p)}<br>${act}</div><span class="mono">${fmt(p.price)}</span></li>`; }).join("")
      : `<li class="empty">${t("cart.empty")}</li>`;
    $("#cartTotal").textContent = fmt(cart.reduce((a, id) => a + byId[id].price, 0));
    const btn = $("#checkoutBtn"), go = $("#basketLink");
    btn.disabled = !cart.length;
    btn.hidden = payMode; go.hidden = !payMode;
    go.href = SHOPIER_BASKET; go.textContent = t("cart.basket");
    $("#payStep2").hidden = !payMode; $("#payStep2").textContent = t("cart.step2");
    $("#payBack").hidden = !payMode; $("#payBack").textContent = t("cart.back");
    $("#paySecure").textContent = t("cart.secure");
    $("#payAlt").hidden = !cart.length;
    $("#dmLink").textContent = t("cart.dm");
    $("#copyList").textContent = t("cart.copy");
    $("#checkoutNote").hidden = true;
  }
  function openCart() { renderCart(); $("#cart").hidden = false; $("#scrim").hidden = false; }
  function closeCart() { $("#cart").hidden = true; $("#scrim").hidden = true; }
  $("#cartBtn").onclick = openCart;
  $("#scrim").onclick = () => { closeCart(); if (typeof closeMenu === "function") closeMenu(); };
  document.querySelector("[data-close-cart]").onclick = closeCart;
  $("#cartItems").addEventListener("click", (e) => {
    const b = e.target.closest("[data-rm]");
    if (b) { cart = cart.filter((x) => x !== b.dataset.rm); saveCart(); if (state.pid) openDetail(state.pid); return; }
    const o = e.target.closest("[data-open]");
    if (o) { opened.add(o.dataset.open); setTimeout(renderCart, 0); }       // bağlantı yeni sekmede açılır, işaret sonra konur
  });
  $("#checkoutBtn").onclick = () => {
    if (!cart.length) return;
    if (cart.length === 1) {                                             // tek parça: doğrudan Shopier sayfası
      window.open(byId[cart[0]].shopier, "_blank", "noopener");
      const n = $("#checkoutNote"); n.textContent = t("cart.single"); n.hidden = false;
      return;
    }
    payMode = true; renderCart();
  };
  $("#payBack").onclick = () => { payMode = false; renderCart(); };
  $("#copyList").onclick = async () => {
    const lines = cart.map((id) => { const p = byId[id]; return `- No. ${p.no} · ${name(p)} · ${fmt(p.price)}`; });
    const text = `${t("cart.msg")}\n${lines.join("\n")}\n${t("cart.total")}: ${fmt(cart.reduce((a, id) => a + byId[id].price, 0))}`;
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch {
      const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select();
      try { ok = document.execCommand("copy"); } catch {} ta.remove();
    }
    if (ok) { const b = $("#copyList"); b.textContent = t("cart.copied"); setTimeout(() => (b.textContent = t("cart.copy")), 1800); }
  };

  // Hikâye video şeridi: tekerlek ve sürükleme ile yana kaydırma (çubuk gizli)
  (() => {
    const strip = $("#storyMedia");
    strip.addEventListener("wheel", (e) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      const max = strip.scrollWidth - strip.clientWidth;
      if (max <= 0) return;
      const next = Math.max(0, Math.min(max, strip.scrollLeft + e.deltaY));
      if (next !== strip.scrollLeft) { e.preventDefault(); strip.scrollLeft = next; }
    }, { passive: false });
    let x0 = null, s0 = 0;
    strip.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") return; x0 = e.clientX; s0 = strip.scrollLeft; strip.setPointerCapture(e.pointerId); });
    strip.addEventListener("pointermove", (e) => { if (x0 == null) return; strip.classList.add("dragging"); strip.scrollLeft = s0 - (e.clientX - x0); });
    const end = () => { x0 = null; strip.classList.remove("dragging"); };
    strip.addEventListener("pointerup", end); strip.addEventListener("pointercancel", end);
  })();

  // ---------- Hikâye / dil ----------
  function openStory() {
    const box = $("#storyMedia");
    const list = typeof MEDIA !== "undefined" ? MEDIA : [];
    box.hidden = !list.length;
    if (list.length && !box.childElementCount) {
      box.innerHTML = list.map((m) => m.type === "video"
        ? `<video src="${m.src}" ${m.poster ? `poster="${m.poster}"` : ""} muted loop playsinline autoplay class="${m.orient || "dikey"}"></video>`
        : `<img src="${m.src}" alt="" loading="lazy" class="${m.orient || "dikey"}"/>`).join("");
    }
    $("#story").hidden = false;
  }
  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-lang]").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
    document.title = lang === "tr" ? "duqhann — Kusursuz değil, benzersiz" : "duqhann — Not flawless, one of a kind";
    lastView = ""; render(); renderCart();
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
    renderMenu();
  }
  document.querySelectorAll("[data-lang]").forEach((b) => b.onclick = () => { lang = b.dataset.lang; store.set("dq.lang", lang); applyLang(); });

  // ---------- Gece modu: seçim cihazda saklanır (sayfa açılmadan index.html'deki küçük kod uygular) ----------
  function setTheme(th) {
    const root = document.documentElement;
    if (th === "dark") root.dataset.theme = "dark"; else delete root.dataset.theme;
    const dark = th === "dark";
    const mc = document.querySelector('meta[name="theme-color"]'); if (mc) mc.content = dark ? "#1B1714" : "#F3EADB";
    Gallery.applyTheme();
  }
  const toggleTheme = () => { const th = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; store.set("dq.theme", th); setTheme(th); };

  // ---------- Menü: bilgisayarda yandan, telefonda tam ekran (Shutabug'daki gibi) ----------
  const DM = "https://ig.me/m/duqhann";
  // simgeler: ince çizgi, mürekkep rengi
  const ICON = {
    sergi: '<svg viewBox="0 0 48 32" aria-hidden="true"><path d="M3 27c6-14 36-14 42 0" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M3 6c6 10 36 10 42 0" fill="none" stroke="currentColor" stroke-width="1.3"/><rect x="9" y="11" width="5" height="7" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="21.5" y="13" width="5" height="7" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="34" y="11" width="5" height="7" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>',
    ip: '<svg viewBox="0 0 48 32" aria-hidden="true"><path d="M2 6c14 5 30 5 44 0" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M9 8.2v15l3-2 3 2v-14.3M27 9.2v17l3-2 3 2V8.8" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>',
    liste: '<svg viewBox="0 0 48 32" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.2"><rect x="9" y="4" width="8" height="10"/><rect x="20" y="4" width="8" height="10"/><rect x="31" y="4" width="8" height="10"/><rect x="9" y="18" width="8" height="10"/><rect x="20" y="18" width="8" height="10"/><rect x="31" y="18" width="8" height="10"/></g></svg>',
    story: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="4" width="14" height="10" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M8 7.5h8M8 10.5h5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M12 14v6M9 20h6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
    ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor"/></svg>',
    shop: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5 5.5 4.5h13L20 9.5 M4 9.5c0 1.4 1.1 2.5 2.5 2.5S9 10.9 9 9.5c0 1.4 1.1 2.5 2.5 2.5h1c1.4 0 2.5-1.1 2.5-2.5 0 1.4 1.1 2.5 2.5 2.5S20 10.9 20 9.5 M5.5 12v7.5h13V12 M10 19.5v-4.5h4v4.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/></svg>',
    help: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4 4v-4h0A2 2 0 0 1 4 14z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>',
  };
  function renderMenu() {
    const storyOpen = !!document.querySelector("#story:not([hidden])");
    // 1 · Gez: üç görünüm, küçük çizim simgeli kartlar
    const views = ["sergi", "ip", "liste"].map((m) =>
      `<a class="menu-view" href="#/${m}/${state.cat}" data-menu-go="${m}"${state.mode === m && !storyOpen ? ' aria-current="page"' : ""}>${ICON[m]}<b>${t("mode." + m)}</b><span>${t("view." + m + "D")}</span></a>`).join("");
    // 2 · Salonlar: iki sütun, ürün sayılarıyla
    const rooms = [{ id: "tumu", n: PRODUCTS.length }, ...CATEGORIES.map((c) => ({ id: c.id, n: itemsFor(c.id).length }))].filter((r) => r.n)
      .map((r) => `<li><a href="#/${state.mode}/${r.id}" data-menu-room="${r.id}"${state.cat === r.id ? ' aria-current="true"' : ""}><span>${catName(r.id)}</span><span class="mono">${r.n}</span></a></li>`).join("");
    // 3 · duqhann: hikâye, Instagram, Shopier · 4 · Yardım: Instagram DM
    const row = (icon, title, desc, attrs) => `<li><a class="menu-row" ${attrs}><i>${ICON[icon]}</i><span><b>${title}</b><small>${desc}</small></span></a></li>`;
    const brand =
      row("story", t("nav.story"), t("brand.storyD"), 'href="#" data-menu-story') +
      row("ig", "Instagram", t("brand.igD"), 'href="https://www.instagram.com/duqhann/" target="_blank" rel="noopener"') +
      row("shop", t("brand.shopier"), t("brand.shopierD"), 'href="https://www.shopier.com/duqhann" target="_blank" rel="noopener"');
    const help = [["help.order", "help.orderD"], ["help.return", "help.returnD"], ["help.piece", "help.pieceD"]]
      .map(([a, b]) => row("help", t(a), t(b), `href="${DM}" target="_blank" rel="noopener"`)).join("");
    $("#menuBody").innerHTML = `
      <section class="menu-sec menu-sec-first"><div class="eyebrow">${t("menu.browse")}</div><p class="menu-intro">${t("menu.browseIntro")}</p><nav class="menu-views" aria-label="${t("menu.browse")}">${views}</nav></section>
      <section class="menu-sec"><div class="eyebrow">${t("menu.rooms")}</div><ul class="menu-rooms">${rooms}</ul></section>
      <section class="menu-sec"><div class="eyebrow">${t("menu.brand")}</div><ul class="menu-rows">${brand}</ul></section>
      <section class="menu-sec"><div class="eyebrow">${t("menu.help")}</div><p class="menu-intro">${t("menu.helpIntro")}</p><ul class="menu-rows">${help}</ul></section>`;
    const dark = document.documentElement.dataset.theme === "dark";
    const mt = $("#menuTheme"), ml = dark ? t("theme.day") : t("theme.night");      // simge: gündüz ay, gece güneş
    mt.setAttribute("aria-pressed", String(dark)); mt.setAttribute("aria-label", ml); mt.title = ml;
    const mb = $("#menuBtn"); mb.setAttribute("aria-label", t("menu.open")); mb.title = t("menu.open");
    document.querySelector("[data-close-menu]").setAttribute("aria-label", t("menu.close"));
  }
  let menuReturn = null;
  function openMenu() {
    renderMenu(); closeCart();
    $("#menu").hidden = false; $("#scrim").hidden = false; $("#menuBtn").setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-open");
    menuReturn = document.activeElement; setTimeout(() => document.querySelector("[data-close-menu]").focus(), 0);
  }
  function closeMenu() {
    if ($("#menu").hidden) return;
    $("#menu").hidden = true; $("#scrim").hidden = true; $("#menuBtn").setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
    if (menuReturn && menuReturn.focus) menuReturn.focus();
  }
  $("#menuBtn").onclick = () => ($("#menu").hidden ? openMenu() : closeMenu());
  document.querySelector("[data-close-menu]").onclick = closeMenu;
  $("#menuTheme").onclick = () => { toggleTheme(); renderMenu(); };
  $("#menu").addEventListener("click", (e) => {
    const g = e.target.closest("[data-menu-go]"), r = e.target.closest("[data-menu-room]"), st = e.target.closest("[data-menu-story]"), b = e.target.closest(".menu-head .brand");
    if (g) { e.preventDefault(); closeMenu(); go({ mode: g.dataset.menuGo, pid: null }); }
    else if (r) { e.preventDefault(); closeMenu(); go({ cat: r.dataset.menuRoom, pid: null }); }
    else if (st) { e.preventDefault(); closeMenu(); openStory(); }
    else if (b) { closeMenu(); }
    else if (e.target.closest(".menu-row[target]")) closeMenu();
  });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("#menu").hidden) { e.stopPropagation(); closeMenu(); } }, true);
  addEventListener("hashchange", () => { if (!$("#menu").hidden) renderMenu(); });

  // ---------- İmleç etiketi: normal imleç + yalnızca ürün üstünde küçük bir etiket ----------
  const Cursor = (() => {
    const el = $("#cursor"), label = $("#cursorLabel");
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return null;
    document.body.classList.add("cursor-tip");
    const hide = () => el.classList.remove("on");
    addEventListener("pointermove", (e) => {
      if (state.pid || e.buttons) return hide();
      const hit = document.elementFromPoint(e.clientX, e.clientY);
      let txt;
      if (hit && hit.tagName === "CANVAS" && hit.closest("#viewSergi.on")) {
        const id = Gallery.hitId(e.clientX, e.clientY);
        if (!id) return hide();
        txt = Gallery.isCentered(id) ? t("tip.open") : t("tip.closer");
      } else {
        const art = hit && hit.closest(".view-ip .sheet");
        if (!art || !art.closest(".view.on")) return hide();
        txt = art.classList.contains("center") ? t("tip.open") : t("tip.closer");
      }
      label.textContent = txt;
      el.style.transform = `translate(${e.clientX + 16}px, ${e.clientY + 20}px)`;
      el.classList.add("on");
    });
    addEventListener("pointerdown", hide);
    document.addEventListener("mouseleave", hide);
    addEventListener("wheel", hide, { passive: true });
    return el;
  })();

  // ---------- Açılış: kalıp baskısı (oturum başına bir kez) ----------
  (() => {
    const pr = $("#press");
    let seen = false;
    try { seen = sessionStorage.getItem("dq.press") === "1"; sessionStorage.setItem("dq.press", "1"); } catch {}
    if (seen || matchMedia("(prefers-reduced-motion: reduce)").matches) { pr.classList.add("gone"); return; }
    setTimeout(() => pr.classList.add("lift"), 1700);
    setTimeout(() => pr.classList.add("gone"), 2700);
    pr.addEventListener("click", () => pr.classList.add("lift"));
  })();

  // logo: ana sayfayı açılış animasyonuyla baştan açar (mühür baskısı + vitrine giriş). Sepet ve tema korunur.
  document.querySelectorAll(".brand").forEach((a) => a.addEventListener("click", (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;          // yeni sekmede açma vb. olduğu gibi kalsın
    e.preventDefault();
    try { sessionStorage.removeItem("dq.press"); } catch {}
    history.replaceState(null, "", location.pathname + location.search + "#/sergi/tumu");
    location.reload();
  }));

  addEventListener("hashchange", render);
  if (!location.hash) history.replaceState(null, "", "#/sergi/tumu");
  applyLang();
})();
