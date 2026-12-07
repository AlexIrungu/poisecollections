@AGENTS.md

# Poise Collections — Project Context

Online shoe store for **Poise Collections** (Kenya): men's sneakers, loafers and sandals. Alex pitched an e-commerce site plus Google visibility; this is the **demo build** to win the job (started 2026-12-07). Folder name `paulsneakers` is historical; the brand is Poise Collections (`lib/site.ts`).

## Stack
Next.js 16 · React 19 · TypeScript · Tailwind v4 (tokens in `app/globals.css` `@theme`, no `tailwind.config.js`) · App Router, no `src/`. Mirrors `~/Documents/projects/samson-interior-design/`; check `~/Documents/ideas/martin-munga/LESSONS.md` before fighting a Next 16 / Tailwind v4 issue.

- **The whole store is static-exportable on purpose.** Cart = `localStorage` (`lib/cart.ts`, `useSyncExternalStore`); checkout builds an order message and opens WhatsApp. No server, no DB, no payments yet.
- `GITHUB_PAGES=true` → `output: "export"` + `basePath: "/poisecollections"` (repo `AlexIrungu/poisecollections`, demo: https://alexirungu.github.io/poisecollections/) + `noindex`. Every dynamic route needs `generateStaticParams` + `dynamicParams = false`.
- Phase 2 (once he signs): M-Pesa STK push (Daraja), order emails, admin for stock. Needs a Node host. **Not Vercel Hobby** (non-commercial).

## Data
- Products live in a typed `lib/products.ts`: one product per **style**, with colour `variants` (each its own photos). No CMS for v1.
- `lib/catalog.ts` holds client-safe types and categories. **Never import `lib/products.ts` into client components**: it pulls in every image; pass data as props.
- Cart items store the whole `StaticImageData` so `next/image` keeps blur + basePath.
- Photos: static imports from `assets/products/`, resized to 1200px q82 from the client's WhatsApp images (`~/Downloads/WhatsApp Unknown 2026-12-07 at 10.08.47`, `…10.10.58`, `…10.11.08`).
- **Never use** `11.45.30 (2).jpeg` (Air Jordan 3s): it's a screenshot of a Google Images result with another account's watermark.
- Same for the photo that was `retro-mid-black-cement.jpg` (removed 2026-12-07): also a Google Images screenshot ("air jordans 3s / Visit"), mislabelled as Black / Cement. Marketing templates use only photos with no third-party logos in frame.
- Confirm with the client before launch: `retro-runner-white-teal` and `suede-low-black` look like official/stock photos; `retro-mid-denim` looks shot in another shop.
- Brand (Alex's pick, 2026-12-07; client hasn't approved yet): the **lace-mane lion** (`components/LaceMane.tsx`, paths in `lib/laceMane.ts`) + "Poise" in Cormorant Garamond + COLLECTIONS in Jost. Footer = seal (`assets/brand/seal.svg`), 404 = paw sticker, favicon `app/icon.svg` = geometric lion (only one crisp at 16 px), `app/apple-icon.png` = avatar. First-visit loader: `components/IntroReveal.tsx` + `.intro*` in `globals.css` (once per session, skipped for reduced motion).
- Brand source lives in logocraft: `scripts/poise-brand.mjs` → `public/out/poise/brand/` (logos, print PDFs, social templates, brand sheet). Regenerate there, then copy into `assets/brand/`; never hand-edit the SVGs here.

## Brand & content rules
- Design: monochrome from the lion seal: `ink` #0e0e0e, `paper` #f6f5f2, `sand`, `muted`; `sale` red only for sale badges. Font: Jost (geometric, close to the logo lettering).
- **Product names describe the style, never a third-party brand** (no "Jordan", "New Balance", "LV", "Tommy"). Several photos show those logos. Don't add "original"/"authentic" claims until the client confirms what he sells. Brand-name keywords for counterfeit goods breach Google's policies and invite trademark takedowns.
- Contact (2026-12-07): phone + WhatsApp Business +254 717 787 755, email poisecollection254@gmail.com, in `lib/site.ts`.
- Shop (confirmed 2026-12-07): Shop 110, 1st floor, Superior Arcade, Kenneth Matiba Road, Nairobi CBD (`site.address`, map pin in `site.geo`, ShoeStore JSON-LD on the home page); his WhatsApp catalogue is https://wa.me/c/254717787755 (only viewable in the app).
- Every `TODO(client)` is unconfirmed: prices, sizes (placeholder EU 40–45), pickup point, delivery areas/fees, returns policy. Never replace one with a guessed value.
- No domain yet: `site.url` drives metadataBase, sitemap and canonicals.

## Working rules
- Alex runs all build/dev/deploy/install commands. Print them, don't run them.
