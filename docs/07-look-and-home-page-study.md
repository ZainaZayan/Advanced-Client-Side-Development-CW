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

---

## Redesign, 2 January 2027

The sage green version looked flat: every page was one colour, with small headings and nothing leading the eye. This section replaces the one above.

### What was read

- [Baymard: list items](https://baymard.com/blog/list-item-design-ecommerce): every item in a list shows the same facts, in the same place.
- [Baymard: forms](https://baymard.com/blog/form-design) and [web.dev: form design](https://web.dev/learn/forms/design-basics): one main column, labels above the boxes, text of at least 16px, big boxes that are easy to tap, and errors next to the box they are about.
- [Vercel: interface guidelines](https://vercel.com/design/guidelines): touch targets of at least 44px, motion that respects the reduced motion setting, and colours set on drop-downs.
- [A review of the NYT Cooking app](https://ixd.prattsi.org/2025/02/design-critique-nyt-cooking-mobile-app/): big photo, then ingredients, then steps. Saving shows a result straight away.
- [Muffin Group: recipe websites](https://muffingroup.com/blog/recipe-website-design/): most good ones use a white page, large photos and one or two strong colours kept for the things that matter.
- Articles on what makes a site look unprofessional: sites look unprofessional when spacing and heading sizes change from page to page, when fonts are left on the default, and when every section has the same weight.

### What was wrong and what changed

| Part | Problem | Now |
|---|---|---|
| Colours | One green over everything | White page, navy text and buttons, yellow for marker pen lines. Red only for hearts, errors, deleting and step numbers |
| Fonts | One plain font, small headings | Gabarito for headings, Libre Franklin for text, both from Google Fonts |
| Corners | 6px, 50% and Bootstrap sizes mixed | 8px on photos, buttons, boxes and messages |
| Buttons and boxes | 38px high | 48px high, all the same |
| Timing | Some things changed at once, others slowly | Everything takes 0.15 seconds. Nothing moves if the user turned motion off |
| Loading | A spinner, then the page jumped | Grey shapes the size of the recipes |
| Notice about changes | A wide strip under the menu | A thin line above the menu, still on every page |
| Home page | One photo, categories floating on the green | One big dish at a time, moving in a circle (see below). Bigger category pictures with a marker pen line in their own colour |
| Recipes | Square crops, category only as text | The photos' own 4:3 shape and a coloured category tab. Time and difficulty under the name |
| Recipe page | Six small facts in an uneven row | An even grid of facts between two lines |
| Forms | Long labels pushed the boxes out of line | Short labels, boxes in line, our own arrow on the drop-downs. Buttons fill the width on phones |
| Tablets | One recipe left alone on a second row | Two in a row on phones, four from 768px |

### Where the methods come from

Custom properties, CSS Grid, `clamp()`, media queries, hover and focus states, reduced motion and loading shapes are in Lecture 8. Google Fonts and the Bootstrap grid and buttons are in Lecture 4. The drop-downs are normal `<select>` elements with Bootstrap's `form-select`, so the keyboard and phones work as usual. No new packages.

### Checks

Contrast: navy on white 14.3 to 1, navy on yellow 9.9 to 1, grey text on white 6.7 to 1, red on white 6.4 to 1. Lecture 8 asks for at least 4.5 to 1. At 375px and 1280px there is no sideways scrolling and the accessibility checker (axe) finds nothing. Lighthouse gives the home page 100 for accessibility.

### The moving dishes

The student picked the big bowl of noodles from three pictures, and asked for it to move through a few top dishes, as long as the code stays simple.

| Option | Decision | Why |
|---|---|---|
| Bootstrap carousel | Not used | Lecture 4 lists it, but it needs Bootstrap's JavaScript, which changes the page behind React's back |
| `useState` and a timer in `useEffect` | **Used** | The same method as the message that closes by itself. The slide is a CSS `transition` |

- `TOP_DISHES` in `src/utils/topDishes.ts` is a list of recipe ids and pictures. The name, time and difficulty come from the recipe itself.
- The position goes up by one every 5 seconds. `%` takes it back to 0 after the last dish.
- There is one dot for each dish. Pressing a dot shows that dish and stops the movement, so nobody has to chase a moving page (things that move by themselves need a way to stop). The dots work with a keyboard. With reduced motion turned on, the dish changes without sliding (Lecture 8).
- It first had previous, pause and next buttons. The student found them crowded on a phone, so the dots replaced them, and the header and the heading were made smaller.
- The pictures were cut out of the student's own recipe photos.
