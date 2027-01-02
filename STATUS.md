# Status log

Read this file first, whichever account or computer you are working from. It says where the project is, what has been decided, and what comes next. Update it at the end of every work session.

## Rules

1. Study before deciding. No decision is made without a written study of the options and the evidence behind it.
2. Use only the methods and tools taught in the module, and those asked for in the brief. The brief comes first where they differ. The few exceptions are listed at the end of docs/05-taught-methods.md; add nothing else without asking.
3. Work goes one step at a time, with an explanation of what was done and why.
4. The coursework brief (5COSC026W CW1, 2026/27) is the source of truth. Check every change against it.
5. Commit every change with a short, clear message. Update this log at the end of every session.
6. Keep the code simple, close to the lecture style, so it is easy to learn from.
7. Comment the code (Lecture 4). Keep comments short and casual, in lower case, and skip lines that explain themselves.
8. Keep to the sizes, colours, corners and timing at the top of `src/App.css`. White page, navy text and buttons, yellow marker pen lines, Gabarito headings. Recipes are photos with a category tab and the name under them, with no box around them.

## Where we are

- **Stage:** 6, add, edit and delete with validated forms: finished. This completes day 3, and it is merged into `main` and published.
- **Live site:** https://zainazayan.github.io/Advanced-Client-Side-Development-CW/ (publish with `npm run deploy`)
- **Taught methods and tools:** docs/05-taught-methods.md. Follow it when writing code.
- **Requirements and marking checklist:** docs/02-brief-in-full.md. Check work against Part D before calling any stage finished.
- **Next step:** day 4, 3 January 2027, on a new `search-and-filters` branch: search, filters and pages of results, then "What's in your kitchen?".

## Decisions

| No. | Decision | Status | Study |
|---|---|---|---|
| D1 | Application domain | **Decided: Recipe Collection** (student, 2026-12-31) | docs/01-brief-study.md |
| D2 | Data model and JSON file | **Decided: recommended model** (student, 2026-12-31) | docs/03-data-model-study.md |
| D3 | Styling: Bootstrap or custom CSS | **Decided: Bootstrap 5 and a small App.css** (2026-12-31) | docs/05-taught-methods.md |
| D4 | Server state: service layer with hooks, TanStack Query or Zustand | **Decided: TanStack Query over a service layer** (2026-12-31) | docs/05-taught-methods.md |
| D5 | Forms: useState or React Hook Form with Zod | **Decided: React Hook Form and Zod, controlled** (2026-12-31) | docs/05-taught-methods.md |
| D6 | Token storage | **Decided: localStorage through AuthContext, risks explained** (2026-12-31) | docs/05-taught-methods.md |
| D7 | Routing strategy on GitHub Pages | **Decided: HashRouter** (2026-12-31) | docs/05-taught-methods.md |
| D8 | Test runner: Vitest or Jest | **Decided: Vitest** (2026-12-31) | docs/05-taught-methods.md |
| D9 | Package versions | **Decided: current releases, TypeScript 6.0** (2026-12-31) | docs/05-taught-methods.md |
| D10 | Deployment method: gh-pages package or GitHub Actions | **Decided: gh-pages package** (2026-12-31) | docs/05-taught-methods.md |
| D11 | Look of the site and home page | **Changed: white page, navy text, moving dishes at the top, category tabs on the photos** (student, 2027-01-02) | docs/07-look-and-home-page-study.md |
| D12 | Name of the website | **Decided: Pinch & Simmer** (student, 2027-01-01). Set in `src/utils/appName.ts`, `index.html` and the README | docs/07-look-and-home-page-study.md |

## Plan

| Stage | Work | Criteria |
|---|---|---|
| 0 | Study the brief, choose the domain | all |
| 1 | Set up Vite, React, TypeScript, tests and a first deployment | 1, 9, 10 |
| 2 | Types, JSON data and service layer | 1, 2 |
| 3 | Layout, routes and not-found page | 3 |
| 4 | List and detail pages with loading, error and empty states | 2, 3 |
| 5 | Login, protected routes and logout | 6, 7 |
| 6 | Create, edit and delete, with validated forms | 4, 5 |
| 7 | Search and filters, responsive and accessibility checks | 8 |
| 8 | Complete the tests and review the code | 9 |
| 9 | README, evidence PDF, reflection and submission.txt | 10 |

