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

---

## New look, 2 January 2027

The first look was called generic: the serif font, the cream background, and "literally everything is behind a card". The sections above describe that first look. This one replaces it.

### What was wrong

| Part | Problem |
|---|---|
| Cards | Every recipe, category, form and photo sat in a white box with a border and round corners. Nothing stood out |
| Background | Cream with a serif heading is used by a lot of food websites |
| Font | Young Serif for headings, and the computer's default font for everything else |

### What replaces it

The idea: the site is a table, and the recipes are plates on it.

| Part | Now | Where it comes from |
|---|---|---|
| Recipes | Photos cut into circles with a white rim, like plates. The name and time are plain text under them | `border-radius` and `object-fit`, core CSS in Lecture 4 and flexible images in Lecture 8 |
| Top of the home page | A checked tablecloth across the whole screen, with three plates | CSS gradients, Lecture 4 |
| Categories | The five pictures with no background, on a yellow band | One colour and flexbox, Lecture 8 |
| Recipe page, login and recipe form | No box. Spacing and headings keep things apart | Spacing and headings |
| Headings | Shrikhand, a heavy slanted font like an old diner sign | Google Fonts, Lecture 4 |
| Other text | Karla | Google Fonts, Lecture 4 |
| Background | White, so the food brings the colour | |

### Checked against the brief

- The brief does not ask for cards or any other style. Bootstrap or custom CSS are both accepted (section 5).
- Criterion 8: no sideways scrolling at 375 px or 1280 px, text contrast kept, `alt` text and keyboard focus unchanged. Names on the tablecloth have a white background so they are easy to read.
- Criterion 1: still more than six reusable components. `RecipePlate` and `LaidTable` replace `RecipeCard` and `CardFan`. `CategoryTab` is not needed any more.
- No new tools or React features.
