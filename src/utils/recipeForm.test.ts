import { testRecipes } from '../test/recipes'
import { recipeSchema, toFormValues, toRecipeDto, type RecipeFormValues } from './recipeForm'

const goodValues = toFormValues(testRecipes[0])

// the error messages for one box, after changing its value
function errorsFor(name: keyof RecipeFormValues, value: string) {
  const result = recipeSchema.safeParse({ ...goodValues, [name]: value })
  return result.success
    ? []
    : result.error.issues.filter((issue) => issue.path[0] === name).map((issue) => issue.message)
}

describe('recipeSchema', () => {
  it('accepts a recipe that is filled in properly', () => {
    expect(recipeSchema.safeParse(goodValues).success).toBe(true)
  })

  it.each([
    ['title', '  ab  ', 'The title needs at least 3 characters.'],
    ['title', 'a'.repeat(81), 'Keep the title to 80 characters or less.'],
    ['description', 'Too short', 'The description needs at least 10 characters.'],
    ['description', 'a'.repeat(201), 'Keep the description to 200 characters or less.'],
    ['category', '', 'Choose a category.'],
    ['difficulty', '', 'Choose a difficulty.'],
    ['prepMinutes', '', 'Enter a whole number from 1 to 600.'],
    ['prepMinutes', '0', 'Enter a whole number from 1 to 600.'],
    ['prepMinutes', '2.5', 'Enter a whole number from 1 to 600.'],
    ['cookMinutes', '-1', 'Enter a whole number from 0 to 600.'],
    ['cookMinutes', '601', 'Enter a whole number from 0 to 600.'],
    ['servings', '0', 'Enter a whole number from 1 to 50.'],
    ['servings', '51', 'Enter a whole number from 1 to 50.'],
    ['ingredients', ' \n ', 'Add at least one ingredient.'],
    ['steps', '', 'Add at least one step.'],
  ] as const)('refuses %s when it is "%s"', (name, value, message) => {
    expect(errorsFor(name, value)).toContain(message)
  })

  it.each([
    ['prepMinutes', '1'],
    ['prepMinutes', '600'],
    ['cookMinutes', '0'],
    ['servings', '50'],
  ] as const)('accepts %s when it is %s', (name, value) => {
    expect(errorsFor(name, value)).toEqual([])
  })
})

describe('changing a recipe to form values and back', () => {
  it('puts each ingredient and step on its own line', () => {
    expect(goodValues.ingredients).toBe('Water\nSalt')
    expect(goodValues.steps).toBe('Boil the water.\nAdd the salt.')
    expect(goodValues.prepMinutes).toBe('15')
  })

  it('tidies spaces, skips empty lines and makes the numbers real numbers', () => {
    const dto = toRecipeDto({
      ...goodValues,
      title: '  Soup  ',
      servings: '4',
      ingredients: ' Water \n\n Salt\n',
    })

    expect(dto.title).toBe('Soup')
    expect(dto.servings).toBe(4)
    expect(dto.ingredients).toEqual(['Water', 'Salt'])
  })
})
