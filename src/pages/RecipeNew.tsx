import { useNavigate } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import RecipeForm from '../components/RecipeForm'
import { useCreateRecipe } from '../hooks/useRecipeChanges'
import { useMessageStore } from '../store/messageStore'
import type { RecipeDto } from '../types/recipeDto'
import { emptyForm } from '../utils/recipeForm'

function RecipeNew() {
  const navigate = useNavigate()
  const createRecipe = useCreateRecipe()
  const showMessage = useMessageStore((state) => state.showMessage)

  // if saving fails, the form catches the error and shows it
  async function handleCreate(dto: RecipeDto) {
    const recipe = await createRecipe.mutateAsync(dto)
    showMessage(`${recipe.title} was added.`)
    navigate(`/recipes/${recipe.id}`, { replace: true })
  }

  return (
    <div className="form-page">
      <PageHeader title="Add a recipe" description="Fill in the form to add your own." />
      <RecipeForm
        defaultValues={emptyForm}
        onSubmit={handleCreate}
        submitLabel="Add recipe"
        cancelTo="/recipes"
      />
    </div>
  )
}

export default RecipeNew
