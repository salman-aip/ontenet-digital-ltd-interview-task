# NITRO Energy Drink

A responsive NITRO energy drink landing page built with Next.js. It features animated can artwork, a five-flavour lineup, and a mobile navigation menu.

## Getting Started

Install dependencies and start the development server:

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Available Scripts

| Command      | Description                  |
| ------------ | ---------------------------- |
| `pnpm dev`   | Start the development server |
| `pnpm lint`  | Run ESLint                   |
| `pnpm build` | Create a production build    |
| `pnpm start` | Serve the production build   |

Run `pnpm build` before `pnpm start`.

## Built With

- Next.js 15 and React 19
- TypeScript
- Tailwind CSS 4
- Anton and Archivo fonts via `next/font`

## Project Structure

- `src/app/` — app layout, global styles, and home page
- `src/components/` — navigation, footer, and landing-page sections
- `src/data/flavors.ts` — flavour lineup content
- `public/images/` — product and page artwork
