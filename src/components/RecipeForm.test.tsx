import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { testRecipes } from '../test/recipes'
import { emptyForm, toFormValues } from '../utils/recipeForm'
import RecipeForm from './RecipeForm'

const filledIn = toFormValues(testRecipes[0])
const saveButton = () => screen.getByRole('button', { name: 'Save' })

function renderForm(defaultValues = filledIn, onSubmit = vi.fn(async () => {})) {
  render(
    <MemoryRouter>
      <RecipeForm
        defaultValues={defaultValues}
        onSubmit={onSubmit}
        submitLabel="Save"
        cancelTo="/recipes"
      />
    </MemoryRouter>,
  )
  return onSubmit
}

describe('RecipeForm', () => {
  it('sends the recipe when every box is filled in', async () => {
    const user = userEvent.setup()
    const onSubmit = renderForm(emptyForm)
    expect(saveButton()).toBeDisabled()

    await user.type(screen.getByLabelText('Title'), 'Beans on toast')
    await user.type(screen.getByLabelText('Description'), 'Warm beans on hot toast.')
    await user.selectOptions(screen.getByLabelText('Category'), 'Lunch')
    await user.selectOptions(screen.getByLabelText('Difficulty'), 'Easy')
    await user.type(screen.getByLabelText('Preparation time in minutes'), '5')
    await user.type(screen.getByLabelText('Cooking time in minutes'), '0')
    await user.type(screen.getByLabelText('Servings'), '2')
    await user.type(screen.getByLabelText('Ingredients, one on each line'), 'Beans{Enter}Toast')
    expect(saveButton()).toBeDisabled()
    await user.type(screen.getByLabelText('Method, one step on each line'), 'Heat the beans.')
    await user.click(saveButton())

    expect(onSubmit).toHaveBeenCalledWith({
      title: 'Beans on toast',
      description: 'Warm beans on hot toast.',
      category: 'Lunch',
      difficulty: 'Easy',
      prepMinutes: 5,
      cookMinutes: 0,
      servings: 2,
      ingredients: ['Beans', 'Toast'],
      steps: ['Heat the beans.'],
    })
  })

  it('explains a mistake only after the user leaves the box', async () => {
    const user = userEvent.setup()
    renderForm(emptyForm)
    const title = screen.getByLabelText('Title')

    await user.type(title, 'ab')
    expect(title).toBeValid()

    await user.tab()
    expect(title).toHaveAccessibleDescription('The title needs at least 3 characters.')

    await user.type(title, 'c')
    expect(title).toBeValid()
  })

  it('turns the button off again when a filled in box is emptied', async () => {
    const user = userEvent.setup()
    renderForm()
    await waitFor(() => expect(saveButton()).toBeEnabled())

    await user.clear(screen.getByLabelText('Servings'))

    expect(saveButton()).toBeDisabled()
    expect(screen.getByText(/Fill in every box/)).toBeInTheDocument()
  })

  it('cannot be sent twice while it is saving', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn(() => new Promise<void>(() => {}))
    renderForm(filledIn, onSubmit)
    await waitFor(() => expect(saveButton()).toBeEnabled())

    await user.click(saveButton())

    expect(screen.getByRole('button', { name: 'Saving…' })).toBeDisabled()
    expect(onSubmit).toHaveBeenCalledTimes(1)
  })

  it('shows why saving failed, keeps the text and lets the user try again', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn().mockRejectedValueOnce(new Error('Saving did not work.'))
    renderForm(filledIn, onSubmit)
    await waitFor(() => expect(saveButton()).toBeEnabled())

    await user.click(saveButton())
    expect(await screen.findByRole('alert')).toHaveTextContent('Saving did not work.')
    expect(screen.getByLabelText('Title')).toHaveValue('Test Soup')

    await user.click(saveButton())
    await waitFor(() => expect(screen.queryByRole('alert')).not.toBeInTheDocument())
    expect(onSubmit).toHaveBeenCalledTimes(2)
  })
})
