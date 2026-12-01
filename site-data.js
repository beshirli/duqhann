// duqhann — sitenin ürünleri yönetim panelindeki veritabanından (Supabase) okunur.
// Panelde eklenen, düzenlenen, "satıldı" ya da "gizli" yapılan ürün sitede hemen değişir.
// Veritabanına 3 sn içinde ulaşılamazsa site products.js'teki listeyle açılır.
// Uygulama (app.js) veriler hazır olunca yüklenir.
(() => {
  const URL_ = "https://nbtttmnwolsukwuviscp.supabase.co/rest/v1/";
  const KEY = "sb_publishable_lu25KJ66sLolqfed-ZLTJA_a47XQEuc";   // herkese açık anahtar: yalnızca ürünleri okuma izni
  const APP = "app.js?v=120";

  const start = () => { const s = document.createElement("script"); s.src = APP; document.body.appendChild(s); };
  const get = (q) => fetch(URL_ + q, { headers: { apikey: KEY } }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });
  const timeout = new Promise((_, no) => setTimeout(() => no(new Error("zaman aşımı")), 3000));

  Promise.race([Promise.all([get("categories?select=*&order=sort"), get("products?select=*&order=sort,no")]), timeout])
    .then(([cats, prods]) => {
      if (!Array.isArray(prods) || !prods.length) throw new Error("boş");
      // eski ürünler için Shopier'deki büyük fotoğraflar korunur (fotoğraf panelde değiştirilmediyse)
      const old = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
      const oldCat = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));
      const next = prods.map((d) => {
        const o = old[d.id], same = o && d.image_url === o.tex;
        return {
          id: d.id, no: String(d.no || 0).padStart(3, "0"),
          tr: d.title_tr, en: d.title_en || d.title_tr, desc: d.description_tr || "",
          price: +d.price, soldOut: d.status === "sold", cat: d.category_id,
          img: same ? o.img : d.image_url, imgL: same ? o.imgL : d.image_url, tex: d.image_url || (o && o.tex),
          shopier: d.shopier_url || "https://www.shopier.com/duqhann",
        };
      });
      const nextCats = cats.map((c) => ({ id: c.id, color: c.color, ink: c.ink, tr: c.name_tr, en: c.name_en,
        dtr: c.description_tr || (oldCat[c.id] || {}).dtr || "", den: c.description_en || (oldCat[c.id] || {}).den || "", test: (oldCat[c.id] || {}).test || /$^/ }));
      PRODUCTS.splice(0, PRODUCTS.length, ...next);
      if (nextCats.length) CATEGORIES.splice(0, CATEGORIES.length, ...nextCats);
    })
    .catch((e) => console.warn("duqhann: ürünler veritabanından alınamadı, yerel liste kullanılıyor —", e.message))
    .finally(start);
})();
