# Vinay Kumar · Java Backend Developer

Single-page portfolio built with React, TypeScript, Vite, Tailwind CSS, Motion, and Lucide React. The supplied portrait is served as an optimized WebP; CSS perspective and Motion springs provide depth without WebGL.

## Run in VS Code

Open this folder in VS Code, install Node.js 22+ and pnpm 10+, and use the integrated terminal:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL printed by Vite. Run `pnpm verify` for TypeScript and the production build; run `pnpm preview` to inspect the built site locally.

## Structure

```text
public/
  favicon.svg
  robots.txt
  vinay.webp
src/
  main.tsx                React entrypoint
  App.tsx                 Navigation, profile, portfolio, resume, and contact
  ui.tsx                  Shared sections, buttons, filters, and disclosures
  data.ts                 Profile, skills, work, and document configuration
  styles.css              Fonts, theme tokens, accessibility, and animation
  Engineering.tsx         Interactive engineering lab
  engineering-data.ts     Reference architecture, runbooks, cases, and audit
  GitHubActivity.tsx      Public API feed and contribution calendar
  contributions.json      Dated snapshot of GitHub’s public calendar
```

## Configure and deploy

- Build with `pnpm install --frozen-lockfile && pnpm verify`; deploy the contents of `dist/` to a static HTTPS host. No database, credentials, or backend service are required. The site is configured for a root deployment.
- Once the public URL is known, add a canonical URL, absolute Open Graph image and page URLs, and a one-page sitemap; reference that sitemap in `public/robots.txt`.
- Update `src/data.ts` with verified credential, award, or project entries when available. Add resume metadata only after confirming the document date. Verify Google Drive sharing and download permissions.
- Repository data uses GitHub’s unauthenticated REST API and a five-minute in-memory cache. The contribution graph is a dated snapshot of `https://github.com/users/vi362/contributions`; refresh the date span and chronological intensity levels together. Live contribution details remain available on GitHub.
- The contact form hands off to the visitor’s mail client. It does not send or store messages. Only the theme preference is saved in browser storage; the audit and other interactions stay in memory.
