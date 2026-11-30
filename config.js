/* =====================================================================
   CHARDIKALAH ENTERPRISES — SITE SETTINGS
   ---------------------------------------------------------------------
   This is the only file you normally need to edit.
   Change numbers, products, rates, or the address here, then save.
   ===================================================================== */

window.CK_CONFIG = {
  // WhatsApp number that RECEIVES orders. 10 digits, no +91, no spaces.
  // ⚠️ Check which of the three numbers on the sign has WhatsApp.
  whatsapp: "8264920432",

  // Numbers shown on the "Call" buttons (from the shop sign).
  phones: ["8264920432", "7814609392", "9041889392"],

  // Shown in the footer and used for the "Directions" button.
  // Easiest: open Google Maps, long-press the shop, Share → copy link and paste it here.
  mapsLink: "https://www.google.com/maps/search/?api=1&query=Chardikalah+Enterprises",
  address: {
    pa: "ਮਾਡਲ ਸਕੂਲ ਦੇ ਨੇੜੇ (ਪੂਰਾ ਪਤਾ ਇੱਥੇ ਲਿਖੋ)",
    en: "Near Model School (add full address here)"
  },
  hours: {
    pa: "ਰੋਜ਼ ਸਵੇਰੇ 5 ਤੋਂ ਰਾਤ 9 ਵਜੇ",
    en: "Daily, 5 am – 9 pm"
  },

  // Products. To hide one, set  show: false.
  // price: a number (₹ per unit) shows a rate and estimated total.
  //        null shows "Rate on call" — normal for wholesale, where rates are agreed per customer.
  // step:  how much the + / − buttons add. Customers can also type any amount.
  products: [
    { id: "milk",   emoji: "🥛", pa: "ਦੁੱਧ",       en: "Milk",           unit: "L",      step: 5, price: null, show: true },
    { id: "paneer", emoji: "🧀", pa: "ਪਨੀਰ",       en: "Paneer",         unit: "kg",     step: 1, price: null, show: true },
    { id: "dahi",   emoji: "🥣", pa: "ਦਹੀਂ",       en: "Dahi (curd)",    unit: "kg",     step: 1, price: null, show: true },
    { id: "lassi",  emoji: "🥤", pa: "ਲੱਸੀ",       en: "Lassi",          unit: "L",      step: 5, price: null, show: true },
    { id: "ghee",   emoji: "🍯", pa: "ਦੇਸੀ ਘਿਓ",   en: "Desi ghee",      unit: "kg",     step: 1, price: null, show: true },
    { id: "badam",  emoji: "🥛", pa: "ਮਿਲਕ ਬਦਾਮ",  en: "Milk badam",     unit: "bottle", step: 6, price: null, show: true },
    { id: "shake",  emoji: "💪", pa: "ਪ੍ਰੋਟੀਨ ਸ਼ੇਕ", en: "Protein shake",  unit: "bottle", step: 6, price: null, show: true }
  ]
};
