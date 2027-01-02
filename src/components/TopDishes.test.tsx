import { act, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { testRecipes } from '../test/recipes'
import TopDishes from './TopDishes'

// the real top dishes have these ids, so give them to the test recipes
const names = ['Noodles', 'Rice', 'Soup', 'Cookies']
const recipes = [4, 5, 3, 12].map((id, index) => ({ ...testRecipes[0], id, title: names[index] }))

const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms))

beforeEach(() => {
  vi.useFakeTimers()
  render(
    <MemoryRouter>
      <TopDishes recipes={recipes} />
    </MemoryRouter>,
  )
})

afterEach(() => {
  vi.useRealTimers()
})

describe('TopDishes', () => {
  it('links to the recipe of the first dish', () => {
    expect(screen.getByRole('link', { name: 'Noodles' })).toHaveAttribute('href', '/recipes/4')
  })

  it('moves to the next dish by itself', () => {
    wait(5000)
    expect(screen.getByRole('link', { name: 'Rice' })).toBeInTheDocument()
  })

  it('starts again after the last dish', () => {
    wait(5000)
    wait(5000)
    wait(5000)
    expect(screen.getByRole('link', { name: 'Cookies' })).toBeInTheDocument()
    wait(5000)
    expect(screen.getByRole('link', { name: 'Noodles' })).toBeInTheDocument()
  })

  it('shows the dish of the dot you press and stays on it', () => {
    fireEvent.click(screen.getByRole('button', { name: 'Show dish 3' }))
    expect(screen.getByRole('link', { name: 'Soup' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Show dish 3' })).toHaveAttribute(
      'aria-current',
      'true',
    )

    wait(20000)
    expect(screen.getByRole('link', { name: 'Soup' })).toBeInTheDocument()
  })
})
