(function () {
  "use strict";
  var C = window.CK_CONFIG;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- Text (Punjabi first, English second) ---------- */
  var T = {
    pa: {
      brand: "ਚੜ੍ਹਦੀ ਕਲਾ",
      heroTitle: "ਸ਼ੁੱਧ ਦੁੱਧ, ਪਨੀਰ ਤੇ ਘਿਓ — ਥੋਕ ਵਿੱਚ",
      heroSub: "ਦੋਧੀਆਂ, ਡੇਅਰੀਆਂ, ਹਲਵਾਈਆਂ ਤੇ ਢਾਬਿਆਂ ਲਈ ਰੋਜ਼ਾਨਾ ਸਪਲਾਈ। ਹੇਠਾਂ ਆਰਡਰ ਭਰੋ, ਸਿੱਧਾ WhatsApp ਤੇ ਜਾਵੇਗਾ।",
      chip1: "✓ 100% ਸ਼ੁੱਧ", chip2: "✓ ਰੋਜ਼ ਤਾਜ਼ਾ", chip3: "✓ ਥੋਕ ਰੇਟ", chip4: "✓ ਵਿਆਹ-ਪਾਰਟੀ ਬੁਕਿੰਗ",
      call: "ਫ਼ੋਨ", map: "ਰਾਹ",
      repeatTitle: "ਪਿਛਲਾ ਆਰਡਰ", repeatBtn: "🔁 ਦੁਬਾਰਾ",
      tabDaily: "🥛 ਰੋਜ਼ਾਨਾ / ਥੋਕ ਆਰਡਰ", tabEvent: "🎉 ਵਿਆਹ-ਪਾਰਟੀ ਬੁਕਿੰਗ",
      s1: "ਕੀ ਚਾਹੀਦਾ?", s2: "ਕਦੋਂ ਤੇ ਕਿਵੇਂ?", s3: "ਤੁਹਾਡੀ ਜਾਣਕਾਰੀ", s4: "ਭੁਗਤਾਨ ਤੇ ਨੋਟ",
      rateOnCall: "ਰੇਟ ਫ਼ੋਨ ਤੇ", perUnit: "/",
      estTotal: "ਅੰਦਾਜ਼ਨ ਕੁੱਲ", estNote: "ਪੱਕਾ ਬਿੱਲ ਡਿਲੀਵਰੀ ਵੇਲੇ",
      day: "ਦਿਨ", today: "ਅੱਜ", tomorrow: "ਕੱਲ੍ਹ", otherDate: "ਹੋਰ ਤਾਰੀਖ",
      slot: "ਵੇਲਾ", morning: "🌅 ਸਵੇਰੇ", evening: "🌇 ਸ਼ਾਮ",
      eventType: "ਮੌਕਾ", evWedding: "💍 ਵਿਆਹ", evPath: "🙏 ਪਾਠ / ਲੰਗਰ", evParty: "🎉 ਪਾਰਟੀ", evOther: "ਹੋਰ",
      eventDate: "ਤਾਰੀਖ", guests: "ਲਗਭਗ ਕਿੰਨੇ ਮਹਿਮਾਨ?", optional: "(ਜੇ ਪਤਾ ਹੋਵੇ)",
      how: "ਸਮਾਨ ਕਿਵੇਂ?", delivery: "🚚 ਡਿਲੀਵਰੀ", pickup: "🏪 ਦੁਕਾਨ ਤੋਂ ਚੁੱਕਣਾ",
      standing: "ਇਹ ਆਰਡਰ ਰੋਜ਼ ਚਾਹੀਦਾ", standingSub: "ਪੱਕਾ ਰੋਜ਼ਾਨਾ ਆਰਡਰ — ਬਦਲਣਾ ਹੋਵੇ ਤਾਂ WhatsApp ਕਰ ਦਿਓ",
      youAre: "ਤੁਸੀਂ ਕੌਣ ਹੋ?",
      name: "ਤੁਹਾਡਾ ਨਾਮ", biz: "ਦੁਕਾਨ / ਡੇਅਰੀ ਦਾ ਨਾਮ", ifAny: "(ਜੇ ਹੈ)",
      phone: "ਮੋਬਾਈਲ ਨੰਬਰ", area: "ਪਿੰਡ / ਇਲਾਕਾ",
      addLoc: "📍 ਮੇਰੀ ਲੋਕੇਸ਼ਨ ਜੋੜੋ", locOk: "✓ ਲੋਕੇਸ਼ਨ ਜੁੜ ਗਈ", locWait: "ਲੋਕੇਸ਼ਨ ਲੱਭ ਰਹੇ ਹਾਂ…",
      locFail: "ਲੋਕੇਸ਼ਨ ਨਹੀਂ ਮਿਲੀ — ਪਿੰਡ ਦਾ ਨਾਮ ਲਿਖ ਦਿਓ",
      payCash: "💵 ਨਕਦ", payUpi: "📱 UPI", payKhata: "📒 ਖਾਤਾ (ਮਹੀਨੇਵਾਰ)",
      notes: "ਹੋਰ ਕੁਝ ਦੱਸਣਾ?", optional2: "(ਮਰਜ਼ੀ ਨਾਲ)",
      notesPh: "ਜਿਵੇਂ: ਫੈਟ ਵਾਲਾ ਦੁੱਧ, ਪਨੀਰ 1-1 ਕਿੱਲੋ ਦੇ ਪੈਕਟ…",
      voice: "ਲਿਖਣਾ ਔਖਾ ਲੱਗਦਾ? WhatsApp ਖੋਲ੍ਹ ਕੇ ਬੋਲ ਕੇ ਆਰਡਰ ਦਿਓ (voice note)",
      findTitle: "ਦੁਕਾਨ ਲੱਭੋ", findHint: "👀 ਹਰਾ ਬੋਰਡ ਤੇ ਨੀਲਾ ਸ਼ਟਰ ਵੇਖੋ",
      shopAlt: "ਚੜ੍ਹਦੀ ਕਲਾ ਦੀ ਦੁਕਾਨ — ਹਰਾ ਬੋਰਡ, ਨੀਲਾ ਸ਼ਟਰ",
      callNow: "ਫ਼ੋਨ ਕਰੋ", footer: "ਤੁਹਾਡਾ ਭਰੋਸਾ, ਸਾਡੀ ਤਾਕਤ",
      items: "ਚੀਜ਼ਾਂ", send: "WhatsApp ਤੇ ਆਰਡਰ ਭੇਜੋ",
      errItems: "ਘੱਟੋ-ਘੱਟ ਇੱਕ ਚੀਜ਼ ਚੁਣੋ", errName: "ਨਾਮ ਲਿਖੋ", errPhone: "10 ਅੰਕਾਂ ਦਾ ਸਹੀ ਨੰਬਰ ਲਿਖੋ",
      errArea: "ਡਿਲੀਵਰੀ ਲਈ ਪਿੰਡ / ਇਲਾਕਾ ਲਿਖੋ", errDate: "ਤਾਰੀਖ ਚੁਣੋ", errFix: "ਲਾਲ ਨਿਸ਼ਾਨ ਵਾਲੀ ਜਾਣਕਾਰੀ ਭਰੋ",
      doneTitle: "ਬੱਸ ਇੱਕ ਕਦਮ ਬਾਕੀ!",
      doneText: "WhatsApp ਖੁੱਲ੍ਹ ਗਿਆ ਹੋਵੇਗਾ — ਉੱਥੇ ਹਰਾ ➤ Send ਬਟਨ ਦਬਾਓ। ਆਰਡਰ ਮਿਲਣ ਤੇ ਅਸੀਂ ਪੱਕਾ ਕਰ ਦਿਆਂਗੇ।",
      reopen: "WhatsApp ਨਹੀਂ ਖੁੱਲ੍ਹਿਆ? ਇੱਥੇ ਦਬਾਓ", newOrder: "ਨਵਾਂ ਆਰਡਰ",
      repeatLoaded: "ਪਿਛਲਾ ਆਰਡਰ ਭਰ ਦਿੱਤਾ — ਵੇਖ ਕੇ ਭੇਜੋ",
      units: { L: "ਲੀਟਰ", kg: "ਕਿੱਲੋ", bottle: "ਬੋਤਲ" },
      types: { milkman: "ਦੋਧੀ", dairy: "ਡੇਅਰੀ / ਦੁਕਾਨ", halwai: "ਹਲਵਾਈ", dhaba: "ਢਾਬਾ / ਹੋਟਲ", caterer: "ਕੇਟਰਰ", home: "ਘਰ ਲਈ" },
      days: ["ਐਤਵਾਰ", "ਸੋਮਵਾਰ", "ਮੰਗਲਵਾਰ", "ਬੁੱਧਵਾਰ", "ਵੀਰਵਾਰ", "ਸ਼ੁੱਕਰਵਾਰ", "ਸ਼ਨਿੱਚਰਵਾਰ"],
      // WhatsApp message labels
      m: {
        hello: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਜੀ 🙏", order: "ਨਵਾਂ ਆਰਡਰ", booking: "ਬੁਕਿੰਗ",
        name: "ਨਾਮ", biz: "ਦੁਕਾਨ", type: "ਕੰਮ", phone: "ਫ਼ੋਨ", area: "ਪਿੰਡ/ਇਲਾਕਾ", loc: "ਲੋਕੇਸ਼ਨ",
        items: "ਸਮਾਨ", date: "ਤਾਰੀਖ", slot: "ਵੇਲਾ", how: "ਕਿਵੇਂ", standing: "🔁 ਰੋਜ਼ਾਨਾ ਪੱਕਾ ਆਰਡਰ",
        event: "ਮੌਕਾ", guests: "ਮਹਿਮਾਨ", pay: "ਭੁਗਤਾਨ", notes: "ਨੋਟ", est: "ਅੰਦਾਜ਼ਨ ਕੁੱਲ",
        confirm: "ਕਿਰਪਾ ਕਰਕੇ ਆਰਡਰ ਪੱਕਾ ਕਰ ਦਿਓ।",
        voiceHello: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਜੀ 🙏 ਮੈਂ ਆਰਡਰ ਦੇਣਾ ਹੈ।"
      }
    },
    en: {
      brand: "Chardikalah",
      heroTitle: "Pure milk, paneer & ghee — wholesale",
      heroSub: "Daily supply for milkmen, dairies, halwais and dhabas. Fill in your order below — it goes straight to our WhatsApp.",
      chip1: "✓ 100% pure", chip2: "✓ Fresh daily", chip3: "✓ Wholesale rates", chip4: "✓ Wedding & party orders",
      call: "Call", map: "Directions",
      repeatTitle: "Last order", repeatBtn: "🔁 Repeat",
      tabDaily: "🥛 Daily / bulk order", tabEvent: "🎉 Wedding & party booking",
      s1: "What do you need?", s2: "When & how?", s3: "Your details", s4: "Payment & notes",
      rateOnCall: "Rate on call", perUnit: "/",
      estTotal: "Estimated total", estNote: "Final bill at delivery",
      day: "Day", today: "Today", tomorrow: "Tomorrow", otherDate: "Other date",
      slot: "Time", morning: "🌅 Morning", evening: "🌇 Evening",
      eventType: "Occasion", evWedding: "💍 Wedding", evPath: "🙏 Path / Langar", evParty: "🎉 Party", evOther: "Other",
      eventDate: "Date", guests: "Approx. number of guests", optional: "(if known)",
      how: "Delivery or pickup?", delivery: "🚚 Delivery", pickup: "🏪 Pickup from shop",
      standing: "I need this every day", standingSub: "Standing daily order — WhatsApp us any time to change it",
      youAre: "You are a…",
      name: "Your name", biz: "Shop / dairy name", ifAny: "(if any)",
      phone: "Mobile number", area: "Village / area",
      addLoc: "📍 Add my location", locOk: "✓ Location added", locWait: "Finding location…",
      locFail: "Couldn't get location — please type your village",
      payCash: "💵 Cash", payUpi: "📱 UPI", payKhata: "📒 Monthly account (khata)",
      notes: "Anything else?", optional2: "(optional)",
      notesPh: "e.g. full-cream milk, paneer in 1 kg packs…",
      voice: "Prefer to speak? Open WhatsApp and send your order as a voice note",
      findTitle: "Find our shop", findHint: "👀 Look for the green board and blue shutter",
      shopAlt: "Chardikalah shop — green board, blue shutter",
      callNow: "Call", footer: "Your trust, our strength",
      items: "items", send: "Send order on WhatsApp",
      errItems: "Pick at least one item", errName: "Please enter your name", errPhone: "Enter a valid 10-digit number",
      errArea: "Enter your village / area for delivery", errDate: "Pick a date", errFix: "Please fill the fields marked in red",
      doneTitle: "One last step!",
      doneText: "WhatsApp should now be open — tap the green ➤ Send button there. We'll confirm once we get your order.",
      reopen: "WhatsApp didn't open? Tap here", newOrder: "New order",
      repeatLoaded: "Last order filled in — check and send",
      units: { L: "L", kg: "kg", bottle: "bottles" },
      types: { milkman: "Milkman (dodhi)", dairy: "Dairy / shop", halwai: "Halwai / sweets", dhaba: "Dhaba / hotel", caterer: "Caterer", home: "Home use" },
      days: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      m: {
        hello: "Sat Sri Akal ji 🙏", order: "New order", booking: "Booking",
        name: "Name", biz: "Shop", type: "Type", phone: "Phone", area: "Village/area", loc: "Location",
        items: "Items", date: "Date", slot: "Time", how: "How", standing: "🔁 Standing daily order",
        event: "Occasion", guests: "Guests", pay: "Payment", notes: "Notes", est: "Est. total",
        confirm: "Please confirm the order.",
        voiceHello: "Sat Sri Akal ji 🙏 I'd like to place an order."
      }
    }
  };
  var TYPES = ["milkman", "dairy", "halwai", "dhaba", "caterer", "home"];

  /* ---------- Storage (safe if blocked) ---------- */
  var store = {
    get: function (k) { try { return JSON.parse(localStorage.getItem("ck_" + k)); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem("ck_" + k, JSON.stringify(v)); } catch (e) {} }
  };

  var lang = store.get("lang") || "pa";
  var mode = "daily";
  var qty = {};          // product id -> number
  var geo = null;        // "lat,lng"
  var lastWaUrl = "";
  var products = C.products.filter(function (p) { return p.show !== false; });

  var t = function (k) { return T[lang][k]; };
  var waBase = "https://wa.me/91" + C.whatsapp;
  var num = function (n) { return (Math.round(n * 100) / 100).toString(); };
  var rupees = function (n) { return "₹" + Math.round(n).toLocaleString("en-IN"); };

  /* ---------- Render ---------- */
  function renderProducts() {
    var box = $("#products");
    box.innerHTML = "";
    products.forEach(function (p) {
      var unit = T[lang].units[p.unit] || p.unit;
      var rate = p.price != null ? rupees(p.price) + t("perUnit") + unit : t("rateOnCall");
      var row = document.createElement("div");
      row.className = "prod";
      row.dataset.id = p.id;
      row.innerHTML =
        '<div class="em" aria-hidden="true">' + p.emoji + "</div>" +
        '<div class="nm"><b>' + (lang === "pa" ? p.pa : p.en) + "</b><span>" +
        (lang === "pa" ? p.en : p.pa) + " · " + rate + "</span></div>" +
        '<div><div class="step">' +
        '<button type="button" data-d="-1" aria-label="−">−</button>' +
        '<input type="number" inputmode="decimal" min="0" step="any" aria-label="' + p.en + " (" + p.unit + ')">' +
        '<button type="button" data-d="1" aria-label="+">+</button>' +
        '</div><span class="unit">' + unit + "</span></div>";
      var input = $("input", row);
      input.value = qty[p.id] ? num(qty[p.id]) : "";
      input.placeholder = "0";
      input.addEventListener("input", function () { setQty(p.id, parseFloat(input.value) || 0, false); });
      $$("button", row).forEach(function (b) {
        b.addEventListener("click", function () {
          var cur = qty[p.id] || 0;
          var next = Math.max(0, cur + Number(b.dataset.d) * p.step);
          if (b.dataset.d === "-1" && cur % p.step) next = Math.max(0, cur - (cur % p.step));
          setQty(p.id, next, true);
        });
      });
      box.appendChild(row);
    });
    refreshRows();
  }

  function renderTypes() {
    var box = $("#typePills");
    var sel = (document.querySelector('input[name="ctype"]:checked') || {}).value || (store.get("me") || {}).type || "milkman";
    box.innerHTML = TYPES.map(function (k) {
      return '<label class="pill"><input type="radio" name="ctype" value="' + k + '"' + (k === sel ? " checked" : "") +
        "><span>" + T[lang].types[k] + "</span></label>";
    }).join("");
  }

  function applyLang() {
    document.documentElement.lang = lang;
    $$("[data-t]").forEach(function (el) { var v = t(el.dataset.t); if (typeof v === "string") el.textContent = v; });
    $$("[data-tp]").forEach(function (el) { el.placeholder = t(el.dataset.tp); });
    $$("[data-ta]").forEach(function (el) { el.alt = t(el.dataset.ta); });
    $$(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    $("#addr").textContent = C.address[lang];
    $("#hours").textContent = C.hours[lang];
    $("#calls").innerHTML = C.phones.map(function (p) {
      return '<a href="tel:+91' + p + '">' + p.replace(/(\d{5})(\d{5})/, "$1 $2") + "<span>📞 " + t("callNow") + "</span></a>";
    }).join("");
    $("#tmrDate").textContent = "(" + shortDate(addDays(1)) + ")";
    if (geo) $("#locTxt").textContent = t("locOk");
    renderProducts();
    renderTypes();
    renderRepeat();
    updateBar();
  }

  /* ---------- Quantities ---------- */
  function setQty(id, v, syncInput) {
    if (v > 0) qty[id] = v; else delete qty[id];
    if (syncInput) {
      var inp = $('.prod[data-id="' + id + '"] input');
      if (inp) inp.value = v ? num(v) : "";
    }
    refreshRows();
    updateBar();
    if (Object.keys(qty).length) $("#secItems").classList.remove("bad");
  }

  function refreshRows() {
    var total = 0, priced = false;
    products.forEach(function (p) {
      var row = $('.prod[data-id="' + p.id + '"]');
      if (row) row.classList.toggle("has", !!qty[p.id]);
      if (qty[p.id] && p.price != null) { total += qty[p.id] * p.price; priced = true; }
    });
    $("#total").classList.toggle("on", priced);
    $("#totalVal").textContent = rupees(total);
    return priced ? total : null;
  }

  function updateBar() {
    var n = Object.keys(qty).length;
    $("#count").textContent = n;
    $("#send").setAttribute("aria-disabled", String(n === 0));
  }

  /* ---------- Dates ---------- */
  function addDays(d) { var x = new Date(); x.setHours(12, 0, 0, 0); x.setDate(x.getDate() + d); return x; }
  function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function fromIso(s) { var p = s.split("-"); return new Date(+p[0], p[1] - 1, +p[2], 12); }
  function shortDate(d) { return d.getDate() + " " + d.toLocaleString("en-IN", { month: "short" }); }
  function longDate(d) {
    return T[lang].days[d.getDay()] + ", " + String(d.getDate()).padStart(2, "0") + "-" +
      String(d.getMonth() + 1).padStart(2, "0") + "-" + d.getFullYear();
  }

  /* ---------- Mode tabs ---------- */
  function setMode(m) {
    mode = m;
    $$(".tabs button").forEach(function (b) { b.setAttribute("aria-selected", String(b.dataset.mode === m)); });
    $$("[data-only]").forEach(function (el) { el.classList.toggle("hide", el.dataset.only !== m); });
  }

  /* ---------- Validation & message ---------- */
  function val(id) { return $("#" + id).value.trim(); }
  function radio(name) { var r = document.querySelector('input[name="' + name + '"]:checked'); return r ? r.value : ""; }
  function cleanPhone(s) { var d = s.replace(/\D/g, ""); if (d.length > 10) d = d.slice(-10); return d; }

  function validate() {
    var ok = true, first = null;
    function mark(id, bad) { $("#" + id).classList.toggle("bad", bad); if (bad) { ok = false; first = first || id; } }
    mark("secItems", !Object.keys(qty).length);
    mark("fName", !val("name"));
    mark("fPhone", !/^[6-9]\d{9}$/.test(cleanPhone(val("phone"))));
    mark("fArea", radio("how") === "delivery" && !val("area") && !geo);
    mark("fEventDate", mode === "event" && !val("eventDate"));
    if (!ok) {
      toast(t("errFix"));
      var el = $("#" + first);
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      var f = $("input,textarea", el); if (f && first !== "secItems") setTimeout(function () { f.focus({ preventScroll: true }); }, 400);
    }
    return ok;
  }

  function orderId() {
    var d = new Date();
    return "CK" + String(d.getDate()).padStart(2, "0") + String(d.getMonth() + 1).padStart(2, "0") + "-" +
      String(d.getHours()).padStart(2, "0") + String(d.getMinutes()).padStart(2, "0");
  }

  function buildMessage() {
    var M = T[lang].m, L = [], line = "━━━━━━━━━━━━";
    var how = radio("how");
    L.push(M.hello);
    L.push((mode === "event" ? "🎉 *" + M.booking : "🧾 *" + M.order) + "* #" + orderId());
    L.push(line);
    products.forEach(function (p) {
      if (!qty[p.id]) return;
      var unit = T[lang].units[p.unit] || p.unit;
      L.push(p.emoji + " " + (lang === "pa" ? p.pa : p.en) + " — *" + num(qty[p.id]) + " " + unit + "*");
    });
    var est = refreshRows();
    if (est != null) L.push("💰 " + M.est + ": " + rupees(est));
    L.push(line);
    if (mode === "daily") {
      var day = radio("day");
      var d = day === "today" ? addDays(0) : day === "other" && val("otherDate") ? fromIso(val("otherDate")) : addDays(1);
      L.push("📅 " + longDate(d) + " · " + t(radio("slot")));
    } else {
      L.push("📅 " + longDate(fromIso(val("eventDate"))));
      var evKey = { wedding: "evWedding", path: "evPath", party: "evParty", other: "evOther" }[radio("eventType")];
      L.push(M.event + ": " + t(evKey));
      if (val("guests")) L.push("👥 " + M.guests + ": " + val("guests"));
    }
    L.push(t(how));
    if (mode === "daily" && $("#standing").checked) L.push(M.standing);
    L.push(line);
    L.push("👤 " + M.name + ": " + val("name"));
    if (val("biz")) L.push("🏪 " + M.biz + ": " + val("biz"));
    L.push("🏷️ " + M.type + ": " + T[lang].types[radio("ctype")]);
    L.push("📞 " + M.phone + ": " + cleanPhone(val("phone")));
    if (val("area")) L.push("📍 " + M.area + ": " + val("area"));
    if (geo) L.push("🗺️ " + M.loc + ": https://maps.google.com/?q=" + geo);
    var payKey = { cash: "payCash", upi: "payUpi", khata: "payKhata" }[radio("pay")];
    L.push(M.pay + ": " + t(payKey));
    if (val("notes")) L.push("📝 " + M.notes + ": " + val("notes"));
    L.push(line);
    L.push(M.confirm);
    return L.join("\n");
  }

  function send() {
    if (!validate()) return;
    var url = waBase + "?text=" + encodeURIComponent(buildMessage());
    lastWaUrl = url;
    saveCustomer();
    store.set("last", { mode: mode, qty: qty, how: radio("how"), slot: radio("slot"), standing: $("#standing").checked, pay: radio("pay"), at: Date.now() });
    window.open(url, "_blank") || (location.href = url);
    $("#reopen").href = url;
    $("#done").classList.add("on");
    renderRepeat();
  }

  /* ---------- Remember customer (on this phone only) ---------- */
  function saveCustomer() {
    store.set("me", { name: val("name"), biz: val("biz"), phone: cleanPhone(val("phone")), area: val("area"), type: radio("ctype") });
  }
  function loadCustomer() {
    var me = store.get("me"); if (!me) return;
    ["name", "biz", "phone", "area"].forEach(function (k) { if (me[k]) $("#" + k).value = me[k]; });
  }

  function renderRepeat() {
    var last = store.get("last");
    if (!last || !last.qty || !Object.keys(last.qty).length) { $("#repeat").classList.remove("on"); return; }
    var parts = products.filter(function (p) { return last.qty[p.id]; }).map(function (p) {
      return (lang === "pa" ? p.pa : p.en) + " " + num(last.qty[p.id]) + " " + (T[lang].units[p.unit] || p.unit);
    });
    $("#repeatText").textContent = parts.join(", ");
    $("#repeat").classList.add("on");
  }

  function repeatLast() {
    var last = store.get("last"); if (!last) return;
    qty = {};
    Object.keys(last.qty).forEach(function (k) { if (products.some(function (p) { return p.id === k; })) qty[k] = last.qty[k]; });
    setMode(last.mode === "event" ? "event" : "daily");
    function check(name, v) { var r = document.querySelector('input[name="' + name + '"][value="' + v + '"]'); if (r) r.checked = true; }
    check("how", last.how); check("slot", last.slot); check("pay", last.pay);
    $("#standing").checked = !!last.standing;
    renderProducts(); updateBar();
    toast(t("repeatLoaded"));
    $("#order").scrollIntoView({ behavior: "smooth" });
  }

  /* ---------- Location ---------- */
  function getLocation() {
    if (!navigator.geolocation) { toast(t("locFail")); return; }
    $("#locTxt").textContent = t("locWait");
    navigator.geolocation.getCurrentPosition(function (pos) {
      geo = pos.coords.latitude.toFixed(5) + "," + pos.coords.longitude.toFixed(5);
      $("#locTxt").textContent = t("locOk");
      $("#locBtn").classList.add("ok");
      $("#fArea").classList.remove("bad");
    }, function () {
      $("#locTxt").textContent = t("addLoc");
      toast(t("locFail"));
    }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 600000 });
  }

  /* ---------- Toast ---------- */
  var toastTimer;
  function toast(msg) {
    var el = $("#toast"); el.textContent = msg; el.classList.add("on");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.classList.remove("on"); }, 3200);
  }

  /* ---------- Wire up ---------- */
  $$(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { lang = b.dataset.lang; store.set("lang", lang); applyLang(); });
  });
  $$(".tabs button").forEach(function (b) { b.addEventListener("click", function () { setMode(b.dataset.mode); }); });
  $$('input[name="day"]').forEach(function (r) {
    r.addEventListener("change", function () { $("#otherDateWrap").classList.toggle("hide", radio("day") !== "other"); });
  });
  $("#otherDate").min = iso(addDays(0));
  $("#otherDate").value = iso(addDays(2));
  $("#eventDate").min = iso(addDays(0));
  ["name", "phone", "area", "eventDate"].forEach(function (id) {
    $("#" + id).addEventListener("input", function () { this.closest(".field").classList.remove("bad"); });
  });
  $("#send").addEventListener("click", function () {
    if (!Object.keys(qty).length) { $("#secItems").classList.add("bad"); $("#secItems").scrollIntoView({ behavior: "smooth", block: "start" }); toast(t("errItems")); return; }
    send();
  });
  $("#order").addEventListener("submit", function (e) { e.preventDefault(); });
  $("#locBtn").addEventListener("click", getLocation);
  $("#repeatBtn").addEventListener("click", repeatLast);
  $("#newOrder").addEventListener("click", function () {
    $("#done").classList.remove("on");
    qty = {}; renderProducts(); updateBar();
    $("#notes").value = "";
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  var voiceUrl = function () { return waBase + "?text=" + encodeURIComponent(T[lang].m.voiceHello); };
  $("#qWa").addEventListener("click", function () { this.href = voiceUrl(); });
  $("#voiceLink").addEventListener("click", function () { this.href = voiceUrl(); });
  $("#qWa").href = voiceUrl();
  $("#qCall").href = "tel:+91" + C.phones[0];
  $("#qMap").href = C.mapsLink;
  $("#yr").textContent = new Date().getFullYear();

  loadCustomer();
  applyLang();

  if ("serviceWorker" in navigator && location.protocol === "https:") {
    window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
  }
})();