## Five-day plan

| Day | Date | Work | Criteria |
|---|---|---|---|
| 1 | 31 Dec 2026 | Stages 0 to 4: study, set up, data and service, layout and routes, recipe list and recipe pages | 1, 2, 3 |
| 2 | 1 Jan 2027 | Stage 5: login, protected routes and logout. Favourites in Zustand | 6, 7 |
| 3 | 2 Jan 2027 | Stage 6: add, edit and delete recipes, with validated forms | 4, 5 |
| 4 | 3 Jan 2027 | Stage 7: search, filters and pages of results. Responsive and accessibility checks | 8 |
| 5 | 4 Jan 2027 | Stages 8 and 9: complete the tests, review the code, README, evidence PDF, reflection and submission.txt | 9, 10 |

For each part: build it and commit each change, check it against the brief and lecture notes and commit improvements, then check it against the marking scheme and commit improvements.

## Required features and when they are built

| No. | Feature (brief, section 5) | Status |
|---|---|---|
| 1 | React and TypeScript | Done for the current pages, checked again each day |
| 2 | Routing | Done. The add, edit and favourites pages are protected |
| 3 | Data from JSON with `fetch` | Done |
| 4 | Loading and error states | Done, for loading, adding, editing and deleting |
| 5 | Create, read, update, delete | Done, with a short delay in the service so saving can be seen |
| 6 | Forms and validation | Done. The recipe form has rules for all nine fields |
| 7 | Login, protected routes, logout | Done, with the token storage explanation in the README |
| 8 | `useState` and Zustand | Done. Explained in the README |
| 9 | Responsive design | Done for the current pages, full check on day 4 |
| 10 | Accessibility | Done for the current pages, full check on day 4 |
| 11 | Reusable components in two or more places | Done: PageHeader, RecipeResults, RecipeFacts, RecipeImage, RecipePhoto, RecipeStatus, RecipeForm, TextField, TextAreaField, SelectField, LoadingMessage, ErrorMessage |
| 12 | Tests | Done for the current pages, added to each day |
| 13 | Commit history | Ongoing |
| 14 | GitHub Pages | Live, published again each day |
| 15 | Documentation and evidence | README started. Screenshots, evidence PDF and reflection on day 5 |

## Branches

`main` holds finished, checked work. Each part is built on its own branch, so unfinished work never breaks `main`.

1. Start a branch from `main`: `git switch main`, `git pull`, then `git switch -c add-edit-delete`.
2. Build the part there, with a commit for every change, and push the branch.
3. Check it: tests, lint, build, the brief and the marking scheme.
4. When the student confirms it, merge it into `main` with `git merge --no-ff add-edit-delete`, so every commit stays in the history.
5. Push `main`, then publish the site from `main` with `npm run deploy`.

| Day | Branch |
|---|---|
| 3 | `add-edit-delete` |
| 4 | `search-and-filters` |
| 5 | `tests-and-docs` |

Days 1 and 2 were built on `develop`, which is no longer used.

## Log

### 2026-12-31, session 1

- Read the whole brief and the text of the 12 lecture and tutorial files received so far.
- Wrote docs/01-brief-study.md: requirements, places where the taught material would cost marks, and a comparison of the five domains.
- Not yet received: `campus frontend.zip`, `requiredFiles.zip`, `Vitest notes.txt`, the Week 02, 03, 04, 05, 08 and 12 material, and the tutorial 03 recording. D4 should wait for the Week 08 state management files.
- No application code written.

### 2026-12-31, session 1, second part

- Studied the brief in three passes: full text, every page as an image, then a word-by-word comparison of our notes against it.
- Went through the marking scheme in five passes, each with a different question.
- Wrote docs/02-brief-in-full.md: every requirement, the full marking scheme, the analysis, and a 100/100 checklist.
- Found that our copy of the brief has no Section 14, although its front page refers to one for vivas and authenticity.
- No application code written.

### 2026-12-31, session 1, third part

- The student chose Recipe Collection (D1).
- Wrote docs/03-data-model-study.md, with a proposed recipe model for approval (D2).
- No application code written.

### 2026-12-31, session 1, fourth part

