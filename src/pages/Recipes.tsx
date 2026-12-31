import ErrorMessage from '../components/ErrorMessage'
import LoadingMessage from '../components/LoadingMessage'
import PageHeader from '../components/PageHeader'
import RecipeGrid from '../components/RecipeGrid'
import { useRecipes } from '../hooks/useRecipes'

function Recipes() {
  const { recipes, loading, error, retry } = useRecipes()

  function renderRecipes() {
    if (loading) {
      return <LoadingMessage text="Loading recipes…" />
    }
    if (error) {
      return <ErrorMessage message={error} onRetry={retry} />
    }
    if (recipes.length === 0) {
      return <p>There are no recipes yet.</p>
    }
    return <RecipeGrid recipes={recipes} headingLevel="h2" />
  }

  return (
    <>
      <PageHeader title="Recipes" description="Every recipe in the collection." />
      {renderRecipes()}
    </>
  )
}

export default Recipes
