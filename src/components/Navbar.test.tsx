import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { AuthProvider } from '../context/AuthProvider'
import Navbar from './Navbar'

function renderNavbar(path = '/') {
  render(
    <MemoryRouter initialEntries={[path]}>
      <AuthProvider>
        <Navbar />
      </AuthProvider>
    </MemoryRouter>,
  )
}

describe('Navbar', () => {
  it('marks only the current page', () => {
    renderNavbar('/recipes')

    expect(screen.getByRole('link', { name: 'Recipes' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current')
  })

  it('opens and closes the menu with its button', async () => {
    const user = userEvent.setup()
    renderNavbar()
    const button = screen.getByRole('button', { name: 'Menu' })
    expect(button).toHaveAttribute('aria-expanded', 'false')

    await user.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'true')

    await user.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes the menu after a link is chosen', async () => {
    const user = userEvent.setup()
    renderNavbar()
    const button = screen.getByRole('button', { name: 'Menu' })
    await user.click(button)

    await user.click(screen.getByRole('link', { name: 'Recipes' }))

    expect(button).toHaveAttribute('aria-expanded', 'false')
  })
})
