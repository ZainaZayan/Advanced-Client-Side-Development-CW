import type { Recipe } from './recipe'

// what we send when adding or editing a recipe. no id, because the service sets it
export type RecipeDto = Omit<Recipe, 'id'>
