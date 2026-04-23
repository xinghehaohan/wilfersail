Project: Rebuild the Wilfer Sails corporate website
Context. Wilfer Sails Technology (Heyuan) Limited, established 2004 in Heyuan, Guangdong, China, founded by Chinese sailor Bifa Peng. It is one of the largest sail manufacturers in the world and the largest in Asia, operating a 45,000 m² factory. The business has two arms: (1) global OEM sail manufacturing for overseas sailmakers, and (2) a proprietary brand sold exclusively in Mainland China, Taiwan, and Hong Kong via wilferoemsails.com. Sail-cloth is sourced from premium suppliers (Challenge, Contender, DP). The company also invests in wind, solar, and sail technology innovation.
Legal entities to mention: Wilfer Sails Technology (Heyuan) Limited; Williamsport Technology (Heyuan) Co., Ltd; China Wilfer OEM Sails Limited (Hong Kong).
Contact info (global footer):

Phone: +86 133 1080 1825
Email: Admin@wilfersail.com, wilfersail@gmail.com
Address: 2 Jinlong Road, Zicheng Industrial Park, Zijin County, Heyuan City, Guangdong, China, 516023
Copyright: © Wilfer Sails 2025

Data source. The full scrape of the old site (text, headings, image URLs, links per page) is stored in localStorage under the key wilfer_scrape as JSON: { scrapedAt, baseUrl, pages: [{ path, title, headings, bodyText, images, links }] }. Use this as the source of truth for page copy. A reusable scraper is stored under wilfer_scraper_script — re-run it at any time to refresh content.
Tech stack (preferred). Next.js 14 (App Router) + TypeScript + Tailwind CSS + shadcn/ui. Deploy on Vercel. Use next/image for all imagery, MDX for long-form policy pages, and next-intl for English + Simplified Chinese (简体中文) — the old site exposes both. No CMS required for v1; load page copy from a typed content/ folder keyed by the same paths as the scrape.
Sitemap & routes. Mirror the original paths so inbound links don't break, but fix typos where possible (keep /secruityprivacy as a 301 redirect to /security-privacy). Full structure:

/ — Home (new; hero + value props + featured sail categories + CTA)
/company-profile — About (with Our Vision, 2004 origin story, 45,000 m² factory stat, global-leadership block, core-business block, quality block, offerings block, innovation block, three legal entities)
/corporate-governance, /suppliers (showcase Challenge, Contender, DP), /corporate-culture (Our Objective, Core Values, Our Principle — Customers / Employees / Integrity / Innovation)
/sails — Custom Sails overview ("Shaped to Fit Your Needs", Request a Quote CTA, Cruising vs Racing entry points)
/sails/mainsail — Racing Mainsails, Cruising Mainsails, plus product tiles: Racing Mainsail, Square Top Racing Mainsail, Cruising Mainsail, Full Batten Cruising Mainsail, High Roach Cruising Mainsail, In-Mast Roller Furling Mainsail (with and without battens)
/sails/headsails — Racing Headsails, Cruising Headsails, Storm Jib; product tiles: Racing Jib, Racing Genoa, Furling Headsail with UV Cover, Hanks Head Sail with Battens
/sails/downwind — Racing Spinnakers (Asymmetric and Symmetric)
/sails/3d-pura — 3D Pura Technology (360° omnidirectional high-strength fibers, interwoven matrix, marine durability)
/sails/superyachts
/milestone — company timeline (needs content input from client)
/photos — factory & sails gallery
/sustainability — three pillars: Reduce Emissions From Our Operations (60 % renewable energy target by 2025, tracking since 2023), Responsible Product Innovation (eco materials, low-impact manufacturing since 2022), UN Sustainable Development Goals alignment
/contact — company address, email, phone, inquiry form, embedded map of the Heyuan factory
/service-repair — Inspections, Repairs, Cleaning, Customisations, Consultations (sail plan reconfiguration, running-rigging optimisation, longevity, trim tips); benefits of regular saltwater cleaning
/orders-payment — FAQ accordion (stock, 2–3 week standard lead time / 1-week urgent option, guest checkout, order changes, cancellation, returns, VAT/tariff exclusion, payment methods = PayPal + major credit cards + WeChat Pay + Alipay, CVC/CVV explanation, supported currencies = EUR/GBP/USD/CNY, refund window = up to 14 working days)
/shipping, /warranty — placeholders to be filled by client
/terms — Terms & Conditions (Website Usage, IP, Orders & Purchases, Product Info & Warranty, Limitation of Liability, Privacy, Governing Law, Changes to Terms, Contact)
/security-privacy — Data Collection & Usage, Protecting Your Information, Respecting Your Choices, Transparency, Continuous Commitment (last updated 19 December 2023 — update date on deploy)

