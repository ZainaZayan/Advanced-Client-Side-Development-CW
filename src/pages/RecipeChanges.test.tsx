import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ApiError } from '../services/api'
import { recipeService } from '../services/recipeService'
import { useFavouritesStore } from '../store/favouritesStore'
import { useMessageStore } from '../store/messageStore'
import { logIn } from '../test/logIn'
import { testRecipes } from '../test/recipes'
import { renderApp } from '../test/renderApp'
import type { Recipe } from '../types/recipe'

// a pretend service that remembers its changes, like the real one
let recipes: Recipe[]

beforeEach(() => {
  recipes = [{ ...testRecipes[0], image: 'images/test-soup.webp' }, testRecipes[1]]
  vi.spyOn(recipeService, 'list').mockImplementation(async () => [...recipes])
  vi.spyOn(recipeService, 'get').mockImplementation(async (id) => {
    const recipe = recipes.find((item) => item.id === id)
    if (!recipe) {
      throw new ApiError('This recipe could not be found.', 404)
    }
    return recipe
  })
  vi.spyOn(recipeService, 'create').mockImplementation(async (dto) => {
    const recipe = { ...dto, id: 3 }
    recipes = [...recipes, recipe]
    return recipe
  })
  vi.spyOn(recipeService, 'update').mockImplementation(async (id, dto) => {
    const updated = { ...dto, id }
    recipes = recipes.map((recipe) => (recipe.id === id ? updated : recipe))
    return updated
  })
  vi.spyOn(recipeService, 'remove').mockImplementation(async (id) => {
    recipes = recipes.filter((recipe) => recipe.id !== id)
  })
  logIn()
})

afterEach(() => {
  vi.restoreAllMocks()
  useMessageStore.getState().clearMessage()
  useFavouritesStore.getState().clearFavourites()
})

describe('adding a recipe', () => {
  it('adds the recipe, opens it and shows it in the list without a refresh', async () => {
    const user = userEvent.setup()
    renderApp('/recipes')
    expect(await screen.findAllByRole('article')).toHaveLength(2)
    await user.click(screen.getByRole('link', { name: 'Add a recipe' }))

    await user.type(screen.getByLabelText('Title'), 'Beans on toast')
    await user.type(screen.getByLabelText('Description'), 'Warm beans on hot toast.')
    await user.selectOptions(screen.getByLabelText('Category'), 'Lunch')
    await user.selectOptions(screen.getByLabelText('Difficulty'), 'Easy')
    await user.type(screen.getByLabelText('Preparation time in minutes'), '5')
    await user.type(screen.getByLabelText('Cooking time in minutes'), '5')
    await user.type(screen.getByLabelText('Servings'), '2')
    await user.type(screen.getByLabelText('Ingredients, one on each line'), 'Beans')
    await user.type(screen.getByLabelText('Method, one step on each line'), 'Heat the beans.')
    await user.click(screen.getByRole('button', { name: 'Add recipe' }))

    expect(await screen.findByRole('heading', { level: 1, name: 'Beans on toast' })).toBeInTheDocument()
    expect(screen.getByText('Beans on toast was added.')).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: 'Back to all recipes' }))
    expect(await screen.findByRole('link', { name: 'Beans on toast' })).toBeInTheDocument()
  })

  it('asks visitors to log in first', () => {
    localStorage.clear()
    renderApp('/recipes/new')

    expect(screen.getByRole('heading', { level: 1, name: 'Log in' })).toBeInTheDocument()
  })
})

describe('editing a recipe', () => {
  it('starts with the saved recipe and shows the changes straight away', async () => {
    const user = userEvent.setup()
    renderApp('/recipes/1')
    await user.click(await screen.findByRole('link', { name: 'Edit recipe' }))

    const title = screen.getByLabelText('Title')
    expect(title).toHaveValue('Test Soup')
    expect(screen.getByLabelText('Category')).toHaveValue('Lunch')
    expect(screen.getByLabelText('Ingredients, one on each line')).toHaveValue('Water\nSalt')

    await user.clear(title)
    await user.type(title, 'Better Soup')
    await user.click(screen.getByRole('button', { name: 'Save changes' }))

    expect(await screen.findByRole('heading', { level: 1, name: 'Better Soup' })).toBeInTheDocument()
    expect(screen.getByText('Better Soup was saved.')).toBeInTheDocument()
    expect(recipes[0].image).toBe('images/test-soup.webp')
  })

  it('keeps the text and says what went wrong when saving fails', async () => {
    const user = userEvent.setup()
    vi.spyOn(recipeService, 'update').mockRejectedValue(new ApiError('Your login has ended.', 401))
    renderApp('/recipes/1/edit')
    await user.type(await screen.findByLabelText('Title'), ' Two')

    await user.click(screen.getByRole('button', { name: 'Save changes' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Your login has ended.')
    expect(screen.getByLabelText('Title')).toHaveValue('Test Soup Two')
  })

  it('says when the recipe to edit does not exist', async () => {
    renderApp('/recipes/99/edit')

    expect(await screen.findByRole('heading', { name: 'Recipe not found' })).toBeInTheDocument()
  })

  it('sends visitors to the login page', () => {
    localStorage.clear()
    renderApp('/recipes/1/edit')

    expect(screen.getByRole('heading', { level: 1, name: 'Log in' })).toBeInTheDocument()
  })
})

describe('deleting a recipe', () => {
  it('asks first, and keeps the recipe if the user changes their mind', async () => {
    const user = userEvent.setup()
    renderApp('/recipes/1')

    await user.click(await screen.findByRole('button', { name: 'Delete recipe' }))
    const dialog = screen.getByRole('dialog', { name: 'Delete Test Soup?' })
    await user.click(within(dialog).getByRole('button', { name: 'Keep it' }))

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(recipeService.remove).not.toHaveBeenCalled()
  })

  it('takes the recipe out of the list and the favourites', async () => {
    const user = userEvent.setup()
    useFavouritesStore.getState().toggleFavourite(1)
    renderApp('/recipes/1')

    await user.click(await screen.findByRole('button', { name: 'Delete recipe' }))
    await user.click(screen.getByRole('button', { name: 'Yes, delete it' }))

    expect(await screen.findByText('Test Soup was deleted.')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1, name: 'Recipes' })).toBeInTheDocument()
    await waitFor(() => expect(screen.getAllByRole('article')).toHaveLength(1))
    expect(useFavouritesStore.getState().favouriteIds).toEqual([])
  })

  it('says when deleting fails and lets the user try again', async () => {
    const user = userEvent.setup()
    vi.spyOn(recipeService, 'remove').mockRejectedValueOnce(new ApiError('Your login has ended.', 401))
    renderApp('/recipes/1')
    await user.click(await screen.findByRole('button', { name: 'Delete recipe' }))

    await user.click(screen.getByRole('button', { name: 'Yes, delete it' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Your login has ended.')

    await user.click(screen.getByRole('button', { name: 'Yes, delete it' }))
    await waitFor(() => expect(recipeService.remove).toHaveBeenCalledTimes(2))
  })

  it('hides the edit and delete buttons from visitors', async () => {
    localStorage.clear()
    renderApp('/recipes/1')

    expect(await screen.findByRole('link', { name: 'Log in to change this recipe' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Delete recipe' })).not.toBeInTheDocument()
  })
})
