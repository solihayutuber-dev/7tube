// TubeLens sozlamalari
// Google API kalitini shu yerga yozsangiz, foydalanuvchilar kalit kiritmasdan ishlata oladi
// (Telegram Mini App uchun qulay). Bo'sh qolsa, dastur kalitni o'zi so'raydi.
// Muhim: Google Cloud Console'da kalitni "HTTP referrer" bo'yicha cheklab qo'ying.
window.APP_CONFIG = {
  API_KEY: "",
  // "Aloqa" tugmasidagi Telegram profil (@ belgisisiz)
  CONTACT_TELEGRAM: "uztim",
  // BeamNG.drive modlari reklama kartasi havolasi
  PROMO_URL: "https://t.me/bng_mod",

  // Avtomatik yangilanish: dastur joylashgan sayt manzili (GitHub Pages).
  // To'ldirilsa, exe har ochilganda eng yangi versiyani shu saytdan oladi.
  // Masalan: "https://LOGIN.github.io/tubelens/"
  APP_URL: "https://solihayutuber-dev.github.io/7tube/",
  // Yangilashni yuklash uchun GitHub ombori: "LOGIN/tubelens"
  GITHUB_REPO: "solihayutuber-dev/7tube",

  // Admin panel (Supabase): Project Settings → API dan oling. "anon public" kalit ochiq bo'lishi mumkin.
  SUPABASE_URL: "https://qzwkdidlomsxnpiaowri.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_CinJasjxmjmT4ho-CxZx_A_-QccNzB2",

  APP_VERSION: "1.1.0"
};
