import { z } from 'zod'
import type { Category, Difficulty, Recipe } from '../types/recipe'
import type { RecipeDto } from '../types/recipeDto'

// turns text into a list, one item for each line, and skips the empty lines
function toLines(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line !== '')
}

// a number box gives us text, so check its a whole number that isnt too small or too big
function wholeNumber(min: number, max: number) {
  return z.string().refine((value) => {
    const number = Number(value)
    return value.trim() !== '' && Number.isInteger(number) && number >= min && number <= max
  }, `Enter a whole number from ${min} to ${max}.`)
}

// the rules for every box in the recipe form, with the message to show
export const recipeSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, 'The title needs at least 3 characters.')
    .max(80, 'Keep the title to 80 characters or less.'),
  description: z
    .string()
    .trim()
    .min(10, 'The description needs at least 10 characters.')
    .max(200, 'Keep the description to 200 characters or less.'),
  category: z.string().min(1, 'Choose a category.'),
  difficulty: z.string().min(1, 'Choose a difficulty.'),
  prepMinutes: wholeNumber(1, 600),
  cookMinutes: wholeNumber(0, 600),
  servings: wholeNumber(1, 50),
  ingredients: z
    .string()
    .refine((text) => toLines(text).length > 0, 'Add at least one ingredient.'),
  steps: z.string().refine((text) => toLines(text).length > 0, 'Add at least one step.'),
})

// what is in the form. everything is text, because thats what the boxes give us
export type RecipeFormValues = z.infer<typeof recipeSchema>

export const emptyForm: RecipeFormValues = {
  title: '',
  description: '',
  category: '',
  difficulty: '',
  prepMinutes: '',
  cookMinutes: '',
  servings: '',
  ingredients: '',
  steps: '',
}

// fills the form with a saved recipe, for the edit page
export function toFormValues(recipe: Recipe): RecipeFormValues {
  return {
    title: recipe.title,
    description: recipe.description,
    category: recipe.category,
    difficulty: recipe.difficulty,
    prepMinutes: String(recipe.prepMinutes),
    cookMinutes: String(recipe.cookMinutes),
    servings: String(recipe.servings),
    ingredients: recipe.ingredients.join('\n'),
    steps: recipe.steps.join('\n'),
  }
}

// turns the form back into a recipe we can save
export function toRecipeDto(values: RecipeFormValues): RecipeDto {
  return {
    title: values.title.trim(),
    description: values.description.trim(),
    // the lists in the form only have real categories and difficulties to choose from
    category: values.category as Category,
    difficulty: values.difficulty as Difficulty,
    prepMinutes: Number(values.prepMinutes),
    cookMinutes: Number(values.cookMinutes),
    servings: Number(values.servings),
    ingredients: toLines(values.ingredients),
    steps: toLines(values.steps),
  }
}
