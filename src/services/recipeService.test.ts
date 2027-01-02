import type { Recipe } from '../types/recipe'
import type { RecipeDto } from '../types/recipeDto'
import { logIn } from '../test/logIn'

// skips the wait, so the tests stay fast
vi.mock('../utils/wait', () => ({ wait: vi.fn() }))

const soup: Recipe = {
  id: 1,
  title: 'Test Soup',
  description: 'A soup used only in tests.',
  category: 'Lunch',
  difficulty: 'Easy',
  prepMinutes: 5,
  cookMinutes: 10,
  servings: 2,
  ingredients: ['Water'],
  steps: ['Boil the water.'],
}
const cake: Recipe = { ...soup, id: 2, title: 'Test Cake', category: 'Dessert' }

const newRecipe: RecipeDto = {
  title: 'Test Toast',
  description: 'Toast used only in tests.',
  category: 'Breakfast',
  difficulty: 'Easy',
  prepMinutes: 1,
  cookMinutes: 3,
  servings: 1,
  ingredients: ['Bread'],
  steps: ['Toast the bread.'],
}

const fetchMock = vi.fn<typeof fetch>()

function respondWith(body: unknown, status = 200) {
  fetchMock.mockImplementation(async () => new Response(JSON.stringify(body), { status }))
}

// a fresh copy of the service for each test, so they dont mix up each others changes
async function loadService() {
  vi.resetModules()
  const { recipeService } = await import('./recipeService')
  return recipeService
}

beforeEach(() => {
  fetchMock.mockReset()
  vi.stubGlobal('fetch', fetchMock)
  respondWith([soup, cake])
  logIn()
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('recipeService', () => {
  describe('loading', () => {
    it('lists the recipes from the JSON file', async () => {
      const service = await loadService()

      expect(await service.list()).toEqual([soup, cake])
      expect(fetchMock.mock.calls[0][0]).toMatch(/\/data\/recipes\.json$/)
    })

    it('requests the file once, even when two requests start together', async () => {
      const service = await loadService()

      await Promise.all([service.list(), service.get(1)])
      await service.list()

      expect(fetchMock).toHaveBeenCalledTimes(1)
    })

    it('returns an empty list when the file has no recipes', async () => {
      respondWith([])
      const service = await loadService()

      expect(await service.list()).toEqual([])
    })

    it('reports a readable error when the server responds with an error', async () => {
      respondWith({}, 500)
      const service = await loadService()

      await expect(service.list()).rejects.toThrow(/could not be loaded \(error 500\)/i)
    })

    it('reports a readable error when the network fails', async () => {
      fetchMock.mockRejectedValue(new TypeError('Failed to fetch'))
      const service = await loadService()

      await expect(service.list()).rejects.toThrow(/check your connection/i)
    })

    it('reports a readable error when the response is not JSON', async () => {
      fetchMock.mockResolvedValue(new Response('<html></html>'))
      const service = await loadService()

      await expect(service.list()).rejects.toThrow(/could not be read/i)
    })

    it('can load again after a failure', async () => {
      respondWith({}, 500)
      const service = await loadService()
      await expect(service.list()).rejects.toThrow()

      respondWith([soup])

      expect(await service.list()).toEqual([soup])
    })
  })

  describe('get', () => {
    it('returns one recipe by its id', async () => {
      const service = await loadService()

      expect(await service.get(2)).toEqual(cake)
    })

    it('does not say a recipe is missing when the whole file is missing', async () => {
      respondWith({}, 404)
      const service = await loadService()

      await expect(service.get(1)).rejects.toMatchObject({ name: 'ApiError', status: undefined })
    })

    it('reports 404 when the recipe does not exist', async () => {
      const service = await loadService()

      await expect(service.get(99)).rejects.toMatchObject({ status: 404 })
    })
  })

  describe('create', () => {
    it('adds the recipe with a new id', async () => {
      const service = await loadService()

      const created = await service.create(newRecipe)

      expect(created).toEqual({ ...newRecipe, id: 3 })
      expect(await service.list()).toEqual([soup, cake, created])
    })

    it('does not reuse the id of a deleted recipe', async () => {
      const service = await loadService()
      await service.remove(2)

      expect((await service.create(newRecipe)).id).toBe(3)
    })
  })

  describe('update', () => {
    it('replaces the values and keeps the id', async () => {
      const service = await loadService()

      const updated = await service.update(1, newRecipe)

      expect(updated).toEqual({ ...newRecipe, id: 1 })
      expect(await service.list()).toEqual([updated, cake])
    })

    it('reports 404 when the recipe does not exist', async () => {
      const service = await loadService()

      await expect(service.update(99, newRecipe)).rejects.toMatchObject({ status: 404 })
    })
  })

  describe('remove', () => {
    it('removes only the chosen recipe', async () => {
      const service = await loadService()

      await service.remove(1)

      expect(await service.list()).toEqual([cake])
    })

    it('reports 404 when the recipe does not exist', async () => {
      const service = await loadService()

      await expect(service.remove(99)).rejects.toMatchObject({ status: 404 })
    })
  })

  it('refuses every change when the user is not logged in', async () => {
    localStorage.clear()
    const service = await loadService()

    await expect(service.create(newRecipe)).rejects.toMatchObject({ status: 401 })
    await expect(service.update(1, newRecipe)).rejects.toMatchObject({ status: 401 })
    await expect(service.remove(1)).rejects.toMatchObject({ status: 401 })
    expect(await service.list()).toEqual([soup, cake])
  })

  it('gives back a copy of the list', async () => {
    const service = await loadService()
    const listed = await service.list()

    listed.pop()

    expect(await service.list()).toHaveLength(2)
  })
})
