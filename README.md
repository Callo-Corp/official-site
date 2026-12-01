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

## Google Search Console

After the first deploy to the production domain:

1. Open [Google Search Console](https://search.google.com/search-console) and
   add a **Domain** property with the site's domain.
2. Verify ownership with the DNS TXT record Google provides. If you use the
   **URL prefix** property with the HTML tag method instead, add the token to
   `verification.google` in `generateMetadata` of
   `src/app/[locale]/layout.tsx`.
3. Go to **Sitemaps** and submit `https://<domain>/sitemap.xml`.
4. Use **URL Inspection** on `/en/` and `/pt/` and click **Request indexing**.
5. Check **Pages** and **Enhancements** in the following days for indexing and
   structured data errors.

See [CONTRIBUTING.md](CONTRIBUTING.md) and [AGENTS.md](AGENTS.md).

## License

[BSD 3-Clause](LICENSE).
