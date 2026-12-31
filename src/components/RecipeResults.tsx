import type { Recipe } from '../types/recipe'
import ErrorMessage from './ErrorMessage'
import LoadingMessage from './LoadingMessage'
import RecipeGrid from './RecipeGrid'

interface RecipeResultsProps {
  recipes: Recipe[]
  loading: boolean
  error: string
  onRetry: () => void
  headingLevel: 'h2' | 'h3'
}

/** Shows a list of recipes, or whether it is loading, has failed or is empty. */
function RecipeResults({ recipes, loading, error, onRetry, headingLevel }: RecipeResultsProps) {
  if (loading) {
    return <LoadingMessage text="Loading recipes…" />
  }
  if (error) {
    return <ErrorMessage message={error} onRetry={onRetry} />
  }
  if (recipes.length === 0) {
    return <p>There are no recipes yet.</p>
  }
  return <RecipeGrid recipes={recipes} headingLevel={headingLevel} />
}

export default RecipeResults
