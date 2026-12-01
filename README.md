# official-site

Official website of the Callo platform, built with Next.js (App Router),
TypeScript, Tailwind CSS, Motion, react-icons and next-international (English
and Portuguese).

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The root URL redirects to
`/en` or `/pt` based on the browser's `Accept-Language` header.

> `next dev` writes the block between `BEGIN:nextjs-agent-rules` and
> `END:nextjs-agent-rules` in [AGENTS.md](AGENTS.md). Keep project rules
> outside that block.

## Production

```bash
pnpm build
pnpm start
```

Every page, the sitemap, robots file, manifest and Open Graph images are
prerendered at build time.

## Scripts

| Command             | Description                   |
| ------------------- | ----------------------------- |
| `pnpm dev`          | Start the development server. |
| `pnpm build`        | Build for production.         |
| `pnpm start`        | Serve the production build.   |
| `pnpm lint`         | Lint.                         |
| `pnpm lint:fix`     | Lint and auto-fix.            |
| `pnpm format`       | Format with Prettier.         |
| `pnpm format:check` | Check formatting.             |
| `pnpm ts:check`     | Type-check without emitting.  |

## Pages

All pages live under the locale segment (`/en`, `/pt`).

| Route                                   | Description                                                  |
| --------------------------------------- | ------------------------------------------------------------ |
| `/[locale]`                             | Home: products, how it works, partners, safety and payments. |
| `/[locale]/about`                       | About: story, values and roadmap.                            |
| `/[locale]/legal`                       | Legal center with every document by account type.            |
| `/[locale]/legal/[audience]/[document]` | Terms of use or privacy policy for one account type.         |

`audience` is `customer`, `driver`, `fooder` or `servicer`. `document` is
`terms` or `privacy`.

## Content

### Interface text

UI strings live in `src/locales/en.ts` and `src/locales/pt.ts`. Both files must
have the same keys. Server components read them with `getScopedI18n` and client
components with `useScopedI18n`.

### Legal documents

Legal text lives in `src/legal/en.ts` and `src/legal/pt.ts`, outside the locale
dictionaries, so it is rendered only on the server and never shipped in the
client bundle. Each document is built from three parts:

- `before`: sections shared by every account type;
- `byAudience`: sections for one account type;
- `after`: closing sections shared by every account type.

A section can list `references` to official external sources, such as Stripe
documentation. When a document changes, update `LEGAL_UPDATED_AT` in
`src/constants.ts`: it is shown on the page and used in the sitemap and
structured data.

> Legal documents must be reviewed by a lawyer before publication.

## Constants

Defined in `src/constants.ts`.

| Constant           | Description                                                          |
| ------------------ | -------------------------------------------------------------------- |
| `SITE_URL`         | Production URL. Used for canonical URLs, sitemap, robots and images. |
| `SITE_NAME`        | Brand name used in titles and structured data.                       |
| `LEGAL_EMAIL`      | Contact shown in the terms of use.                                   |
| `PRIVACY_EMAIL`    | Data protection officer contact shown in the privacy policies.       |
| `LEGAL_UPDATED_AT` | Last update date of the legal documents (`YYYY-MM-DD`).              |

## SEO

| Feature                | Where                                                                                                |
| ---------------------- | ---------------------------------------------------------------------------------------------------- |
| Title and description  | `generateMetadata` in each page, built with `buildPageMetadata`.                                     |
| Canonical and hreflang | `buildPageMetadata` (`en`, `pt-BR` and `x-default`).                                                 |
| Open Graph and X cards | `buildPageMetadata` and `src/app/[locale]/opengraph-image.tsx`.                                      |
| Sitemap                | `src/app/sitemap.ts` (`/sitemap.xml`), with language alternates.                                     |
| Robots                 | `src/app/robots.ts` (`/robots.txt`).                                                                 |
| Web app manifest       | `src/app/manifest.ts` (`/manifest.webmanifest`).                                                     |
| Icons                  | `src/app/favicon.ico`, `src/app/icon.svg`, `src/app/apple-icon.png`.                                 |
| Structured data        | `JsonLd` component: Organization and WebSite in the layout, breadcrumbs and page types in each page. |

To add a page:

1. Create the route under `src/app/[locale]/`.
2. Add its SEO title and description to `metadata` in both locale files.
3. Export `generateMetadata` returning `buildPageMetadata` with the page path.
4. Add the path to `pages` in `src/app/sitemap.ts`.
5. Add a `BreadcrumbList` with `JsonLd` when the page is not the home page.

### Google Search Console

After the first deploy to the production domain:

1. Open [Google Search Console](https://search.google.com/search-console) and
   add a **Domain** property with the domain from `SITE_URL`.
2. Verify ownership with the DNS TXT record Google provides, added at the
   domain's DNS provider. If you use the **URL prefix** property with the HTML
   tag method instead, add the token to `verification.google` in
   `generateMetadata` of `src/app/[locale]/layout.tsx`.
3. Go to **Sitemaps** and submit `https://<domain>/sitemap.xml`.
4. Use **URL Inspection** on `/en` and `/pt` and click **Request indexing**.
5. Check **Pages** and **Enhancements** in the following days for indexing
   and structured data errors.

Repeat step 3 only if the sitemap URL changes; Google reads the sitemap again
on its own when pages are added.

### Validation

After deploying, validate the pages with the
[Rich Results Test](https://search.google.com/test/rich-results) and the shared
link previews with the
[Sharing Debugger](https://developers.facebook.com/tools/debug/).

## Project structure

```
src/
  app/
    [locale]/       # Pages, layout and Open Graph image per locale
    globals.css     # Tailwind theme with the brand colors and fonts
    sitemap.ts      # sitemap.xml
    robots.ts       # robots.txt
    manifest.ts     # manifest.webmanifest
  components/
    brand/          # Logo
    home/           # Home-only components
    layout/         # Header and footer
    motion/         # Scroll reveal animation
    seo/            # JSON-LD script
  legal/            # Legal document content, types and styles per account type
  locales/          # next-international setup and dictionaries
  seo/              # Page metadata builder
  constants.ts      # Site URL, contacts and legal update date
  proxy.ts          # Locale detection and redirect
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the commit convention and
[AGENTS.md](AGENTS.md) for code style rules.

## License

[BSD 3-Clause](LICENSE).
