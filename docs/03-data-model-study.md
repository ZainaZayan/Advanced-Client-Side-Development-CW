# Study 3: the recipe data model (D2)

Domain chosen by the student on 31 December 2026: **Recipe Collection** (D1).

This study decides what one recipe stores. Everything else depends on it: the TypeScript types, the JSON file, the form, the filters and the tests. Nothing is built until the model is approved.

## What the brief needs from the data

| Need | Source | Effect on the model |
|---|---|---|
| Ten or more records in `public/` | Section 4 | One file, `public/data/recipes.json` |
| Meaningful search, filtering or pagination | Section 4 | A title to search, and fields with a small set of values to filter |
| Four or more validation rules | Criterion 5 | Text, number, choice and list fields, so the rules differ |
| A dynamic route | Criterion 3 | A stable `id` for each recipe |
| Typed props and state, no inappropriate `any` | Criterion 1 | Fixed value lists as TypeScript unions |
| Suitable `alt` text on every image | Criterion 8 | A clear plan for images, including recipes users add |

## Question 1: how to store ingredients

| Option | For | Against |
|---|---|---|
| One block of text | Simplest form | Weak validation and typing; cannot be listed properly |
| List of plain strings, such as "200 g flour" | Real list, simple form, easy to test | Quantities cannot be checked or scaled |
| List of objects: quantity, unit, name | Strong typing and per-row validation; allows serving sizes to be scaled | Three inputs per row, each needing a label and an error message; awkward for "a pinch of salt" |

**Recommendation:** a list of strings. It still needs add and remove buttons and a check on every row, which shows controlled forms well. The object version multiplies the inputs, and each unlabelled input costs a mark, while no criterion rewards it.

## Question 2: images

| Option | For | Against |
|---|---|---|
| Photo for each recipe | Most attractive | Copyright has to be cleared for each; large files slow the page; recipes added by users would have none, as there is no server to upload to |
| Image web address typed by the user | Easy to store | Links break, and the alt text cannot be trusted |
| One illustration per category, made for this project | No copyright question; small files; every recipe has one, including new ones | Less varied than photos |

**Recommendation:** one illustration per category. The image follows from the category, so nothing extra is stored.

## Question 3: who can change a recipe

Anyone can browse. Signed-in users can add, edit and delete. Recording an owner for each recipe would add rules that no criterion asks for, so it is left out.

## Proposed model

| Field | Type | Validation in the form |
|---|---|---|
| `id` | number | Set by the service, not the user |
| `title` | string | Required, 3 to 80 characters |
| `description` | string | Required, 10 to 200 characters |
| `category` | Breakfast, Lunch, Dinner, Dessert or Snack | Must be chosen |
| `difficulty` | Easy, Medium or Hard | Must be chosen |
| `prepMinutes` | number | Whole number, 1 to 600 |
| `cookMinutes` | number | Whole number, 0 to 600 |
| `servings` | number | Whole number, 1 to 50 |
| `ingredients` | list of strings | At least one, none blank |
| `steps` | list of strings | At least one, none blank |
| `image` | string, optional | Not in the form. Added later on 31 December 2026, see below |

**Change to question 2:** with one picture per category, some did not match the food, such as a bowl of soup on a salad. The 12 recipes in the file now each have their own drawing, made for this project. Recipes added by users have no `image` and show the picture for their category.

**Change on 1 January 2027:** the student chose 12 dishes and their photos. These replaced the first 12 recipes.

**Change on 2 January 2027:** preparation is now at least 1 minute. This replaces the rule that both times cannot be 0, so each box has its own simple check. Ingredients and steps are typed in one big text box each, one on each line, and the form turns them into lists. Add and remove buttons for every row would need `useFieldArray`, which the module does not teach.

Total time is calculated from the two times, not stored, so the two can never disagree.

**Favourites are not a recipe field.** They belong to the person using the application, so they are client state and a natural use of the Zustand store.

The JSON file would hold 12 original recipes, spread across all categories and difficulties, so every filter has results.