- The student approved the recommended data model (D2).
- Tested the current package versions together in a throwaway project: tests, build, base path, routes and console were all clean.
- Wrote docs/04-tools-study.md, with recommendations for D3 and D5 to D10.
- No application code written.

### 2026-12-31, session 1, fifth part

- Studied all 23 lecture, tutorial and example files twice, including picture-only slides and the transcript of the Tutorial 03 recording.
- Wrote docs/05-taught-methods.md: the taught method for each area, notes on every source, and a cross-check against the brief.
- Decided D3 to D10 by the rule of using taught tools and the tools in the brief. Tested them together in a throwaway project.
- No application code written.

### 2026-12-31, session 1, sixth part

- Set up Vite, React and TypeScript, ESLint, Vitest with a first test, and the libraries in docs/05-taught-methods.md.
- Set the base path and the deploy script for GitHub Pages. Nothing is published yet.
- Added set up and run instructions to the README.
- Checked with a fresh clone: install, tests, lint and build pass, and the page opens with no console errors.

### 2026-12-31, session 1, seventh part

- Published the starter page to the `gh-pages` branch with `npm run deploy`. The live page still has to be checked in a browser.
- Added the recipe types, 12 recipes in `public/data/recipes.json`, and `recipeService` (list, get, create, update, remove) with tests written first.
- The JSON path is defined once, in `src/services/recipeService.ts`. Changes are kept in memory, so they are lost on refresh; the app must tell the user this (stage 3).

### 2026-12-31, session 1, eighth part

- Added the shared layout (navigation bar, footer, skip button, notice that changes are lost on refresh), page titles, and routes for home, recipes and not found, using `HashRouter`.
- Checked at 375 px and 1280 px: no sideways scrolling, no console errors, and every route survives a refresh.
- The recipes page only has a heading. Its list comes in stage 4.

### 2026-12-31, session 1, ninth part (end of day 1)

- Split the remaining work into five days (see the five-day plan).
- Added TanStack Query hooks, recipe cards, the recipe list, a page for each recipe and the three quickest recipes on the home page.
- Loading, error, empty and not-found states tested, and checked in a browser with a slow, failing and empty JSON file.
- Check against the brief and lecture notes: clearer picture descriptions, chilling time added to the mousse, keyboard focus kept after "Try again".
- Check against the marking scheme (criteria 1 to 3): moved the repeated loading, error and empty messages into one component.
- Results: 56 tests pass. Lighthouse accessibility is 100 on Home and Recipes in a local run. The final screenshots still have to be taken in Chrome.

### 2026-12-31, session 1, tenth part

- Gave the site its own look: a recipe box with index cards, category tabs and a checked tablecloth strip. All of it is CSS in `src/App.css` on top of Bootstrap.
- Simplified the recipe service and removed props that were not needed, so the code is easier to follow.
- Checked again at 375 px and 1280 px: no sideways scrolling, no console errors, no accessibility problems found by axe.

### 2026-12-31, session 1, eleventh part: full check of day 1

- Read every file again and compared it with the brief, the marking scheme and docs/05-taught-methods.md.
- Fixed: faint focus outline on buttons and menu links, category shown differently on the recipe page, uneven card layout, plain home page, and a README clone command that fetched the empty `main` branch.
- Added the feature list and JSON explanation to the README, and the table of required features above.

### 2026-12-31, session 1, twelfth part

- Gave each of the 12 recipes its own drawing in `public/images/`, with an optional `image` field in the data. Recipes without one show the picture for their category.
- For day 3: the edit form has no image field, so saving an edit must keep the recipe's `image`.

### 2026-12-31, session 1, thirteenth part

- The drawings will be replaced with food photos, which the student is choosing. Until then the drawings stay.
- The site is ready for them: photos of any shape are cropped to fit. To add one, put a small `.jpg` or `.webp` (about 800 px wide) in `public/images/` and set the recipe's `image` in `public/data/recipes.json`.
- Use photos that are free to use, and list who took each one in the README.

### 2027-01-01, day 2

