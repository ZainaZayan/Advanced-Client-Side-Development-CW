import type { Recipe } from '../types/recipe'

/** Small, predictable recipes for tests. */
export const testRecipes: Recipe[] = [
  {
    id: 1,
    title: 'Test Soup',
    description: 'A soup used only in tests.',
    category: 'Lunch',
    difficulty: 'Easy',
    prepMinutes: 15,
    cookMinutes: 60,
    servings: 2,
    ingredients: ['Water', 'Salt'],
    steps: ['Boil the water.', 'Add the salt.'],
  },
  {
    id: 2,
    title: 'Test Cake',
    description: 'A cake used only in tests.',
    category: 'Dessert',
    difficulty: 'Hard',
    prepMinutes: 20,
    cookMinutes: 20,
    servings: 8,
    ingredients: ['Flour'],
    steps: ['Bake the flour.'],
  },
]
