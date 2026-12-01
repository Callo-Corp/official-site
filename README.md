# official-site

Official website of the Callo platform, built with Next.js (static export),
TypeScript, Tailwind CSS and next-international (English and Portuguese).

## Getting started

```bash
pnpm install
pnpm dev
```

## Environment variables

Optional locally; set by the deploy workflow.

| Variable                | Description                            |
| ----------------------- | -------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`  | Public URL, including the base path.   |
| `NEXT_PUBLIC_BASE_PATH` | Path prefix, such as `/official-site`. |

## Scripts

| Command         | Description                          |
| --------------- | ------------------------------------ |
| `pnpm dev`      | Start the development server.        |
| `pnpm build`    | Build the static export to `out/`.   |
| `pnpm lint:fix` | Lint and auto-fix.                   |
| `pnpm format`   | Format with Prettier.                |
| `pnpm ts:check` | Generate route types and type-check. |

## Deploy

[`deploy.yml`](.github/workflows/deploy.yml) checks and builds on every pull
request and deploys `main` to GitHub Pages. Enable it once in **Settings →
Pages → Source: GitHub Actions**.

## Project structure

```
src/
  app/
    (root)/         # Redirects / to the preferred locale
    [locale]/       # Pages, layout and Open Graph image
    global-not-found.tsx
    sitemap.ts, robots.ts, manifest.ts
  components/       # UI components by area
  legal/            # Terms and privacy policies by account type
  locales/          # UI translations
  seo/              # Page metadata builder
  constants.ts      # Site URL, contacts and legal update date
```

See [CONTRIBUTING.md](CONTRIBUTING.md) and [AGENTS.md](AGENTS.md).

## License

[BSD 3-Clause](LICENSE).
