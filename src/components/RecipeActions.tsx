import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useDeleteRecipe } from '../hooks/useRecipeChanges'
import { useMessageStore } from '../store/messageStore'
import type { Recipe } from '../types/recipe'
import ConfirmDialog from './ConfirmDialog'

interface RecipeActionsProps {
  recipe: Recipe
}

// the edit and delete buttons on the recipe page, only for logged in users
function RecipeActions({ recipe }: RecipeActionsProps) {
  const { session } = useAuth()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const showMessage = useMessageStore((state) => state.showMessage)
  const deleteRecipe = useDeleteRecipe(recipe.id)
  const [confirming, setConfirming] = useState(false)

  async function handleDelete() {
    try {
      await deleteRecipe.mutateAsync()
      showMessage(`${recipe.title} was deleted.`)
      navigate('/recipes', { replace: true })
    } catch {
      // nothing to do here, the box shows deleteRecipe.error
    }
  }

  function closeDialog() {
    setConfirming(false)
    deleteRecipe.reset() // forget the old error
  }

  if (!session) {
    return (
      <Link to="/login" state={{ from: pathname }}>
        Log in to change this recipe
      </Link>
    )
  }

  return (
    <div className="d-flex flex-wrap gap-2">
      <Link className="btn btn-primary" to={`/recipes/${recipe.id}/edit`}>
        Edit recipe
      </Link>
      <button type="button" className="btn btn-outline-danger" onClick={() => setConfirming(true)}>
        Delete recipe
      </button>
      <ConfirmDialog
        open={confirming}
        title={`Delete ${recipe.title}?`}
        text="It will be taken out of the recipes and your favourites."
        confirmLabel="Yes, delete it"
        busy={deleteRecipe.isPending}
        error={deleteRecipe.error?.message ?? ''}
        onConfirm={handleDelete}
        onCancel={closeDialog}
      />
    </div>
  )
}

export default RecipeActions
