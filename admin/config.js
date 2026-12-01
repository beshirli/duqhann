// duqhann — Supabase bağlantısı.
// Bu anahtar "publishable" (herkese açık) anahtardır: sitede görünmesi güvenlidir; ziyaretçiye yalnızca
// ürünleri ve salonları okuma izni verir. Her şeyi değiştirme yetkisi yalnızca panele giriş yapan yöneticidedir
// (veritabanındaki erişim kuralları, supabase/schema.sql). Gizli (secret) anahtar ASLA buraya yazılmaz.
window.DQ_CONFIG = {
  supabaseUrl: "https://nbtttmnwolsukwuviscp.supabase.co",
  supabaseKey: "sb_publishable_lu25KJ66sLolqfed-ZLTJA_a47XQEuc",
};
