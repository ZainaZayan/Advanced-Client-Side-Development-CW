import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { recipeService } from './services/recipeService'
import { logIn } from './test/logIn'
import { testRecipes } from './test/recipes'
import { renderApp } from './test/renderApp'
import { APP_NAME } from './utils/appName'

beforeEach(() => {
  vi.spyOn(recipeService, 'list').mockResolvedValue(testRecipes)
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('App routes', () => {
  it('shows the home page inside the shared layout', () => {
    renderApp('/')

    expect(screen.getByRole('heading', { level: 1, name: 'What are you cooking today?' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(document.title).toBe(APP_NAME)
  })

  it('opens another page and moves focus to its content', async () => {
    const user = userEvent.setup()
    renderApp('/')

    await user.click(screen.getByRole('link', { name: 'Recipes' }))

    expect(screen.getByRole('heading', { level: 1, name: 'Recipes' })).toBeInTheDocument()
    expect(screen.getByRole('main')).toHaveFocus()
    expect(document.title).toBe(`Recipes | ${APP_NAME}`)
  })

  it('shows a not-found page with a way back for an unknown address', async () => {
    const user = userEvent.setup()
    renderApp('/no-such-page')
    expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: 'Go to the home page' }))

    expect(screen.getByRole('heading', { level: 1, name: 'What are you cooking today?' })).toBeInTheDocument()
  })

  it('lets keyboard users skip the menu', async () => {
    const user = userEvent.setup()
    renderApp('/')

    await user.tab()
    expect(screen.getByRole('button', { name: 'Skip to main content' })).toHaveFocus()
    await user.keyboard('{Enter}')

    expect(screen.getByRole('main')).toHaveFocus()
  })

  it('shows the four quickest recipes on the home page', async () => {
    vi.spyOn(recipeService, 'list').mockResolvedValue(
      [50, 10, 40, 20, 30].map((cookMinutes, index) => ({
        ...testRecipes[0],
        id: index + 1,
        title: `Recipe ${cookMinutes}`,
        prepMinutes: 0,
        cookMinutes,
      })),
    )
    renderApp('/')

    const items = await screen.findAllByRole('article')

    expect(items.map((item) => within(item).getByRole('link').textContent)).toEqual([
      'Recipe 10',
      'Recipe 20',
      'Recipe 30',
      'Recipe 40',
    ])
  })

  it('opens the recipes of one category from the home page', async () => {
    const user = userEvent.setup()
    renderApp('/')

    await user.click(screen.getByRole('link', { name: 'Dessert' }))

    expect(screen.getByRole('heading', { level: 2, name: 'Dessert recipes' })).toBeInTheDocument()
    expect(await screen.findAllByRole('article')).toHaveLength(1)
    expect(screen.getByRole('link', { name: 'Test Cake' })).toBeInTheDocument()
  })

  it('says on the home page when there are no recipes', async () => {
    vi.spyOn(recipeService, 'list').mockResolvedValue([])
    renderApp('/')

    expect(await screen.findByText('There are no recipes yet.')).toBeInTheDocument()
  })

  it('greets a logged-in user by name on the home page', () => {
    logIn()
    renderApp('/')

    expect(screen.getByText(/Hi Test Cook!/)).toBeInTheDocument()
  })
})
