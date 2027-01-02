import type { Recipe } from '../types/recipe'
import type { RecipeDto } from '../types/recipeDto'
import { wait } from '../utils/wait'
import { ApiError, request } from './api'
import { authService } from './authService'

const RECIPES_PATH = 'data/recipes.json'

// we cant write to the json file, so changes are kept here until the page is refreshed
let recipes: Recipe[] = []
let nextId = 1
let loading: Promise<void> | null = null

// reads the file and works out the next free id
async function loadRecipes() {
  recipes = await request<Recipe[]>(RECIPES_PATH)
  const ids = recipes.map((recipe) => recipe.id)
  nextId = Math.max(0, ...ids) + 1
}

// only reads the file the first time, so loading again doesnt wipe the changes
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

// runs before every change. a real server would check the token here
async function prepareChange() {
  await wait()
  if (!authService.getSession()) {
    throw new ApiError('Your login has ended. Log in again to change recipes.', 401)
  }
  await loadOnce()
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
    await prepareChange()
    const newRecipe = { ...dto, id: nextId }
    nextId = nextId + 1
    recipes = [...recipes, newRecipe]
    return newRecipe
  },

  async update(id: number, dto: RecipeDto): Promise<Recipe> {
    await prepareChange()
    findRecipe(id)
    const updatedRecipe = { ...dto, id }
    recipes = recipes.map((recipe) => (recipe.id === id ? updatedRecipe : recipe))
    return updatedRecipe
  },

  async remove(id: number): Promise<void> {
    await prepareChange()
    findRecipe(id)
    recipes = recipes.filter((recipe) => recipe.id !== id)
  },
}
