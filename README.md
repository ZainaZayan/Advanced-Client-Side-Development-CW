# Recipe Collection

A responsive single page application for browsing, adding and managing recipes. Built with React and TypeScript.

**Live site:** https://zainazayan.github.io/Advanced-Client-Side-Development-CW/

> In development. Features and screenshots are added as each stage is finished. See [STATUS.md](STATUS.md) for progress.

## Set up and run

You need [Node.js](https://nodejs.org) 22.12 or later, or 24.

```bash
git clone https://github.com/ZainaZayan/Advanced-Client-Side-Development-CW.git
cd Advanced-Client-Side-Development-CW
npm install
npm run dev
```

Open the address shown in the terminal, normally http://localhost:5173/Advanced-Client-Side-Development-CW/.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm test` | Runs all tests once |
| `npm run test:watch` | Runs the tests again whenever a file changes |
| `npm run lint` | Checks the code with ESLint |
| `npm run build` | Checks the types and builds the site into `dist/` |
| `npm run preview` | Serves the built site locally |
| `npm run deploy` | Builds the site and publishes it to GitHub Pages |

## Tests

The tests use Vitest, React Testing Library and happy-dom. Test files sit beside the code they cover and end in `.test.ts` or `.test.tsx`. The configuration is in `vite.config.ts` and `src/setupTests.ts`.
