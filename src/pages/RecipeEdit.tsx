import { Link, useNavigate, useParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import RecipeForm from '../components/RecipeForm'
import RecipeStatus from '../components/RecipeStatus'
import { useRecipe } from '../hooks/useRecipe'
import { useUpdateRecipe } from '../hooks/useRecipeChanges'
import { useMessageStore } from '../store/messageStore'
import type { RecipeDto } from '../types/recipeDto'
import { toFormValues } from '../utils/recipeForm'

function RecipeEdit() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { recipe, loading, notFound, error, retry } = useRecipe(id)
  const updateRecipe = useUpdateRecipe(Number(id))
  const showMessage = useMessageStore((state) => state.showMessage)

  if (!recipe) {
    return <RecipeStatus loading={loading} notFound={notFound} error={error} onRetry={retry} />
  }

  const recipePage = `/recipes/${recipe.id}`

  // the form has no picture box, so the picture is put back in here
  async function handleUpdate(dto: RecipeDto) {
    const saved = await updateRecipe.mutateAsync({ ...dto, image: recipe?.image })
    showMessage(`${saved.title} was saved.`)
    navigate(recipePage, { replace: true })
  }

  return (
    <div className="form-page">
      <PageHeader title={`Edit ${recipe.title}`}>
        <Link to={recipePage}>Cancel</Link>
      </PageHeader>
      <RecipeForm
        defaultValues={toFormValues(recipe)}
        onSubmit={handleUpdate}
        submitLabel="Save changes"
      />
    </div>
  )
}

export default RecipeEdit
