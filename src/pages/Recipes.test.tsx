import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ApiError } from '../services/api'
import { recipeService } from '../services/recipeService'
import { testRecipes } from '../test/recipes'
import { renderApp } from '../test/renderApp'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('Recipes page', () => {
  it('shows a loading message, then a photo and name for every recipe', async () => {
    vi.spyOn(recipeService, 'list').mockResolvedValue(testRecipes)
    renderApp('/recipes')
    expect(screen.getByText('Loading recipes…')).toBeInTheDocument()

    const items = await screen.findAllByRole('article')

    expect(items).toHaveLength(2)
    expect(within(items[0]).getByRole('link', { name: 'Test Soup' })).toBeInTheDocument()
    expect(within(items[0]).getByText(/1 hr 15 min/)).toBeInTheDocument()
    expect(screen.queryByText('Loading recipes…')).not.toBeInTheDocument()
  })

  it('shows a message when there are no recipes', async () => {
    vi.spyOn(recipeService, 'list').mockResolvedValue([])
    renderApp('/recipes')

    expect(await screen.findByText('There are no recipes yet.')).toBeInTheDocument()
  })

  it('goes back from one category to every recipe', async () => {
    const user = userEvent.setup()
    vi.spyOn(recipeService, 'list').mockResolvedValue(testRecipes)
    renderApp('/recipes/category/Lunch')
    expect(await screen.findAllByRole('article')).toHaveLength(1)

    await user.click(screen.getByRole('link', { name: 'Show all recipes' }))

    expect(screen.getAllByRole('article')).toHaveLength(2)
  })

  it('says when a category has no recipes', async () => {
    vi.spyOn(recipeService, 'list').mockResolvedValue(testRecipes)
    renderApp('/recipes/category/Snack')

    expect(await screen.findByText('There are no snack recipes yet.')).toBeInTheDocument()
  })

  it('shows every recipe when the category in the address is not a real one', async () => {
    vi.spyOn(recipeService, 'list').mockResolvedValue(testRecipes)
    renderApp('/recipes/category/Brunch')

    expect(await screen.findAllByRole('article')).toHaveLength(2)
  })

  it('shows an error and loads the recipes when the user tries again', async () => {
    const user = userEvent.setup()
    vi.spyOn(recipeService, 'list')
      .mockRejectedValueOnce(new ApiError('The data could not be loaded.', 500))
      .mockResolvedValue(testRecipes)
    renderApp('/recipes')
    expect(await screen.findByRole('alert')).toHaveTextContent('The data could not be loaded.')

    await user.click(screen.getByRole('button', { name: 'Try again' }))

    expect(await screen.findAllByRole('article')).toHaveLength(2)
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(screen.getByRole('main')).toHaveFocus()
  })
})
