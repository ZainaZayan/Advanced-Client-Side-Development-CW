import type { Recipe } from '../types/recipe'
import type { RecipeDto } from '../types/recipeDto'
import { ApiError, request } from './api'

const RECIPES_PATH = 'data/recipes.json'

interface RecipeStore {
  recipes: Recipe[]
  nextId: number
}

// The JSON file is read-only, so changes are kept here until the page is refreshed.
let store: Promise<RecipeStore> | null = null

async function loadStore(): Promise<RecipeStore> {
  const recipes = await request<Recipe[]>(RECIPES_PATH)
  return { recipes, nextId: Math.max(0, ...recipes.map((recipe) => recipe.id)) + 1 }
}

function getStore(): Promise<RecipeStore> {
  store ??= loadStore().catch((error: unknown) => {
    store = null // lets the next call try again
    throw error
  })
  return store
}

function findIndex(recipes: Recipe[], id: number): number {
  const index = recipes.findIndex((recipe) => recipe.id === id)
  if (index === -1) {
    throw new ApiError('This recipe could not be found.', 404)
  }
  return index
}

/** The only place that reads or changes recipes. Callers always receive copies. */
export const recipeService = {
  async list(): Promise<Recipe[]> {
    const { recipes } = await getStore()
    return structuredClone(recipes)
  },

  async get(id: number): Promise<Recipe> {
    const { recipes } = await getStore()
    return structuredClone(recipes[findIndex(recipes, id)])
  },

  async create(dto: RecipeDto): Promise<Recipe> {
    const current = await getStore()
    const recipe: Recipe = { ...structuredClone(dto), id: current.nextId }
    current.nextId += 1
    current.recipes = [...current.recipes, recipe]
    return structuredClone(recipe)
  },

  async update(id: number, dto: RecipeDto): Promise<Recipe> {
    const current = await getStore()
    const index = findIndex(current.recipes, id)
    const recipe: Recipe = { ...structuredClone(dto), id }
    current.recipes = current.recipes.with(index, recipe)
    return structuredClone(recipe)
  },

  async remove(id: number): Promise<void> {
    const current = await getStore()
    findIndex(current.recipes, id)
    current.recipes = current.recipes.filter((recipe) => recipe.id !== id)
  },
}
