# Swyam Sharma’s portfolio

The portfolio brings together my software engineering projects, research, security work, and hackathons. It runs on the Next.js App Router with React, TypeScript, and Tailwind CSS. [Live portfolio](https://swyamsharma.vercel.app/)

## Local development

Use Node.js 22 or newer and pnpm. Install the locked dependencies and start the development server.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). The portfolio and project pages work without external service credentials. To enable analytics or the contact form locally, copy `.env.example` to `.env.local` and set the relevant values.

| Setting | Purpose |
| --- | --- |
| `NEXT_PUBLIC_FORMSPREE_FORM_ID` | Forwards the contact form to Swyam’s inbox. |
| `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` | Enables analytics for the configured PostHog project. |
| `NEXT_PUBLIC_POSTHOG_HOST` | Selects the PostHog ingestion host. |
| `OWNER_KEY` | Server-only key for the owner’s analytics opt-out. |

## Editing the portfolio

- **Projects.** The project collection in `src/portfolio/projects/data.ts` supplies the archive, detail pages, and sitemap. Keep existing project IDs stable for shared URLs. Include a personal contribution, a concrete decision, and public evidence where available.
- **Experience and recognition.** Update `src/portfolio/record/record.ts` and its section component for internships, community work, selected hackathons, and open-source contributions. Lifetime hackathon wins and individual competition placements are separate facts.
- **Résumé and media.** The public PDF is `public/Swyam-Sharma-Resume.pdf`. Existing résumé and social links remain reachable through `/resume`, `/go/resume`, `/go/github`, and `/go/linkedin`. Project demos and posters are in `public/videos`. A public project website or demo is sufficient for private-source work.
- **Sharing and indexing.** The social card is rendered from bundled fonts in `src/app/opengraph-image.tsx`. The sitemap lists the home page, project archive, project pages, and privacy page under the production domain.

## Review and release

Run the production build and start it locally.

```sh
pnpm build
pnpm start
```

Check the home page, project search, a case study, résumé download, contact links, and both themes. Test on a narrow screen and with keyboard navigation. Open a pull request against `main` and review its Vercel preview before merging. The existing Vercel project deploys the production branch to [swyamsharma.vercel.app](https://swyamsharma.vercel.app/).

## Credits

The current portfolio adapts the MIT-licensed work of Aditya Ojha. The earlier portfolio used Dillion Verma’s MIT-licensed template. Their notices accompany the source. The case studies identify project collaborators and link to the relevant demos, repositories, or publications. [Aditya Ojha’s source](https://github.com/AdityaKodez/adityaojha/tree/c2d99af01d0872116c263c04885fe062d163d3fb) · [Dillion Verma’s template](https://github.com/dillionverma/portfolio) · [License](./LICENSE)
