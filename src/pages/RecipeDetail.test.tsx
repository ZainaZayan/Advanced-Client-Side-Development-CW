import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ApiError } from '../services/api'
import { recipeService } from '../services/recipeService'
import { testRecipes } from '../test/recipes'
import { renderApp } from '../test/renderApp'
import { APP_NAME } from '../utils/appName'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('Recipe page', () => {
  it('opens from the list and shows the whole recipe', async () => {
    const user = userEvent.setup()
    vi.spyOn(recipeService, 'list').mockResolvedValue(testRecipes)
    const get = vi.spyOn(recipeService, 'get').mockResolvedValue(testRecipes[0])
    renderApp('/recipes')

    await user.click(await screen.findByRole('link', { name: 'Test Soup' }))

    expect(await screen.findByRole('heading', { level: 1, name: 'Test Soup' })).toBeInTheDocument()
    expect(get).toHaveBeenCalledWith(1)
    expect(screen.getByText('Salt')).toBeInTheDocument()
    expect(screen.getByText('Boil the water.')).toBeInTheDocument()
    expect(document.title).toBe(`Test Soup | ${APP_NAME}`)
  })

  it('says when the recipe does not exist and links back to the list', async () => {
    vi.spyOn(recipeService, 'get').mockRejectedValue(new ApiError('Not found', 404))
    renderApp('/recipes/99')

    expect(await screen.findByRole('heading', { name: 'Recipe not found' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Back to all recipes' })).toHaveAttribute('href', '/recipes')
  })

  it.each(['abc', '0', '1.5', '-1'])('does not request a recipe for the id "%s"', (id) => {
    const get = vi.spyOn(recipeService, 'get')
    renderApp(`/recipes/${id}`)

    expect(screen.getByRole('heading', { name: 'Recipe not found' })).toBeInTheDocument()
    expect(get).not.toHaveBeenCalled()
  })

  it('shows an error that can be tried again when loading fails', async () => {
    const user = userEvent.setup()
    vi.spyOn(recipeService, 'get')
      .mockRejectedValueOnce(new ApiError('The data could not be loaded.', 500))
      .mockResolvedValue(testRecipes[0])
    renderApp('/recipes/1')
    expect(await screen.findByRole('alert')).toHaveTextContent('The data could not be loaded.')

    await user.click(screen.getByRole('button', { name: 'Try again' }))

    expect(await screen.findByRole('heading', { level: 1, name: 'Test Soup' })).toBeInTheDocument()
  })
})
