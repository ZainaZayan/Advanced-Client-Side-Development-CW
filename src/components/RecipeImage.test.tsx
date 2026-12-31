import { render, screen } from '@testing-library/react'
import { testRecipes } from '../test/recipes'
import RecipeImage from './RecipeImage'

describe('RecipeImage', () => {
  it("shows the recipe's own picture", () => {
    render(<RecipeImage recipe={{ ...testRecipes[0], image: 'images/test-soup.svg' }} />)

    const image = screen.getByRole('img', { name: 'Picture of Test Soup' })
    expect(image.getAttribute('src')).toMatch(/\/images\/test-soup\.svg$/)
  })

  it('shows the category picture when the recipe has none', () => {
    render(<RecipeImage recipe={testRecipes[0]} />)

    expect(screen.getByRole('img', { name: /Lunch category/ })).toBeInTheDocument()
  })
})
