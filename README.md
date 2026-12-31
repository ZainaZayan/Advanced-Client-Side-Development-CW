# Recipe Collection

A responsive single page application for browsing, adding and managing recipes. Built with React and TypeScript.

**Live site:** https://zainazayan.github.io/Advanced-Client-Side-Development-CW/

> In development. Features and screenshots are added as each stage is finished. See [STATUS.md](STATUS.md) for progress.

## Set up and run

You need [Node.js](https://nodejs.org) 22.12 or later, or 24.

```bash
git clone -b develop https://github.com/ZainaZayan/Advanced-Client-Side-Development-CW.git
cd Advanced-Client-Side-Development-CW
npm install
npm run dev
```

Open the address shown in the terminal, normally http://localhost:5173/Advanced-Client-Side-Development-CW/.

## Features so far

- Browse all the recipes as cards, and see the three quickest on the home page
- Open a recipe to see its times, servings, ingredients and method
- Loading, error, empty and not-found messages, with a way to try again
- Works on phones and laptops, and with only a keyboard

## Recipe data

The recipes are in `public/data/recipes.json`, which is a list of 12 recipes. The app reads it with `fetch` in `src/services/recipeService.ts`. Each recipe looks like this:

```json
{
  "id": 4,
  "title": "Chickpea and Herb Salad",
  "description": "A fresh salad with crunchy vegetables and a lemon dressing. No cooking needed.",
  "category": "Lunch",
  "difficulty": "Easy",
  "prepMinutes": 15,
  "cookMinutes": 0,
  "servings": 2,
  "ingredients": ["400 g tin of chickpeas, drained", "Half a cucumber, diced"],
  "steps": ["Put the chickpeas and vegetables in a large bowl.", "Add the dressing and toss well."],
  "image": "images/chickpea-and-herb-salad.svg"
}
```

| Field | Type | Notes |
|---|---|---|
| `id` | number | Different for every recipe |
| `title`, `description` | text | Shown on the card and the recipe page |
| `category` | text | Breakfast, Lunch, Dinner, Dessert or Snack |
| `difficulty` | text | Easy, Medium or Hard |
| `prepMinutes`, `cookMinutes` | number | In minutes. The app adds them up for the total time |
| `servings` | number | How many people it feeds |
| `ingredients`, `steps` | list of text | In the order they are shown |
| `image` | text | Optional. A drawing in `public/images/`. Recipes without one show the picture for their category |

The app can't write to this file, so changes are lost when the page is refreshed. The app tells the user this.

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
