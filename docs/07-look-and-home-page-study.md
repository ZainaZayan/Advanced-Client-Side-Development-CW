# Look and home page study

Written on 1 January 2027, before changing the design. The student shared three pictures of recipe apps as ideas. Each idea was checked against the brief, the lecture notes and the rule that the code stays simple.

## What the brief and lectures allow

- The brief leaves the design open. Bootstrap or custom CSS are both fine. The site must work at about 375 px and 1280 px with no sideways scrolling, and score 90 or more for accessibility (criterion 8).
- Lecture 8: shared colours in CSS custom properties, flexible images, text contrast of at least 4.5:1, `alt=""` for decorative pictures.
- Week 08: no global state for something the page can work out by itself.

## Each idea

| Idea | Decision | Why |
|---|---|---|
| Cream page and serif headings | Used | A few custom properties and one Google Font |
| Photos grouped at the top of the home page | Used, as three recipe cards held like playing cards | One small component and a few CSS rules. Each card is a link to its recipe |
| Category buttons | Used, with a picture the student chose for each category | Plain links built with `map` |
| Big photos with a heart on top | Used | Same button as before, moved with CSS |
| Search box | Day 4 | Already planned with the filters |
| "What's in your kitchen?" | Day 4, a simple version | Pick ingredients from a list and see the recipes that use them, with `filter`, `some` and `includes`. No ranking. The search and filters come first |
| Sliding carousel | Not used | Hard to make accessible without extra code |
| App-style menu along the bottom | Not used | A second menu with the same links as the one at the top |

Kept from before, so the site has its own character: the tablecloth strip, the category tabs, the navy text and the yellow highlighter.

## How a category link works

The link goes to `/recipes/category/Lunch`. The route is `recipes/category/:category`, and the recipes page reads the category with `useParams`, the same way the recipe page reads its `:id` (Week 05). It then filters the list with `filter`. The category survives a refresh and the back button, with no extra state. A category that does not exist shows every recipe.

The first version used `useSearchParams`, which the module does not teach, so it was replaced on the same day.

## Font

Young Serif from Google Fonts, linked in `index.html`. Lecture 4 uses Google Fonts the same way. If it can't load, headings use Georgia.

## Name

Pinch & Simmer, chosen by the student on 1 January 2027. The app reads it from `src/utils/appName.ts`. `index.html` and the README title must be changed at the same time.
