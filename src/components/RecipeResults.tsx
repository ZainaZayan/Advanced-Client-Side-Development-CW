import type { Recipe } from '../types/recipe'
import ErrorMessage from './ErrorMessage'
import LoadingMessage from './LoadingMessage'
import RecipeGrid from './RecipeGrid'

interface RecipeResultsProps {
  recipes: Recipe[]
  loading: boolean
  error: string
  onRetry: () => void
  emptyMessage?: string
}

/** Shows a list of recipes, or whether it is loading, has failed or is empty. */
function RecipeResults({
  recipes,
  loading,
  error,
  onRetry,
  emptyMessage = 'There are no recipes yet.',
}: RecipeResultsProps) {
  if (loading) {
    return <LoadingMessage text="Loading recipes…" />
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
