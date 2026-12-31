import PageHeader from '../components/PageHeader'
import RecipeResults from '../components/RecipeResults'
import { useRecipes } from '../hooks/useRecipes'

function Recipes() {
  const { recipes, loading, error, retry } = useRecipes()

  return (
    <>
      <PageHeader
        title="Recipes"
        description="Everything in the box, from quick snacks to weekend projects."
      />
      <section aria-labelledby="results-heading">
        <h2 id="results-heading" className="h4 mb-3">
          All recipes
        </h2>
        <RecipeResults recipes={recipes} loading={loading} error={error} onRetry={retry} />
      </section>
    </>
  )
}

export default Recipes
