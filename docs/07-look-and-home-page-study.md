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

The sections above describe the first look. It was called generic because of the serif font, the cream background, and because every recipe, category and form sat inside a card. This section replaces it.

| Design | Result |
|---|---|
| Round plates on a checked tablecloth, with a yellow band | Tried and not used. Too many strong things next to each other |
| A list with small photos on pale blue | Drawn as a picture. Tidy, but the food is small |
| A photo grid on white with one green | **Chosen by the student** |

| Part | Now | Where it comes from |
|---|---|---|
| Recipes | Square photos in rows, with the name, category and time as plain text under them | Bootstrap grid (Lecture 4) and flexible images (Lecture 8) |
| Home page | A plain heading, one photo, the five categories and four quick recipes | |
| Categories | The five pictures with no background | CSS Grid, Lecture 8 |
| Login and recipe form | No box around them | |
| Font | Work Sans for everything | Google Fonts, Lecture 4 |
| Colours | Sage green page, dark text, dark green buttons and links. White boxes to type in. Red only for errors and deleting | Custom properties, Lecture 8 |

The page was white at first. The student then tried four background colours on the real home page and picked sage green. Text contrast on sage: main text 8.7 to 1, small grey text 5.8, links 5.4, errors 5.0. Lecture 8 asks for at least 4.5.

Checked against the brief: it does not ask for any style, and both Bootstrap and custom CSS are accepted (section 5). For criterion 8, there is no sideways scrolling at 375 px or 1280 px, and contrast, `alt` text and keyboard focus are kept. No new tools or React features were added.
