# Siddhartha's portfolio

The site I use to show clients what I can build: [siddhartha-portfolio-dev.vercel.app](https://siddhartha-portfolio-dev.vercel.app)

![The homepage headline above three products on blue, terracotta and green](public/og-preview.png)

The homepage opens with three products I've built, two of them recreated so visitors can use them. Each project has its own colour and a case study with something to try, and an AI assistant answers questions about my work.

## Run it

You need Node.js 22 or newer.

```bash
npm install
npm run dev
```

That runs everything except the assistant's replies, which come from a Vercel function. To include them, use the [Vercel CLI](https://vercel.com/docs/cli) and put a [Groq](https://console.groq.com) key named `GROQ_API_KEY` in `.env.local`. Never commit that file.

```bash
vercel dev
```

## How it's organised

```text
content/          Career facts, projects and case studies. Plain data, no React.
src/
  routes/         One thin file per page
  features/       home, work, case-study, chat
  layout/         Header, footer and page shell
  components/     Shared interface pieces and product visuals
  lib/            Hooks and helpers
  styles/         Theme tokens and global styles
server/chat/      The assistant's prompt, input checks, rate limit and AI provider
api/chat.ts       The Vercel function that connects them
e2e/              Browser tests
```

- **Facts live in one place.** The pages, assistant, sitemap and `llms.txt` all read from `content/`. The resume PDF is the exception and is updated by hand.
- **Imports go one way:** routes, then features, then components, then lib. Features never import each other. ESLint enforces this.
- **Colours live in two files:** the theme in [tokens.css](src/styles/tokens.css) and each project's colour in [tones.css](src/styles/tones.css). A test checks that all their text colours have enough contrast.

## Change something

| To do this | Edit |
|---|---|
| Update your details, roles or skills | `content/profile.ts`, `experience.ts`, `skills.ts` |
| Add a project | A file in `content/projects/`, listed in its `index.ts` |
| Give it a colour and picture | `src/styles/tones.css` and `src/components/visuals/ProjectPicture.tsx` |
| Write its case study | A file in `content/case-studies/`, listed in its `index.ts` |
| Add an interactive demo | A component in `src/features/case-study/demos/`, listed in `demoRegistry.ts` |
| Change the share image | `scripts/share-image.mjs`, then `npm run share-image` |

## Decisions worth knowing

- **Every page is built as HTML ahead of time** with React Router, so pages open directly, load quickly and have their own title and description.
- **Product visuals are drawn in code,** not images, so they stay sharp, load quickly and can be used. Only the Koflip screenshot is an image.
- **The chat downloads only when opened,** so visitors who don't use it don't pay for it.
- **Motion is optional.** With reduced motion turned on, everything still works without the animation.
- **The assistant reads the same content as the pages,** case studies included. It all fits in one prompt, so there is no search index to keep in step.
- **Each chat answer takes one AI request,** because the daily allowance is small. Project cards come from the links in the reply, and the enquiry tool carries its own message. The assistant can only draft an email. The visitor sends it.
- **The chat has two rate limits.** A Vercel Firewall rule allows 20 requests per address every 10 minutes. It's a setting on the Vercel project, not in this repo. The code also stops bursts of more than 5 a minute.

## Checks

| Command | What it checks |
|---|---|
| `npm run typecheck` | Types |
| `npm run lint` | Code rules, including import direction |
| `npm run format:check` | Formatting |
| `npm test` | Content, chat and colour contrast |
| `npm run eval:chat` | Asks the real AI 23 questions and saves its answers in `eval-results/`. Uses 23 of the 100 requests a day that visitors share |
| `npm run test:e2e` | Every page in both themes, on desktop and phone: accessibility, errors, links and the main interactions |

The browser tests use the built site, so run `npm run build` first. On your own computer they need Google Chrome.

GitHub runs all of these except `eval:chat` on every pull request. See [checks.yml](.github/workflows/checks.yml).

## Deploy

The site is set up for Vercel, with `GROQ_API_KEY` set in the project's environment variables. [vercel.json](vercel.json) holds the rest of the settings.

## Reuse

The code is here for reference. Please don't reuse the content, resume, branding or project images without permission.
