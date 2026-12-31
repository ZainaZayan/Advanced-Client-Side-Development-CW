import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from './App'

function renderApp(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

describe('App routes', () => {
  it('shows the home page inside the shared layout', () => {
    renderApp('/')

    expect(screen.getByRole('heading', { level: 1, name: 'Recipe Collection' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(document.title).toBe('Recipe Collection')
  })

  it('opens another page and moves focus to its content', async () => {
    const user = userEvent.setup()
    renderApp('/')

    await user.click(screen.getByRole('link', { name: 'Recipes' }))

    expect(screen.getByRole('heading', { level: 1, name: 'Recipes' })).toBeInTheDocument()
    expect(screen.getByRole('main')).toHaveFocus()
    expect(document.title).toBe('Recipes | Recipe Collection')
  })

  it('shows a not-found page with a way back for an unknown address', async () => {
    const user = userEvent.setup()
    renderApp('/no-such-page')
    expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: 'Go to the home page' }))

    expect(screen.getByRole('heading', { level: 1, name: 'Recipe Collection' })).toBeInTheDocument()
  })

  it('lets keyboard users skip the menu', async () => {
    const user = userEvent.setup()
    renderApp('/')

    await user.tab()
    expect(screen.getByRole('button', { name: 'Skip to main content' })).toHaveFocus()
    await user.keyboard('{Enter}')

    expect(screen.getByRole('main')).toHaveFocus()
  })
})
