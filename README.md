# Chardikalah Enterprises — WhatsApp ordering site

A small, mobile-first website for **ਚੜ੍ਹਦੀ ਕਲਾ Enterprises** (dairy wholesale, Punjab).
Customers (milkmen, dairies, halwais, dhabas, caterers) pick items and quantities, and the site opens WhatsApp with a neatly formatted order ready to send to the shop's number.

There is no server, database, login or monthly fee. It's plain HTML/JS that any free static host can serve.

## Files

| File | What it is |
|---|---|
| `config.js` | **Edit this one**: WhatsApp number, phone numbers, products, rates, address, hours |
| `index.html` | The page (layout and styling) |
| `app.js` | Ordering logic, Punjabi/English text, WhatsApp message builder |
| `poster.html` | Printable A4 poster with a QR code for the shop counter and delivery vans |
| `sw.js`, `manifest.webmanifest` | Lets it work on weak data and be "installed" on the home screen |
| `img/` | Logo, icons, shop photo, WhatsApp link-preview image |

## Before going live (checklist)

1. **Confirm the WhatsApp number** in `config.js` (`whatsapp:`). It's currently set to `8264920432`, the first number on the sign.
2. **Address and Maps link**: in Google Maps, long-press the shop → Share → copy the link into `mapsLink`, and write the address/landmark in `address`.
3. **Products**: check the list matches what he actually sells (e.g. add buffalo milk `ਮੱਝ ਦਾ ਦੁੱਧ`, khoa `ਖੋਆ`, or makhan `ਮੱਖਣ` if he sells them). Set `show: false` to hide one.
4. **Rates**: leave `price: null` ("Rate on call") if rates vary per customer. Put a number in to show ₹/unit and an estimated total.
5. After publishing, change the `og:image` line in `index.html` to the full address (e.g. `https://…/img/og.jpg`) so links shared on WhatsApp show the preview picture.
6. Whenever files change, bump `VERSION` in `sw.js` (e.g. `ck-v2`) so phones pick up the new copy.

## Publishing (free, about 5 minutes) — GitHub Pages

1. Merge this branch into `main`.
2. GitHub repo → **Settings → Pages** → Source: *Deploy from a branch* → `main` / `(root)` → Save.
3. The site appears at `https://<username>.github.io/<repo>/`. A custom domain such as `chardikalah.in` (about ₹500–800/year) can be pointed at it later from the same page.

Netlify or Cloudflare Pages also work: drag the folder in.

## How an order flows

1. The customer opens the link (from the QR poster, the WhatsApp Business catalogue/profile link, or a forwarded message).
2. They pick items, the day and time (morning/evening), delivery or pickup, and payment (cash / UPI / monthly *khata*).
3. Tapping **WhatsApp ਤੇ ਆਰਡਰ ਭੇਜੋ** opens WhatsApp with the order typed out. The customer presses **Send**.
4. Their name, phone and village are remembered **on their own phone**, and next time a **🔁 Repeat last order** button appears. Milkmen mostly order the same thing daily, so a repeat order takes two taps.

Example message the shop receives:

```
ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਜੀ 🙏
🧾 *ਨਵਾਂ ਆਰਡਰ* #CK3011-0137
━━━━━━━━━━━━
🥛 ਦੁੱਧ — *10 ਲੀਟਰ*
🧀 ਪਨੀਰ — *1 ਕਿੱਲੋ*
━━━━━━━━━━━━
📅 ਮੰਗਲਵਾਰ, 01-12-2026 · 🌅 ਸਵੇਰੇ
🚚 ਡਿਲੀਵਰੀ
🔁 ਰੋਜ਼ਾਨਾ ਪੱਕਾ ਆਰਡਰ
━━━━━━━━━━━━
👤 ਨਾਮ: Gurpreet Singh
🏷️ ਕੰਮ: ਦੋਧੀ
📞 ਫ਼ੋਨ: 9876543210
📍 ਪਿੰਡ/ਇਲਾਕਾ: Kartarpur
ਭੁਗਤਾਨ: 💵 ਨਕਦ
```

## Design choices for Punjab users

- **Punjabi (Gurmukhi) first**, with a one-tap English switch. The choice is remembered. Product names show both scripts so either reader recognises them.
- **No downloaded fonts**: uses the Gurmukhi font already on Android phones, so the page loads fast on 4G with a weak signal. The whole page is about 100 KB.
- **Large buttons, high contrast**: built for budget Android phones used outdoors in sunlight, and for older users.
- **Voice note shortcut**: many customers would rather speak than type, so one button opens WhatsApp chat directly for a voice order.
- **Location button** adds a Google Maps pin to the order. Village addresses are landmark-based.
- **Shop photo** ("look for the green board and blue shutter") for first-time pickups.
- **Wholesale terms**: litres/kg with +5 L steps, morning/evening slots (matching milking/collection times), standing daily orders, and monthly *khata* payment.
- **Wedding / Path / Langar bookings** with date and guest count. The shop's banner already advertises wedding/party orders, and religious functions need large dahi/milk/ghee orders.
- **Western digits** (0–9) rather than Gurmukhi numerals, since that's what people actually type and read for phone numbers and quantities.

## Suggested next steps (outside this code)

- **WhatsApp Business app** (free) on the order number: set a greeting message, *quick replies* like `/rate` and `/confirm`, and labels (New / Confirmed / Delivered / Khata). Put this website link in the business profile.
- **Google Business Profile**: the biggest free source of new customers ("dairy near me", "paneer wholesale"). Add the photo, hours, phone and this website.
- Print `poster.html` and stick it on the counter, the standee board and delivery vehicles.
- Later, orders could also be logged to a Google Sheet for daily totals and khata tracking, without changing how customers order.
