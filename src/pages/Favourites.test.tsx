import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { recipeService } from '../services/recipeService'
import { useFavouritesStore } from '../store/favouritesStore'
import { logIn } from '../test/logIn'
import { testRecipes } from '../test/recipes'
import { renderApp } from '../test/renderApp'

beforeEach(() => {
  vi.spyOn(recipeService, 'list').mockResolvedValue(testRecipes)
  vi.spyOn(recipeService, 'get').mockResolvedValue(testRecipes[0])
})

afterEach(() => {
  vi.restoreAllMocks()
  useFavouritesStore.getState().clearFavourites()
})

describe('Favourites', () => {
  it('saves a recipe from the list and shows it on the favourites page', async () => {
    const user = userEvent.setup()
    logIn()
    renderApp('/recipes')
    const button = await screen.findByRole('button', { name: 'Save Test Soup' })
    expect(button).toHaveAttribute('aria-pressed', 'false')

    await user.click(button)
    expect(button).toHaveAttribute('aria-pressed', 'true')

    await user.click(screen.getByRole('link', { name: 'Favourites (1)' }))
    const plates = screen.getAllByRole('article')
    expect(plates).toHaveLength(1)
    expect(within(plates[0]).getByRole('link', { name: 'Test Soup' })).toBeInTheDocument()
  })

  it('shows a message after the last favourite is taken out', async () => {
    const user = userEvent.setup()
    logIn()
    useFavouritesStore.getState().toggleFavourite(2)
    renderApp('/favourites')

    await user.click(await screen.findByRole('button', { name: 'Save Test Cake' }))

    expect(screen.getByText(/haven't saved any recipes/)).toBeInTheDocument()
    expect(screen.getByRole('main')).toHaveFocus()
  })

  it('saves from the recipe page too', async () => {
    const user = userEvent.setup()
    logIn()
    renderApp('/recipes/1')

    await user.click(await screen.findByRole('button', { name: 'Save Test Soup' }))

    expect(useFavouritesStore.getState().favouriteIds).toEqual([1])
  })

  it('asks visitors to log in first', async () => {
    const user = userEvent.setup()
    renderApp('/recipes')

    await user.click(await screen.findByRole('button', { name: 'Save Test Soup' }))

    expect(screen.getByRole('heading', { level: 1, name: 'Log in' })).toBeInTheDocument()
    expect(screen.getByText('Please log in to save recipes.')).toBeInTheDocument()
    expect(useFavouritesStore.getState().favouriteIds).toEqual([])
  })

  it('forgets the favourites on logout', async () => {
    const user = userEvent.setup()
    logIn()
    useFavouritesStore.getState().toggleFavourite(1)
    renderApp('/favourites')

    await user.click(screen.getByRole('button', { name: 'Log out' }))

    expect(useFavouritesStore.getState().favouriteIds).toEqual([])
  })
})
