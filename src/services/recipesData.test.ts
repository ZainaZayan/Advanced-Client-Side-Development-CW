import recipes from '../../public/data/recipes.json'
import { CATEGORIES, DIFFICULTIES, type Recipe } from '../types/recipe'
import { recipeSchema, toFormValues } from '../utils/recipeForm'

const FIELDS = [
  'id',
  'title',
  'description',
  'category',
  'difficulty',
  'prepMinutes',
  'cookMinutes',
  'servings',
  'ingredients',
  'steps',
  'image',
].sort()

const imageFiles = Object.keys(import.meta.glob('../../public/images/*'))

function isWholeNumberBetween(value: number, min: number, max: number) {
  return Number.isInteger(value) && value >= min && value <= max
}

describe('recipes.json', () => {
  it('holds at least ten recipes with different ids and titles', () => {
    expect(recipes.length).toBeGreaterThanOrEqual(10)
    expect(new Set(recipes.map((recipe) => recipe.id)).size).toBe(recipes.length)
    expect(new Set(recipes.map((recipe) => recipe.title)).size).toBe(recipes.length)
  })

  it('covers every category and difficulty, so each filter has results', () => {
    expect(new Set(recipes.map((recipe) => recipe.category))).toEqual(new Set(CATEGORIES))
    expect(new Set(recipes.map((recipe) => recipe.difficulty))).toEqual(new Set(DIFFICULTIES))
  })

  it.each(recipes)('has a picture file for $title', (recipe) => {
    expect(imageFiles).toContain(`../../public/${recipe.image}`)
  })

  it.each(recipes)('can be edited and saved with the form: $title', (recipe) => {
    expect(recipeSchema.safeParse(toFormValues(recipe as Recipe)).success).toBe(true)
  })

  it.each(recipes)('follows the data model: $title', (recipe) => {
    expect(Object.keys(recipe).sort()).toEqual(FIELDS)
    expect(isWholeNumberBetween(recipe.id, 1, Number.MAX_SAFE_INTEGER)).toBe(true)
    expect(isWholeNumberBetween(recipe.title.trim().length, 3, 80)).toBe(true)
    expect(isWholeNumberBetween(recipe.description.trim().length, 10, 200)).toBe(true)
    expect(isWholeNumberBetween(recipe.prepMinutes, 0, 600)).toBe(true)
    expect(isWholeNumberBetween(recipe.cookMinutes, 0, 600)).toBe(true)
    expect(recipe.prepMinutes + recipe.cookMinutes).toBeGreaterThan(0)
    expect(isWholeNumberBetween(recipe.servings, 1, 50)).toBe(true)

    for (const list of [recipe.ingredients, recipe.steps]) {
      expect(list.length).toBeGreaterThan(0)
      expect(list.every((item) => item.trim() !== '')).toBe(true)
    }
  })
})
