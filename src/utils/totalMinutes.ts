import type { Recipe } from '../types/recipe'

export function totalMinutes(recipe: Recipe): number {
  return recipe.prepMinutes + recipe.cookMinutes
}
