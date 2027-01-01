import type { Recipe } from '../types/recipe'
import type { RecipeDto } from '../types/recipeDto'
import { ApiError, request } from './api'

const RECIPES_PATH = 'data/recipes.json'

// We can't write to the JSON file, so changes are kept here until the page is refreshed.
let recipes: Recipe[] = []
let nextId = 1
let loading: Promise<void> | null = null

async function loadRecipes() {
  recipes = await request<Recipe[]>(RECIPES_PATH)
  const ids = recipes.map((recipe) => recipe.id)
  nextId = Math.max(0, ...ids) + 1
}

// Reads the file the first time only, so a refetch doesn't wipe the changes.
async function loadOnce() {
  if (loading === null) {
    loading = loadRecipes()
  }

  try {
    await loading
  } catch (error) {
    loading = null // so the next call can try again
    throw error
  }
}

function findRecipe(id: number) {
  const recipe = recipes.find((item) => item.id === id)
  if (!recipe) {
    throw new ApiError('This recipe could not be found.', 404)
  }
  return recipe
}

export const recipeService = {
  async list(): Promise<Recipe[]> {
    await loadOnce()
    return [...recipes]
  },

  async get(id: number): Promise<Recipe> {
    await loadOnce()
    return findRecipe(id)
  },

  async create(dto: RecipeDto): Promise<Recipe> {
    await loadOnce()
    const newRecipe = { ...dto, id: nextId }
    nextId = nextId + 1
    recipes = [...recipes, newRecipe]
    return newRecipe
  },

  async update(id: number, dto: RecipeDto): Promise<Recipe> {
    await loadOnce()
    findRecipe(id)
    const updatedRecipe = { ...dto, id }
    recipes = recipes.map((recipe) => (recipe.id === id ? updatedRecipe : recipe))
    return updatedRecipe
  },

  async remove(id: number): Promise<void> {
    await loadOnce()
    findRecipe(id)
    recipes = recipes.filter((recipe) => recipe.id !== id)
  },
}
