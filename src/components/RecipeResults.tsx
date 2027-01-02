import type { Recipe } from '../types/recipe'
import ErrorMessage from './ErrorMessage'
import LoadingGrid from './LoadingGrid'
import RecipeGrid from './RecipeGrid'

interface RecipeResultsProps {
  recipes: Recipe[]
  loading: boolean
  error: string
  onRetry: () => void
  emptyMessage?: string
}

// shows the recipes, or a message if its loading, went wrong or is empty
function RecipeResults({
  recipes,
  loading,
  error,
  onRetry,
  emptyMessage = 'There are no recipes yet.',
}: RecipeResultsProps) {
  if (loading) {
    return <LoadingGrid />
  }
  if (error) {
    return <ErrorMessage message={error} onRetry={onRetry} />
  }
  if (recipes.length === 0) {
    return <p>{emptyMessage}</p>
  }
  return <RecipeGrid recipes={recipes} />
}

export default RecipeResults