- Studied login and favourites first (docs/06-login-and-favourites-study.md).
- Added the demo login with a two-hour token, the login page with validation, protected routes, logout, and automatic logout when the token runs out.
- Added favourites in Zustand, with a heart button on every card and recipe page and a protected favourites page. They are cleared on logout.
- Check against the brief and lecture notes: keyboard focus kept when a card leaves the favourites page, and a greeting that uses the logged-in name.
- Check against the marking scheme (criteria 6 and 7): token storage, XSS risk and the choice of state explained in the README.
- For day 3: the service should refuse to add, edit or delete without a valid session, deleting a recipe should also take it out of the favourites, and the add and edit routes go inside `RequireAuth`.

- Later the same day: swapped all 12 recipes for dishes the student chose, each with its own photo.
- Gave the site a warmer look from pictures the student liked, after checking each idea (docs/07-look-and-home-page-study.md): cream page, serif headings, bigger photos with the heart on top, three recipe cards fanned out on the home page, and a link for each category.
- A category link opens `/recipes/category/Lunch`, read with `useParams`.
- For day 4, after the search and filters: a simple "What's in your kitchen?", where you pick ingredients and see the recipes that use them. Plain array methods, no ranking.
- Checked all the code against the lecture files and replaced what was not taught: `useSearchParams`, `startTransition`, extra TanStack Query settings, a font package and a store shortcut. The exceptions that stay are in docs/05-taught-methods.md.
- Changed to one branch for each part, and merged days 1 and 2 into `main`.
- Brought back the "You are logged out" message on the `logout-message` branch, with `useState` in `AuthProvider`.
- Swapped the category drawings for five pictures the student chose, on the `category-pictures` branch.
- Put all five category pictures on the same cream and pink background, with more space around the food and a mild outline around each card.
- Full check of days 1 and 2 against the brief, lecture notes and marking scheme, on the `full-check` branch. Fixed a recipe page that said "Recipe not found" when the whole data file was missing, and added simple comments to the code.
- Still to do: find out where the photos and category pictures came from and credit them in the README.

### 2027-01-02, day 3

- Added the recipe service rules: a short wait before each change, and a 401 error if the user is not logged in.
- Added one recipe form for adding and editing, with controlled fields, nine rules in Zod, and a button that only works when everything is correct.
- Added the add page, the edit page and the delete box. Each shows its own error, and a short message when it worked. Pages update without a refresh.
- Editing keeps the recipe's picture. Deleting also takes the recipe out of the favourites.
- Differences from the lecture guide and the reasons are in docs/05-taught-methods.md, section 5.
- Found while testing: a failed save left the save button switched off. Fixed by keeping the error in `useState`.
- To see an error on purpose, for the evidence screenshots: log in, open the edit page, clear the site's local storage in the browser tools, then press save.

### 2027-01-02, new look

- Feedback on the site: the font, the cream background and the cards made it look generic.
- Tried a design with round plates and a big tablecloth on the `new-look` branch. The student found it crowded, so it was not used.
- The student then picked a calm photo grid from two pictures. It was built on the `calm-look` branch. The study is the last section of docs/07-look-and-home-page-study.md.
- Took the boxes off the recipes, categories, login page and recipe form. `RecipeItem` replaces `RecipeCard`. `CardFan` and `CategoryTab` are not needed any more.
- Cut the category pictures out of their backgrounds, so they sit on any colour.
- The student wanted a colour and not white, and picked sage green out of four they chose themselves (the others were lilac, dusty pink and pale blue).

### 2027-01-02, redesign

- The student said the sage green site looked worse than the first version, and asked for a proper study and a redesign of every part.
- Studied recipe sites, form rules and what makes a site look unprofessional. Notes and the list of changes are in the last section of docs/07-look-and-home-page-study.md.
- Built it on the `redesign` branch. `CategoryTab` is back, `LoadingGrid` is new. No new packages.
- The student wanted a different top for the home page, sent a picture of one they like, and picked the noodles out of three tries. `TopDishes` moves through four dishes in a circle. `HomePhotos` was taken out again. Dots choose the dish, and the header is slimmer.
- The categories have no boxes now, only a marker pen line under each name.
- All 162 tests pass. Adding, editing, deleting, login and favourites were checked in a browser on phone and laptop sizes.
- The student said yes. Merged into `main` and published on 2 January.
- Next: day 4, search and filters, on a new `search-and-filters` branch.
