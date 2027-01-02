import { act, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { testRecipes } from '../test/recipes'
import TopDishes from './TopDishes'

// the real top dishes have these ids, so give them to the test recipes
const names = ['Noodles', 'Rice', 'Soup', 'Cookies']
const recipes = [4, 5, 3, 12].map((id, index) => ({ ...testRecipes[0], id, title: names[index] }))

const press = (name: string) => fireEvent.click(screen.getByRole('button', { name }))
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

  it('goes round in a circle with the buttons', () => {
    press('Previous dish')
    expect(screen.getByRole('link', { name: 'Cookies' })).toBeInTheDocument()
    press('Next dish')
    expect(screen.getByRole('link', { name: 'Noodles' })).toBeInTheDocument()
  })

  it('stops when paused and carries on after play', () => {
    press('Pause')
    wait(20000)
    expect(screen.getByRole('link', { name: 'Noodles' })).toBeInTheDocument()

    press('Play')
    wait(5000)
    expect(screen.getByRole('link', { name: 'Rice' })).toBeInTheDocument()
  })
})
