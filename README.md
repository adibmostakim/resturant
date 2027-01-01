# Spice Garden — Dhaka Family Restaurant Website

A static, mobile-first website for **Spice Garden**, a fictional Bangladeshi and Indian family restaurant in Gulshan-2, Dhaka. Built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion. No backend, database, login, payment gateway, or API keys are required.

---

## Features

- **Editorial design & dual theme**: Forest green (`#123524`), warm cream (`#F7F1E3`), and antique gold (`#C9A227`) palette with Playfair Display headings, Inter body text, subtle paper texture, and light/dark mode persisted in `localStorage`.
- **Interactive menu (28 dishes)**: Category tabs with sliding highlight, live search, Vegetarian and Spicy toggles, BDT (`৳`) pricing, and inline quantity steppers.
- **Persistent WhatsApp cart**: Add/remove dishes, change quantities, toggle Delivery or Pickup (with automatic free-delivery threshold), save automatically in the browser, copy the summary, and send the itemized order through WhatsApp.
- **Validated table reservations**: Blocks past dates and closed hours based on Dhaka time (`Asia/Dhaka`), supports Friday post-Jummah opening hours, previews the formatted booking message, and opens WhatsApp.
- **Masonry gallery & lightbox**: Full-screen photo viewer with Next, Previous, Close, and keyboard controls (`ArrowLeft`, `ArrowRight`, `Escape`).
- **Live Dhaka status**: Real-time `Open now / Closed` indicator synced to Bangladesh Standard Time (BST).
- **Accessibility & motion**: Respects `prefers-reduced-motion`, includes skip link, ARIA attributes, visible focus rings, lazy-loaded images with styled fallbacks, and clean 360px+ mobile layout.

---

## Editing Restaurant Data

All restaurant information and menu content live inside `src/config/`:

| File | What to edit |
| --- | --- |
| `src/config/restaurant.ts` | Restaurant name, WhatsApp number (`8801XXXXXXXXX`), displayed phone, email, address, delivery fee, map coordinates, and weekly opening hours. |
| `src/config/menu.ts` | Categories, 28 menu items, BDT prices, Bangla names, dietary flags (`isVegetarian`, `isSpicy`), chef's specials, and image paths. |
| `src/config/content.ts` | Gallery photographs/captions, sample guest reviews, and FAQ entries. |

### Updating the WhatsApp Number
Open `src/config/restaurant.ts` and replace:
```ts
whatsappNumber: '8801XXXXXXXXX',
```
with your active international WhatsApp number containing digits only (for example, `'8801712345678'`).

---

## Local Development

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

---

## Deploying to Vercel (Static Site)

1. Push this project to a GitHub, GitLab, or Bitbucket repository.
2. Sign in to [Vercel](https://vercel.com) and click **Add New → Project**.
3. Import your repository.
4. Confirm the detected Vite settings:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Environment Variables**: None required.
5. Click **Deploy**.

### Adding a Custom Domain on Vercel
1. Open your project in the Vercel dashboard and navigate to **Settings → Domains**.
2. Enter your custom domain (e.g., `spicegardendhaka.com`) and click **Add**.
3. Copy the DNS records shown by Vercel (an `A` record pointing `@` to `76.76.21.21` and a `CNAME` record pointing `www` to `cname.vercel-dns.com`).
4. Add those records at your domain registrar and wait for DNS propagation. Vercel automatically provisions an HTTPS SSL certificate.

---

## SEO & Social Sharing

Update `<title>`, `<meta name="description">`, OpenGraph tags, Twitter card metadata, and JSON-LD structured data in `index.html`. The site favicon lives at `public/favicon.svg`.

---

## Note on Placeholder Content

Spice Garden is a fictional restaurant created for demonstration. The phone number (`8801XXXXXXXXX`), address, email, and sample guest reviews are illustrative placeholders.
