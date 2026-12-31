import PageHeader from '../components/PageHeader'
import RecipeResults from '../components/RecipeResults'
import { useRecipes } from '../hooks/useRecipes'

function Recipes() {
  const { recipes, loading, error, retry } = useRecipes()

  return (
    <>
      <PageHeader title="Recipes" description="Every recipe in the collection." />
      <RecipeResults
        recipes={recipes}
        loading={loading}
        error={error}
        onRetry={retry}
        headingLevel="h2"
      />
    </>
  )
}

export default Recipes