Login portal. The old home shows an "online system" login (Account / Password / Language). This is presumably a B2B OEM partner portal. Do not reimplement auth in v1; instead, show a "Partner Portal" button in the header that opens a modal saying "Login coming soon — contact Admin@wilfersail.com for access." Leave a clearly marked TODO route at /portal/login for future integration.
Brand & visual direction.

The current site feels dated, text-heavy, and low-contrast. Modernise with a clean, editorial, premium-marine aesthetic — think North Sails or Doyle Sails as references, not the existing site.
Palette: deep ocean navy (primary), sail white, a warm sun-orange accent (inspired by the existing red/orange call-outs), muted slate for body text. Use the navy on hero sections and the orange sparingly for CTAs.
Typography: a modern geometric sans for UI (Inter / Geist) paired with a high-contrast serif for editorial headlines (Fraunces or Playfair) — echoing the italic serif "Our Vision" treatment on the old site.
Photography-first hero sections featuring the factory's signature red-and-gold star spinnakers (see /Photos scrape); full-bleed images with large serif headlines overlaid.
Global components: sticky translucent header that turns solid on scroll; language switcher (EN / 简体中文); mega-menu for Sails; prominent "Request a Quote" CTA in header; footer with address, phones, emails, entities, nav, copyright.

Key interactions & features.

Sails product finder — filterable grid across all sail types, with tags for Cruising / Racing / Technology (3D Pura) / Boat Type (Mono, Multihull, Superyacht).
Request-a-Quote form — multi-step (boat info → sail type → contact). Submits to Admin@wilfersail.com via a serverless /api/quote route (use Resend). Store submissions in a simple Postgres table (optional v1).
Milestone timeline — horizontally scrolling timeline component, placeholder entries sourced from the scrape (fill in with client later).
Factory & sails gallery on /photos — masonry layout, lightbox, lazy-loaded, pulled from a content/photos.ts array.
Sustainability page — animated stat counters for the 60 % renewable energy target and carbon-tracking year (2023).
i18n — every route available in /en/... and /zh/..., with locale-aware metadata.
SEO — unique <title> and meta description per route (the old site uses the same generic title everywhere — fix this). Add sitemap.xml, robots.txt, OpenGraph images.
Performance — Lighthouse ≥ 95 across the board, all images served via next/image, fonts via next/font.
Accessibility — WCAG 2.1 AA; semantic landmarks, visible focus rings, proper heading hierarchy (the old site has almost no <h1>/<h2> — fix this).
Analytics — Vercel Analytics + privacy-friendly Plausible.

Content ingestion step (do this first). Write a scripts/ingest.ts that reads the exported wilfer_scrape.json, strips the repeated nav/footer boilerplate (everything from "Company ProfileCorporate Governance…" onward and the "Contact Number+86 133 1080 1825" block), and emits typed content modules under content/[locale]/[slug].ts. Include a npm run refresh-content script that re-runs the scraper via Playwright and re-ingests.
Deliverables.

A running Next.js 14 app with all routes above, responsive mobile-first.
Typed content layer populated from the scrape.
English + Simplified Chinese translations (use the scraped copy for EN; generate ZH drafts with a TODO comment flagging human review).
README.md with setup, scrape-refresh, and deploy instructions.
A brief design-rationale document in /docs/design.md explaining color, type, and layout choices.

Explicit don'ts. Don't copy the old site's login-as-homepage pattern. Don't reuse the generic site-wide <title>. Don't recreate the inline nav-list appearing inside body copy. Don't ship placeholder Latin text — use the real scrape copy or leave clearly marked TODOs.