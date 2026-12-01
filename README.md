# official-site

Official website of the Callo platform, built with Next.js (App Router),
TypeScript, Tailwind CSS, Motion, react-icons and next-international (English
and Portuguese).

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The root page redirects to
`/en/` or `/pt/` based on the browser's preferred languages.

> `next dev` writes the block between `BEGIN:nextjs-agent-rules` and
> `END:nextjs-agent-rules` in [AGENTS.md](AGENTS.md). Keep project rules
> outside that block.

## Static export

The site is a static export (`output: "export"` with `trailingSlash: true`).
`pnpm build` writes every page, the sitemap, robots file, manifest and Open
Graph images to `out/`, which can be served by any static host. To preview it:

```bash
pnpm build
python3 -m http.server 4173 --directory out
```

Unmatched URLs show `src/app/global-not-found.tsx`, exported as `404.html`,
which GitHub Pages serves automatically. In `pnpm dev`, a URL with a parameter
missing from `generateStaticParams` shows an error instead of the 404 page;
this only happens in development.

Because there is no server, features that need one are not available:
proxy/middleware, redirects, rewrites, headers, Server Actions and the default
`next/image` loader.

### Environment variables

Both are optional locally and set by the deploy workflow.

| Variable                | Description                                                                                                                   |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`  | Public URL including the base path. Used for canonical URLs, sitemap, robots and images. Defaults to `http://localhost:3000`. |
| `NEXT_PUBLIC_BASE_PATH` | Path prefix when the site is not served at the domain root, such as `/official-site`. Defaults to empty.                      |

## Deploy

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) runs on pull
requests and pushes to `main`:

1. Lint, format check and type check.
2. Static build, with `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_BASE_PATH` taken
   from the GitHub Pages configuration.
3. On `main` only, upload `out/` and deploy it to GitHub Pages.

One-time setup in the repository: **Settings → Pages → Build and deployment →
Source: GitHub Actions**.

Without a custom domain, the site is served at
`https://<owner>.github.io/official-site/`. To use a custom domain, set it in
**Settings → Pages → Custom domain** and create the DNS records GitHub asks
for. The next deploy picks up the new URL and base path automatically.

## Scripts

| Command             | Description                          |
| ------------------- | ------------------------------------ |
| `pnpm dev`          | Start the development server.        |
| `pnpm build`        | Build the static export.             |
| `pnpm lint`         | Lint.                                |
| `pnpm lint:fix`     | Lint and auto-fix.                   |
| `pnpm format`       | Format with Prettier.                |
| `pnpm format:check` | Check formatting.                    |
| `pnpm ts:check`     | Generate route types and type-check. |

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

| Constant           | Description                                                    |
| ------------------ | -------------------------------------------------------------- |
| `SITE_URL`         | Public URL, from `NEXT_PUBLIC_SITE_URL`.                       |
| `BASE_PATH`        | Path prefix, from `NEXT_PUBLIC_BASE_PATH`.                     |
| `SITE_NAME`        | Brand name used in titles and structured data.                 |
| `LEGAL_EMAIL`      | Contact shown in the terms of use.                             |
| `PRIVACY_EMAIL`    | Data protection officer contact shown in the privacy policies. |
| `LEGAL_UPDATED_AT` | Last update date of the legal documents (`YYYY-MM-DD`).        |

## SEO

| Feature                | Where                                                                                                |
| ---------------------- | ---------------------------------------------------------------------------------------------------- |
| Title and description  | `generateMetadata` in each page, built with `buildPageMetadata`.                                     |
| Canonical and hreflang | `buildPageMetadata` (`en`, `pt-BR` and `x-default`).                                                 |
| Open Graph and X cards | `buildPageMetadata` and `src/app/[locale]/og.png/route.tsx`.                                         |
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
   add a **Domain** property with the site's domain. Search engines only read
   `robots.txt` at the domain root, so this step requires a custom domain.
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
    (root)/         # Root page that redirects to the preferred locale
    [locale]/       # Pages, layout and Open Graph image per locale
    global-not-found.tsx # Bilingual 404 page, exported as 404.html
    globals.css     # Tailwind theme with the brand colors and fonts
    sitemap.ts      # sitemap.xml
    robots.ts       # robots.txt
    manifest.ts     # manifest.webmanifest
  components/
    brand/          # Logo
    locale/         # Client-side locale redirect
    home/           # Home-only components
    layout/         # Header and footer
    motion/         # Scroll reveal animation
    seo/            # JSON-LD script
  legal/            # Legal document content, types and styles per account type
  locales/          # next-international setup and dictionaries
  seo/              # Page metadata builder
  constants.ts      # Site URL, base path, contacts and legal update date
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the commit convention and
[AGENTS.md](AGENTS.md) for code style rules.

## License

[BSD 3-Clause](LICENSE).
