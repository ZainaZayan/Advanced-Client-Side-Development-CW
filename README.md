# Pinch & Simmer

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

## Features so far

- Browse all the recipes as cards, and see the three quickest on the home page
- Pick a category on the home page to see only those recipes
- Open a recipe to see its times, servings, ingredients and method
- Log in and log out. Login lasts two hours and survives a refresh
- Add, edit and delete recipes when logged in. Deleting asks first, and the pages update straight away
- A recipe form that checks every box, explains mistakes and only turns on its button when everything is correct
- A short message after each change, and a clear error if it didn't work
- Save favourite recipes and see them on a page only logged-in users can open
- Loading, error, empty and not-found messages, with a way to try again
- Works on phones and laptops, and with only a keyboard

## Logging in

This is a practice login. Don't use a real password.

| Email | Password |
|---|---|
| `cook@example.com` | `pancakes` |

### Is it secure?

No, it only shows how logging in works. It does not protect anything real.

- **The password is checked in the browser.** Anyone can read the code and find the password, or skip the check. A real app has to check passwords and permissions on a server.
- **The token is kept in `localStorage`.** This keeps people logged in after a refresh, and it is simple. The risk is cross-site scripting (XSS): if an attacker gets a script to run on the page, it can read `localStorage`, copy the token and use it until it runs out.
- **What lowers the risk here:** the token is fake and ends after two hours, the password is never saved, React escapes the text it shows, and the app never uses `dangerouslySetInnerHTML`.
- **What a real app should do:** keep the token in an `HttpOnly`, `Secure`, `SameSite` cookie, which scripts can't read, protect against CSRF, and check every request on the server.
- **Protected pages are only hidden.** They stop people opening a page by accident, but they are not real security.

## Where the app keeps its data

| Data | Kept in | Why |
|---|---|---|
| Recipes | TanStack Query | They are loaded from outside the app. It handles loading, errors and caching, so the same file isn't fetched on every page |
| The logged-in user | `AuthContext` | The menu, protected pages and heart buttons all need it, and it rarely changes |
| Favourites | Zustand | The cards, menu and favourites page share them. Only the recipe ids are kept, so recipes are never stored twice |
| The "Soup was added" message | Zustand | One page sets it and the next page shows it |
| Form fields, the open menu, the delete box, the closed notice | `useState` | Only one component needs each of them |

## Recipe data

The recipes are in `public/data/recipes.json`, which is a list of 12 recipes. The app reads it with `fetch` in `src/services/recipeService.ts`. Each recipe looks like this:

```json
{
  "id": 4,
  "title": "Prawn Fried Noodles",
  "description": "Stir-fried egg noodles with juicy prawns, crunchy vegetables and a savoury soy sauce.",
  "category": "Lunch",
  "difficulty": "Easy",
  "prepMinutes": 15,
  "cookMinutes": 10,
  "servings": 2,
  "ingredients": ["200 g dried thin egg noodles", "2 tbsp sunflower oil"],
  "steps": ["Cook the noodles following the packet.", "Mix the sauces in a small bowl."],
  "image": "images/prawn-fried-noodles.webp"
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
| `image` | text | Optional. A picture in `public/images/`. Recipes without one show the picture for their category |

The app can't write to this file, so changes are lost when the page is refreshed. The app tells the user this.

### What the form checks

| Field | Rule |
|---|---|
| Title | 3 to 80 characters |
| Description | 10 to 200 characters |
| Category, difficulty | One must be chosen |
| Preparation time | Whole number from 1 to 600 |
| Cooking time | Whole number from 0 to 600 |
| Servings | Whole number from 1 to 50 |
| Ingredients, method | At least one line each |

The rules are in `src/utils/recipeForm.ts`, written with Zod. React Hook Form runs them.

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
