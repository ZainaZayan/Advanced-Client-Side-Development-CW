import type { Recipe } from './recipe'

/** The values sent when creating or updating a recipe. The service sets the id. */
export type RecipeDto = Omit<Recipe, 'id'>
